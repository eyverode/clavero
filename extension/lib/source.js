// The copy in this computer: in Downloads or in a folder the person picks, kept by Chrome itself, or in any path with the native file host.
import { b64, unb64 } from './crypto.js';

const HOST = 'top.eyver.hush';
const CHUNK = 524288;

export async function native(msg) {
  let res;
  try {
    res = await chrome.runtime.sendNativeMessage(HOST, msg);
  } catch {
    throw new Error('native_unavailable');
  }
  if (!res?.ok) {
    const e = String(res?.error || 'native_error');
    throw new Error(/os error [23]\b|no such file|cannot find/i.test(e) ? 'not_found' : e);
  }
  return res;
}

export async function stat(path) {
  const { size, mtime, path: full } = await native({ op: 'stat', path });
  return { size, mtime, path: full };
}

export async function readFile(path) {
  const parts = [];
  let offset = 0;
  for (;;) {
    const res = await native({ op: 'read', path, offset, len: CHUNK });
    const bytes = unb64(res.data);
    parts.push(bytes);
    offset += bytes.length;
    if (res.eof || !bytes.length) break;
  }
  const all = new Uint8Array(offset);
  let at = 0;
  for (const p of parts) { all.set(p, at); at += p.length; }
  return new TextDecoder().decode(all);
}

export async function writeFile(path, text) {
  return native({ op: 'write', path, data: b64(new TextEncoder().encode(text)) });
}

// ---------- Downloads: nothing to install, but Chrome only lets an extension write there ----------
export const DOWNLOAD = 'downloads:';
const entry = async id => (await chrome.downloads.search({ id }))[0];
export const downloadThere = async id => !!id && !!(await entry(id))?.exists;

// last: what this returned the time before. Without it a new file is made, so a copy left by an earlier install is never replaced.
export async function saveDownload(url, last) {
  if (!chrome.downloads) throw new Error('no_downloads');
  const bubble = enabled => chrome.downloads.setUiOptions?.({ enabled }).catch(() => {});
  await bubble(false);
  try {
    const id = await chrome.downloads.download({ url, filename: last?.name || 'Clavero/clavero.json', conflictAction: last ? 'overwrite' : 'uniquify', saveAs: false });
    let d;
    for (let i = 0; i < 150 && (d = await entry(id))?.state === 'in_progress'; i++) {
      // Chrome set to ask where to save every file: its window is open and would come back with each change.
      if (i > 30 && !d.filename) { await chrome.downloads.cancel(id); d = { error: 'USER_CANCELED' }; break; }
      await new Promise(r => setTimeout(r, 100));
    }
    if (d?.state !== 'complete') {
      await chrome.downloads.erase({ id });
      throw new Error(d?.error === 'USER_CANCELED' ? 'download_asks' : 'source_error');
    }
    if (last) await chrome.downloads.erase({ id: last.id });
    return { id, name: 'Clavero/' + d.filename.split(/[\\/]/).pop(), file: d.filename };
  } finally { await bubble(true); }
}

// ---------- a folder of the person's choice ----------
// Chrome gives a handle, not a path, and only IndexedDB can keep it. Its permission ends when the last page of Clavero closes,
// until the person answers "on every visit", which Chrome offers from the next time it starts. Asked from the popup it lasts the session.
export const FOLDER = 'folder:';
const RW = { mode: 'readwrite' };
const shelf = async (mode, fn) => {
  const db = await new Promise((ok, no) => {
    const r = indexedDB.open('clavero', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('handles');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  try {
    return await new Promise((ok, no) => {
      const t = db.transaction('handles', mode), r = fn(t.objectStore('handles'));
      t.oncomplete = () => ok(r.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  } finally { db.close(); }
};
export const getFolder = () => shelf('readonly', s => s.get('folder'));
export const keepFolder = handle => shelf('readwrite', s => s.put(handle, 'folder'));
export const folderOpen = async () => await (await getFolder())?.queryPermission(RW) === 'granted';
const has = (dir, name) => dir.getFileHandle(name).then(() => true, e => { if (e.name === 'NotFoundError') return false; throw e; });
export const folderThere = async name => !!name && has(await getFolder(), name);

// last: what this returned the time before. Without it a new file is made, so a copy that was already there is never replaced.
export async function saveFolder(text, last) {
  const dir = await getFolder();
  if (!dir) throw new Error('not_found');
  if (await dir.queryPermission(RW) !== 'granted') throw new Error('folder_permission');
  try {
    let name = last?.name;
    if (!name) for (let i = 0; await has(dir, name = i ? `clavero (${i}).json` : 'clavero.json'); i++);
    // Written apart and swapped on close, so a cut never leaves half a file.
    const out = await (await dir.getFileHandle(name, { create: true })).createWritable();
    try { await out.write(text); } catch (e) { await out.abort().catch(() => {}); throw e; }
    await out.close();
    return { name, file: dir.name + '/' + name };
  } catch (e) {
    throw new Error({ NotFoundError: 'not_found', NotAllowedError: 'folder_permission' }[e.name] || 'source_error');
  }
}
