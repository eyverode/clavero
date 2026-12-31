// URI matching (Bitwarden semantics) and default-login selection.
import { registrableDomain } from './psl.js';

const cache = new Map(); // uri string -> parsed | null
const LOCAL = /^(localhost|\[.*\]|\d{1,3}(\.\d{1,3}){3})$/;

export function clearCache() { cache.clear(); }

export function parseUri(uri) {
  let p = cache.get(uri);
  if (p !== undefined) return p;
  p = null;
  const s = String(uri || '').trim();
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(s);
  if (s) {
    try {
      const u = new URL(hasScheme ? s : 'https://' + s);
      if (u.protocol === 'https:' || u.protocol === 'http:') {
        let domain;
        p = {
          get domain() { return domain ??= registrableDomain(u.hostname); },
          host: u.host, hostname: u.hostname, href: u.href,
          // Never hand an https entry to an http page. Bare LAN/localhost entries stay usable.
          httpsOnly: u.protocol === 'https:' && (hasScheme || !LOCAL.test(u.hostname)),
        };
      }
    } catch { /* not a URL */ }
  }
  cache.set(uri, p);
  return p;
}

let lastPage = ['', null];
function parsePage(url) {
  if (lastPage[0] !== url) lastPage = [url, parseUri(url)];
  if (lastPage[1]) cache.delete(url); // page URLs are not vault entries
  return lastPage[1];
}

// URL() leaves these as they are, apart from the case. Anything else (%, spaces, non-ASCII) must be parsed.
const PLAIN = /^[\x21-\x24\x26-\x7e]+$/;

export function matchesUri(entry, pageUrl, defaultMatch = 0) {
  const uri = entry?.uri;
  if (!uri || !/^https?:\/\//i.test(pageUrl)) return false;
  const type = entry.match ?? defaultMatch;
  if (type === 5) return false;
  const page = parsePage(pageUrl);
  if (!page) return false;
  const insecure = /^http:/i.test(pageUrl);
  if (type === 4) {
    if (insecure && /^\^?https:/i.test(uri)) return false;
    try { return new RegExp(uri, 'i').test(page.href); } catch { return false; }
  }
  // Most entries are other sites: skip parsing when the text does not even contain the page's domain.
  if (!LOCAL.test(page.hostname) && PLAIN.test(uri) && !uri.toLowerCase().includes(page.domain)) return false;
  const u = parseUri(uri);
  if (!u || (insecure && u.httpsOnly)) return false;
  switch (type) {
    case 1: return u.host === page.host;
    case 2: return page.href.startsWith(u.href); // href is normalized, so the host is always closed by "/"
    case 3: return page.href === u.href;
    default: return u.domain === page.domain;
  }
}

export const userOf = item => item?.login?.username || item?.identity?.email || item?.identity?.username || '';

function prefixRank(item, prefixes) {
  const user = userOf(item).toLowerCase();
  const i = prefixes.findIndex(p => p && user.startsWith(String(p).toLowerCase()));
  return i < 0 ? prefixes.length : i;
}

const collator = new Intl.Collator(undefined, { sensitivity: 'base' });

export function matchLogins(items, pageUrl, settings = {}, lastUsed = settings.lastUsed || {}) {
  const def = settings.defaultMatch ?? 0;
  const prefixes = settings.defaultUsers || [];
  return items
    .filter(i => i.type === 1 && !i.deletedDate && !i.archivedDate && i.login?.uris?.some(u => matchesUri(u, pageUrl, def)))
    .map(i => [prefixRank(i, prefixes), lastUsed[i.id] || 0, i])
    .sort((a, b) => a[0] - b[0] || b[1] - a[1] || collator.compare(a[2].name || '', b[2].name || ''))
    .map(x => x[2]);
}

// First entry whose name starts with the earliest priority prefix. namesOf(entry) lists its user names.
export function pickPriority(list, prefixes, namesOf) {
  for (const p of prefixes || []) {
    if (!p) continue;
    const prefix = String(p).toLowerCase();
    const found = list.find(x => namesOf(x).some(n => String(n || '').toLowerCase().startsWith(prefix)));
    if (found) return found;
  }
  return null;
}

// The login a new passkey belongs to: `names` is who the page says is signed in. sure = the page named it.
export function pickAccount(items, names, lastUsed = {}) {
  const low = v => String(v || '').trim().toLowerCase(), local = v => low(v).split('@')[0], mail = v => low(v).includes('@');
  const said = names.map(low).filter(Boolean);
  const same = items.find(i => said.includes(low(userOf(i))))
    || items.find(i => userOf(i) && said.some(n => mail(n) !== mail(userOf(i)) && local(n) === local(userOf(i))));
  if (same) return { item: same, sure: true };
  // Another address is another account: only a name that cannot be compared leaves room for the last one used.
  const rest = items.filter(i => !(mail(userOf(i)) && said.some(mail)) && lastUsed[i.id]);
  const item = rest.sort((a, b) => lastUsed[b.id] - lastUsed[a.id])[0];
  return item ? { item, sure: false } : null;
}

// Cards and identities whose `field` starts with what the user typed; exact = a card number typed in full.
export function matchTyped(items, kind, field, query) {
  const card = kind === 'card' && field === 'number';
  const clean = s => card ? String(s || '').replace(/\D/g, '') : String(s || '').trim().toLowerCase();
  const valueOf = i => {
    if (kind === 'card') return card ? i.card?.number : field === 'name' ? i.card?.cardholderName : '';
    const id = i.identity || {};
    return field === 'fullName' ? [id.firstName, id.middleName, id.lastName].filter(Boolean).join(' ') : id[field];
  };
  const q = clean(query);
  const found = q ? items.filter(i => clean(valueOf(i)).startsWith(q)) : [];
  return { found, exact: card && q.length >= 12 ? found.find(i => clean(valueOf(i)) === q) || null : null };
}

export function pickDefault(matches, settings = {}, lastUsed = {}) {
  const first = pickPriority(matches, settings.defaultUsers, i => [userOf(i)]);
  if (first) return first;
  if (matches.length === 1) return matches[0];
  let best = null;
  for (const i of matches) if (lastUsed[i.id] && (!best || lastUsed[i.id] > lastUsed[best.id])) best = i;
  return best;
}

// E-mail for a field that demands one: the preferred name, else a vault address starting with it, else the most used.
export function pickEmail(items, preferred = '') {
  const isMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (isMail(preferred)) return preferred;
  const count = new Map();
  for (const i of items) { const u = userOf(i); if (!i.deletedDate && isMail(u)) count.set(u, (count.get(u) || 0) + 1); }
  const mails = [...count].sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const p = preferred.toLowerCase();
  return (p && mails.find(m => m.toLowerCase().startsWith(p))) || mails[0] || '';
}

// Sign-up: the first priority user without an account on this site, as {username, email}. null when all of them have one.
// An account belongs to the longest priority prefix it starts with; a bare name also belongs to the address it begins.
export function pickSignup(items, found, users, wantsEmail) {
  const list = (users || []).map(u => String(u).trim()).filter(Boolean);
  const names = found.map(i => userOf(i).toLowerCase());
  const owner = name => list.filter(u => name.startsWith(u.toLowerCase())).sort((a, b) => b.length - a.length)[0]
    ?? list.find(u => !name.includes('@') && u.toLowerCase().split('@')[0] === name);
  const taken = new Set(names.filter(Boolean).map(owner));
  for (const u of list) {
    if (taken.has(u)) continue;
    const email = pickEmail(items, u);
    const own = email.toLowerCase().startsWith(u.toLowerCase()) && !names.includes(email.toLowerCase());
    if (own || !wantsEmail) return { username: wantsEmail ? email : u, email: own ? email : '' };
  }
  if (found.length) return null;
  const email = pickEmail(items, list[0] || '');
  return { username: wantsEmail ? email : list[0] || '', email };
}
