import { fullIdentity, typedValues } from '../lib/identity.js';
import { enrollment } from '../bg/enroll.js';
import { strong } from '../lib/backup.js';
import { installCloud } from '../cloud/sync.js';
// Clavero service worker: the only place that holds the key and the decrypted vault.
import { b64, unb64, b64url, unb64url, deriveKey, encryptJSON, decryptJSON, makeEnvelope } from '../lib/crypto.js';
import { totp, parseOtp } from '../lib/totp.js';
import { generate, strength } from '../lib/generate.js';
import { parseImport, bitwardenRaw, rawFor, openSealed } from '../lib/import.js';
import { exportVault, seal, ROUNDS } from '../lib/export.js';
import { emptyVault, upsertItem, removeItem, restoreItem, mergeImport, mergeVaults, summarize, report } from '../lib/vault.js';
import { matchLogins, matchTyped, pickDefault, pickPriority, pickAccount, pickEmail, pickSignup, parseUri, clearCache } from '../lib/match.js';
import { registrableDomain } from '../lib/psl.js';
import { validRpId, createCredential, getAssertion } from '../lib/passkey.js';
import { native, stat, readFile, writeFile, DOWNLOAD, saveDownload, downloadThere, FOLDER, saveFolder, folderThere, folderOpen, keepFolder } from '../lib/source.js';

const { local, session } = chrome.storage;
const KDF = { memKiB: 65536, iters: 3, lanes: 4 };
const DEFAULTS = {
  sourcePath: '', sourceEncrypt: true, offerCodes: true, defaultUsers: [], quickSignup: true, autofillOnLoad: true, inlineMenu: true, savePrompt: true, passkeys: true, passkeyNow: true,
  defaultMatch: 0, lockMinutes: 15, lockOnIdle: true, lockOnRestart: true, clipboardSeconds: 30,
  blockedDomains: [], theme: 'auto', sounds: true,
  generator: { type: 'password', length: 20, upper: true, lower: true, digits: true, symbols: true, avoidAmbiguous: true, minDigits: 1, minSymbols: 1 },
};
const PENDING_MS = 120000;
const fail = code => { throw new Error(code); };

// Content scripts must never read the envelope, the key or pending saves.
local.setAccessLevel?.({ accessLevel: 'TRUSTED_CONTEXTS' })?.catch(() => {});
session.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' }).catch(() => {});

// ---------- state ----------
let mem = null;      // {key, vault, kdf}
let loading = null;
let epoch = 0;       // bumps on lock so an in-flight load cannot repopulate the cache
let tail = Promise.resolve();
const queue = fn => { const run = tail.then(fn); tail = run.catch(() => {}); return run; };

// This worker is the only writer of these two, so memory is always right.
const cached = name => {
  let value;
  return {
    get: () => value ||= local.get(name).then(r => r[name] || {}).catch(e => { value = undefined; throw e; }),
    async set(v) { await local.set({ [name]: v }); value = Promise.resolve(v); },
    clear() { value = undefined; },
  };
};
const settingsStore = cached('settings'), usedStore = cached('lastUsed');
const getSettings = async () => ({ ...DEFAULTS, ...await settingsStore.get() });
const getEnvelope = async () => (await local.get('vault')).vault;
const getLastUsed = usedStore.get;

function load() {
  if (mem) return Promise.resolve(mem);
  return loading ||= (async () => {
    const at = epoch;
    let { key } = await session.get('key');
    if (!key && !(await getSettings()).lockOnRestart) {
      key = (await local.get('persistKey')).persistKey;
      if (key) {
        await session.set({ key, lastActive: Date.now() });
        armPin(unb64(key)).catch(() => {});
      }
    }
    const env = await getEnvelope();
    if (!key || !env) return null;
    const bytes = unb64(key);
    const vault = await decryptJSON(bytes, env);
    if (at !== epoch) return null;
    return mem = { key: bytes, vault, kdf: env.kdf };
  })().finally(() => { loading = null; });
}

// Call only inside the queue.
async function lockNow() {
  qr.clear();
  epoch++;
  mem = null;
  await cloud.stop();
  clearCache();
  await session.remove(['recoveryChallenge','linkRequest','key', 'lastActive', 'pendingSaves', 'genHistory']);
  await local.remove('persistKey');
  chrome.runtime.sendMessage({ type: 'hush.locked' }).catch(() => {});
  broadcastLock(true);
}
const lock = () => queue(lockNow);

async function expired(settings) {
  const { lastActive } = await session.get('lastActive');
  return settings.lockMinutes > 0 && lastActive && Date.now() - lastActive > settings.lockMinutes * 60000;
}

async function current() {
  if (await expired(await getSettings())) await lock();
  return load();
}
const unlocked = async () => (await current()) || fail('locked');
const touch = () => session.set({ lastActive: Date.now() });

async function broadcastLock(locked) {
  for (const tab of await chrome.tabs.query({})) {
    chrome.tabs.sendMessage(tab.id, { type: 'cs.lockState', locked }).catch(() => {});
  }
}

// Call only inside the queue.
async function persist(vault, key = mem?.key, kdf, salt) {
  if (!key) fail('locked');
  if (!kdf) {
    kdf = mem?.kdf || (await getEnvelope()).kdf;
    salt = unb64(kdf.salt);
  }
  const envelope = makeEnvelope(kdf, salt, await encryptJSON(key, vault, true));
  await local.set({ vault: envelope });
  cloud.schedule();
  mem = { key, vault, kdf: envelope.kdf };
}

// The .hush file is never compressed, so older versions on other computers can still read it.
const hushFile = async () => JSON.stringify(makeEnvelope(mem.kdf, unb64(mem.kdf.salt), await encryptJSON(mem.key, mem.vault)));

// Apply fn to a copy, so a failure never leaves the cache half-written.
// The items are shared with the original: fn must replace them, never edit them.
const copyOf = v => ({ ...v, folders: v.folders.map(f => ({ ...f })), items: v.items.slice(), ...(v.tombstones && { tombstones: { ...v.tombstones } }) });
const mutate = (fn, { sync = true } = {}) => queue(async () => {
  const m = (await load()) || fail('locked');
  const vault = copyOf(m.vault);
  const result = await fn(vault);
  await local.set({ sourceDirty: true }); // until the source file has it, even if this worker dies first
  await persist(vault);
  if (sync) scheduleSync();
  return result;
});

const markUsed = id => queue(async () => {
  await usedStore.set({ ...(await getLastUsed()), [id]: Date.now() });
});

async function deriveFor(password, env) {
  const { memKiB, iters, lanes, salt } = env.kdf;
  if (!(memKiB <= 1048576 && iters <= 20 && lanes <= 16)) fail('unknown_format');
  return deriveKey(String(password ?? ''), unb64(salt), { memKiB, iters, lanes });
}

// ---------- quick unlock ----------
// local.quick.pin is the PIN encrypted with the vault key, so the disk alone never lets anyone try PINs.
// The vault key wrapped by the PIN lives only in session memory: after closing Chrome, the master password comes first.
const PIN_TRIES = 5;
const getQuick = async () => (await local.get('quick')).quick || {};

async function armPin(key) {
  const { pin } = await getQuick();
  if (!pin) return;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const wrap = await encryptJSON(await deriveKey(await decryptJSON(key, pin), salt, KDF), b64(key));
  await session.set({ pinKey: { ...wrap, salt: b64(salt), tries: 0 } });
}

// Call only inside the queue.
async function openVault(key, env, password) {
  mem = { key, vault: await decryptJSON(key, env), kdf: env.kdf };
  await session.set({ key: b64(key), lastActive: Date.now() });
  if (!(await getSettings()).lockOnRestart) await local.set({ persistKey: b64(key) });
  await syncNow({ password, force: /\.hush$/i.test((await getSettings()).sourcePath) });
  cloud.schedule();
  broadcastLock(false);
  return { count: mem.vault.items.filter(live).length };
}

async function verifyPassword(password) {
  const m = await unlocked();
  if (!password || b64(await deriveFor(password, await getEnvelope())) !== b64(m.key)) fail('bad_password');
}

async function checkReprompt(item, password) {
  if (item?.reprompt !== 1) return;
  if (!password) fail('reprompt');
  try { await verifyPassword(password); } catch (e) { fail(e.message === 'bad_password' ? 'reprompt' : e.message); }
}

const findItem = (vault, id) => vault.items.find(i => i.id === id) || fail('not_found');

// ---------- source file ----------
// local.fileKey opens the .json copy. It comes from the master password and is kept encrypted with the vault key, so PIN and fingerprint can save too.
// prev is the one before the last password change, until the file is written with the new one.
async function fileKeys() {
  const { fileKey: f } = await local.get('fileKey');
  if (!f) return [];
  try { return await Promise.all([f, f.prev].filter(Boolean).map(async k => ({ salt: k.salt, raw: unb64(await decryptJSON(mem.key, k.raw)) }))); } catch { return []; }
}
const saveFileKey = async (salt, raw, prev) => local.set({ fileKey: {
  salt, raw: await encryptJSON(mem.key, b64(raw)), ...(prev && { prev: { salt: prev.salt, raw: await encryptJSON(mem.key, b64(prev.raw)) } }),
} });

// Call only inside the queue, with the right master password and the vault open.
async function armFile(password, prev) {
  if (!mem || !prev && (await fileKeys()).length) return;
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  await saveFileKey(salt, await bitwardenRaw(password, salt, 0, ROUNDS), prev);
  await syncNow({ password, force: true });
}

async function openFile(box, password) {
  const known = (await fileKeys()).find(k => k.salt === box.salt);
  if (known) return openSealed(box, known.raw);
  if (!password) fail('need_password');
  const raw = await rawFor(box, password), text = await openSealed(box, raw);
  // Another computer sealed it with the same password: use its key too, so both write the same file.
  if (box.kdfType === 0 && box.kdfIterations === ROUNDS) await saveFileKey(box.salt, raw);
  return text;
}
const boxOf = text => { try { const d = JSON.parse(text); return d.encrypted === true && d.passwordProtected ? d : null; } catch { return null; } };
async function sealFile(key, json) {
  const text = await seal(key.raw, key.salt, json);
  if (await openSealed(JSON.parse(text), key.raw) !== json) fail('source_error'); // never replace a file with one that does not open
  return text;
}
const vaultFile = (extra = {}) => JSON.stringify({ ...extra, encrypted: false, folders: mem.vault.folders, items: mem.vault.items }, null, 2);

let syncQueued = false;
function scheduleSync() {
  if (syncQueued) return;
  syncQueued = true;
  queue(async () => { syncQueued = false; await syncNow({ force: true }); }).catch(() => {});
}
const sync = opts => queue(() => syncNow(opts));

const SAFE_ERRORS = /^(native_unavailable|no_downloads|download_asks|folder_permission|not_found|bad_password|need_password|unknown_format|account_restricted|only \.json.*|path must be absolute|no home directory)$/;

// Call only inside the queue. The copy in Downloads or in the chosen folder is written when something changed and never read.
async function saveCopy(settings, was, dirty, asked) {
  const path = settings.sourcePath, inFolder = path === FOLDER, store = inFolder ? 'folder' : 'download';
  if (was.error === 'download_asks' && !asked) return was; // only a click tries again
  const last = (await local.get(store))[store];
  let state;
  try {
    const [key] = settings.sourceEncrypt ? await fileKeys() : [], seal = key?.salt || null;
    if (settings.sourceEncrypt && !key) fail('need_password');
    const open = !inFolder || await folderOpen();
    // With nothing new to write, a folder that waits for its permission bothers nobody.
    if (was.path === path && !was.error && !dirty && was.seal === seal && (!open || await (inFolder ? folderThere(last?.name) : downloadThere(last?.id)))) return was;
    if (!open) fail('folder_permission');
    const text = key ? await sealFile(key, vaultFile()) : vaultFile();
    const copy = inFolder ? await saveFolder(text, last) : await saveDownload((await offscreen({ file: text })).url, last);
    await local.set({ [store]: copy, sourceDirty: false });
    if (key && (await local.get('fileKey')).fileKey.prev) await saveFileKey(key.salt, key.raw);
    state = { path, file: copy.file, seal, lastSync: Date.now(), error: null, mirror: true, sealed: !!key };
  } catch (e) {
    state = { path, file: last?.file, lastSync: was.lastSync || null, error: SAFE_ERRORS.test(e.message) ? e.message : 'source_error' };
  }
  await local.set({ sourceState: state });
  return state;
}

// Call only inside the queue. password is used during this call only.
async function syncNow({ password, force = false, asked = false } = {}) {
  const settings = await getSettings();
  const path = settings.sourcePath.trim();
  const m = await load();
  let { sourceState = {}, sourceDirty = true } = await local.get(['sourceState', 'sourceDirty']);
  const result = { added: 0, updated: 0, sourceState };
  if (!path || !m) return result;
  if (path === DOWNLOAD || path === FOLDER) return { ...result, sourceState: await saveCopy(settings, sourceState, sourceDirty, asked) };
  const hush = /\.hush$/i.test(path), json = /\.json$/i.test(path);
  let mtime = null, mirror = hush, sealed = hush;
  try {
    let found = true;
    try { mtime = (await stat(path)).mtime; } catch (e) {
      if (!((hush || json) && e.message === 'not_found')) throw e;
      found = false;
    }
    if (!found) {
      const [key] = json && settings.sourceEncrypt ? await fileKeys() : [];
      if (json && settings.sourceEncrypt && !key) fail('need_password');
      mtime = (await writeFile(path, hush ? await hushFile() : key ? await sealFile(key, vaultFile()) : vaultFile())).mtime;
      mirror = true; sealed = hush || !!key;
    } else {
      if (!force && sourceState.path === path && sourceState.mtime === mtime && !sourceDirty && !(sourceState.error && password)) return result;
      let text = await readFile(path);
      if (hush) {
        let env;
        try { env = JSON.parse(text); } catch { fail('unknown_format'); }
        if (env?.hush !== 1 || !env.kdf || !env.iv || !env.ct) fail('unknown_format');
        const sameSalt = env.kdf.salt === m.kdf.salt;
        if (!sameSalt && !password) fail('need_password');
        // A file that does not decrypt is never overwritten.
        const remote = await decryptJSON(sameSalt ? m.key : await deriveFor(password, env), env);
        const merged = mergeVaults(m.vault, remote);
        if (merged.changedLocal) await persist(merged.vault);
        result.added = merged.added;
        result.updated = merged.updated;
        if (merged.changedRemote || !sameSalt) {
          await persist(merged.vault);
          mtime = (await writeFile(path, await hushFile())).mtime;
        }
      } else {
        const box = json && boxOf(text);
        if (box) text = await openFile(box, password);
        const parsed = await parseImport(text, { password, filename: path.split(/[\\/]/).pop() });
        // Only a Bitwarden .json can hold the whole vault: anything else is read and never written.
        mirror = parsed.format === 'bitwarden_json' && json && parsed.items.every(i => i.type >= 1 && i.type <= 5);
        const vault = copyOf(m.vault);
        const tomb = vault.tombstones || {};
        parsed.items = parsed.items.filter(i => !(tomb[i.id] && Date.parse(tomb[i.id]) >= (Date.parse(i.revisionDate) || 0)));
        const folders = vault.folders.length;
        Object.assign(result, mergeImport(vault, parsed));
        if (result.added || result.updated || vault.folders.length !== folders) await persist(vault);
        if (mirror) {
          // keys Clavero does not know, such as the collections of an organization, stay
          const now = vaultFile(JSON.parse(text.replace(/^\uFEFF/, ''))), [key] = settings.sourceEncrypt ? await fileKeys() : [];
          sealed = !!key;
          // Without its key yet, a plain file goes on as it is and a sealed one waits.
          if (settings.sourceEncrypt && !key && box) { mirror = false; sealed = true; }
          else if (now !== text || !!box !== sealed || box && box.salt !== key.salt) mtime = (await writeFile(path, key ? await sealFile(key, now) : now)).mtime;
          if (key && (await local.get('fileKey')).fileKey.prev) await saveFileKey(key.salt, key.raw);
        }
      }
    }
    sourceState = { path, mtime, lastSync: Date.now(), error: null, mirror, sealed };
    if (sourceDirty !== false) await local.set({ sourceDirty: false });
  } catch (e) {
    const error = SAFE_ERRORS.test(e.message) ? e.message : 'source_error';
    sourceState = { path, mtime, lastSync: sourceState.lastSync || null, error };
  }
  await local.set({ sourceState });
  result.sourceState = sourceState;
  return result;
}

let nativeSeen = { at: 0, ok: false };
async function hasNative() {
  if (Date.now() - nativeSeen.at > 15000) {
    let ok = true;
    try { await native({ op: 'ping' }); } catch { ok = false; }
    nativeSeen = { at: Date.now(), ok };
  }
  return nativeSeen.ok;
}

// ---------- pages ----------
// "Open and fill": the item chosen in the popup wins in that tab for a couple of minutes.
async function openFillFor(tabId) {
  const { openFills = {} } = await session.get('openFills');
  const f = openFills[tabId];
  return f && Date.now() - f.ts < PENDING_MS ? f.id : null;
}

const webUrl = url => { try { const u = new URL(url); return /^https?:$/.test(u.protocol) ? u : null; } catch { return null; } };
const isSecure = u => u.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);

function isBlocked(settings, ...urls) {
  return urls.some(url => {
    const host = webUrl(url)?.hostname;
    return host && settings.blockedDomains.some(d => {
      const h = parseUri(d)?.hostname;
      return h && (host === h || host.endsWith('.' + h));
    });
  });
}

const mini = item => {
  const s = summarize(item);
  return { id: s.id, name: s.name, username: s.username, subtitle: s.subtitle, hasTotp: s.hasTotp, reprompt: s.reprompt };
};
const live = i => !i.deletedDate && !i.archivedDate;
const logins = async (vault, url, settings) => matchLogins(vault.items, url, settings, await getLastUsed());

async function itemsFor(kind, vault, page, settings) {
  if (kind === 'card' || kind === 'identity') {
    if (!isSecure(page)) return [];
    const type = kind === 'card' ? 3 : 4;
    return vault.items.filter(i => i.type === type && live(i)).sort((a, b) => !!b.favorite - !!a.favorite || a.name.localeCompare(b.name));
  }
  const found = await logins(vault, page.href, settings);
  return kind === 'totp' ? found.filter(i => i.login.totp) : found;
}

async function codeFor(item) {
  if (!item.login?.totp) return '';
  try { return (await totp(item.login.totp))?.code || ''; } catch { return ''; }
}

// secret=false leaves reprompt items without password or code.
async function fillOf(item, kind, secret) {
  if (kind === 'card') {
    const { cardholderName, brand, number, expMonth, expYear, code } = item.card;
    return { kind, id: item.id, card: { cardholderName, brand, number, expMonth, expYear, code } };
  }
  if (kind === 'identity') return { kind, id: item.id, identity: fullIdentity(item) };
  if (kind === 'totp') return { kind, id: item.id, totp: secret ? await codeFor(item) : '' };
  return {
    kind: 'login', id: item.id, username: item.login.username || '',
    password: secret ? item.login.password || '' : '', totp: secret ? await codeFor(item) : '',
  };
}

const kindOf = item => item.type === 3 ? 'card' : item.type === 4 ? 'identity' : 'login';

// Send a message to the top frame and to frames of the same origin only.
async function sendToOrigin(tabId, origin, msg) {
  let frames = [0];
  try {
    const found = await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, func: () => location.origin });
    frames = found.filter(f => f.result === origin).map(f => f.frameId);
  } catch { /* restricted page */ }
  await Promise.all(frames.map(frameId => chrome.tabs.sendMessage(tabId, msg, { frameId }).catch(() => {})));
}

async function fillTab(tab, item) {
  const page = webUrl(tab?.url);
  if (!page) fail('forbidden');
  const kind = kindOf(item);
  const settings = await getSettings();
  if (kind === 'login') {
    if (item.type !== 1 || !(await logins({ items: [item] }, page.href, settings)).length) fail('forbidden');
  } else if (!isSecure(page)) fail('forbidden');
  await sendToOrigin(tab.id, page.origin, { type: 'cs.fill', fill: await fillOf(item, kind, true), origin: page.origin });
  chime('fill');
  await markUsed(item.id);
}

const activeTab = async () => (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0];

async function openPopup() {
  try { await chrome.action.openPopup(); } catch {
    await chrome.tabs.create({ url: chrome.runtime.getURL('options/options.html') });
  }
}

async function addHistory(value) {
  await queue(async () => {
    const { genHistory = [] } = await session.get('genHistory');
    await session.set({ genHistory: [{ value, ts: Date.now() }, ...genHistory].slice(0, 20) });
  });
}

async function newPassword(opts) {
  const value = generate(opts || (await getSettings()).generator);
  await addHistory(value);
  return value;
}

// ---------- offscreen document: clipboard and sounds ----------
let offTail = Promise.resolve(), offTimer;
const inLine = fn => { const run = offTail.then(fn); offTail = run.catch(() => {}); return run; };
const offscreen = msg => inLine(async () => {
  clearTimeout(offTimer);
  if (!(await chrome.runtime.getContexts({ contextTypes: ['OFFSCREEN_DOCUMENT'] })).length) {
    if (msg.watch===null) return;
    await chrome.offscreen.createDocument({
      url: chrome.runtime.getURL('bg/offscreen.html'), reasons: ['CLIPBOARD', 'AUDIO_PLAYBACK', 'BLOBS', 'WORKERS'],
      justification: 'Leer el QR, limpiar el portapapeles, reproducir avisos y ejecutar el lector de cambios de la copia activa',
    });
  }
  const answer = await chrome.runtime.sendMessage({ target: 'offscreen', ...msg });
  // A newly woken service worker must respect a listener owned by an earlier instance.
  offTimer = setTimeout(() => inLine(async()=>{
    if (!(await cloud.watching())) await chrome.offscreen.closeDocument();
  }).catch(() => {}), 5000);
  return answer;
});
// Sounds of the notices shown in pages. Pages cannot ask for them.
const chime = name => { getSettings().then(s => s.sounds && offscreen({ sound: name })).catch(() => {}); };

async function clearClipboard() {
  const { clip } = await session.get('clip');
  if (!clip) return;
  await session.remove('clip');
  await offscreen({ hash: clip });
}

let clipTimer;
async function scheduleClear(value) {
  const seconds = (await getSettings()).clipboardSeconds;
  if (!seconds || typeof value !== 'string' || !value) return;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  await session.set({ clip: Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('') });
  clearTimeout(clipTimer);
  await chrome.alarms.clear('clipboard');
  if (seconds >= 30) chrome.alarms.create('clipboard', { when: Date.now() + seconds * 1000 });
  else clipTimer = setTimeout(() => clearClipboard().catch(() => {}), seconds * 1000);
}

// ---------- lists ----------
// Computed once per vault version (byName) and per item (searchText); both are replaced, never edited.
const memo = fn => { const m = new WeakMap(); return k => { let v = m.get(k); if (v === undefined) m.set(k, v = fn(k)); return v; }; };
const order = new Intl.Collator(undefined, { sensitivity: 'base' });
const byName = memo(items => items.slice().sort((a, b) => order.compare(a.name || '', b.name || '')));
const searchText = memo(i => `${i.name}\n${i.login?.username || i.identity?.email || ''}\n${i.login?.uris?.map(u => u.uri).join('\n') || ''}`.toLowerCase());

// ---------- UI messages ----------
function cleanSettings(patch) {
  const out = {};
  for (const [k, v] of Object.entries(patch || {})) {
    if (!Object.hasOwn(DEFAULTS, k)) continue;
    const d = DEFAULTS[k];
    if (Array.isArray(d)) { if (Array.isArray(v)) out[k] = v.map(x => String(x).trim()).filter(Boolean); }
    else if (typeof d === 'number') { if (Number.isFinite(+v) && +v >= 0) out[k] = +v; }
    else if (k === 'generator') { if (v && typeof v === 'object') out[k] = v; }
    else if (typeof v === typeof d) out[k] = k === 'sourcePath' ? v.trim() : v;
  }
  return out;
}

const cloud = installCloud({
  unlocked, verifyPassword, getEnvelope, queue, currentMemory: () => mem, setMemory: m => { mem = m; clearCache(); },
  syncSource: scheduleSync, offscreen,
});
const UI = {
  ...cloud.handlers,
  // native: also ask the local reader, which starts a process. Only the options page needs it.
  async status({ native: ask }) {
    const settings = await getSettings();
    const m = await current();
    if (m) { await touch(); cloud.schedule(); sync().catch(() => {}); }
    const { sourceState = null } = await local.get('sourceState');
    const { pin, bio } = await getQuick();
    return {
      quick: { pinSet: !!pin, pin: !!(await session.get('pinKey')).pinKey, bio: bio ? { credentialId: bio.credentialId, salt: bio.salt } : null },
      exists: !!m || await local.getBytesInUse('vault') > 0, locked: !m, settings, count: m ? m.vault.items.filter(live).length : 0,
      sourceState, sealReady: !!(await local.get('fileKey')).fileKey, version: chrome.runtime.getManifest().version, native: ask ? await hasNative() : null,
    };
  },
  setup: ({ password }) => queue(async () => {
    if (await getEnvelope()) fail('exists');
    if (typeof password !== 'string' || !password) fail('bad_password');
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const key = await deriveKey(password, salt, KDF);
    await persist(emptyVault(), key, KDF, salt);
    await session.set({ key: b64(key), lastActive: Date.now() });
    if (!(await getSettings()).lockOnRestart) await local.set({ persistKey: b64(key) });
    await syncNow({ password, force: true });
    cloud.schedule();
    broadcastLock(false);
    queue(() => armFile(password)).catch(() => {});
    return {};
  }),
  unlock: ({ password }) => queue(async () => {
    const env = await getEnvelope();
    if (!env) fail('not_found');
    const key = await deriveFor(password, env);
    const r = await openVault(key, env, password);
    queue(() => armPin(key)).catch(() => {}); // another Argon2id run: after answering
    queue(() => armFile(password)).catch(() => {});
    return r;
  }),
  unlockPin: ({ pin }) => queue(async () => {
    const { pinKey } = await session.get('pinKey');
    if (!pinKey) fail('pin_off');
    const tries = pinKey.tries + 1;
    await session.set({ pinKey: { ...pinKey, tries } }); // counted before trying
    let key;
    try { key = unb64(await decryptJSON(await deriveKey(String(pin ?? ''), unb64(pinKey.salt), KDF), pinKey)); } catch {
      if (tries < PIN_TRIES) fail('bad_pin');
      await session.remove('pinKey');
      fail('pin_off');
    }
    const r = await openVault(key, await getEnvelope());
    await session.set({ pinKey: { ...pinKey, tries: 0 } });
    return r;
  }),
  unlockBio: ({ secret }) => queue(async () => {
    const { bio } = await getQuick();
    if (!bio) fail('not_found');
    const key = unb64(await decryptJSON(unb64(String(secret)), bio));
    const r = await openVault(key, await getEnvelope());
    queue(() => armPin(key)).catch(() => {});
    return r;
  }),
  // pin or bio null turns that method off.
  async setQuick({ password, pin, bio }) {
    const m = await unlocked();
    if (pin || bio) await verifyPassword(password);
    if (pin && (typeof pin !== 'string' || pin.length < 4)) fail('short_pin');
    return queue(async () => {
      const quick = await getQuick();
      if (pin === null) { delete quick.pin; await session.remove('pinKey'); }
      if (bio === null) delete quick.bio;
      if (pin) quick.pin = await encryptJSON(m.key, pin);
      if (bio) quick.bio = { credentialId: bio.credentialId, salt: bio.salt, secret: await encryptJSON(m.key, bio.secret), ...(await encryptJSON(unb64(bio.secret), b64(m.key))) };
      await local.set({ quick });
      if (pin) await armPin(m.key);
      return {};
    });
  },
  async lock() { await lock(); return {}; },
  async changePassword({ oldPassword, newPassword: next }) {
    await verifyPassword(oldPassword);
    if (typeof next !== 'string' || !next) fail('bad_password');
    const { backup: linkedCopy, linked } = await local.get(['backup', 'linked']);
    if (linkedCopy || linked?.mail) strong(next);
    // The account with an email opens with this password too, and it goes first: with no connection nothing changes.
    if (linked?.mail) await cloud.changeAccount(linked.email, oldPassword, next);
    return queue(async () => {
      const settings = await getSettings();
      const path = settings.sourcePath;
      const hush = /\.hush$/i.test(path);
      let source = null;
      // Pull the source with the old password first so nothing in it is lost.
      if (hush) source = (await syncNow({ password: oldPassword, force: true })).sourceState;
      const m = (await load()) || fail('locked');
      const files = await fileKeys(), prev = files[1] || files[0]; // the one the file really has
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const key = await deriveKey(next, salt, KDF);
      const quick = await getQuick();
      if (quick.pin) quick.pin = await encryptJSON(key, await decryptJSON(m.key, quick.pin));
      if (quick.bio) {
        const secret = await decryptJSON(m.key, quick.bio.secret);
        Object.assign(quick.bio, { secret: await encryptJSON(key, secret) }, await encryptJSON(unb64(secret), b64(key)));
      }
      await persist(m.vault, key, KDF, salt);
      const {backup}=await local.get('backup');
      if(backup) await local.set({backup:{...backup,status:'rekey'}});
      await local.set({ quick });
      await armPin(key);
      await session.set({ key: b64(key) });
      if (!settings.lockOnRestart) await local.set({ persistKey: b64(key) });
      await armFile(next, prev);
      if (hush) {
        let state = source;
        if (!source?.error) {
          try {
            const { mtime } = await writeFile(path, await hushFile());
            state = { path, mtime, lastSync: Date.now(), error: null };
          } catch { state = { ...source, error: 'source_error' }; }
        }
        await local.set({ sourceState: state });
      }
      return {};
    });
  },
  async list({ query, filter = 'all', folderId, favorites }) {
    const { vault } = await unlocked();
    await touch();
    const types = { login: 1, note: 2, card: 3, identity: 4, sshKey: 5 };
    const q = String(query || '').trim().toLowerCase();
    const items = [];
    for (const i of byName(vault.items)) {
      if (filter === 'trash' ? !i.deletedDate : i.deletedDate) continue;
      if (filter !== 'trash' && (filter === 'archive') !== !!i.archivedDate) continue;
      if (types[filter] && i.type !== types[filter]) continue;
      if ((favorites || filter === 'favorites') && !i.favorite) continue;
      if (filter === 'totp' && !i.login?.totp) continue;
      if (filter === 'passkey' && !i.login?.fido2Credentials?.length) continue;
      if (folderId !== undefined && folderId !== '' && (i.folderId ?? null) !== folderId) continue;
      if (q && !searchText(i).includes(q)) continue;
      items.push(summarize(i));
    }
    // Searching: what starts like the query first, then the most recently used.
    const used = q ? await getLastUsed() : {};
    const rank = s => [s.name, s.host.replace(/^www\./, '')].some(t => t.toLowerCase().startsWith(q)) ? 0 : 1;
    if (q) { // a stable sort keeps the order by name
      const ranks = new Map(items.map(s => [s, rank(s)]));
      items.sort((a, b) => ranks.get(a) - ranks.get(b) || (used[b.id] || 0) - (used[a.id] || 0));
    }
    return { items, folders: vault.folders };
  },
  async forTab({ tabId }) {
    const { vault } = await unlocked();
    await touch();
    const tab = tabId ? await chrome.tabs.get(tabId) : await activeTab();
    const settings = await getSettings();
    const page = webUrl(tab?.url);
    if (!page) return { items: [], url: tab?.url || '', host: '', blocked: false };
    return { items: (await logins(vault, page.href, settings)).map(summarize), url: page.href, host: page.host, blocked: isBlocked(settings, page.href) };
  },
  async get({ id, password }) {
    const item = findItem((await unlocked()).vault, id);
    await checkReprompt(item, password);
    await touch();
    return { item };
  },
  async save({ item, password }) {
    if (!item || typeof item !== 'object' || ![1, 2, 3, 4, 5].includes(item.type) || typeof item.name !== 'string') fail('unknown_format');
    const old = item.id && (await unlocked()).vault.items.find(i => i.id === item.id);
    await checkReprompt(old, password);
    await touch();
    return { id: await mutate(v => {
      // The editor may have stayed open while another device updated or deleted this entry.
      if(item.id && (v.items.find(i=>i.id===item.id)!==old ||
          (item.revisionDate && item.revisionDate!==old?.revisionDate))) fail('stale');
      return upsertItem(v,item).id;
    }) };
  },
  async delete({ id, permanent }) { await mutate(v => removeItem(v, id, !!permanent)); return {}; },
  async restore({ id }) { await mutate(v => restoreItem(v, id)); return {}; },
  async archive({ id, archived }) {
    await mutate(v => {
      const stamp = new Date().toISOString();
      v.items[v.items.indexOf(findItem(v, id))] = { ...findItem(v, id), archivedDate: archived ? stamp : null, revisionDate: stamp };
    });
    return {};
  },
  async saveFolder({ folder }) {
    const name = String(folder?.name || '').trim();
    if (!name) fail('unknown_format');
    return {
      id: await mutate(v => {
        const revisionDate = new Date().toISOString();
        if (!folder.id) {
          const id = crypto.randomUUID();
          v.folders.push({ id, name, revisionDate });
          return id;
        }
        Object.assign(v.folders.find(f => f.id === folder.id) || fail('not_found'), { name, revisionDate });
        return folder.id;
      }),
    };
  },
  async deleteFolder({ id }) {
    await mutate(v => {
      const stamp = new Date().toISOString();
      v.folders = v.folders.filter(f => f.id !== id);
      (v.tombstones ||= {})[id] = stamp;
      v.items = v.items.map(i => i.folderId === id ? { ...i, folderId: null, revisionDate: stamp } : i);
    });
    return {};
  },
  async fillTab({ id, password }) {
    const item = findItem((await unlocked()).vault, id);
    await checkReprompt(item, password);
    await touch();
    await fillTab(await activeTab(), item);
    return {};
  },
  // Fills the current tab if it is that site; otherwise opens the site and page.ready fills it.
  async openAndFill({ id, password }) {
    const item = findItem((await unlocked()).vault, id);
    await checkReprompt(item, password);
    await touch();
    const tab = await activeTab();
    const page = webUrl(tab?.url);
    if (page && (await logins({ items: [item] }, page.href, await getSettings())).length) {
      await fillTab(tab, item);
      return {};
    }
    const url = item.login?.uris?.filter(u => u.match !== 4).map(u => parseUri(u.uri)?.href).find(Boolean) || fail('no_url');
    const { id: tabId } = await chrome.tabs.create({ url: 'about:blank' });
    await queue(async () => {
      const { openFills = {} } = await session.get('openFills');
      for (const [k, v] of Object.entries(openFills)) if (Date.now() - v.ts > PENDING_MS) delete openFills[k];
      await session.set({ openFills: { ...openFills, [tabId]: { id, ts: Date.now() } } });
    });
    await chrome.tabs.update(tabId, { url });
    await markUsed(id);
    return {};
  },
  async importCodes({codes}) {
    if (!Array.isArray(codes) || !codes.length || codes.length>6400) fail('unknown_format');
    await unlocked();
    await touch();
    return mutate(v=>{
      const keys=new Set();
      for(const i of v.items){
        const o=!i.deletedDate && parseOtp(i.login?.totp);
        if(o) keys.add(b64(o.key));
      }
      let added=0;
      for(const uri of codes) {
        const o=parseOtp(uri,true);
        if (!o || o.key.length<10 || !o.issuer && !o.account) fail('unknown_format');
        if(keys.has(b64(o.key))) continue;
        keys.add(b64(o.key));
        upsertItem(v,{type:1,name:o.issuer||o.account,login:{username:o.account||null,totp:uri}});
        added++;
      }
      return {added};
    });
  },
  async enrollOtp({ id, secret, name, username, password, replace }) {
    const parsed = parseOtp(secret,true);
    if (!parsed || parsed.key.length < 10 || typeof secret !== 'string') fail('invalid_otp');
    const current = await unlocked();
    if (id) await checkReprompt(findItem(current.vault, id), password);
    await touch();
    return { id: await mutate(v => {
      if (mem.key !== current.key) fail('locked');
      const existing = id && findItem(v, id);
      if (existing && (!live(existing) || existing.type !== 1 || (existing.login?.totp && !replace) || existing !== findItem(current.vault,id))) fail('exists');
      if (!existing && !name?.trim()) fail('unknown_format');
      for (const i of v.items) {
        if (i.deletedDate || !i.login?.totp) continue;
        const other = parseOtp(i.login.totp);
        if (other && b64(other.key) === b64(parsed.key)) fail('duplicate_otp');
      }
      const item = existing || { type: 1, name: name.trim(), login: { username: username?.trim() || null } };
      return upsertItem(v, { ...item, login: { ...item.login, totp: secret.trim() } }).id;
    }) };
  },
  async totp({ id, password, next }) {
    const item = findItem((await unlocked()).vault, id);
    await checkReprompt(item, password);
    const now=Date.now();
    const result=(item.login?.totp && await totp(item.login.totp, now)) || fail('not_found');
    result.expires=(Math.floor(now/1000)+result.remaining)*1000;
    if (next && result.remaining<=5) result.next=(await totp(item.login.totp,result.expires)).code;
    return result;
  },
  async generate({ opts }) {
    const value = await newPassword(opts);
    return { value, strength: strength(value) };
  },
  async genHistory() { await unlocked(); return { history: (await session.get('genHistory')).genHistory || [] }; },
  async clearGenHistory() { await queue(() => session.remove('genHistory')); return {}; },
  async import({ text, filename, password }) {
    await unlocked();
    await touch();
    const parsed = await parseImport(String(text || ''), { password, filename });
    const counts = await mutate(v => mergeImport(v, parsed));
    return { ...counts, format: parsed.format };
  },
  async export({ format, password, masterPassword }) {
    await verifyPassword(masterPassword);
    const { folders, items } = (await unlocked()).vault;
    return exportVault({ folders, items }, format, password);
  },
  async report() {
    const { vault } = await unlocked();
    const r = report(vault);
    const ids = new Set([...r.weak, ...r.reused.flat(), ...r.http]);
    return { ...r, items: vault.items.filter(i => ids.has(i.id)).map(summarize) };
  },
  async setSettings({ settings: patch }) {
    if (await getEnvelope()) await unlocked();
    const clean = cleanSettings(patch);
    return queue(async () => {
      const before = await getSettings();
      const settings = { ...before, ...clean };
      await settingsStore.set(settings);
      if (settings.lockOnRestart) await local.remove('persistKey');
      else {
        const { key } = await session.get('key');
        if (key) await local.set({ persistKey: key });
      }
      if (settings.sourcePath !== before.sourcePath || settings.sourceEncrypt !== before.sourceEncrypt) {
        await local.remove('sourceState');
        await syncNow({ force: true });
      }
      return { settings };
    });
  },
  async sync() {
    await unlocked();
    await touch();
    const { added, updated, sourceState } = await sync({ force: true, asked: true });
    return { added, updated, sourceState };
  },
  // The page already left the handle of the folder in its place. same: the one in use, picked again.
  async useFolder({ same }) {
    await unlocked();
    return queue(async () => {
      if (!same) await local.remove('folder');
      await local.remove('sourceState');
      const settings = { ...await getSettings(), sourcePath: FOLDER };
      await settingsStore.set(settings);
      return { settings, sourceState: (await syncNow({ force: true })).sourceState };
    });
  },
  // The key of the copy, for a vault that was opened without the master password.
  async sealSource({ password }) {
    await verifyPassword(password);
    return queue(async () => { await armFile(password); return { sourceState: (await local.get('sourceState')).sourceState }; });
  },
  async testSource({ path }) {
    if (await getEnvelope()) await unlocked();
    if (!/\.(json|csv|hush)$/i.test(String(path || '').trim())) fail('unknown_format');
    return stat(String(path).trim());
  },
  async copied({ value }) { await scheduleClear(value); return {}; },
  async wipe({ password }) {
    const env = await getEnvelope();
    if (env) await decryptJSON(await deriveFor(password, env), env); // throws bad_password
    await cloud.disconnect();
    return queue(async () => {
      await lockNow();
      await local.clear();
      settingsStore.clear();
      usedStore.clear();
      await session.clear();
      await keepFolder(null);
      return {};
    });
  },
};

// ---------- content script messages ----------
const text = v => typeof v === 'string' ? v.slice(0, 2048) : '';

async function pendingFor(tabId, ...urls) {
  const { pendingSaves = {} } = await session.get('pendingSaves');
  const p = pendingSaves[tabId];
  if (!p || Date.now() - p.ts > PENDING_MS) return null;
  const domains = urls.map(u => webUrl(u)?.hostname).filter(Boolean).map(registrableDomain);
  return domains.some(d => d === registrableDomain(p.host) || d === registrableDomain(p.topHost)) ? p : null;
}
const promptOf = p => p && { mode: p.mode, name: p.name, username: p.username, host: p.host };
const dropPending = tabId => queue(async () => {
  const { pendingSaves = {} } = await session.get('pendingSaves');
  delete pendingSaves[tabId];
  await session.set({ pendingSaves });
});

function rpFor(op, options, page) {
  const rpId = (op === 'create' ? options?.rp?.id : options?.rpId) || page.hostname;
  return validRpId(rpId, page.origin) ? rpId : null;
}
const credKey = id => {
  const s = String(id || '');
  if (s.startsWith('b64.')) return s.slice(4);
  const hex = s.replace(/-/g, '');
  return /^[0-9a-f]{32}$/i.test(hex) ? b64url(Uint8Array.from(hex.match(/../g), h => parseInt(h, 16))) : s;
};
const wanted = list => new Set((list || []).map(c => b64url(unb64url(String(c.id)))));
const passkeysOf = (vault, rpId) => vault.items.filter(i => i.type === 1 && live(i))
  .flatMap(item => (item.login?.fido2Credentials || []).filter(c => c.rpId === rpId).map(cred => ({ item, cred })));
const usablePasskeys = (vault, rpId, options) => {
  const allowed = wanted(options.allowCredentials);
  return passkeysOf(vault, rpId).filter(p => !allowed.size || allowed.has(credKey(p.cred.credentialId)));
};
const hasExcluded = (vault, rpId, options) => {
  const excluded = wanted(options.excludeCredentials);
  return excluded.size > 0 && passkeysOf(vault, rpId).some(p => excluded.has(credKey(p.cred.credentialId)));
};

// Passkeys: top frame, secure page, enabled, not blocked, rpId bound to the sender origin.
async function passkeyContext(op, options, ctx) {
  const { settings, page, frameId, blocked } = ctx;
  if (frameId !== 0 || !isSecure(page) || !settings.passkeys || blocked || !options) return null;
  return rpFor(op, options, page);
}

// Signing in without choosing: after a click, not twice in 15 seconds; with no click, once per site until Chrome closes.
// So a page that rejects the passkey, or the one that follows signing out, gets the list instead of a loop.
const turnStore = ctx => ctx.tab.incognito ? 'autoPasskeys' : 'passkeyTurns';
async function turnFree(turn, rpId, ctx) {
  if (!ctx.settings.passkeyNow || (turn !== 'click' && turn !== 'load')) return false;
  const name = turnStore(ctx), last = (await session.get(name))[name]?.['last:' + rpId] || 0;
  return turn === 'click' ? Date.now() - last > 15000 : !last;
}
async function takeTurn(rpId, ctx) {
  const name = turnStore(ctx);
  await session.set({ [name]: { ...(await session.get(name))[name], ['last:' + rpId]: Date.now() } });
}

const topSecure = ({ page, frameId, tab }) => frameId === 0 && isSecure(page) && webUrl(tab.url)?.origin === page.origin;
const firstUser = (vault, settings, wantsEmail) => {
  const first = String(settings.defaultUsers?.[0] || '');
  return wantsEmail ? pickEmail(vault.items, first) : first;
};
// What a page gets without a click: never documents or the birth date, which only go out when the user picks the identity.
async function openIdentity(vault, page, settings) {
  const item = (await itemsFor('identity', vault, page, settings)).find(i => i.reprompt !== 1);
  return item ? fullIdentity(item, true) : null;
}
// What the person said goes in a field that nobody recognized. Kept by a salted hash, so the list does not tell which sites were visited.
async function learnedKey(page, sign) {
  let { learnSalt } = await local.get('learnSalt');
  if (!learnSalt) await local.set({ learnSalt: learnSalt = b64(crypto.getRandomValues(new Uint8Array(16))) });
  return b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${learnSalt}|${page.hostname}|${sign}`)), 0, 12));
}
async function learnedFor(page, signs) {
  const { learned } = await local.get('learned');
  if (!learned || !Array.isArray(signs)) return [];
  const keys = await Promise.all(signs.slice(0, 60).map(async s => [s, learned[await learnedKey(page, text(s))]]));
  return keys.filter(k => k[1]);
}
// Passwords Clavero generated on load (saved on submit) and undo records, both per tab.
const tabSet = (name, tabId, value) => queue(async () => {
  const all = (await session.get(name))[name] || {};
  if (value) all[tabId] = value; else delete all[tabId];
  await session.set({ [name]: all });
});
const tabGet = async (name, tabId) => (await session.get(name))[name]?.[tabId];
const UNDO_MS = 60000, NOTICE_MS = 8000;

// fresh: from a sign-up form, so another account of the same site is never overwritten.
async function saveLogin(vault, page, settings, username, password, fresh = false) {
  const found = await logins(vault, page.href, settings);
  // a change form without a user name field updates the only account
  const old = found.find(i => (i.login.username || '').toLowerCase() === username.toLowerCase())
    || (!fresh && !username && found.length === 1 ? found[0] : undefined);
  let id = old?.id;
  await mutate(v => {
    const before = new Set(v.items.map(i => i.id));
    upsertItem(v, old
      ? { ...old, login: { ...old.login, password } }
      : { type: 1, name: page.hostname.replace(/^www\./, ''), login: { uris: [{ uri: page.origin, match: null }], username, password } });
    id ||= v.items.find(i => !before.has(i.id))?.id;
  });
  return { id, previous: old ? old.login.password : null };
}

// The save can be undone for a minute, from that tab and that site only.
async function armUndo(tab, page, id, previous, username) {
  const undo = crypto.randomUUID();
  await tabSet('quickUndo', tab.id, { token: undo, origin: page.origin, id, previous, ts: Date.now() });
  chime('save');
  return { username, mode: previous === null ? 'save' : 'update', undo };
}

const qr = enrollment({
  current, unlocked, topSecure, isBlocked, getSettings, offscreen, logins, mutate, checkReprompt, touch,
  block: host => queue(async () => {
    const settings = await getSettings();
    await settingsStore.set({...settings, blockedDomains:[...new Set([...settings.blockedDomains,host])]});
  }),
});
Object.assign(UI,qr.ui);
const CS = {
  ...qr.page,
  // Sent while the page is still loading, so the vault is already open when the form appears.
  async 'page.warm'() { await current(); return {}; },
  async 'page.quickSave'(msg, ctx) {
    const { settings, page, tab, blocked } = ctx;
    if (blocked || !topSecure(ctx)) fail('forbidden');
    const m = await unlocked();
    await touch();
    const signup = msg.signup === true;
    const username = text(msg.username).trim() || (signup
      ? pickSignup(m.vault.items, await logins(m.vault, page.href, settings), settings.defaultUsers, msg.wantsEmail === true)?.username || ''
      : firstUser(m.vault, settings, msg.wantsEmail === true));
    const value = await newPassword();
    const { id, previous } = await saveLogin(m.vault, page, settings, username, value, signup);
    const done = await armUndo(tab, page, id, previous, username);
    await tabSet('generated', tab.id, null);
    await dropPending(tab.id);
    return { value, ...done };
  },
  async 'page.quickUndo'({ undo }, { page, tab }) {
    const u = await tabGet('quickUndo', tab.id);
    if (!u || u.token !== undo || u.origin !== page.origin || Date.now() - u.ts > UNDO_MS) fail('not_found');
    await unlocked();
    await mutate(v => {
      if (u.previous === null) return void removeItem(v, u.id);
      const item = v.items.find(i => i.id === u.id);
      if (item) upsertItem(v, { ...item, login: { ...item.login, password: u.previous } });
    });
    await tabSet('quickUndo', tab.id, null);
    await tabSet('notice', tab.id, null);
    chime('undo');
    return {};
  },
  async 'page.ready'(msg, { settings, page, frameId, tab, blocked }) {
    const m = await current();
    const out = {
      locked: !m, autofill: null, matches: [], inlineMenu: settings.inlineMenu && !blocked,
      savePrompt: settings.savePrompt && !blocked, passkeys: settings.passkeys && !blocked, blocked, pending: null,
    };
    if (!blocked && frameId===0 && settings.offerCodes && isSecure(page)) out.offerCodes=!!m || await local.getBytesInUse('vault')>0;
    if (!m || blocked) return out;
    if (frameId === 0 && settings.savePrompt) out.pending = promptOf(await pendingFor(tab.id, page.href));
    if (frameId === 0) {
      const n = await tabGet('notice', tab.id);
      if (n) await tabSet('notice', tab.id, null);
      if (n && n.origin === page.origin && Date.now() - n.ts < NOTICE_MS) out.saved = n.saved;
    }
    const found = await logins(m.vault, page.href, settings);
    const topLevel = webUrl(tab.url)?.origin === page.origin;
    const wantsEmail = msg.wantsEmail === true;
    if (settings.autofillOnLoad && settings.quickSignup !== false && topSecure({ page, frameId, tab })) {
      if (msg.signup) {
        const user = pickSignup(m.vault.items, found, settings.defaultUsers, wantsEmail);
        if (user) {
          // the same one while the form is not sent: its fields may appear one by one
          const gen = await tabGet('generated', tab.id);
          const password = gen?.origin === page.origin ? gen.password : await newPassword();
          await tabSet('generated', tab.id, { origin: page.origin, password });
          out.quick = { ...user, password };
        }
      } else if (!found.length && (msg.hasLogin || msg.hasUsernameOnly)) {
        out.quick = { username: firstUser(m.vault, settings, wantsEmail), email: '', password: '' };
      }
    }
    out.learned = await learnedFor(page, msg.signs);
    out.identities = isSecure(page) ? (await itemsFor('identity', m.vault, page, settings)).length : 0;
    if (settings.autofillOnLoad && (msg.hasIdentity || out.learned.length) && topLevel && isSecure(page)) out.identity = await openIdentity(m.vault, page, settings);
    out.matches = found.map(mini);
    const wantedId = await openFillFor(tab.id);
    const asked = found.find(i => i.id === wantedId);
    if ((settings.autofillOnLoad || asked) && !msg.signup && topLevel && isSecure(page) && (msg.hasLogin || msg.hasUsernameOnly || msg.hasTotp)) {
      const item = asked || pickDefault(found, settings, await getLastUsed());
      if (item && (asked || item.reprompt !== 1)) out.autofill = await fillOf(item, 'login', true);
    }
    return out;
  },
  // field + query: only the cards or identities that start with what the user is typing.
  async 'page.matches'({ kind, field, query }, { settings, page, blocked }) {
    const m = await current();
    if (!m || blocked) return { locked: !m, matches: [] };
    const items = await itemsFor(kind, m.vault, page, settings);
    if (typeof query !== 'string' || (kind !== 'card' && kind !== 'identity')) return { locked: false, matches: items.map(mini) };
    const { found, exact } = matchTyped(items, kind, field, query);
    return { locked: false, matches: found.map(mini), exact: exact && exact.reprompt !== 1 ? exact.id : null };
  },
  // Pieces of the identities that start with what the person is typing.
  async 'page.typed'({ query }, { settings, page, blocked }) {
    const m = await current();
    if (!m || blocked || !isSecure(page)) return { found: [] };
    return { found: typedValues((await itemsFor('identity', m.vault, page, settings)).filter(i => i.reprompt !== 1), text(query)) };
  },
  async 'page.learn'({ sign, key }, { page, blocked }) {
    if (blocked || !text(sign) || !/^(custom:.{1,80}|[a-zA-Z0-9]{2,20})$/.test(text(key))) fail('forbidden');
    await unlocked();
    const at = await learnedKey(page, text(sign));
    return queue(async () => {
      const { learned = {} } = await local.get('learned');
      delete learned[at];
      learned[at] = key;
      await local.set({ learned: Object.fromEntries(Object.entries(learned).slice(-500)) });
      return {};
    });
  },
  // quiet: filled while typing, not picked; page.submitted records the use.
  async 'page.fill'({ id, kind, quiet }, { settings, page, blocked }) {
    if (blocked || !['login', 'card', 'identity', 'totp'].includes(kind)) fail('forbidden');
    const m = await unlocked();
    const item = (await itemsFor(kind, m.vault, page, settings)).find(i => i.id === id) || fail('forbidden');
    if (item.reprompt === 1) fail('reprompt');
    await touch();
    if (!quiet) { await markUsed(item.id); chime('fill'); }
    return { fill: await fillOf(item, kind, true) };
  },
  async 'page.generate'(msg, { blocked }) {
    if (blocked) fail('forbidden');
    return { value: await newPassword() };
  },
  async 'page.submitted'(msg, { settings, page, tab, blocked }) {
    const m = await current();
    const username = text(msg.username).trim();
    const password = text(msg.newPassword) || text(msg.password);
    if (!m || blocked || !password) return { prompt: null };
    await touch();
    const gen = await tabGet('generated', tab.id);
    if (gen && gen.password === password && gen.origin === page.origin) {
      const { id, previous } = await saveLogin(m.vault, page, settings, username, password, true);
      await tabSet('generated', tab.id, null);
      const saved = await armUndo(tab, page, id, previous, username);
      await tabSet('notice', tab.id, { origin: page.origin, saved, ts: Date.now() }); // the next page shows it too
      return { prompt: null, saved };
    }
    if (!settings.savePrompt) return { prompt: null };
    const found = await logins(m.vault, page.href, settings);
    let item = username
      ? found.find(i => (i.login.username || '').toLowerCase() === username.toLowerCase())
      : found.find(i => i.login.password === password) || (msg.newPassword && found.length === 1 ? found[0] : undefined);
    if (item?.login.password === password) {
      await markUsed(item.id);
      return { prompt: null };
    }
    const pending = {
      mode: item ? 'update' : 'save', id: item?.id || null, name: item?.name || page.hostname.replace(/^www\./, ''),
      username: username || item?.login.username || '', password, uri: page.origin,
      host: page.hostname, topHost: webUrl(tab.url)?.hostname || page.hostname, ts: Date.now(),
    };
    await queue(async () => {
      const { pendingSaves = {} } = await session.get('pendingSaves');
      for (const [k, v] of Object.entries(pendingSaves)) if (Date.now() - v.ts > PENDING_MS) delete pendingSaves[k];
      pendingSaves[tab.id] = pending;
      await session.set({ pendingSaves });
    });
    chime('ask');
    return { prompt: promptOf(pending) };
  },
  async 'page.saveDecision'({ action }, { page, tab }) {
    const p = await pendingFor(tab.id, page.href);
    if (!p) fail('not_found');
    if (action === 'never') {
      await queue(async () => {
        const settings = await getSettings();
        await settingsStore.set({ ...settings, blockedDomains: [...new Set([...settings.blockedDomains, p.host])] });
      });
    } else if (action === 'save' || action === 'update') {
      await unlocked();
      await touch();
      await mutate(v => {
        const old = action === 'update' && v.items.find(i => i.id === p.id);
        upsertItem(v, old
          ? { ...old, login: { ...old.login, password: p.password } }
          : { type: 1, name: p.name, login: { uris: [{ uri: p.uri, match: null }], username: p.username, password: p.password } });
      });
    }
    await dropPending(tab.id);
    chime(action === 'save' || action === 'update' ? 'save' : 'tap');
    return {};
  },
  async 'page.openPopup'() { await openPopup(); return {}; },

  async 'passkey.query'({ op, options, turn }, ctx) {
    const none = { handled: false, locked: false, rpId: '', candidates: [] };
    if (op !== 'create' && op !== 'get') return none;
    const rpId = await passkeyContext(op, options, ctx);
    if (!rpId) return none;
    if (op === 'create' && options.pubKeyCredParams?.length && !options.pubKeyCredParams.some(p => p.alg === -7)) return none;
    const m = await current();
    if (!m) return { handled: true, locked: true, rpId, candidates: [] };
    if (op === 'get') {
      const usable = usablePasskeys(m.vault, rpId, options), used = await getLastUsed();
      const open = usable.filter(p => p.item.reprompt !== 1);
      const best = pickPriority(open, ctx.settings.defaultUsers, p => [p.cred.userName, p.item.login.username])
        || (usable.length === 1 ? open[0] : open.filter(p => used[p.item.id]).sort((a, b) => used[b.item.id] - used[a.item.id])[0]);
      const candidates = (best ? [best, ...usable.filter(p => p !== best)] : usable)
        .map(({ item, cred }) => ({ id: item.id, credentialId: cred.credentialId, userName: cred.userName || item.login.username || '', name: item.name }));
      // One passkey and a click: at once. Any doubt (several, or nobody clicked): the first of the list, with time to stop it.
      const go = best && await turnFree(turn, rpId, ctx) ? (usable.length === 1 && turn === 'click' ? 'now' : 'soon') : '';
      return { handled: candidates.length > 0, locked: false, rpId, candidates, go };
    }
    if (hasExcluded(m.vault, rpId, options)) return { ...none, handled: true, rpId, exists: true };
    const handle = b64url(unb64url(String(options.user?.id || '')));
    const has = i => (i.login.fido2Credentials || []).some(c => c.rpId === rpId && c.userHandle === handle);
    const found = (await logins(m.vault, ctx.page.href, ctx.settings)).filter(i => i.reprompt !== 1);
    const own = found.find(has);
    const best = own ? { item: own, sure: true } : pickAccount(found, [options.user?.name, options.user?.displayName], await getLastUsed());
    const candidates = (best ? [best.item, ...found.filter(i => i !== best.item)] : found)
      .map(i => ({ id: i.id, credentialId: '', userName: i.login.username || '', name: i.name, has: has(i) }));
    return { handled: true, locked: false, rpId, candidates, best: best ? (best.sure ? 'user' : 'last') : '' };
  },
  async 'passkey.create'({ options, itemId }, ctx) {
    const rpId = (await passkeyContext('create', options, ctx)) || fail('forbidden');
    const m = await unlocked();
    if (hasExcluded(m.vault, rpId, options)) fail('exists');
    await touch();
    const { fido2Credential, response } = await createCredential({ options: { ...options, rp: { ...options.rp, id: rpId } }, origin: ctx.page.origin });
    await mutate(async v => {
      let old = null;
      if (itemId) {
        old = findItem(v, itemId);
        const ok = live(old) && ((await logins({ items: [old] }, ctx.page.href, ctx.settings)).length || old.login?.fido2Credentials?.some(c => c.rpId === rpId));
        if (old.type !== 1 || !ok) fail('forbidden');
        if (old.reprompt === 1) fail('reprompt');
      }
      const keep = (old?.login?.fido2Credentials || []).filter(c => !(c.rpId === rpId && c.userHandle === fido2Credential.userHandle));
      upsertItem(v, old
        ? { ...old, login: { ...old.login, fido2Credentials: [...keep, fido2Credential] } }
        : {
          type: 1, name: options.rp?.name || rpId,
          login: { uris: [{ uri: ctx.page.origin, match: null }], username: options.user?.name || null, fido2Credentials: [fido2Credential] },
        });
    });
    return { response };
  },
  // Incognito only: signs in with the passkey of a priority user, no click. Once per site until the last
  // incognito window closes, so signing out or a rejected passkey never loops.
  async 'passkey.auto'({ options }, ctx) {
    const none = { locked: false, response: null };
    if (!ctx.tab.incognito || !ctx.settings.passkeyNow) return none;
    const rpId = await passkeyContext('get', options, ctx);
    if (!rpId) return none;
    const m = await current();
    if (!m) return { ...none, locked: true };
    const usable = usablePasskeys(m.vault, rpId, options).filter(p => p.item.reprompt !== 1);
    const found = pickPriority(usable, ctx.settings.defaultUsers, p => [p.cred.userName, p.item.login.username]);
    if (!found) return none;
    // The same document may ask again: pages abort and repeat the request while they load.
    const first = await queue(async () => {
      const { autoPasskeys = {} } = await session.get('autoPasskeys');
      if (autoPasskeys[rpId] && autoPasskeys[rpId] !== ctx.documentId) return false;
      await session.set({ autoPasskeys: { ...autoPasskeys, [rpId]: ctx.documentId, ['last:' + rpId]: Date.now() } });
      return true;
    });
    if (!first) return none;
    await touch();
    return { ...none, response: await getAssertion({ fido2Credential: found.cred, options: { ...options, rpId }, origin: ctx.page.origin }) };
  },
  async 'passkey.get'({ options, id, credentialId, turn }, ctx) {
    const rpId = (await passkeyContext('get', options, ctx)) || fail('forbidden');
    const m = await unlocked();
    const found = passkeysOf(m.vault, rpId).find(p => p.item.id === id && p.cred.credentialId === credentialId) || fail('not_found');
    const allowed = wanted(options.allowCredentials);
    if (allowed.size && !allowed.has(credKey(credentialId))) fail('forbidden');
    if (found.item.reprompt === 1) fail('reprompt');
    // `turn` comes only when nobody chose: checked again here, one request at a time.
    await queue(async () => {
      if (turn && !await turnFree(turn, rpId, ctx)) fail('turn');
      await takeTurn(rpId, ctx);
    });
    await touch();
    const response = await getAssertion({ fido2Credential: found.cred, options: { ...options, rpId }, origin: ctx.page.origin });
    await markUsed(id);
    return { response };
  },
};

// ---------- router ----------
async function route(msg, sender) {
  if (sender.id !== chrome.runtime.id || typeof msg?.type !== 'string') fail('forbidden');
  if (sender.url?.startsWith(chrome.runtime.getURL(''))) {
    if (!Object.hasOwn(UI, msg.type)) fail('forbidden');
    return UI[msg.type](msg);
  }
  // Content script: the page URL comes from the browser, never from the payload.
  const page = sender.tab && webUrl(sender.url);
  if (!page || (sender.origin && sender.origin !== page.origin) || !Object.hasOwn(CS, msg.type)) fail('forbidden');
  const run = async () => {
    const settings = await getSettings();
    return CS[msg.type](msg, {
      settings, page, tab: sender.tab, frameId: sender.frameId, documentId: sender.documentId,
      blocked: isBlocked(settings, page.href, sender.tab.url),
    });
  };
  // The next page can load before the form it came from is saved: it waits, or its notice is lost.
  const tabId = sender.tab.id;
  if (msg.type === 'page.ready' && sender.frameId === 0) await submitting.get(tabId);
  if (msg.type !== 'page.submitted') return run();
  const sent = run();
  const settled = sent.catch(() => {}).then(() => { if (submitting.get(tabId) === settled) submitting.delete(tabId); });
  submitting.set(tabId, settled);
  return sent;
}
const submitting = new Map(); // tab id -> the save in progress

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.target === 'offscreen') return false;
  if (msg?.target === 'hush-watch') {
    if (sender.id!==chrome.runtime.id || sender.tab || sender.url!==chrome.runtime.getURL('bg/offscreen.html')) return false;
    cloud.notify(msg).then(()=>reply({ok:true}),()=>reply({ok:false}));
    return true;
  }
  route(msg, sender).then(
    data => reply({ ok: true, ...data }),
    e => reply({ ok: false, error: e?.name === 'SyntaxError' ? 'unknown_format' : e?.message || 'error' }),
  );
  return true;
});

// ---------- events ----------
function ensureAlarm() {
  chrome.alarms.get('tick').then(a => a || chrome.alarms.create('tick', { periodInMinutes: 1 }));
}
ensureAlarm();

chrome.runtime.onInstalled.addListener(() => {
  ensureAlarm();
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'fill', title: 'Rellenar con Clavero', contexts: ['page', 'editable'] });
    chrome.contextMenus.create({ id: 'generate', title: 'Generar contraseña', contexts: ['editable'] });
  });
});

chrome.runtime.onStartup.addListener(async () => {
  ensureAlarm();
  if ((await getSettings()).lockOnRestart) await lock();
  else if (await current()) cloud.schedule();
});

chrome.alarms.onAlarm.addListener(async ({ name }) => {
  if (name === 'expireCloudChallenge') {
    const {recoveryChallenge}=await session.get('recoveryChallenge');
    if (recoveryChallenge?.until<=Date.now()) await session.remove('recoveryChallenge');
    return;
  }
  if (name === 'clipboard') return clearClipboard();
  if (await current()) { await sync(); await cloud.tick(); }
});

chrome.windows.onRemoved.addListener(async () => {
  if (!(await chrome.windows.getAll()).some(w => w.incognito)) await queue(() => session.remove('autoPasskeys'));
});

chrome.idle.onStateChanged.addListener(async state => {
  if (state === 'locked' && (await getSettings()).lockOnIdle) await lock();
});

async function shortcut(action, tab, frameId = 0) {
  if (!tab?.id) tab = await activeTab();
  const page = webUrl(tab?.url);
  if (!page) return;
  const settings = await getSettings();
  if (isBlocked(settings, page.href)) return;
  if (action === 'generate') {
    chime('change');
    await chrome.tabs.sendMessage(tab.id, { type: 'cs.generate', value: await newPassword() }, { frameId }).catch(() => {});
    return;
  }
  const m = await current();
  if (!m) return openPopup();
  const found = await logins(m.vault, page.href, settings);
  const item = pickDefault(found, settings, await getLastUsed()) || found[0];
  if (!item) return;
  if (item.reprompt === 1) return openPopup();
  await touch();
  await fillTab(tab, item);
}

chrome.commands.onCommand.addListener((command, tab) => {
  if (command === 'fill' || command === 'generate') shortcut(command, tab).catch(() => {});
});
chrome.contextMenus.onClicked.addListener((info, tab) => {
  shortcut(info.menuItemId, tab, info.frameId || 0).catch(() => {});
});
