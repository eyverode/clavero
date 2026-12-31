const enc = new TextEncoder(), dec = new TextDecoder();

export function b64(u8) {
  if (u8.toBase64) return u8.toBase64(); // native since Chrome 140
  let s = '';
  for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
  return btoa(s);
}
export function unb64(str) {
  try { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(str); } catch { /* base64url or invalid: below */ }
  const s = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  const u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u;
}
export const b64url = u8 => b64(u8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64url = unb64;

let wasmPromise;
function loadWasm() {
  return wasmPromise ??= (async () => {
    const url = new URL('./core.wasm', import.meta.url);
    let bytes;
    if (url.protocol === 'file:') {
      const fs = 'node:fs/promises';
      bytes = await (await import(fs)).readFile(url);
    } else bytes = await (await fetch(url)).arrayBuffer();
    return (await WebAssembly.instantiate(bytes, {})).instance.exports;
  })().catch(e => { wasmPromise = undefined; throw e; });
}

export async function argon2id(pw, salt, { memKiB, iters, lanes, len = 32 }) {
  const w = await loadWasm();
  const put = u => {
    const p = w.alloc(u.length);
    new Uint8Array(w.memory.buffer, p, u.length).set(u);
    return p;
  };
  const pp = put(pw), sp = put(salt), op = w.alloc(len);
  try {
    const rc = w.argon2id(pp, pw.length, sp, salt.length, memKiB, iters, lanes, op, len);
    if (rc !== 0) throw new Error('argon2_failed');
    return new Uint8Array(w.memory.buffer, op, len).slice();
  } finally {
    new Uint8Array(w.memory.buffer, pp, pw.length).fill(0);
    new Uint8Array(w.memory.buffer, op, len).fill(0);
    w.dealloc(pp, pw.length); w.dealloc(sp, salt.length); w.dealloc(op, len);
  }
}

export function deriveKey(password, salt, kdf = {}) {
  const { memKiB = 65536, iters = 3, lanes = 4 } = kdf;
  return argon2id(enc.encode(password), salt, { memKiB, iters, lanes, len: 32 });
}

const aesKey = (raw, use) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, [use]);

const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

// zip: compress before encrypting (marked z:1). Writing the vault is mostly disk time, and it shrinks several times.
export async function encryptJSON(key, obj, zip = false) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  let plain = enc.encode(JSON.stringify(obj));
  if (zip) plain = await through(plain, new CompressionStream('gzip'));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(key, 'encrypt'), plain);
  return { iv: b64(iv), ct: b64(new Uint8Array(ct)), ...(zip && { z: 1 }) };
}

export async function decryptJSON(key, { iv, ct, z }) {
  let plain;
  try {
    plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await aesKey(key, 'decrypt'), unb64(ct));
  } catch { throw new Error('bad_password'); }
  if (z) plain = await through(plain, new DecompressionStream('gzip'));
  return JSON.parse(dec.decode(plain));
}

export function makeEnvelope(kdf, salt, { iv, ct, z }) {
  const { memKiB = 65536, iters = 3, lanes = 4 } = kdf || {};
  return { hush: 1, kdf: { alg: 'argon2id', memKiB, iters, lanes, salt: b64(salt) }, iv, ct, ...(z && { z }) };
}
