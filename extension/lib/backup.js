// No Firebase dependencies. Only ciphertext and public format metadata cross this boundary.
import { b64, unb64, b64url, deriveKey, makeEnvelope, encryptJSON, decryptJSON } from './crypto.js';
import { strength } from './generate.js';

export const partSize = 768 * 1024, maxParts = 8;
const random = n => crypto.getRandomValues(new Uint8Array(n));
const fail = code => { throw new Error(code); };
export function strong(password) {
  if (typeof password !== 'string' || password.length < 14 || strength(password) < 3) fail('weak');
}
export function recoveryCode() {
  return Array.from(random(18), n => n.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{6}/g);
}
// What an account with an email sends as its password. It costs as much to guess as the vault, has its own salt and opens nothing:
// whoever runs the server learns neither the master password nor the key.
export async function accountSecret(email, password) {
  const salt = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('clavero account:' + email.trim().toLowerCase()));
  return b64url(await deriveKey(password, new Uint8Array(salt, 0, 16)));
}
async function recoveryKey(code, salt) {
  code = code.toUpperCase().replace(/[\s-]/g, '');
  if (!/^[0-9A-F]{36}$/.test(code)) fail('bad_password');
  return deriveKey(code, unb64(salt));
}
export async function wrap(key, code) {
  const rsalt = b64(random(16));
  const k = await recoveryKey(code, rsalt);
  try {
    const { iv: riv, ct: rct } = await encryptJSON(k, b64(key));
    return { rsalt, riv, rct };
  } finally { k.fill(0); }
}
export async function unwrap({rsalt, riv, rct}, code) {
  const k = await recoveryKey(code, rsalt);
  try { return unb64(await decryptJSON(k, {iv:riv, ct:rct})); }
  finally { k.fill(0); }
}
const proof = (uid, m) => [uid, m.v, m.rev, m.count, m.iv, m.salt, m.rsalt, m.riv, m.rct];
export async function packageBackup(uid, rev, env, key, recovery) {
  const {memKiB, iters, lanes, salt} = env.kdf;
  if (memKiB !== 65536 || iters !== 3 || lanes !== 4 || env.z !== 1 || env.hush !== 1) fail('format');
  const ct = unb64(env.ct);
  if (ct.length > partSize * maxParts) fail('too_large');
  const parts = [];
  for (let i = 0; i < ct.length; i += partSize) parts.push(b64(ct.subarray(i, i + partSize)));
  const {rsalt, riv, rct} = recovery;
  const meta = {v:1, rev, count:parts.length, iv:env.iv, salt, rsalt, riv, rct};
  const seal = await encryptJSON(key, proof(uid,meta));
  return {meta:{...meta, siv:seal.iv, sct:seal.ct}, parts};
}
export async function openBackup(uid, meta, parts, key) {
  if (meta.v !== 1 || meta.count !== parts.length || !parts.length || parts.length > maxParts) fail('format');
  const bound = await decryptJSON(key, {iv:meta.siv,ct:meta.sct});
  if (JSON.stringify(bound) !== JSON.stringify(proof(uid,meta))) fail('integrity');
  // All but the last chunk are divisible by three, so Base64 joins without padding.
  const env = makeEnvelope({}, unb64(meta.salt), {iv:meta.iv, ct:parts.join(''), z:1});
  const vault = await decryptJSON(key, env);
  if (!Array.isArray(vault?.items) || !Array.isArray(vault.folders)) fail('format');
  return {env, vault};
}
export function checkRevision(last, head) {
  if (!last) return;
  if (!head) fail('gone');
  if (last.moved && head.rev === last.rev && head.iv === last.iv) return; // the same copy, written again in the new project
  if (head.rev < last.rev || (head.rev === last.rev && head.time !== last.time)) fail('rollback');
}

// A three-way merge preserves both sides of a collision. Archived copies never autofill.
export function reconcile(base, local, remote) {
  const out = { ...remote, tombstones: {...remote.tombstones, ...local.tombstones} };
  let conflicts = 0;
  for (const field of ['items','folders']) {
    const [b,l,r] = [base,local,remote].map(v => new Map(v[field].map(x => [x.id,x])));
    const result = [];
    for (const id of new Set([...b.keys(),...l.keys(),...r.keys()])) {
      const was = b.get(id), a = l.get(id), z = r.get(id);
      const eq = (a,b) => JSON.stringify(a) === JSON.stringify(b);
      let item;
      if (eq(a,z) || eq(z,was)) item = a;
      else if (eq(a,was)) item = z;
      else {
        item = a && z ? z : undefined;
        const other = a || z;
        const stamp = new Date().toISOString();
        const copy = {...other, id:crypto.randomUUID(), name:other.name+' (conflicto)', revisionDate:stamp};
        if (field === 'items') { copy.archivedDate = stamp; copy.deletedDate = null; }
        result.push(copy); conflicts++;
      }
      if (item) { result.push(item); delete out.tombstones[id]; }
    }
    out[field] = result;
  }
  return {vault:out, conflicts};
}
