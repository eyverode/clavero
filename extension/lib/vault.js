// Pure vault operations.
import { strength } from './generate.js';
import { parseUri, userOf } from './match.js';
import { expiry } from './card.js';

const now = () => new Date().toISOString();
const time = d => Date.parse(d) || 0;

export function emptyVault() { return { folders: [], items: [] }; }

export function upsertItem(vault, item) {
  const at = item.id ? vault.items.findIndex(i => i.id === item.id) : -1;
  const old = at < 0 ? null : vault.items[at];
  const stamp = now();
  const next = {
    organizationId: null, folderId: null, reprompt: 0, notes: null, favorite: false, fields: [],
    collectionIds: null, passwordHistory: [], deletedDate: null, archivedDate: null,
    ...old, ...item,
    id: item.id || crypto.randomUUID(),
    creationDate: old?.creationDate || item.creationDate || stamp,
    revisionDate: stamp,
  };
  if (next.type === 1) {
    next.login = { uris: [], username: null, password: null, totp: null, fido2Credentials: [], ...old?.login, ...item.login };
    const was = old?.login?.password;
    if (was && was !== next.login.password) {
      next.passwordHistory = [{ lastUsedDate: stamp, password: was }, ...(old.passwordHistory || [])].slice(0, 5);
      next.login.passwordRevisionDate = stamp;
    }
  }
  if (old) vault.items[at] = next; else vault.items.push(next);
  if (vault.tombstones) delete vault.tombstones[next.id];
  return next;
}

export function removeItem(vault, id, permanent) {
  const at = vault.items.findIndex(i => i.id === id);
  if (at < 0) throw new Error('not_found');
  if (permanent) {
    vault.items.splice(at, 1);
    (vault.tombstones ||= {})[id] = now();
  } else {
    vault.items[at] = { ...vault.items[at], deletedDate: now(), revisionDate: now() };
  }
}

export function restoreItem(vault, id) {
  const at = vault.items.findIndex(i => i.id === id);
  if (at < 0) throw new Error('not_found');
  vault.items[at] = { ...vault.items[at], deletedDate: null, revisionDate: now() };
}

const hostOf = item => {
  for (const u of item.login?.uris || []) {
    const p = parseUri(u.uri);
    if (p) return p.hostname;
  }
  return '';
};

function key(item) {
  if (item.type === 1) {
    const host = hostOf(item);
    const user = (item.login?.username || '').toLowerCase();
    if (host) return `l\n${host}\n${user}`;
    return `l\n\n${user}\n${item.name}`;
  }
  return `${item.type}\n${item.name}`;
}

const content = i => JSON.stringify([i.type, i.name, i.notes || null, !!i.favorite, i.reprompt || 0, i.fields?.length ? i.fields : null,
  i.login ? [i.login.username || null, i.login.password || null, i.login.totp || null, (i.login.uris || []).map(u => [u.uri, u.match ?? null])] : null,
  i.card || null, i.identity || null, i.sshKey || null, i.deletedDate || null, i.archivedDate || null]);

export function mergeImport(vault, parsed) {
  // Folders are matched by name.
  const byName = new Map(vault.folders.map(f => [f.name, f.id]));
  const ids = new Set(vault.folders.map(f => f.id));
  const folderMap = new Map();
  for (const f of parsed.folders || []) {
    if (time(vault.tombstones?.[f.id]) > time(f.revisionDate)) continue; // deleted here
    let id = ids.has(f.id) ? f.id : byName.get(f.name); // the same folder may have been renamed here
    if (!id) {
      id = f.id && !ids.has(f.id) ? f.id : crypto.randomUUID();
      vault.folders.push({ ...f, id });
      byName.set(f.name, id);
      ids.add(id);
    }
    folderMap.set(f.id, id);
  }

  // Only items that existed before this import can be matched, each at most once.
  const byId = new Map(), byKey = new Map();
  vault.items.forEach((item, index) => {
    byId.set(item.id, index);
    const k = key(item);
    const list = byKey.get(k);
    if (list) list.push(index); else byKey.set(k, [index]);
  });
  const claimed = new Set();
  const incoming = parsed.items || [];
  const target = incoming.map(item => {
    const i = byId.get(item.id);
    if (i === undefined || claimed.has(i)) return -1;
    claimed.add(i);
    return i;
  });
  incoming.forEach((item, n) => {
    if (target[n] >= 0) return;
    const list = byKey.get(key(item));
    if (!list) return;
    const free = list.filter(i => !claimed.has(i));
    if (!free.length) return;
    const same = free.length > 1 ? free.find(i => vault.items[i].login?.password === item.login?.password) : undefined;
    target[n] = same ?? free[0];
    claimed.add(target[n]);
  });

  let added = 0, updated = 0;
  incoming.forEach((item, n) => {
    const folderId = folderMap.get(item.folderId) ?? null;
    if (target[n] < 0) {
      const id = item.id && !byId.has(item.id) ? item.id : crypto.randomUUID();
      const next = { ...item, id, folderId };
      if (vault.tombstones?.[id]) { delete vault.tombstones[id]; next.revisionDate = now(); }
      vault.items.push(next);
      byId.set(id, vault.items.length - 1);
      added++;
      return;
    }
    const old = vault.items[target[n]];
    if (time(item.revisionDate) <= time(old.revisionDate) || content(item) === content(old)) return;
    const next = { ...old, ...item, id: old.id, folderId: folderId ?? old.folderId, creationDate: old.creationDate };
    if (old.login) {
      const keys = new Map((old.login.fido2Credentials || []).map(c => [c.credentialId, c]));
      for (const c of item.login?.fido2Credentials || []) keys.set(c.credentialId, c);
      next.login = { ...old.login, ...item.login, fido2Credentials: [...keys.values()] };
      const was = old.login.password;
      if (was && was !== next.login.password) {
        const history = [{ lastUsedDate: now(), password: was }, ...(item.passwordHistory || []), ...(old.passwordHistory || [])];
        next.passwordHistory = [...new Map(history.map(h => [h.password, h])).values()].slice(0, 5);
      }
    }
    vault.items[target[n]] = next;
    updated++;
  });
  return { added, updated };
}

// Two-way merge of Clavero vaults (.hush sync): by id, newest revision wins, tombstones are permanent.
export function mergeVaults(local, remote) {
  const tombstones = { ...local.tombstones };
  for (const [id, d] of Object.entries(remote.tombstones || {})) if (!tombstones[id] || time(d) > time(tombstones[id])) tombstones[id] = d;
  const dead = x => tombstones[x.id] && time(tombstones[x.id]) >= time(x.revisionDate);

  const union = (a, b) => {
    const map = new Map(a.map(x => [x.id, x]));
    for (const r of b) {
      const l = map.get(r.id);
      if (!l || time(r.revisionDate) > time(l.revisionDate)) map.set(r.id, r);
    }
    return [...map.values()].filter(x => !dead(x));
  };
  const items = union(local.items, remote.items || []);
  const folders = union(local.folders, remote.folders || []);

  const diff = (before, after) => {
    const map = new Map(before.map(x => [x.id, x]));
    let added = 0, updated = 0, kept = 0;
    for (const x of after) {
      const o = map.get(x.id);
      if (!o) added++;
      else { kept++; if (o !== x && (time(o.revisionDate) !== time(x.revisionDate) || o.name !== x.name)) updated++; }
    }
    return { added, updated, removed: before.length - kept };
  };
  const any = d => d.added || d.updated || d.removed;
  const li = diff(local.items, items);
  const changedLocal = !!(any(li) || any(diff(local.folders, folders)));
  const changedRemote = !!(any(diff(remote.items || [], items)) || any(diff(remote.folders || [], folders)) ||
    Object.keys(tombstones).length !== Object.keys(remote.tombstones || {}).length);
  return { vault: { ...local, folders, items, tombstones }, added: li.added, updated: li.updated, changedLocal, changedRemote };
}

// Items are never edited in place, only replaced, so what is computed from one stays valid.
const summaries = new WeakMap();
export function summarize(item) {
  let s = summaries.get(item);
  if (!s) summaries.set(item, s = summaryOf(item));
  return s;
}

function summaryOf(item) {
  const username = userOf(item);
  const card = item.card;
  const digits = String(card?.number || '').replace(/\D/g, '');
  const subtitle = card ? (digits ? `${card.brand || 'Tarjeta'} *${digits.slice(-4)}` : card.brand || '') : username;
  return {
    id: item.id, type: item.type, name: item.name || '', username, subtitle,
    uri: item.login?.uris?.[0]?.uri || '', host: hostOf(item),
    favorite: !!item.favorite, folderId: item.folderId ?? null, reprompt: item.reprompt || 0,
    hasNumber: !!digits, hasCode: !!card?.code, exp: expiry(card),
    hasTotp: !!item.login?.totp, hasPasskey: !!item.login?.fido2Credentials?.length, hasPassword: !!item.login?.password,
    deleted: !!item.deletedDate, archived: !!item.archivedDate, revisionDate: item.revisionDate,
  };
}

export function report(vault) {
  const weak = [], http = [], seen = new Map();
  for (const i of vault.items) {
    if (i.type !== 1 || i.deletedDate || i.archivedDate) continue;
    const pw = i.login?.password;
    if (pw) {
      if (strength(pw) <= 2) weak.push(i.id);
      const list = seen.get(pw);
      if (list) list.push(i.id); else seen.set(pw, [i.id]);
    }
    if (i.login?.uris?.some(u => /^http:\/\//i.test(u.uri || ''))) http.push(i.id);
  }
  return { weak, reused: [...seen.values()].filter(l => l.length > 1), http };
}
