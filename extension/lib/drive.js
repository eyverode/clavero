// The copy in the hidden folder that Google Drive keeps for each app, in the account of each person. Same shape as remote.js.
// Drive has no conditional writes, so every revision is a new file. If two devices write the same revision, the first file wins
// and the other device takes its own back, reads and merges.
import { maxParts } from './backup.js';

const API = 'https://www.googleapis.com/';
const numbers = ['v','rev','count'], blobs = ['iv','salt','rsalt','riv','rct','siv','sct'];
const fail = s => { throw Error(s); };

// token(renew) gives an access token; renew asks for another one.
export function drive(token, transport = fetch) {
  let drift = 0;
  async function request(path, init = {}) {
    const go = async renew => transport(API + path, { ...init, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(30000),
      headers: { ...init.headers, Authorization: 'Bearer ' + await token(renew) } });
    const start = Date.now();
    let r = await go(false);
    const date = Date.parse(r.headers.get('Date'));
    if (date) drift = Math.round((date - (start + Date.now()) / 2) / 1000);
    if (r.status === 401) r = await go(true);
    if (r.ok) return r;
    const reason = (await r.json().catch(() => null))?.error?.errors?.[0]?.reason || '';
    if (r.status === 404) fail('conflict'); // another device replaced it meanwhile
    if (reason === 'storageQuotaExceeded') fail('full');
    if (r.status === 429 || /limitExceeded/i.test(reason)) fail('quota');
    fail(r.status === 401 || r.status === 403 ? 'auth' : 'offline');
  }
  // Newest revision first; within one revision, the first created.
  async function list() {
    const q = new URLSearchParams({ spaces: 'appDataFolder', fields: 'files(id,name,createdTime)', pageSize: '100', orderBy: 'createdTime desc' });
    return (await (await request('drive/v3/files?' + q)).json()).files
      .map(f => ({ ...f, rev: Number(/^clavero-(\d+)\.json$/.exec(f.name)?.[1]) })).filter(f => f.rev)
      .sort((a, b) => b.rev - a.rev || Date.parse(a.createdTime) - Date.parse(b.createdTime) || (a.id < b.id ? -1 : 1));
  }
  const read = async (id, headers) => (await request('drive/v3/files/' + encodeURIComponent(id) + '?alt=media', { headers })).text();
  const remove = id => request('drive/v3/files/' + encodeURIComponent(id), { method: 'DELETE' }).catch(e => { if (e.message !== 'conflict') throw e; });
  return {
    async who() {
      const { user } = await (await request('drive/v3/about?fields=user(permissionId,emailAddress)')).json();
      if (!user?.permissionId) fail('auth');
      return { uid: 'drive:' + user.permissionId, email: user.emailAddress };
    },
    async head() {
      const [f] = await list();
      if (!f) return null;
      let m;
      try { m = JSON.parse((await read(f.id, { Range: 'bytes=0-4095' })).split('\n', 1)[0]); } catch (e) { if (e instanceof SyntaxError) fail('format'); throw e; }
      if (m.v !== 1 || m.rev !== f.rev || !Number.isInteger(m.count) || m.count < 1 || m.count > maxParts || blobs.some(k => typeof m[k] !== 'string' || !m[k])) fail('format');
      return { ...Object.fromEntries([...numbers, ...blobs].map(k => [k, m[k]])), time: f.createdTime, file: f.id, drift };
    },
    async parts(head) { return (await read(head.file)).split('\n').slice(1); },
    async write(previous, { meta, parts }) {
      if (meta.rev !== (previous?.rev || 0) + 1 || parts.length !== meta.count) fail('conflict');
      const text = [JSON.stringify(meta), ...parts].join('\n'), edge = 'clavero' + crypto.randomUUID();
      if (text.length > 5e6) fail('too_large'); // shortcut: one request holds 5 MB, some 20.000 accounts; use a resumable upload beyond that
      const mine = await (await request('upload/drive/v3/files?uploadType=multipart&fields=id,createdTime', {
        method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + edge },
        body: `--${edge}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: `clavero-${meta.rev}.json`, parents: ['appDataFolder'] })}\r\n--${edge}\r\nContent-Type: text/plain\r\n\r\n${text}\r\n--${edge}--`,
      })).json();
      const all = await list(), place = all.findIndex(f => f.id === mine.id);
      if (all.some((f, i) => f.id !== mine.id && (f.rev > meta.rev || f.rev === meta.rev && (place < 0 || i < place)))) {
        await remove(mine.id);
        fail('conflict');
      }
      // The revision before stays, in case this one is ever damaged.
      await Promise.all(all.filter(f => f.rev < meta.rev - 1).map(f => remove(f.id))).catch(() => {});
      return { ...meta, time: mine.createdTime, file: mine.id, drift };
    },
    async erase() { for (const f of (await list()).reverse()) await remove(f.id); },
  };
}
