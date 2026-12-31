import {backupNotice} from '../ui/backupNotice.js';
import { codeRow } from "./rows.js";
import { collect } from "../lib/migration.js";
import { parseOtp,totp } from "../lib/totp.js";
import { send, h, icon, toast, promptPassword, select, toggle, copy, confirmDialog, applyTheme, totpView, avatar, enter, fly, slide, googleButton, shake, unveil, refract, key, mark, TYPES, CARD_KEYS, ID_KEYS, CARD_BRANDS } from '../ui/ui.js';
import { ID_EXTRA, extras, isExtra } from '../lib/identity.js';
import { strength } from '../lib/generate.js';
import { start as doors } from '../ui/start.js';
import { allowFolder } from '../ui/place.js';
import { expiry } from '../lib/card.js';

const app = document.getElementById('app');
const PAGE = 40;
const ERRORS = {
  locked: 'La bóveda está bloqueada.', bad_password: 'Contraseña incorrecta.', not_found: 'No se encontró el elemento.',
  forbidden: 'Acción no permitida.', reprompt: 'Contraseña maestra incorrecta.', exists: 'La bóveda ya existe.',
  bad_pin: 'PIN incorrecto.', pin_off: 'PIN desactivado hasta que entres con la contraseña maestra.', short_pin: 'Usa al menos 4 caracteres.',
  download_asks: 'Chrome pregunta dónde guardar cada archivo. Revisa la copia en Ajustes.', no_downloads: 'Falta el permiso para guardar en Descargas.',
  folder_permission: 'La copia espera tu permiso para escribir en la carpeta.', source_error: 'No se pudo guardar la copia. Revísala en Ajustes, Copias.',
  no_url: 'Este elemento no tiene una web guardada.', bio_unsupported: 'Este equipo no permite desbloquear con huella desde Chrome.',
  native_unavailable: 'La copia en este equipo está en pausa. Revísala en Ajustes, Copias.',
};
const msg = e => ERRORS[e.message] || e.message;
const FILTERS = [['all', 'Todas'], ['login', 'Cuentas'], ['card', 'Tarjetas'], ['identity', 'Identidades'], ['note', 'Notas']];
const TYPE_OF = { all: 1, login: 1, note: 2, card: 3, identity: 4 };
let status, tab = 'vault', query = '', filter = 'all', favorites = false;

function fail(e) {
  if (e.message === 'locked') return start();
  toast(msg(e));
}
const run = fn => async (...a) => { try { await fn(...a); } catch (e) { fail(e); } };
const openOptions = hash => { chrome.tabs.create({ url: chrome.runtime.getURL('options/options.html#' + hash) }); window.close(); };
// Where the next view comes from: 1 from the right, -1 from the left, 0 from below, null without moving.
let from = 0;
const ORDER = ['vault', 'codes', 'gen'];
const go = id => { from = Math.sign(ORDER.indexOf(id) - ORDER.indexOf(tab)); tab = id; main(); };
const cloudPage = hash => { chrome.tabs.create({ url: chrome.runtime.getURL('cloud/index.html' + hash) }); window.close(); };
const view = (...nodes) => { app.querySelectorAll(".code-row").forEach(r=>r.stop()); app.replaceChildren(...nodes); if (app.querySelector(".tabs")) app.querySelector(".top")?.after(backupNotice()); app.querySelectorAll('.navbar').forEach(refract); if (from !== null) enter(nodes.filter(n => !n.matches('.top, .tabs, .plate')), from ? { x: from * 16, y: 0 } : {}); from = 0; };
const iconBtn = (name, label, fn, cls = '') => h('button', {
  type: 'button', class: 'btn icon ' + cls, title: label, 'aria-label': label,
  on: { click: run(async e => { e.stopPropagation(); await fn(); }) },
}, icon(name));

async function start() {
  document.querySelectorAll('dialog').forEach(d => d.remove());
  try { status = await send('status'); } catch (e) { return view(h('div', { class: 'gate' }, h('p', { class: 'error' }, msg(e)))); }
  applyTheme(status.settings);
  if (!status.exists) { view(...doors(cloudPage)); app.querySelector('h1').focus(); }
  else if (status.locked) gate();
  else main();
}

/* ---------- unlock ---------- */
function gate(usePin = status.quick.pin) {
  const name = usePin ? 'PIN' : 'Contraseña maestra';
  const pw = h('input', { class: 'input', type: 'password', id: 'pw', required: true, autocomplete: 'current-password' });
  const face = mark(true).guard(pw);
  const error = h('p', { class: 'error', role: 'alert' });
  const submit = h('button', { class: 'btn primary', type: 'submit' }, 'Abrir');
  pw.addEventListener('input', () => { error.textContent = ''; });
  const form = h('form', { class: 'gate', on: { submit: async e => {
    e.preventDefault();
    submit.disabled = true;
    submit.textContent = 'Abriendo…';
    face.mood('turn');
    try {
      await send(usePin ? 'unlockPin' : 'unlock', usePin ? { pin: pw.value } : { password: pw.value });
      await start();
    } catch (err) {
      if (err.message === 'pin_off') { gate(false); return toast(msg(err)); }
      submit.disabled = false;
      submit.textContent = 'Abrir';
      error.textContent = msg(err);
      shake(form);
      face.mood('stuck', 500);
      pw.select();
    }
  } } },
    h('div', { class: 'brand' },
      h('h1', null, 'Clavero'),
      h('p', { class: 'muted' }, 'Todas las llaves, en una mano.')),
    h('div', { class: 'field' }, h('label', { for: 'pw' }, name), pw),
    error, submit,
    // its own window: the system prompt takes the focus and would close this popup
    status.quick.bio ? h('button', { type: 'button', class: 'btn', on: { click: () => { chrome.windows.create({ url: chrome.runtime.getURL('options/options.html#huella'), type: 'popup', width: 440, height: 560 }); window.close(); } } }, icon('finger'), 'Usar huella') : null,
    usePin ? h('button', { type: 'button', class: 'btn', on: { click: () => gate(false) } }, 'Usar contraseña maestra') : null,
    h('button', { type: 'button', class: 'btn', on: { click: () => openOptions('settings') } }, icon('gear'), 'Ajustes'));
  view(face, form);
  pw.focus();
}

/* ---------- shell ---------- */
function tabbar() {
  const item = (id, name, text, fn) => h('button', { type: 'button', 'aria-current': tab === id ? 'page' : null, on: { click: fn } }, icon(name), text);
  return slide(h('nav', { class: 'navbar tabs', 'aria-label': 'Secciones' },
    item('vault', 'keys', 'Llaves', () => go('vault')),
    item('codes', 'clock', 'Códigos', () => go('codes')),
    item('gen', 'dice', 'Crear', () => go('gen')),
    item('settings', 'sliders', 'Ajustes', () => openOptions('settings'))), 'tabs');
}
const main = () => tab === 'codes' ? codes() : (tab === 'gen' ? generator() : vault());
const lockButton = () => iconBtn('lock', 'Bloquear', async () => { await send('lock'); await start(); });

/* ---------- vault ---------- */
let landing = null; // the picture of the item just closed, on its way back to its row
async function reveal(summary) {
  // returns {item,password}; asks for the master password when the item requires it
  let password;
  if (summary.reprompt) {
    password = await promptPassword({ title: 'Confirma tu identidad', text: `"${summary.name}" pide la contraseña maestra.` });
    if (password === null) return null;
  }
  const { item } = await send('get', { id: summary.id, password });
  return { item, password };
}

async function fill(s, type = 'fillTab') {
  let password;
  if (s.reprompt) {
    password = await promptPassword({ title: 'Confirma tu identidad', text: `"${s.name}" pide la contraseña maestra.` });
    if (password === null) return;
  }
  await send(type, { id: s.id, password });
  window.close();
}

function row(s, suggested) {
  const open = run(() => (suggested ? fill(s) : detail(s, undefined, el.querySelector('.avatar').getBoundingClientRect())));
  const actions = [];
  if (s.type === 1 && s.username) actions.push(iconBtn('person', 'Copiar usuario', () => copy(s.username)));
  if (s.type === 1 && s.hasPassword) actions.push(iconBtn('key', 'Copiar contraseña', async () => {
    const r = await reveal(s);
    if (r) await copy(r.item.login.password);
  }));
  if (s.type === 4 && s.username) actions.push(iconBtn('person', 'Copiar correo', () => copy(s.username)));
  // text instead of icons: a card has three numbers and they must not be confused
  const quick = (label, name, value) => h('button', { type: 'button', class: 'btn mini', title: name, 'aria-label': name, on: { click: run(async e => {
    e.stopPropagation();
    const r = await reveal(s);
    if (r) await copy(value(r.item.card));
  }) } }, label);
  if (s.hasNumber) actions.push(quick('Número', 'Copiar número', c => c.number.replace(/[\s-]/g, '')));
  if (s.exp) actions.push(quick('Fecha', 'Copiar fecha de vencimiento', expiry));
  if (s.hasCode) actions.push(quick('CVC', 'Copiar CVC', c => c.code));
  if (s.hasTotp) actions.push(iconBtn('clock', 'Copiar código', async () => {
    const auth = s.reprompt ? await reveal(s) : {};
    if (auth) await copy((await send('totp', { id: s.id, password: auth.password })).code);
  }));
  // one button in sight for each row: the web opens and fills, or the details if there is no web
  const main = !suggested && s.type === 1 && s.host ? iconBtn('openFill', 'Abrir ' + s.name + ' y rellenar', () => fill(s, 'openAndFill'), 'main')
    : iconBtn('chevron', 'Ver detalles', () => detail(s), 'main');
  const el = h('div', {
    class: 'row', tabindex: 0, dataset: { id: s.id }, role: 'button', title: suggested ? 'Rellenar en esta página' : null,
    'aria-label': (suggested ? 'Rellenar ' : 'Abrir ') + s.name,
    on: { click: open, keydown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } } },
  }, avatar(s), h('div', null, h('span', { class: 'title' }, s.name), h('span', { class: 'sub' }, s.subtitle || s.host || '')),
  h('div', { class: s.type === 3 ? 'actions fixed' : 'actions' }, actions), main);
  return el;
}

// The account of the page you are on: its key in large and a single thing to do.
function pageKey(s) {
  const card = row(s, true), picture = card.querySelector('.avatar');
  card.classList.add('page-key');
  card.append(h('button', { type: 'button', class: 'btn fill', on: { click: run(async e => { e.stopPropagation(); await fill(s); }) } }, 'Rellenar'));
  card.prepend(picture);
  return card;
}

function keepCopy() {
  const card = h('div', { class: 'group keep-copy' },
    h('p', null, h('strong', null, 'Guarda una copia en la nube'), 'Cifrada aquí antes de subir. Si pierdes este equipo, la recuperas con tu cuenta.'),
    googleButton('Continuar con Google', () => cloudPage('#google')),
    h('button', { type: 'button', class: 'btn', on: { click: () => cloudPage('#correo') } }, icon('mail'), 'Continuar con mi correo'),
    iconBtn('close', 'Ahora no', async () => { await chrome.storage.local.set({ cloudHint: false }); card.remove(); toast('Cuando quieras, está en Ajustes'); }));
  return card;
}

async function vault() {
  const search = h('input', { class: 'input', type: 'search', placeholder: 'Busca una llave', 'aria-label': 'Buscar', value: query, autocomplete: 'off', spellcheck: 'false' });
  const scroll = h('div', { class: 'scroll' });
  const refresh = run(() => drawn = update());
  // the title of the list is also its filter
  const types = select({ value: filter, label: 'Tipo', options: FILTERS.map(([value, label]) => ({ value, label })), onChange: v => { filter = v; refresh(); } });
  const total = h('span', { class: 'total muted' });
  const star = h('button', { type: 'button', class: 'btn icon star', title: 'Solo favoritos', 'aria-label': 'Solo favoritos', 'aria-pressed': String(favorites), on: { click: () => {
    favorites = !favorites;
    star.setAttribute('aria-pressed', String(favorites));
    star.replaceChildren(icon(favorites ? 'starFill' : 'star'));
    refresh();
  } } }, icon(favorites ? 'starFill' : 'star'));
  const add = iconBtn('plus', 'Nuevo', () => editor({ type: TYPE_OF[filter], name: '', favorite: favorites, ...(TYPE_OF[filter] === 1 && { name: forTab.host?.replace(/^www\./, '') || '', login: { uris: forTab.host ? [{ uri: new URL(forTab.url).origin, match: null }] : [] } }) }));
  const head = h('div', { class: 'head' }, types, total, star, add);
  view(h('header', { class: 'top' }, mark(), h('h1', null, 'Clavero'),
    iconBtn('external', 'Abrir la bóveda completa', () => openOptions('vault')), lockButton()),
  h('div', { class: 'search' }, icon('search'), search, h('kbd', { 'aria-hidden': 'true' }, '/')), scroll, tabbar());
  search.focus();

  const list = () => send('list', { query, filter, favorites });
  let ahead = list(), token = 0, observer, forTab = { items: [] }, first = null, drawn = Promise.resolve();
  let hint = false;
  async function update() {
    const mine = ++token;
    let { items } = await (ahead || list());
    ahead = null;
    if (mine !== token || !scroll.isConnected) return;
    // What belongs to the page that is open goes first, and Enter fills it right there.
    const mineIds = new Set(forTab.items.map(s => s.id)), q = query.trim().toLowerCase();
    const rank = s => [s.name, s.username].some(t => t?.toLowerCase().startsWith(q)) ? 0 : 1;
    const found = query ? items.filter(s => mineIds.has(s.id)).sort((a, b) => rank(a) - rank(b)) : [];
    if (query) items = [...found, ...items.filter(s => !mineIds.has(s.id)).sort((a, b) => rank(a) - rank(b))];
    first = query ? items[0] : null;
    if (query) suggest(items);
    observer?.disconnect();
    const parts = [];
    if (status.sourceState?.error === 'folder_permission') parts.push(h('div', { class: 'notice ask-folder' }, icon('folder'),
      h('span', null, 'La copia de tu carpeta espera permiso. Si Chrome ofrece «Permitir en cada visita», elígelo y no volverá a preguntar.'),
      h('button', { type: 'button', class: 'btn', on: { click: run(async e => { const box = e.currentTarget.parentNode; await allowFolder(); status.sourceState = null; box.remove(); toast('Copia al día', true); }) } }, 'Permitir')));
    else if (status.sourceState?.error) parts.push(h('div', { class: 'notice' }, icon('warning'), h('span', null, 'Fuente: ' + msg({ message: status.sourceState.error }))));
    const here = !query && TYPE_OF[filter] === 1 ? forTab.items.filter(s => !favorites || s.favorite) : [];
    if (here.length) parts.push(h('section', { class: 'section' },
      h('h3', null, 'En esta página'), pageKey(here[0]), here.length > 1 ? h('div', { class: 'list' }, here.slice(1).map(s => row(s, true))) : null));
    if (found.length) {
      parts.push(h('section', { class: 'section' }, h('h3', null, 'En esta página · ' + forTab.host.replace(/^www\./, '')), h('div', { class: 'list' }, found.map(s => row(s, true)))));
      items = items.slice(found.length);
    }
    if (hint && items.length && !query && !favorites && filter === 'all') parts.push(keepCopy());
    total.textContent = items.length;
    if (here.length < items.length) items = items.filter(s => !here.some(o => o.id === s.id)); // already on top
    if (items.length) {
      const list = h('div', { class: 'list' });
      const sentinel = h('div', { class: 'sentinel' });
      let shown = 0;
      const more = () => {
        list.append(...items.slice(shown, shown + PAGE).map(s => row(s)));
        shown += PAGE;
        if (shown >= items.length) { observer.disconnect(); sentinel.remove(); }
        else { observer.unobserve(sentinel); observer.observe(sentinel); }
      };
      observer = new IntersectionObserver(es => es.some(e => e.isIntersecting) && more(), { root: scroll, rootMargin: '400px' });
      parts.push(h('section', { class: 'section' }, query ? h('h3', null, found.length ? `Otras llaves · ${items.length}` : `Resultados · ${items.length}`) : head, list, sentinel));
      more();
    }
    if (!items.length && !found.length) {
      const some = query || favorites || filter !== 'all';
      if (!query) parts.push(head);
      parts.push(h('div', { class: 'empty' }, h('span', { class: 'avatar key' }, key(some ? query || 'Clavero' : 'Clavero')),
        h('p', null, favorites && !query ? 'Aún no hay favoritos aquí. Márcalos con la estrella.' : query ? 'Ninguna llave coincide.' : some ? 'Aún no hay nada de este tipo.' : 'Aún no hay llaves. Trae las tuyas o crea la primera con +.'),
        some ? null : h('button', { type: 'button', class: 'btn primary', on: { click: () => openOptions('import') } }, icon('upload'), 'Importar')));
    }
    scroll.replaceChildren(...parts);
    if (first?.type === 1 && first.host) {
      const top = scroll.querySelector('.list .row');
      top.classList.add('first');
      top.querySelector('.sub').textContent = (found.length ? 'Enter rellena aquí · ' : 'Enter abre y rellena · ') + (first.username || first.host);
    }
    if (landing) fly(landing.rect, [...scroll.querySelectorAll('.row')].find(r => r.dataset.id === landing.id)?.querySelector('.avatar'));
    landing = null;
    scroll.scrollTop = 0;
  }
  // Writes the rest of the name, selected: the next key replaces it and Enter takes it.
  let grows = false;
  function suggest(items) {
    if (!grows || search.value !== query || document.activeElement !== search || search.selectionStart !== query.length) return;
    const whole = items.flatMap(s => [s.name, s.username]).find(t => t?.toLowerCase().startsWith(query.toLowerCase()) && t.length > query.length);
    if (!whole) return;
    search.value = query + whole.slice(query.length);
    search.setSelectionRange(query.length, search.value.length);
  }
  search.addEventListener('input', run(e => { grows = e.inputType === 'insertText' && !e.isComposing; query = search.value; return drawn = update(); }));
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter') run(async () => {
      await drawn;
      if (first?.type === 1 && first.host) await fill(first, forTab.items.some(o => o.id === first.id) ? 'fillTab' : 'openAndFill');
      else scroll.querySelector('.row')?.click();
    })();
    if (e.key === 'ArrowDown') { e.preventDefault(); scroll.querySelector('.row')?.focus(); }
  });
  app.querySelector('.search').addEventListener('click', () => search.focus());
  scroll.addEventListener('keydown', e => {
    if (e.key === '/' && !e.target.matches('input')) { e.preventDefault(); search.focus(); }
    const r = e.target.closest?.('.row');
    if (!r || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    const all = [...scroll.querySelectorAll('.row')];
    (all[all.indexOf(r) + (e.key === 'ArrowDown' ? 1 : -1)] || search).focus();
  });
  try {
    ahead.catch(() => {});
    const [{ backup, cloudHint }, cloud] = await Promise.all([chrome.storage.local.get(['backup', 'cloudHint']), send('cloudInfo').catch(() => ({}))]);
    hint = !backup && cloudHint !== false && cloud.configured;
    forTab = await send('forTab').catch(e => { if (e.message === 'locked') throw e; return { items: [] }; });
    await update();
  } catch (e) { fail(e); }
}

/* ---------- detail ---------- */
function kv(label, value, { secret, mono, link, copyable = true } = {}) {
  if (value === undefined || value === null || value === '') return null;
  const hidden = '••••••••••';
  const text = h('span', { class: 'text' + (secret || mono ? ' mono' : '') }, secret ? hidden : String(value));
  let shown = false;
  const eye = secret ? iconBtn('eye', 'Mostrar u ocultar', () => {
    shown = !shown;
    text.textContent = shown ? String(value) : hidden;
    unveil(text);
    eye.replaceChildren(icon(shown ? 'eyeOff' : 'eye'));
  }) : null;
  return h('div', { class: 'kv' }, h('div', { class: 'val' }, h('small', null, label), text), eye,
    link ? iconBtn('external', 'Abrir', () => chrome.tabs.create({ url: link })) : null,
    copyable ? iconBtn('copy', 'Copiar ' + label.toLowerCase(), () => copy(String(value))) : null);
}
const webUrl = u => {
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(u) ? u : 'https://' + u);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
};
const hostOf = u => (u && webUrl(u) ? new URL(webUrl(u)).hostname : '');
const section = (title, rows) => {
  const list = rows.filter(Boolean);
  return list.length ? h('section', { class: 'section' }, title ? h('h3', null, title) : null, h('div', { class: 'group' }, list)) : null;
};

const backButton = fn => {
  const b = iconBtn('chevron', 'Volver', fn, 'back');
  b.firstChild.style.transform = 'rotate(180deg)';
  return b;
};

// known: the master password already given for this item, so it is not asked twice
async function detail(s, known, picture) {
  const r = known === undefined ? await reveal(s) : { ...await send('get', { id: s.id, password: known }), password: known };
  if (!r) return;
  const { item, password } = r;
  const { login: l, card: c, identity: i, sshKey: k } = item;
  const back = backButton(() => { from = -1; if (tab === 'vault') landing = { id: s.id, rect: app.querySelector('.top .avatar')?.getBoundingClientRect() }; main(); });
  const totp = l?.totp ? h('div', { class: 'kv' }, h('div', { class: 'val' }, h('small', null, 'Código de verificación'), totpView(item.id, password))) : null;
  const favorite = iconBtn(item.favorite ? 'starFill' : 'star', item.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos', async () => {
    await send('save', { item: { ...item, favorite: !item.favorite }, password });
    await detail(s, password);
  }, 'star');
  favorite.setAttribute('aria-pressed', String(!!item.favorite));
  from = picture ? 1 : known !== undefined ? null : 0;
  view(h('header', { class: 'top' }, back, avatar(s), h('h2', null, item.name), favorite, lockButton()),
    h('div', { class: 'scroll' },
      l || c || i ? h('button', { type: 'button', class: 'btn primary', on: { click: run(async () => { await send('fillTab', { id: item.id, password }); window.close(); }) } }, 'Rellenar en esta página') : null,
      l && section('Acceso', [kv('Usuario', l.username), kv('Contraseña', l.password, { secret: true }), totp,
        l.fido2Credentials?.length ? kv('Passkeys', l.fido2Credentials.map(f => f.rpId + (f.userName ? ' · ' + f.userName : '')).join('\n'), { copyable: false }) : null]),
      l && section('Sitios web', (l.uris || []).map(u => kv('URL', u.uri, { link: webUrl(u.uri) }))),
      c && section('Tarjeta', [kv('Titular', c.cardholderName), kv('Número', c.number?.replace(/[\s-]/g, ''), { secret: true }),
        kv('Fecha', expiry(c) || c.expMonth || c.expYear), kv('CVC', c.code, { secret: true }), kv('Marca', c.brand)]),
      i && section('Identidad', Object.entries({
        title: 'Tratamiento', firstName: 'Nombre', middleName: 'Segundo nombre', lastName: 'Apellido', username: 'Usuario', company: 'Empresa',
        email: 'Correo', phone: 'Teléfono', ssn: 'Documento', passportNumber: 'Pasaporte', licenseNumber: 'Licencia',
        address1: 'Dirección', address2: 'Dirección 2', address3: 'Dirección 3', city: 'Ciudad', state: 'Departamento', postalCode: 'Código postal', country: 'País',
      }).map(([key, label]) => kv(label, i[key], { secret: ['ssn', 'passportNumber', 'licenseNumber'].includes(key) })).concat(ID_EXTRA.map(([key, label]) => kv(label, extras(item)[key])))),
      k && section('Clave SSH', [kv('Clave privada', k.privateKey, { secret: true }), kv('Clave pública', k.publicKey, { mono: true }), kv('Huella', k.keyFingerprint, { mono: true })]),
      item.fields?.length ? section('Campos personalizados', item.fields.map(f => {
        if (f.type === 3 || isExtra(item, f)) return null;
        return kv(f.name || 'Campo', f.type === 2 ? (String(f.value) === 'true' ? 'Sí' : 'No') : f.value, { secret: f.type === 1 });
      })) : null,
      section('Notas', [kv('Notas', item.notes)]),
      h('div', { class: 'gen-actions' },
        h('button', { type: 'button', class: 'btn', on: { click: () => editor(item, password) } }, icon('edit'), 'Editar'),
        h('button', { type: 'button', class: 'btn danger', on: { click: run(async () => {
          if (!await confirmDialog({ title: 'Mover a la papelera', text: `«${item.name}» se puede recuperar desde la bóveda completa.`, ok: 'Mover', danger: true })) return;
          await send('delete', { id: item.id });
          toast('Movido a la papelera', true);
          await vault();
        }) } }, icon('trash'), 'Eliminar'))),
    tabbar());
  fly(picture, app.querySelector('.top .avatar'));
  back.focus();
}

/* ---------- editor: the everyday fields. The rest (folders, custom fields, match rules) is kept as it is and edited in the full vault ---------- */
function editor(source, password) {
  const d = structuredClone(source);
  const part = { 1: 'login', 2: 'secureNote', 3: 'card', 4: 'identity', 5: 'sshKey' }[d.type];
  const data = d[part] ||= part === 'secureNote' ? { type: 0 } : {};
  let dirty = false;
  const text = (label, obj, key, props = {}) => {
    const n = h(props.rows ? 'textarea' : 'input', { class: 'input', autocomplete: 'off', spellcheck: 'false', ...props, value: obj[key] ?? '' });
    n.addEventListener('input', () => { obj[key] = n.value === '' ? null : n.value; dirty = true; });
    return n;
  };
  const field = (label, ...a) => h('label', { class: 'field' }, h('span', null, label), text(label, ...a));
  const hidden = (label, obj, key, generate) => {
    const n = text(label, obj, key, { type: 'password', autocomplete: 'new-password', 'aria-label': label });
    return h('div', { class: 'field' }, h('span', null, label), h('div', { class: 'with' }, n,
      iconBtn('eye', 'Mostrar u ocultar ' + label.toLowerCase(), () => { n.type = n.type === 'password' ? 'text' : 'password'; }),
      generate ? iconBtn('wand', 'Generar contraseña', async () => { n.value = obj[key] = (await send('generate', {})).value; n.type = 'text'; dirty = true; }) : null));
  };
  const rows = [];
  if (part === 'login') {
    const uris = data.uris = data.uris?.length ? data.uris : [{ uri: '', match: null }];
    rows.push(field('Usuario', data, 'username'), hidden('Contraseña', data, 'password', true),
      uris.map((u, i) => field(i ? `Sitio web ${i + 1}` : 'Sitio web', u, 'uri', { placeholder: 'https://ejemplo.com' })), hidden('Clave del código', data, 'totp'));
  }
  if (part === 'card') {
    const brands = [...new Set([...CARD_BRANDS, data.brand].filter(Boolean))];
    rows.push(CARD_KEYS.map(([k, label, secret]) => secret ? hidden(label, data, k) : field(label, data, k, k.startsWith('exp') ? { inputmode: 'numeric', maxlength: k === 'expYear' ? 4 : 2, placeholder: k === 'expYear' ? 'AAAA' : 'MM' } : {})),
      h('div', { class: 'field' }, h('span', null, 'Marca'), select({ value: data.brand || '', onChange: v => { data.brand = v || null; dirty = true; }, options: [{ value: '', label: 'Sin marca' }, ...brands.map(b => ({ value: b, label: b }))] })));
  }
  if (part === 'identity') rows.push(ID_KEYS.map(([k, label, secret]) => secret ? hidden(label, data, k) : field(label, data, k)), ID_EXTRA.map(([k, label]) => field(label, extras(d), k, k === 'birthDate' ? { placeholder: 'AAAA-MM-DD' } : {})));
  const leave = () => (d.id ? detail({ id: d.id, type: d.type, name: source.name, host: hostOf(d.login?.uris?.[0]?.uri), reprompt: 0 }, password) : vault());
  const cancel = run(async () => {
    if (dirty && !await confirmDialog({ title: 'Descartar cambios', text: 'Lo que escribiste no se guardará.', ok: 'Descartar', danger: true })) return;
    await leave();
  });
  const save = h('button', { type: 'submit', class: 'btn primary' }, 'Guardar');
  const form = h('form', { class: 'editor', on: { submit: async e => {
    e.preventDefault();
    if (!d.name?.trim()) { toast('Escribe un nombre'); return form.querySelector('input').focus(); }
    const item = structuredClone(d);
    if (item.login) item.login.uris = item.login.uris.filter(u => u.uri?.trim());
    save.disabled = true;
    try {
      d.id = (await send('save', { item, password })).id;
      source = d;
      toast('Guardado', true);
      await leave();
    } catch (err) { save.disabled = false; fail(err); }
  } } },
    d.id ? null : h('div', { class: 'field' }, h('span', null, 'Tipo'), select({ value: d.type, options: [1, 3, 4, 2].map(t => ({ value: t, label: TYPES[t] })),
      onChange: t => editor({ type: t, name: d.name, notes: d.notes, favorite: d.favorite }) })),
    field('Nombre', d, 'name'), rows, field('Notas', d, 'notes', { rows: 3 }),
    toggle({ label: 'Favorito', checked: d.favorite, onChange: v => { d.favorite = v; dirty = true; } }),
    h('div', { class: 'gen-actions sticky' }, h('button', { type: 'button', class: 'btn', on: { click: cancel } }, 'Cancelar'), save));
  view(h('header', { class: 'top' }, backButton(cancel), h('h2', null, d.id ? 'Editar' : 'Nuevo elemento'), lockButton()), h('div', { class: 'scroll' }, form));
  form.querySelector('input').focus();
}

/* ---------- generator ---------- */
async function generator() {
  const base = { type: 'password', length: 20, upper: true, lower: true, digits: true, symbols: true, avoidAmbiguous: true, minDigits: 1, minSymbols: 1,
    words: 4, separator: '-', capitalize: true, number: true, style: 'word', email: '', domain: '' };
  const opts = { ...base, ...status.settings?.generator };
  const cut = h('div', { class: 'cut', 'aria-hidden': 'true' });
  const output = h('div', { class: 'output' });
  const rating = h('p', { class: 'muted' });
  const controls = h('div', { class: 'section' });
  const history = h('div', { class: 'group' });
  const details = h('details', null, h('summary', null, 'Historial de esta sesión'), history);
  let value = '', token = 0, saveTimer;

  async function loadHistory() {
    if (!details.open) return;
    const { history: list } = await send('genHistory');
    history.replaceChildren(...(list.length
      ? [...list.map(x => kv(new Date(x.ts).toLocaleTimeString('es'), x.value, { mono: true })),
        h('div', { class: 'kv' }, h('button', { type: 'button', class: 'btn', on: { click: run(async () => { await send('clearGenHistory'); await loadHistory(); }) } }, 'Borrar historial'))]
      : [h('div', { class: 'empty' }, 'Sin historial.')]));
  }
  const regen = run(async () => {
    const mine = ++token;
    const r = await send('generate', { opts });
    if (mine !== token) return;
    value = r.value;
    output.textContent = value;
    cut.replaceChildren(key(value));
    unveil(output);
    rating.textContent = opts.type === 'username' ? '' : 'Seguridad: ' + ['muy débil', 'débil', 'regular', 'buena', 'excelente'][r.strength];
    await loadHistory();
  });
  const changed = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => send('setSettings', { settings: { generator: opts } }).then(() => { status.settings.generator = { ...opts }; }).catch(() => {}), 300);
    regen();
  };
  const sw = (key, label) => toggle({ label, checked: opts[key], onChange: v => {
    opts[key] = v;
    // never leave every character set off
    if (opts.type === 'password' && !(opts.upper || opts.lower || opts.digits || opts.symbols)) { opts.lower = true; renderControls(); }
    changed();
  } });
  const range = (key, label, min, max) => {
    const num = h('span', null, opts[key]);
    const input = h('input', { type: 'range', min, max, value: opts[key], 'aria-label': label });
    input.addEventListener('input', () => { num.textContent = input.value; });
    input.addEventListener('change', () => { opts[key] = Number(input.value); changed(); });
    return h('div', { class: 'range' }, h('label', null, label, num), input);
  };
  const text = (key, label, type = 'text') => {
    const input = h('input', { class: 'input', type, value: opts[key], 'aria-label': label });
    input.addEventListener('change', () => { opts[key] = input.value; changed(); });
    return h('div', { class: 'field' }, h('span', null, label), input);
  };
  function renderControls() {
    let rows;
    if (opts.type === 'password') rows = [range('length', 'Longitud', 8, 128), sw('upper', 'Mayúsculas (A-Z)'), sw('lower', 'Minúsculas (a-z)'),
      sw('digits', 'Números (0-9)'), sw('symbols', 'Símbolos (!@#$)'), sw('avoidAmbiguous', 'Evitar caracteres ambiguos')];
    else if (opts.type === 'passphrase') rows = [range('words', 'Palabras', 3, 12), text('separator', 'Separador'), sw('capitalize', 'Mayúscula inicial'), sw('number', 'Incluir número')];
    else rows = [h('div', { class: 'field' }, h('span', null, 'Estilo'), select({
      value: opts.style, onChange: v => { opts.style = v; renderControls(); changed(); },
      options: [{ value: 'word', label: 'Palabra' }, { value: 'random', label: 'Aleatorio' }, { value: 'plus', label: 'Correo con +' }, { value: 'catchall', label: 'Catch-all de dominio' }],
    })), opts.style === 'plus' ? text('email', 'Tu correo', 'email') : null, opts.style === 'catchall' ? text('domain', 'Tu dominio') : null];
    controls.replaceChildren(h('div', { class: 'group' }, rows.filter(Boolean)));
  }
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Tipo' },
    [['password', 'Contraseña'], ['passphrase', 'Frase'], ['username', 'Usuario']].map(([id, label]) => h('button', {
      type: 'button', 'aria-pressed': String(opts.type === id), dataset: { id },
      on: { click: () => {
        opts.type = id;
        for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.id === id));
        renderControls(); changed();
      } },
    }, label)));
  slide(seg);
  details.addEventListener('toggle', run(loadHistory));
  renderControls();
  view(h('header', { class: 'top' }, h('h1', null, 'Crear'), lockButton()),
    h('div', { class: 'scroll' }, seg, h('div', { class: 'made' }, cut, output, rating),
      h('div', { class: 'gen-actions' },
        h('button', { type: 'button', class: 'btn', on: { click: regen } }, icon('refresh'), 'Otra'),
        h('button', { type: 'button', class: 'btn primary', on: { click: () => value && copy(value) } }, icon('copy'), 'Copiar')),
      controls, details),
    tabbar());
  regen();
}

start();

chrome.runtime.onMessage.addListener(m => { if (m.type === 'hush.locked') start(); if(m.type==='hush.changed' && app.querySelector(".tabs")) { from = null; main(); } });
const action = (label, click, cls = '') => h('button', { type: 'button', class: 'btn ' + cls, on: { click: run(click) } }, label);
function codes() {
  const search = h('input', { class: 'input', type: 'search', placeholder: 'Buscar servicio o cuenta', 'aria-label': 'Buscar código', autocomplete: 'off' });
  const list = h('div', { class: 'scroll codes' });
  const context=send('forTab').catch(()=>({items:[]}));
  let seq = 0;
  const render = run(async () => {
    const request = ++seq;
    const [{items},page]=await Promise.all([send('list',{filter:'totp',query:search.value}),context]);
    if (request !== seq || !list.isConnected) return;
    list.querySelectorAll('.code-row').forEach(r=>r.stop());
    list.replaceChildren();
    if (!items.length) {
      list.append(h('div', { class: 'code-empty' }, icon('clock'), h('h2', null, search.value ? 'Sin coincidencias' : 'Añade tu primera cuenta'),
        h('p', { class: 'muted' }, search.value ? 'Prueba con otro servicio o correo.' : 'Activa la verificación en dos pasos en el servicio y trae su QR o clave de configuración.'),
        !search.value && action('Añadir cuenta', addOtp, 'primary')));
      return;
    }
    const here=items.filter(i=>page.items.some(o=>o.id===i.id));
    const others=items.filter(i=>!here.includes(i));
    const row=s=>codeRow(s,detail,fail);
    if (here.length)list.append(section('En esta página',here.map(row)));
    if (others.length){
      const group=h('div',{class:'group list'});
      list.append(h('section',{class:'section'},h('h3',null,'Todos · '+others.length),group));
      let offset=0;
      function more(){
        const batch=others.slice(offset,offset+20);
        group.append(...batch.map(row));offset+=batch.length;
        if(offset<others.length)list.append(action('Ver más',e=>{e.currentTarget.remove();more();}));
      }
      more();
    }
  });
  search.addEventListener('input', render);
  view(h('header', {class:'top'},h('div',{class:'search'},icon('search'),search),iconBtn('plus','Añadir cuenta',addOtp),lockButton()),list,tabbar());
  render();
}

async function decodeQR(source) {
  const {default:jsQR}=await import('../vendor/qr.js');
  let bitmap;
  if(typeof source==='string'){
    const img=new Image();img.src=source;await img.decode();
    bitmap=await createImageBitmap(img);
  } else {
    if(source.size>5242880 || !/^image\/(jpeg|png|webp)$/.test(source.type)) throw Error();
    bitmap=await createImageBitmap(source);
  }
  const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height));
  const canvas=new OffscreenCanvas(Math.max(1,bitmap.width*scale),Math.max(1,bitmap.height*scale));
  const ctx=canvas.getContext('2d');
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const qr=jsQR(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
  if(!qr || !/^otpauth(-migration)?:\/\//i.test(qr.data)) throw Error();
  return qr.data;
}
const globalSettings=()=>status?.settings;
function addOtp(){
  const frames=new Map();
  const mirror=/\.json$/i.test(globalSettings()?.sourcePath||'');
  const file=h('input',{type:'file',accept:'image/png,image/jpeg,image/webp',multiple:true,hidden:true});
  const status=h('p',{class:'muted',role:'status'},'La imagen se lee en tu equipo. Clavero no la guarda.');
  const option=(name,title,text,fn)=>h('button',{class:'row otp-option',type:'button',on:{click:run(fn)}},h('span',{class:'avatar'},icon(name)),h('div',null,h('strong',null,title),h('small',null,text)),icon('chevron'));
  async function read(sources){
    try {
      for(const source of sources){
        const raw=await decodeQR(source);
        if(!status.isConnected)return;
        if(/^otpauth-migration:/i.test(raw)){
          const batch=collect(frames,raw);
          if(batch.items) return batchPreview(batch.items);
          status.textContent='Códigos QR recibidos · '+batch.received+' de '+batch.total+'. Elige la siguiente imagen de la misma transferencia.';
        }else{
          if(sources.length!==1 || frames.size || !parseOtp(raw,true)) throw Error();
          return await otpForm(raw);
        }
      }
    }catch{status.textContent='No se pudo leer. Elige un QR de configuración o una transferencia de Google. Usa PNG, JPG o WebP de hasta 5 MB.';}
  }
  file.onchange=()=>{const files=[...file.files];file.value='';if(files.length)read(files);};
  view(h('header',{class:'top'},backButton(()=>{from=-1;codes();}),h('h2',null,'Añadir código'),lockButton()),
    h('div',{class:'scroll'},file,h('div',{class:'group'},
      option('qr','Leer el QR de esta página','Busca el código en la parte visible de la pestaña.',async()=>{
        const [active]=await chrome.tabs.query({active:true,currentWindow:true});
        if(!/^https?:/.test(active?.url||'')){status.textContent='Abre la página del servicio y vuelve a intentarlo.';return;}
        await read([await chrome.tabs.captureVisibleTab(active.windowId,{format:'png'})]);
      }),
      option('phone','Traer de Google Authenticator','Elige una o varias capturas de «Transferir cuentas».',()=>file.click()),
      option('key','Escribir la clave','La que te da el servicio al activar la verificación.',()=>otpForm(''))),
      action('Elegir imagen de un QR',()=>file.click()),status,mirror&&h('p',{class:'notice'},'Si tu archivo JSON está vinculado como espejo, también guardará las claves sin cifrar. Puedes desvincularlo en Ajustes.')));
}
async function otpForm(initial) {
  const {items}=await send('list',{filter:'login'});
  const field=(label,n)=>h('label',{class:'field'},label,n);
  const name=h('input',{class:'input',maxlength:128,autocomplete:'off'});
  const user=h('input',{class:'input',maxlength:256,autocomplete:'off'});
  const secret=h('input',{class:'input',type:'password',autocomplete:'off',placeholder:'JBSW Y3DP …',maxlength:4096,required:true,value:initial});
  const fields=h('div',{class:'otp-fields'},field('Servicio',name),field('Cuenta (opcional)',user));
  const target=select({options:[{value:'',label:'Nueva cuenta'},...items.map(i=>({value:i.id,label:i.name+(i.username?' · '+i.username:'')}))],onChange:id=>{fields.hidden=!!id;}});
  const status=h('p',{class:'muted',role:'status'},'La clave se guarda cifrada en Clavero.');
  const preview=h('strong',{class:'totp-code'});
  async function check(){
    const text=secret.value,otp=parseOtp(text,true);
    preview.textContent='';
    if(!otp || otp.key.length<10){status.textContent='Revisa la clave del servicio.';return;}
    if(!name.value)name.value=otp.issuer || otp.account;
    if(!user.value)user.value=otp.account;
    status.textContent=[otp.issuer,otp.account,'Cambia cada '+otp.period+' s',otp.mismatch?'El nombre del servicio y el emisor son distintos. Verifícalos.':''].filter(Boolean).join(' · ');
    const code=await totp(text);
    if(secret.value===text)preview.textContent=code.code;
  }
  let timeout;
  const refresh=async()=>{
    clearTimeout(timeout);
    await check();
    const otp=parseOtp(secret.value,true);
    if(otp && secret.isConnected){
      const period=otp.period*1000;
      timeout=setTimeout(()=>{if(secret.isConnected)refresh();},period-(Date.now()%period)+20);
    }
  };
  secret.oninput=refresh;
  const submit=h('button',{class:'btn primary',type:'submit'},'Guardar código');
  const form=h('form',{class:'scroll otp-add'},field('Clave',secret),status,preview,field('Guardar en',target),fields,submit,
    h('p',{class:'muted'},'Confirma el código en el servicio antes de cerrar su configuración.'));
  form.onsubmit=run(async e=>{
    e.preventDefault();
    const otp=parseOtp(secret.value,true);
    if (!otp || otp.key.length<10)return check();
    if(!target.value && !name.value.trim())return name.focus();
    const existing=items.find(i=>i.id===target.value);
    let password;
    if(existing?.hasTotp && !await confirmDialog({title:'¿Sustituir el código?',text:'Se cambiará la clave de '+existing.name+'. Comprueba antes que el nuevo código funciona.',ok:'Sustituir',danger:true}))return;
    if(existing?.reprompt){
      password=await promptPassword({title:'Confirma tu identidad'});
      if(password===null)return;
    }
    submit.disabled=true;
    try{
      await send('enrollOtp',{id:target.value,replace:!!existing?.hasTotp,secret:secret.value,name:name.value,username:user.value,password});
      secret.value='';codes();toast('Código guardado',true);
    }catch(e){if(e.message==='duplicate_otp')status.textContent='Esta clave ya está en tu bóveda.';else throw e;}
    finally{submit.disabled=false;}
  });
  view(h('header',{class:'top'},backButton(()=>{from=-1;addOtp();}),h('h2',null,'Añadir código'),lockButton()),form);
  if(initial){
    const o=parseOtp(initial,true);
    const matches=items.filter(i=>i.username && o.account && i.username.toLowerCase()===o.account.toLowerCase() && o.issuer.toLowerCase()===i.name.toLowerCase());
    if(matches.length===1){target.value=matches[0].id;fields.hidden=true;}
    await refresh();
  }else secret.focus();
}
function batchPreview(items){
  const valid=items.filter(Boolean);
  const submit=action('Importar '+valid.length+' cuentas',async e=>{
    const button=e.currentTarget;button.disabled=true;
    try{
      const {added}=await send('importCodes',{codes:valid});
      view(h('header',{class:'top'},h('h2',null,'Transferencia completa')),h('div',{class:'scroll'},h('p',null,'Entraron '+added+' de '+items.length+'.'),
        h('p',{class:'muted'},(valid.length-added)+' repetidas · '+(items.length-valid.length)+' incompatibles.'),action('Ver códigos',codes,'primary')));
    }finally{button.disabled=false;}
  },'primary');
  submit.disabled=!valid.length;
  view(h('header',{class:'top'},backButton(()=>{from=-1;addOtp();}),h('h2',null,'Revisa las cuentas'),lockButton()),
    h('div',{class:'scroll'},h('p',null,'Se añadirán como cuentas independientes. Las claves repetidas se omiten.'),
      h('p',null,(items.length-valid.length)+' incompatibles de '+items.length+'.'),submit,
      valid.map(uri=>{const o=parseOtp(uri);return h('p',{class:'muted'},[o.issuer,o.account].filter(Boolean).join(' · '));})));
}
