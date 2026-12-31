//! Native messaging host: reads and writes the vault file the user chose. Nothing else.
use base64::{engine::general_purpose::STANDARD, Engine};
use serde_json::{json, Value};
use std::fs::{self, File, OpenOptions};
use std::io::{self, Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};
use std::time::UNIX_EPOCH;

const CHUNK: u64 = 512 * 1024; // Chrome caps host replies at 1 MB
const MAX_IN: u32 = 64 * 1024 * 1024;
type Res = Result<Value, String>;

fn err(e: impl ToString) -> String {
    e.to_string()
}

fn resolve(req: &Value) -> Result<PathBuf, String> {
    let raw = req["path"].as_str().unwrap_or("").trim();
    let path = match raw.strip_prefix("~/") {
        Some(rest) => {
            let home = std::env::var_os("HOME").or_else(|| std::env::var_os("USERPROFILE"));
            PathBuf::from(home.ok_or("no home directory")?).join(rest)
        }
        None => PathBuf::from(raw),
    };
    if !path.is_absolute() {
        return Err("path must be absolute".into());
    }
    // Follow symlinks before checking the type, so a link cannot disguise another file.
    let path = fs::canonicalize(&path).unwrap_or(path);
    let ext = path.extension().and_then(|e| e.to_str()).unwrap_or("").to_lowercase();
    if !["json", "csv", "hush"].contains(&ext.as_str()) {
        return Err("only .json, .csv and .hush files".into());
    }
    Ok(path)
}

fn mtime(p: &Path) -> Result<u64, String> {
    let t = fs::metadata(p).and_then(|m| m.modified()).map_err(err)?;
    Ok(t.duration_since(UNIX_EPOCH).map_err(err)?.as_millis() as u64)
}

fn write_atomic(path: &Path, data: &[u8]) -> Result<(), String> {
    let tmp = path.with_extension(format!("tmp{}", std::process::id()));
    let mut opts = OpenOptions::new();
    opts.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        opts.mode(0o600);
    }
    let done = (|| {
        let mut f = opts.open(&tmp)?;
        f.write_all(data)?;
        f.sync_all()?;
        fs::rename(&tmp, path)
    })();
    if done.is_err() {
        let _ = fs::remove_file(&tmp);
    }
    done.map_err(err)
}

fn handle(req: &Value) -> Res {
    match req["op"].as_str().unwrap_or("") {
        "ping" => Ok(json!({"ok": true, "version": env!("CARGO_PKG_VERSION")})),
        "stat" => {
            let p = resolve(req)?;
            let size = fs::metadata(&p).map_err(err)?.len();
            Ok(json!({"ok": true, "size": size, "mtime": mtime(&p)?, "path": p}))
        }
        "read" => {
            let p = resolve(req)?;
            let offset = req["offset"].as_u64().unwrap_or(0);
            let len = req["len"].as_u64().unwrap_or(CHUNK).min(CHUNK);
            let mut f = File::open(&p).map_err(err)?;
            let size = f.metadata().map_err(err)?.len();
            f.seek(SeekFrom::Start(offset)).map_err(err)?;
            let mut buf = Vec::new();
            f.take(len).read_to_end(&mut buf).map_err(err)?;
            let eof = offset + buf.len() as u64 >= size;
            Ok(json!({"ok": true, "data": STANDARD.encode(buf), "eof": eof}))
        }
        "write" => {
            let p = resolve(req)?;
            let data = STANDARD.decode(req["data"].as_str().ok_or("missing data")?).map_err(err)?;
            write_atomic(&p, &data)?;
            Ok(json!({"ok": true, "mtime": mtime(&p)?}))
        }
        op => Err(format!("unknown op: {op}")),
    }
}

fn main() -> io::Result<()> {
    let (mut stdin, mut stdout) = (io::stdin().lock(), io::stdout().lock());
    let mut head = [0u8; 4];
    while stdin.read_exact(&mut head).is_ok() {
        let n = u32::from_ne_bytes(head);
        if n > MAX_IN {
            break;
        }
        let mut buf = vec![0; n as usize];
        stdin.read_exact(&mut buf)?;
        let reply = serde_json::from_slice(&buf).map_err(err).and_then(|r| handle(&r));
        let out = reply.unwrap_or_else(|e| json!({"ok": false, "error": e})).to_string();
        stdout.write_all(&(out.len() as u32).to_ne_bytes())?;
        stdout.write_all(out.as_bytes())?;
        stdout.flush()?;
    }
    Ok(())
}
