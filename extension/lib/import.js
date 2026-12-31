import { unb64, argon2id } from './crypto.js';

const enc = new TextEncoder(), dec = new TextDecoder();
const fail = m => { throw new Error(m); };

export function parseCSV(text) {
  const rows = [];
  let row = [], field = '', i = 0;
  const n = text.length, sep = /[,\r\n]/g;
  if (text.charCodeAt(0) === 0xfeff) i = 1;
  while (i < n) {
    if (text[i] === '"' && !field) {
      i++;
      for (;;) {
        const q = text.indexOf('"', i);
        if (q < 0) { field += text.slice(i); i = n; break; }
        field += text.slice(i, q);
        i = q + 1;
        if (text[i] !== '"') break;
        field += '"'; i++;
      }
    }
    sep.lastIndex = i;
    const m = sep.exec(text), end = m ? m.index : n;
    field += text.slice(i, end);
    i = end + 1;
    if (m && m[0] === ',') { row.push(field); field = ''; if (i === n) { row.push(''); rows.push(row); row = []; } continue; }
    if (m && m[0] === '\r' && text[i] === '\n') i++;
    row.push(field); field = '';
    if (row.length > 1 || row[0] !== '') rows.push(row);
    row = [];
  }
  if (row.length) { row.push(field); rows.push(row); }
  return rows;
}

// Bitwarden password-protected keys: PBKDF2/Argon2id master, then HKDF-Expand only.
export async function bitwardenRaw(password, salt, kdfType, iterations, memMiB, parallelism) {
  let master;
  if (kdfType === 1) {
    const s = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(salt)));
    master = await argon2id(enc.encode(password), s, { memKiB: memMiB * 1024, iters: iterations, lanes: parallelism, len: 32 });
  } else if (kdfType === 0) {
    const k = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    master = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations }, k, 256));
  } else fail('unknown_format');
  const hmac = { name: 'HMAC', hash: 'SHA-256' };
  const prk = await crypto.subtle.importKey('raw', master, hmac, false, ['sign']);
  const expand = async info => new Uint8Array(await crypto.subtle.sign('HMAC', prk, enc.encode(info + '\x01')));
  return new Uint8Array([...await expand('enc'), ...await expand('mac')]);
}
export const bitwardenKeys = async raw => ({
  enc: await crypto.subtle.importKey('raw', raw.slice(0, 32), 'AES-CBC', false, ['encrypt', 'decrypt']),
  mac: await crypto.subtle.importKey('raw', raw.slice(32), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']),
});
// The vault inside a password-protected export, as text. A wrong key fails before anything is read.
export async function openSealed(data, raw) {
  const keys = await bitwardenKeys(raw);
  await decString(keys, data.encKeyValidation_DO_NOT_EDIT);
  return decString(keys, data.data);
}
export const rawFor = (data, password) => bitwardenRaw(password, data.salt, data.kdfType, data.kdfIterations, data.kdfMemory, data.kdfParallelism);

async function decString(keys, s) {
  const m = /^2\.([^|]+)\|([^|]+)\|([^|]+)$/.exec(s || '');
  if (!m) fail('unknown_format');
  const [iv, ct, mac] = m.slice(1).map(unb64);
  const data = new Uint8Array(iv.length + ct.length);
  data.set(iv); data.set(ct, iv.length);
  if (!await crypto.subtle.verify('HMAC', keys.mac, mac, data)) fail('bad_password');
  return dec.decode(await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, keys.enc, ct));
}

const iso = (v, unit = 1) => {
  if (v == null || v === '') return null;
  const n = Number(v);
  const d = new Date(Number.isFinite(n) ? n * unit : v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
};

function fill(item, now) {
  item.id ||= crypto.randomUUID();
  item.creationDate ||= item.revisionDate || now;
  item.revisionDate ||= item.creationDate;
  return item;
}

function fromBitwarden(data, format) {
  const now = new Date().toISOString();
  if (!Array.isArray(data.items)) fail('unknown_format');
  return { folders: data.folders || [], items: data.items.map(i => fill(i, now)), format };
}

// ---- generic rows (CSV and JSON by header) ----
function detect(h) {
  const has = (...k) => k.every(x => h.has(x));
  if (h.has('login_uri') || h.has('login_password')) return 'bitwarden_csv';
  if (has('url', 'password') && (h.has('grouping') || h.has('extra'))) return 'lastpass';
  if (has('createtime', 'vault')) return 'proton';
  if (has('username2', 'password')) return 'dashlane';
  if (has('url', 'password') && (h.has('formactionorigin') || h.has('httprealm'))) return 'firefox';
  if (has('login name', 'password') || has('group', 'title', 'password')) return 'keepass';
  if (has('title', 'password') && (h.has('favorite') || h.has('archived') || h.has('tags') || h.has('website'))) return '1password';
  if (has('title', 'url', 'otpauth')) return 'safari';
  if (has('name', 'url', 'username', 'password')) return 'chrome';
  if (has('title', 'password') || has('url', 'username', 'password')) return 'generic';
  fail('unknown_format');
}

const truthy = v => /^(1|true|yes|y)$/i.test(String(v ?? '').trim());
const hostOf = u => { try { return new URL(u.includes('://') ? u : 'https://' + u).hostname || u; } catch { return u; } };

function fromRows(rows) {
  const format = detect(new Set(Object.keys(rows[0])));
  const folders = [], byName = new Map(), now = new Date().toISOString();
  const folder = name => {
    if (!name) return null;
    let f = byName.get(name);
    if (!f) { f = { id: crypto.randomUUID(), name }; byName.set(name, f); folders.push(f); }
    return f.id;
  };
  const items = rows.map(r => {
    const get = (...keys) => { for (const k of keys) if (r[k] != null && r[k] !== '') return String(r[k]); return null; };
    const lp = format === 'lastpass';
    let url = get('login_uri', 'url', 'web site', 'website');
    let note = get('notes', 'note', 'comments', 'extra');
    const isNote = (lp && url === 'http://sn') || /^(note|securenote)$/i.test(r.type || '');
    let username = get('login_username', 'username', 'login name', 'user name');
    const email = get('email');
    const fields = [];
    const custom = (name, value, type = 0) => { if (value) fields.push({ name, value, type, linkedId: null }); };
    if (format === 'proton') {
      if (!username) username = email; else if (email !== username) custom('email', email);
    }
    if (format === 'dashlane') { custom('username2', get('username2')); custom('username3', get('username3')); }
    if (format === 'bitwarden_csv') {
      for (const line of (r.fields || '').split(/\r?\n/)) {
        const at = line.lastIndexOf(': ');
        if (at >= 0) custom(line.slice(0, at), line.slice(at + 2));
        else if (line && fields.length) fields[fields.length - 1].value += '\n' + line;
      }
    }
    const unit = format === 'proton' ? 1000 : 1;
    const changed = format === 'firefox' ? iso(r.timepasswordchanged) : null;
    const created = iso(get('timecreated', 'createtime', 'created', 'creationdate'), unit);
    const revised = changed || iso(get('modifytime', 'last modified', 'revisiondate'), unit);
    const item = {
      id: (format === 'firefox' ? null : get('id')) || null, organizationId: null,
      folderId: folder(format === 'proton' ? get('vault') : get('folder', 'grouping', 'group', 'category')),
      type: isNote ? 2 : 1, reprompt: truthy(r.reprompt) ? 1 : 0,
      name: get('name', 'title', 'account') || (url ? hostOf(url) : 'Sin nombre'),
      notes: note, favorite: truthy(get('favorite', 'fav')), fields, collectionIds: null, passwordHistory: [],
      creationDate: created, revisionDate: revised, deletedDate: null,
      archivedDate: iso(get('archiveddate')) || (format === '1password' && truthy(r.archived) ? now : null),
    };
    if (isNote) item.secureNote = { type: 0 };
    else {
      let uris = url ? [url] : [];
      if (format === 'bitwarden_csv' && url) uris = url.split(/,(?=\s*[a-z][a-z0-9+.-]*:\/\/|[^,/\s]+\.[a-z]{2,})/i).map(s => s.trim()).filter(Boolean);
      item.login = {
        uris: uris.map(uri => ({ uri, match: null })), username, password: get('login_password', 'password'),
        totp: get('login_totp', 'totp', 'otpauth', 'otpsecret', 'otpurl'), fido2Credentials: [], passwordRevisionDate: changed,
      };
    }
    return fill(item, now);
  });
  return { folders, items, format };
}

const lower = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k.trim().toLowerCase(), v]));

function fromProtonJson(data) {
  const rows = Object.values(data.vaults).flatMap(v => (v.items || []).map(it => {
    const d = it.data || {}, c = d.content || {}, m = d.metadata || {};
    return {
      type: d.type, name: m.name, note: m.note, url: (c.urls || []).join(' '), email: c.itemEmail,
      username: c.itemUsername || c.username, password: c.password, totp: c.totpUri,
      createtime: it.createTime, modifytime: it.modifyTime, vault: v.name,
    };
  }));
  return rows.length ? { ...fromRows(rows), format: 'proton' } : { folders: [], items: [], format: 'proton' };
}

export async function parseImport(text, { password, filename } = {}) {
  text = String(text).replace(/^\uFEFF/, '');
  if (/^\s*[[{]/.test(text)) {
    let data;
    try { data = JSON.parse(text); } catch { fail('unknown_format'); }
    if (data.encrypted === true) {
      if (!data.passwordProtected) fail('account_restricted');
      if (!password) fail('need_password');
      return fromBitwarden(JSON.parse(await openSealed(data, await rawFor(data, password))), 'bitwarden_encrypted_json');
    }
    if (Array.isArray(data.items)) return fromBitwarden(data, 'bitwarden_json');
    if (data.vaults) return fromProtonJson(data);
    if (Array.isArray(data) && data.length) return fromRows(data.map(lower));
    fail('unknown_format');
  }
  const [head, ...body] = parseCSV(text);
  if (!head || head.length < 2) fail('unknown_format');
  const keys = head.map(k => k.trim().toLowerCase());
  detect(new Set(keys));
  if (!body.length) return { folders: [], items: [], format: detect(new Set(keys)) };
  return fromRows(body.map(cells => {
    const o = {};
    for (let i = 0; i < keys.length; i++) o[keys[i]] = cells[i] ?? '';
    return o;
  }));
}
