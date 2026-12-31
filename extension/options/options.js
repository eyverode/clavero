import {backupNotice} from '../ui/backupNotice.js';
import { canPick, useDownloads, useFolder, allowFolder } from '../ui/place.js';
import { ID_EXTRA, extras, isExtra } from '../lib/identity.js';
import { DOWNLOAD, FOLDER } from '../lib/source.js';
import { send, h, icon, toast, confirmDialog, promptPassword, select, toggle, copy, applyTheme, totpView, avatar, enter, slide, googleButton, shake, unveil, refract, key, mark, TYPES, CARD_KEYS, ID_KEYS, CARD_BRANDS, bioAvailable, bioCreate, bioSecret } from '../ui/ui.js';

const app = document.getElementById('app');
const PAGE = 80;
const ERRORS = {
  weak: 'Usa una contraseña maestra fuerte de 14 caracteres o más para la copia.',
  locked: 'La bóveda está bloqueada.', bad_password: 'Contraseña incorrecta.', not_found: 'No se encontró.',
  forbidden: 'Operación no permitida.', reprompt: 'Se requiere la contraseña maestra.', exists: 'Ya existe.',
  unknown_format: 'Formato de archivo no reconocido.', need_password: 'El archivo necesita contraseña.',
  account_restricted: 'Exportación cifrada «restringida a la cuenta»: en Bitwarden exporta como JSON o con protección por contraseña.',
  bad_pin: 'PIN incorrecto.', pin_off: 'PIN desactivado hasta que entres con la contraseña maestra.', short_pin: 'Usa al menos 4 caracteres.',
  no_url: 'Este elemento no tiene una web guardada.', bio_unsupported: 'Este equipo no permite desbloquear con huella desde Chrome.',
  native_unavailable: 'Esa ruta necesita el lector de archivos de Clavero.', no_downloads: 'Falta el permiso para guardar en Descargas.', download_asks: 'Chrome pregunta dónde guardar cada archivo.', source_error: 'No se pudo leer o escribir el archivo.',
  folder_permission: 'Chrome no dio permiso para escribir en esa carpeta.',
  auth: 'Vuelve a entrar en tu cuenta, en Copias, antes de cambiarla.', offline: 'Sin conexión no se puede cambiar: tu cuenta se abre con la misma contraseña.', quota: 'Demasiados intentos. Espera unos minutos.'
};
const TYPE_ICON = { 1: 'key', 2: 'note', 3: 'card', 4: 'person', 5: 'terminal' };
const MATCH = ['Dominio base', 'Host', 'Empieza con', 'Exacta', 'Expresión regular', 'Nunca'];
const FILTERS = [['all', 'Todo'], ['favorites', 'Favoritos'], ['login', 'Inicios'], ['card', 'Tarjetas'], ['identity', 'Identidades'],
  ['note', 'Notas'], ['sshKey', 'SSH'], ['passkey', 'Passkeys'], ['archive', 'Archivo'], ['trash', 'Papelera']];

let status = {}, settings = {}, view = null, seq = 0;
const vault = { filter: 'all', folderId: null, query: '', items: [], folders: [], selected: null, dirty: false, password: undefined, pending: null };

/* ---------- helpers ---------- */
const el = (tag, props, ...kids) => h(tag, props || {}, ...kids.flat(Infinity).filter(k => k !== null && k !== undefined && k !== false && k !== '').map(k => typeof k === 'number' ? String(k) : k));
const msg = e => ERRORS[e?.message] || e?.message || 'Error';
const fail = e => { if (e?.message === 'locked') boot(); else toast(msg(e)); };
const run = fn => async (...a) => { try { await fn(...a); } catch (e) { fail(e); } };
const fmtDate = v => v ? new Date(v).toLocaleString('es') : '—';
const btn = (label, onclick, cls = '', ic) => el('button', { class: `btn ${cls}`.trim(), type: 'button', on: { click: run(onclick) } }, ic && icon(ic), label);
const iconBtn = (ic, label, onclick) => el('button', { class: 'btn icon', type: 'button', title: label, 'aria-label': label, on: { click: run(onclick) } }, icon(ic));
const input = (value, oninput, props = {}) => {
  const n = el(props.multiline ? 'textarea' : 'input', { class: 'input', autocomplete: 'off', spellcheck: 'false', ...(props.multiline ? { rows: '4' } : { type: props.type || 'text' }), ...(props.label ? { 'aria-label': props.label } : {}), ...(props.placeholder ? { placeholder: props.placeholder } : {}) });
  n.value = value ?? '';
  if (oninput) n.addEventListener('input', () => oninput(n.value));
  return n;
};
const field = (label, control) => el('label', { class: 'field' }, el('span', {}, label), control);
const picker = (label, options, value, onChange) => {
  const s = select({ options: options.map(([v, l]) => ({ value: String(v), label: l })), value: String(value), onChange });
  s.setAttribute('aria-label', label);
  return s;
};
const section = (title, ...kids) => el('section', { class: 'section' }, title && el('h2', {}, title), el('div', { class: 'group' }, kids));
const line = (label, control, hint) => el('div', { class: 'line' }, el('div', { class: 'line-label' }, el('span', {}, label), hint && el('small', { class: 'muted' }, hint)), el('div', { class: 'line-control' }, control));
const note = (text, cls = '') => el('p', { class: `note ${cls}`.trim() }, cls && icon('warning'), el('span', {}, text));
const seg = (options, value, onChange, label) => {
  const box = el('div', { class: 'seg', role: 'group', 'aria-label': label });
  for (const [v, l] of options) box.append(el('button', { type: 'button', 'aria-pressed': String(v === value), on: { click: () => { for (const b of box.children) b.setAttribute('aria-pressed', 'false'); box.children[options.findIndex(o => o[0] === v)].setAttribute('aria-pressed', 'true'); onChange(v); } } }, l));
  return slide(box);
};
const openCloud = (hash = '') => chrome.tabs.create({ url: chrome.runtime.getURL('cloud/index.html' + hash) });
// A part that waits folded, with its state at hand.
const fold = (title, state, ...kids) => el('details', { class: 'fold' }, el('summary', {}, el('span', {}, title), state && el('small', {}, state), icon('chevron')), el('div', { class: 'pad' }, kids));
const passwordInput = (label, auto = 'current-password') => {
  const n = input('', null, { type: 'password', label });
  n.setAttribute('autocomplete', auto);
  return n;
};
async function set(patch, quiet) {
  const r = await send('setSettings', { settings: patch });
  settings = r.settings;
  applyTheme(settings);
  if (!quiet) toast('Ajuste guardado', true);
}

/* ---------- gate and shell ---------- */
async function boot() {
  try { status = await send('status', { native: true }); } catch (e) { app.replaceChildren(el('p', { class: 'empty' }, msg(e))); return; }
  settings = status.settings || {};
  applyTheme(settings);
  if (!status.exists) return location.replace('../cloud/index.html');
  if (status.locked) gate(); else shell();
}

function gate(usePin = status.quick.pin) {
  view = null;
  Object.assign(vault, { items: [], folders: [], selected: null, dirty: false, password: undefined });
  for (const d of document.querySelectorAll('dialog')) d.remove();
  const name = usePin ? 'PIN' : 'Contraseña maestra';
  const pw = passwordInput(name);
  const face = mark(true).guard(pw);
  const err = el('p', { class: 'error', role: 'alert' });
  const submit = el('button', { class: 'btn primary', type: 'submit' }, 'Abrir');
  const form = el('form', { class: 'gate group', on: { submit: async ev => {
    ev.preventDefault();
    err.textContent = '';
    submit.disabled = true;
    face.mood('turn');
    try { await send(usePin ? 'unlockPin' : 'unlock', usePin ? { pin: pw.value } : { password: pw.value }); pw.value = ''; await boot(); }
    catch (e) {
      if (e.message === 'pin_off') { gate(false); toast(msg(e)); return; }
      err.textContent = msg(e); shake(form); face.mood('stuck', 500); submit.disabled = false; pw.select(); }
  } } },
    face,
    el('h1', {}, 'Clavero está bloqueado'),
    el('p', { class: 'muted' }, 'Todas las llaves, en una mano.'),
    field(name, pw), err, submit,
    status.quick.bio && btn('Usar huella', withBio, '', 'finger'),
    usePin && btn('Usar contraseña maestra', () => gate(false)));
  app.replaceChildren(el('main', { class: 'gate-wrap' }, form));
  enter(form);
  pw.focus();
  if (location.hash === '#huella' && status.quick.bio) { location.hash = ''; run(async () => { await withBio(); window.close(); })(); }
}
async function withBio() {
  let secret;
  try { secret = await bioSecret(status.quick.bio); } catch (e) { throw e.name === 'NotAllowedError' ? new Error('Huella cancelada') : e; }
  await send('unlockBio', { secret });
  await boot();
}

const HIDDEN = ['import', 'export']; // reached from Ajustes
const ROUTES = { vault: ['Llaves', 'keys', renderVault], generator: ['Crear', 'dice', renderGenerator], reports: ['Informes', 'shield', renderReports], import: ['Importar', 'download', renderImport], export: ['Exportar', 'upload', renderExport], settings: ['Ajustes', 'sliders', renderSettings] };

function shell() {
  const nav = refract(el('nav', { class: 'sidebar glass', 'aria-label': 'Secciones' },
    el('div', { class: 'brand' }, mark(), el('span', {}, 'Clavero')),
    el('span', { class: 'nav-pill', 'aria-hidden': 'true' }),
    Object.entries(ROUTES).filter(([k]) => !HIDDEN.includes(k)).map(([k, [label, ic]]) => el('a', { class: 'navlink', href: `#${k}`, dataset: { route: k }, title: label }, icon(ic), el('span', {}, label))),
    el('button', { class: 'navlink lock', type: 'button', title: 'Bloquear', on: { click: run(async () => { await send('lock'); await boot(); }) } }, icon('lock'), el('span', {}, 'Bloquear'))));
  view = el('main', { class: 'view', tabindex: '-1' });
  app.replaceChildren(el('div', { class: 'layout' }, nav, view));
  route();
}

function movePill() {
  const pill = document.querySelector('.nav-pill'), a = document.querySelector('.navlink[aria-current]');
  if (pill && a) Object.assign(pill.style, { width: a.offsetWidth + 'px', height: a.offsetHeight + 'px', transform: `translate(${a.offsetLeft}px, ${a.offsetTop}px)` });
}
addEventListener('resize', movePill);

function route() {
  if (!view) return;
  const [name] = location.hash.slice(1).split('/'), key = ROUTES[name] ? name : 'vault';
  for (const a of document.querySelectorAll('[data-route]')) {
    if (a.dataset.route === (HIDDEN.includes(key) ? 'settings' : key)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  movePill();
  seq++;
  vault.dirty = false;
  document.title = `${ROUTES[key][0]} · Clavero`;
  const page = el('div', { class: `page page-${key}` });
  view.replaceChildren(page);
  enter(page);
  run(ROUTES[key][2])(page);
}

/* ---------- vault ---------- */
async function loadList() {
  const r = await send('list', vault.folderId ? { filter: 'all', folderId: vault.folderId } : { filter: vault.filter });
  vault.items = r.items;
  vault.folders = r.folders || [];
}

async function leaveOk() {
  if (!vault.dirty) return true;
  const ok = await confirmDialog({ title: 'Descartar cambios', text: 'Hay cambios sin guardar.', ok: 'Descartar', cancel: 'Seguir editando', danger: true });
  if (ok) vault.dirty = false;
  return ok;
}

async function renderVault(page) {
  const my = seq;
  const listBox = el('div', { class: 'vault-list list' });
  const detail = el('div', { class: 'detail', 'aria-live': 'polite' });
  const bar = el('div', { class: 'filters' });
  const count = el('p', { class: 'muted count', role: 'status' });
  const split = el('div', { class: 'split' }, el('div', { class: 'list-col' }, count, listBox), detail);
  const search = input(vault.query, v => { vault.query = v; draw(); }, { type: 'search', label: 'Buscar', placeholder: 'Buscar en la bóveda' });
  search.classList.add('search');
  let shown = [], drawn = 0, io;

  const rowFor = s => el('button', { class: 'row', type: 'button', dataset: { id: s.id }, on: { click: run(() => open(s.id)) } },
    avatar(s),
    el('span', { class: 'row-text' }, el('strong', {}, s.name || '(sin nombre)'), el('small', { class: 'muted' }, s.subtitle || s.host || TYPES[s.type])),
    el('span', { class: 'row-marks' }, s.hasPasskey && icon('passkey'), s.favorite && icon('starFill')));
  const mark = () => { for (const r of listBox.querySelectorAll('.row')) r.setAttribute('aria-current', String(r.dataset.id === vault.selected)); };
  const more = () => {
    const sentinel = listBox.querySelector('.sentinel');
    sentinel?.remove();
    listBox.append(...shown.slice(drawn, drawn + PAGE).map(rowFor));
    drawn = Math.min(drawn + PAGE, shown.length);
    mark();
    if (drawn < shown.length) {
      const s = el('div', { class: 'sentinel' });
      listBox.append(s);
      io.observe(s);
    }
  };
  function draw() {
    io?.disconnect();
    io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); more(); } }, { root: listBox, rootMargin: '400px' });
    const words = vault.query.toLowerCase().split(/\s+/).filter(Boolean);
    shown = words.length ? vault.items.filter(s => { const t = `${s.name} ${s.username} ${s.subtitle} ${s.host} ${s.uri}`.toLowerCase(); return words.every(w => t.includes(w)); }) : vault.items;
    drawn = 0;
    count.textContent = `${shown.length} elemento${shown.length === 1 ? '' : 's'}`;
    listBox.replaceChildren();
    listBox.scrollTop = 0;
    if (shown.length) more(); else listBox.append(el('p', { class: 'empty' }, words.length ? 'Sin resultados.' : 'No hay elementos aquí.'));
  }
  listBox.addEventListener('keydown', e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const next = e.key === 'ArrowDown' ? e.target.nextElementSibling : e.target.previousElementSibling;
    if (next?.classList.contains('row')) { e.preventDefault(); next.focus(); }
  });

  function drawFilters() {
    const folder = vault.folders.find(f => f.id === vault.folderId);
    const views = [...FILTERS, ...vault.folders.map(f => ['folder:' + f.id, f.name]), ['new', 'Nueva carpeta…']];
    const typing = document.activeElement === search;
    bar.replaceChildren(search,
      el('div', { class: 'views' },
        picker('Ver', views, folder ? 'folder:' + folder.id : vault.filter, run(async v => {
          if (v === 'new' || !await leaveOk()) { drawFilters(); if (v === 'new') editFolder(); return; }
          vault.folderId = v.startsWith('folder:') ? v.slice(7) : null;
          vault.filter = vault.folderId ? 'all' : v;
          vault.selected = null;
          closeDetail();
          await refresh();
          enter(listBox);
        })),
        folder && iconBtn('note', 'Renombrar carpeta', () => { drawFilters(); editFolder(folder); }),
        folder && iconBtn('trash', 'Eliminar carpeta', async () => {
          if (!await confirmDialog({ title: 'Eliminar carpeta', text: `Los elementos de «${folder.name}» se conservan sin carpeta.`, ok: 'Eliminar', cancel: 'Cancelar', danger: true })) return;
          await send('deleteFolder', { id: folder.id }); vault.folderId = null; await refresh();
        })));
    if (typing) search.focus();
  }
  function editFolder(folder) {
    const name = input(folder?.name, null, { label: 'Nombre de la carpeta', placeholder: 'Nombre de la carpeta' });
    const form = el('form', { class: 'inline-form', on: { submit: run(async e => {
      e.preventDefault();
      if (!name.value.trim()) return;
      await send('saveFolder', { folder: { id: folder?.id, name: name.value.trim() } });
      await refresh();
    }) } }, name, el('button', { class: 'btn primary', type: 'submit' }, 'Guardar'), btn('Cancelar', drawFilters));
    bar.append(form);
    name.focus();
  }

  async function refresh() {
    await loadList();
    if (my !== seq) return;
    drawFilters();
    draw();
  }

  function closeDetail() {
    split.classList.remove('has-detail');
    detail.replaceChildren(el('div', { class: 'empty' }, icon('key'), el('p', {}, 'Selecciona un elemento')));
    mark();
  }

  async function open(id) {
    if (!await leaveOk()) return;
    let password, item;
    try { ({ item } = await send('get', { id })); }
    catch (e) {
      if (e.message !== 'reprompt') throw e;
      password = await promptPassword({ title: 'Contraseña maestra', text: 'Este elemento pide confirmar tu contraseña.' });
      if (password === null) return;
      ({ item } = await send('get', { id, password }));
    }
    if (my !== seq) return;
    vault.selected = id;
    vault.password = password;
    mark();
    showItem(item);
  }

  const back = () => btn('Volver', async () => { if (await leaveOk()) { vault.selected = null; closeDetail(); } }, 'back');

  function secret(label, value, { hidden, mono, link } = {}) {
    if (value === null || value === undefined || value === '') return null;
    const v = String(value);
    const out = el('span', { class: `value${mono || hidden ? ' mono' : ''}` }, hidden ? '••••••••' : v);
    let visible = false;
    return line(label, [out,
      hidden && iconBtn('eye', `Mostrar u ocultar ${label}`, () => { visible = !visible; out.textContent = visible ? v : '••••••••'; unveil(out); }),
      link && /^https?:\/\//i.test(v) && el('a', { class: 'btn icon', href: v, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Abrir sitio', title: 'Abrir sitio' }, icon('external')),
      iconBtn('copy', `Copiar ${label}`, () => copy(v))]);
  }

  function showItem(item) {
    split.classList.add('has-detail');
    const trashed = !!item.deletedDate;
    const archived = !!item.archivedDate;
    const login = item.login, sum = vault.items.find(s => s.id === item.id) || { id: item.id, name: item.name, type: item.type };
    const after = async text => { toast(text, true); vault.selected = null; closeDetail(); await refresh(); };
    const actions = trashed ? [
      btn('Restaurar', async () => { await send('restore', { id: item.id }); await after('Restaurado'); }, 'primary', 'refresh'),
      btn('Eliminar para siempre', async () => {
        if (!await confirmDialog({ title: 'Eliminar para siempre', text: `«${item.name}» no se podrá recuperar.`, ok: 'Eliminar', cancel: 'Cancelar', danger: true })) return;
        await send('delete', { id: item.id, permanent: true }); await after('Eliminado');
      }, 'danger', 'trash')
    ] : [
      btn('Editar', () => showEditor(structuredClone(item)), 'primary'),
      iconBtn('archive', archived ? 'Desarchivar' : 'Archivar', async () => { await send('archive', { id: item.id, archived: !archived }); await after(archived ? 'Desarchivado' : 'Archivado'); }),
      iconBtn('trash', 'Mover a la papelera', async () => { await send('delete', { id: item.id }); await after('Movido a la papelera'); })
    ];
    const body = [];
    if (login) {
      body.push(section('Credenciales',
        secret('Usuario', login.username),
        secret('Contraseña', login.password, { hidden: true }),
        login.totp && line('Código temporal', totpView(item.id, vault.password)),
        (login.uris || []).map(u => secret('Sitio web', u.uri, { link: true }))));
      if (login.fido2Credentials?.length) body.push(section('Passkeys', login.fido2Credentials.map(k =>
        line(k.rpName || k.rpId, el('span', { class: 'value' }, k.userName || k.userDisplayName || ''), `${k.rpId} · creada ${fmtDate(k.creationDate)}`))));
    }
    if (item.card) body.push(section('Tarjeta', secret('Marca', item.card.brand), CARD_KEYS.map(([k, l, s]) => secret(l, item.card[k], { hidden: s }))));
    if (item.identity) body.push(section('Identidad', ID_KEYS.map(([k, l, s]) => secret(l, item.identity[k], { hidden: s })), ID_EXTRA.map(([k, l]) => secret(l, extras(item)[k]))));
    if (item.sshKey) body.push(section('Clave SSH', secret('Clave privada', item.sshKey.privateKey, { hidden: true }), secret('Clave pública', item.sshKey.publicKey, { mono: true }), secret('Huella', item.sshKey.keyFingerprint, { mono: true })));
    const own = (item.fields || []).filter(f => !isExtra(item, f));
    if (own.length) body.push(section('Campos personalizados', own.map(f =>
      f.type === 2 ? line(f.name, el('span', { class: 'value' }, String(f.value) === 'true' ? 'Sí' : 'No'))
        : f.type === 3 ? line(f.name, el('span', { class: 'value muted' }, 'Vinculado'))
          : secret(f.name || 'Campo', f.value, { hidden: f.type === 1 }))));
    if (item.notes) body.push(section('Notas', el('div', { class: 'line notes' }, el('p', {}, item.notes), iconBtn('copy', 'Copiar notas', () => copy(item.notes)))));
    if (item.passwordHistory?.length) body.push(el('details', { class: 'section' }, el('summary', {}, `Historial de contraseñas (${item.passwordHistory.length})`),
      el('div', { class: 'group' }, item.passwordHistory.map(p => secret(fmtDate(p.lastUsedDate), p.password, { hidden: true })))));
    detail.replaceChildren(back(),
      el('header', { class: 'detail-head' }, avatar(sum), el('div', {}, el('h2', {}, item.name || '(sin nombre)'),
        el('p', { class: 'muted' }, [TYPES[item.type], vault.folders.find(f => f.id === item.folderId)?.name].filter(Boolean).join(' · ')))),
      el('div', { class: 'actions' }, actions), ...body,
      el('p', { class: 'muted dates' }, `Creado ${fmtDate(item.creationDate)} · Modificado ${fmtDate(item.revisionDate)}`));
    enter([...detail.children], { x: 14, y: 0 });
    detail.scrollTop = 0;
  }

  function blank(type) {
    const it = { id: undefined, organizationId: null, folderId: vault.folderId, type, reprompt: 0, name: '', notes: null, favorite: false, fields: [], collectionIds: null, passwordHistory: [], deletedDate: null, archivedDate: null };
    ensure(it);
    return it;
  }
  function ensure(it) {
    if (it.type === 1) { it.login ||= { username: null, password: null, totp: null, fido2Credentials: [], uris: [] }; it.login.uris ||= []; if (!it.login.uris.length) it.login.uris.push({ uri: '', match: null }); }
    if (it.type === 2) it.secureNote ||= { type: 0 };
    if (it.type === 3) it.card ||= {};
    if (it.type === 4) it.identity ||= {};
    if (it.type === 5) it.sshKey ||= {};
    it.fields ||= [];
  }

  function showEditor(d) {
    ensure(d);
    split.classList.add('has-detail');
    const isNew = !d.id;
    const dirty = () => { vault.dirty = true; };
    const bind = (obj, key) => v => { obj[key] = v === '' ? null : v; dirty(); };
    const text = (label, obj, key, opts = {}) => field(label, input(obj[key], bind(obj, key), opts));
    const hidden = (label, obj, key, generate) => {
      const n = input(obj[key], bind(obj, key), { type: 'password', label });
      n.setAttribute('autocomplete', 'new-password');
      return el('div', { class: 'field' }, el('span', {}, label), el('div', { class: 'with-actions' }, n,
        iconBtn('eye', 'Mostrar u ocultar', () => { n.type = n.type === 'password' ? 'text' : 'password'; }),
        generate && iconBtn('wand', 'Generar contraseña', async () => { const r = await send('generate', { opts: settings.generator }); n.value = obj[key] = r.value; n.type = 'text'; dirty(); })));
    };
    const form = el('form', { class: 'editor', on: { submit: run(async e => {
      e.preventDefault();
      if (!d.name?.trim()) { toast('Escribe un nombre'); return; }
      const item = structuredClone(d);
      if (item.login) item.login.uris = item.login.uris.filter(u => u.uri?.trim());
      let id;
      try { ({id}=await send('save', {item,password:vault.password})); }
      catch(e){
        if(e.message!=='stale')throw e;
        if(!await confirmDialog({title:'Esta ficha cambió en otro equipo',
          text:'Puedes guardar tu edición por separado en Archivo. La versión más reciente quedará intacta.',
          ok:'Guardar en Archivo'}))return;
        delete item.id;
        item.archivedDate=new Date().toISOString();
        item.deletedDate=null;
        item.name+=' (conflicto)';
        await send('save',{item});
        vault.dirty=false;
        await boot();
        toast('Tu edición se guardó en Archivo',true);
        return;
      }
      vault.dirty = false;
      toast('Guardado', true);
      await refresh();
      await open(id);
    }) } });
    const dyn = (cls, make) => { const box = el('div', { class: cls }); const redraw = () => box.replaceChildren(...[make(redraw)].flat(Infinity).filter(Boolean)); redraw(); return box; };

    const general = [
      isNew && el('div', { class: 'field' }, el('span', {}, 'Tipo'), picker('Tipo', Object.entries(TYPES), d.type, v => { const keep = { name: d.name, notes: d.notes, folderId: d.folderId, favorite: d.favorite, fields: d.fields, reprompt: d.reprompt }; showEditor({ ...blank(Number(v)), ...keep }); })),
      field('Nombre', input(d.name, v => { d.name = v; dirty(); })),
      el('div', { class: 'field' }, el('span', {}, 'Carpeta'), picker('Carpeta', [['', 'Sin carpeta'], ...vault.folders.map(f => [f.id, f.name])], d.folderId || '', v => { d.folderId = v || null; dirty(); })),
      el('div', { class: 'toggles' },
        toggle({ checked: !!d.favorite, label: 'Favorito', onChange: v => { d.favorite = v; dirty(); } }),
        toggle({ checked: d.reprompt === 1, label: 'Pedir contraseña maestra', onChange: v => { d.reprompt = v ? 1 : 0; dirty(); } }))
    ];
    const specific = [];
    if (d.type === 1) {
      specific.push(section('Credenciales', el('div', { class: 'pad' }, text('Usuario', d.login, 'username'), hidden('Contraseña', d.login, 'password', true), hidden('Clave del código', d.login, 'totp'))));
      specific.push(section('Sitios web', dyn('pad', redraw => [
        d.login.uris.map((u, i) => el('div', { class: 'uri' },
          input(u.uri, v => { u.uri = v; dirty(); }, { label: 'URI', placeholder: 'https://ejemplo.com' }),
          picker('Detección de coincidencia', [['', 'Predeterminada'], ...MATCH.map((l, n) => [n, l])], u.match ?? '', v => { u.match = v === '' ? null : Number(v); dirty(); }),
          iconBtn('close', 'Quitar sitio', () => { d.login.uris.splice(i, 1); dirty(); redraw(); }))),
        btn('Añadir sitio', () => { d.login.uris.push({ uri: '', match: null }); redraw(); }, '', 'plus')])));
      if (d.login.fido2Credentials?.length) specific.push(section('Passkeys', dyn('pad', redraw => d.login.fido2Credentials.map((k, i) => el('div', { class: 'with-actions' },
        el('span', { class: 'value' }, `${k.rpName || k.rpId} · ${k.userName || ''}`),
        iconBtn('trash', 'Quitar passkey', async () => {
          if (!await confirmDialog({ title: 'Quitar passkey', text: 'Se eliminará al guardar y no podrás entrar con ella.', ok: 'Quitar', cancel: 'Cancelar', danger: true })) return;
          d.login.fido2Credentials.splice(i, 1); dirty(); redraw();
        }))))));
    }
    if (d.type === 3) specific.push(section('Tarjeta', el('div', { class: 'pad' },
      el('div', { class: 'field' }, el('span', {}, 'Marca'), picker('Marca', [['', 'Sin marca'], ...[...new Set([...CARD_BRANDS, d.card.brand].filter(Boolean))].map(b => [b, b])], d.card.brand || '', v => { d.card.brand = v || null; dirty(); })),
      CARD_KEYS.map(([k, l, s]) => s ? hidden(l, d.card, k) : text(l, d.card, k)))));
    if (d.type === 4) specific.push(section('Identidad', el('div', { class: 'pad two' }, ID_KEYS.map(([k, l, s]) => s ? hidden(l, d.identity, k) : text(l, d.identity, k)), ID_EXTRA.map(([k, l]) => text(l, extras(d), k, k === 'birthDate' ? { placeholder: 'AAAA-MM-DD' } : {})))));
    if (d.type === 5) specific.push(section('Clave SSH', el('div', { class: 'pad' }, hidden('Clave privada', d.sshKey, 'privateKey'), text('Clave pública', d.sshKey, 'publicKey'), text('Huella', d.sshKey, 'keyFingerprint'))));
    // The private key is multiline: a password input would strip its newlines.
    if (d.type === 5) {
      const area = input(d.sshKey.privateKey, bind(d.sshKey, 'privateKey'), { multiline: true, label: 'Clave privada' });
      specific[specific.length - 1].querySelector('.pad').firstElementChild.replaceWith(field('Clave privada', area));
    }

    const fields = section('Campos personalizados', dyn('pad', redraw => [
      d.type === 4 && el('p', { class: 'muted' }, 'Clavero también rellena los tuyos donde el formulario use el mismo nombre: «Talla», «Profesión», «EPS»…'),
      d.fields.map((f, i) => !isExtra(d, f) && el('div', { class: 'custom' },
        input(f.name, bind(f, 'name'), { label: 'Nombre del campo', placeholder: 'Nombre' }),
        f.type === 2 ? toggle({ checked: String(f.value) === 'true', label: 'Activado', onChange: v => { f.value = String(v); dirty(); } })
          : f.type === 3 ? el('span', { class: 'value muted' }, 'Vinculado')
            : input(f.value, bind(f, 'value'), { type: f.type === 1 ? 'password' : 'text', label: 'Valor', placeholder: 'Valor' }),
        picker('Tipo de campo', [[0, 'Texto'], [1, 'Oculto'], [2, 'Casilla'], ...(f.type === 3 ? [[3, 'Vinculado']] : [])], f.type, v => { f.type = Number(v); if (f.type === 2) f.value = String(f.value) === 'true' ? 'true' : 'false'; dirty(); redraw(); }),
        iconBtn('close', 'Quitar campo', () => { d.fields.splice(i, 1); dirty(); redraw(); }))),
      btn('Añadir campo', () => { d.fields.push({ name: '', value: '', type: 0, linkedId: null }); dirty(); redraw(); }, '', 'plus')]));

    form.append(el('h2', {}, isNew ? 'Nuevo elemento' : 'Editar elemento'), section(null, el('div', { class: 'pad' }, general)), ...specific, fields,
      section('Notas', el('div', { class: 'pad' }, input(d.notes, bind(d, 'notes'), { multiline: true, label: 'Notas' }))),
      el('div', { class: 'actions sticky' }, el('button', { class: 'btn primary', type: 'submit' }, 'Guardar'),
        btn('Cancelar', async () => { if (!await leaveOk()) return; if (isNew) closeDetail(); else await open(d.id); })));
    detail.replaceChildren(back(), form);
    enter(form, { x: 14, y: 0 });
    detail.scrollTop = 0;
  }

  page.append(
    el('header', { class: 'page-head' }, el('h1', {}, 'Llaves'), btn('Nuevo', async () => { if (!await leaveOk()) return; vault.selected = null; vault.password = undefined; mark(); showEditor(blank(1)); }, 'primary', 'plus')),
    bar, split);
  closeDetail();
  await refresh();
  if (my !== seq) return;
  if (vault.pending) { const id = vault.pending; vault.pending = null; await open(id); } else search.focus();
}

/* ---------- generator ---------- */
async function renderGenerator(page) {
  const base = { type: 'password', length: 20, upper: true, lower: true, digits: true, symbols: true, avoidAmbiguous: true, minDigits: 1, minSymbols: 1, words: 4, separator: '-', capitalize: true, number: true, style: 'word', email: '', domain: '' };
  const o = { ...base, ...settings.generator };
  const output = el('output', { class: 'generated mono', 'aria-live': 'polite' });
  const cut = el('div', { class: 'cut', 'aria-hidden': 'true' });
  const meter = el('p', { class: 'muted', role: 'status' });
  const options = el('div', {});
  const history = el('div', {});
  let value = '', timer, turn = 0;
  const loadHistory = async () => {
    const { history: list } = await send('genHistory');
    history.replaceChildren(list.length ? section('Historial de esta sesión', list.map(x => line(el('span', { class: 'mono value' }, x.value), iconBtn('copy', 'Copiar', () => copy(x.value)), fmtDate(x.ts))),
      el('div', { class: 'pad' }, btn('Borrar historial', async () => { await send('clearGenHistory'); await loadHistory(); }, 'danger'))) : '');
  };
  const make = run(async () => {
    const my = ++turn;
    const r = await send('generate', { opts: { ...o } });
    if (my !== turn) return;
    output.textContent = value = r.value;
    cut.replaceChildren(key(value));
    unveil(output);
    meter.textContent = o.type === 'username' ? '' : `Fortaleza: ${['Muy débil', 'Débil', 'Aceptable', 'Fuerte', 'Muy fuerte'][r.strength] || ''}`;
    await loadHistory();
  });
  const later = () => { clearTimeout(timer); timer = setTimeout(async () => { await run(() => set({ generator: { ...o } }, true))(); await make(); }, 250); };
  const sw = (label, key) => line(label, toggle({ checked: !!o[key], label, onChange: v => { o[key] = v; later(); } }));
  const num = (label, key, min, max) => {
    const out = el('span', { class: 'mono' }, String(o[key]));
    const n = input(o[key], v => { o[key] = Number(v); out.textContent = v; later(); }, { type: 'range', label });
    Object.assign(n, { min, max, step: 1 });
    n.value = o[key];
    return line(label, [n, out]);
  };
  const txt = (label, key) => line(label, input(o[key], v => { o[key] = v; later(); }, { label }));
  function drawOptions() {
    options.replaceChildren(section('Opciones', o.type === 'password'
      ? [num('Longitud', 'length', 5, 128), sw('Mayúsculas (A-Z)', 'upper'), sw('Minúsculas (a-z)', 'lower'), sw('Números (0-9)', 'digits'), sw('Símbolos', 'symbols'), sw('Evitar caracteres ambiguos', 'avoidAmbiguous'), num('Mínimo de números', 'minDigits', 0, 9), num('Mínimo de símbolos', 'minSymbols', 0, 9)]
      : o.type === 'passphrase'
        ? [num('Palabras', 'words', 3, 20), txt('Separador', 'separator'), sw('Mayúscula inicial', 'capitalize'), sw('Incluir número', 'number')]
        : [line('Estilo', picker('Estilo', [['word', 'Palabra al azar'], ['random', 'Caracteres al azar'], ['plus', 'Correo con +'], ['catchall', 'Dominio catch-all']], o.style, v => { o.style = v; drawOptions(); later(); })),
          o.style === 'plus' && txt('Correo', 'email'), o.style === 'catchall' && txt('Dominio', 'domain')]));
  }
  page.append(el('header', { class: 'page-head' }, el('h1', {}, 'Crear')),
    seg([['password', 'Contraseña'], ['passphrase', 'Frase'], ['username', 'Usuario']], o.type, v => { o.type = v; drawOptions(); later(); }, 'Tipo'),
    el('div', { class: 'group pad' }, cut, output, meter, el('div', { class: 'actions' }, btn('Copiar', () => copy(value), 'primary', 'copy'), btn('Regenerar', make, '', 'refresh'))),
    options, history);
  drawOptions();
  await make();
}

/* ---------- reports ---------- */
async function renderReports(page) {
  const my = seq;
  page.append(el('header', { class: 'page-head' }, el('h1', {}, 'Informes')), el('p', { class: 'muted' }, 'Analizando…'));
  const r = await send('report');
  if (my !== seq) return;
  page.lastChild.remove();
  const byId = new Map(r.items.map(s => [s.id, s]));
  const row = id => {
    const s = byId.get(id);
    return s && el('button', { class: 'row', type: 'button', on: { click: () => { Object.assign(vault, { pending: id, filter: 'all', folderId: null, query: '' }); location.hash = 'vault'; } } },
      avatar(s), el('span', { class: 'row-text' }, el('strong', {}, s.name), el('small', { class: 'muted' }, s.subtitle || s.host)), el('span', { class: 'row-marks' }, icon('chevron')));
  };
  const block = (title, hint, ids, groups) => {
    const box = el('div', { class: 'group' });
    const all = groups ? groups.flatMap((g, i) => g.map((id, j) => ({ id, head: j === 0 ? `Grupo ${i + 1} · misma contraseña en ${g.length}` : '' }))) : ids.map(id => ({ id }));
    let n = 0;
    const more = () => {
      box.querySelector('.more')?.remove();
      for (const x of all.slice(n, n + PAGE)) box.append(...[x.head && el('p', { class: 'group-head muted' }, x.head), row(x.id)].filter(Boolean));
      n += PAGE;
      if (n < all.length) box.append(el('div', { class: 'pad more' }, btn('Mostrar más', more)));
    };
    more();
    if (!all.length) box.append(el('p', { class: 'empty' }, 'Sin problemas.'));
    return el('section', { class: 'section' }, el('h2', {}, `${title} (${all.length})`), el('p', { class: 'muted' }, hint), box);
  };
  page.append(block('Contraseñas débiles', 'Fáciles de adivinar. Cámbialas primero.', r.weak),
    block('Contraseñas reutilizadas', 'Una filtración abre todas las cuentas del grupo.', null, r.reused),
    block('Sitios sin HTTPS', 'La contraseña puede viajar sin cifrar.', r.http));
}

/* ---------- import / export ---------- */
function renderImport(page) {
  const results = el('div', { class: 'results', 'aria-live': 'polite' });
  const file = el('input', { type: 'file', class: 'sr', multiple: '', accept: '.json,.csv', tabindex: '-1' });
  let busy = false;
  async function handle(files) {
    if (busy || !files.length) return;
    busy = true;
    results.replaceChildren();
    let ok = 0;
    for (const f of files) {
      const status_ = el('span', { class: 'value' }, 'Importando…');
      results.append(el('div', { class: 'group' }, line(f.name, status_)));
      try {
        const text = await f.text();
        let password, r;
        for (;;) {
          try { r = await send('import', { text, filename: f.name, password }); break; }
          catch (e) {
            if (e.message !== 'need_password' && e.message !== 'bad_password') throw e;
            password = await promptPassword({ title: e.message === 'bad_password' ? 'Contraseña incorrecta' : 'Archivo protegido', text: `Contraseña de ${f.name}` });
            if (password === null) throw new Error('Cancelado');
          }
        }
        status_.textContent = `${r.added} añadidos · ${r.updated} actualizados · ${r.format}`;
        ok++;
      } catch (e) {
        status_.textContent = msg(e);
        status_.classList.add('error');
        if (e.message === 'locked') { boot(); break; }
      }
    }
    if (ok) results.append(note('Borra ahora el archivo exportado y vacía la papelera del sistema: si no estaba cifrado, contiene tus contraseñas en texto plano.', 'warn'));
    file.value = '';
    busy = false;
  }
  file.addEventListener('change', () => run(handle)([...file.files]));
  const zone = el('button', { class: 'dropzone group', type: 'button', on: {
    click: () => file.click(),
    dragover: e => { e.preventDefault(); zone.classList.add('over'); },
    dragleave: () => zone.classList.remove('over'),
    drop: e => { e.preventDefault(); zone.classList.remove('over'); run(handle)([...e.dataTransfer.files]); }
  } }, icon('download'), el('strong', {}, 'Arrastra tus archivos aquí'), el('span', { class: 'muted' }, 'o pulsa para elegir uno o varios (.json, .csv)'));
  page.append(el('header', { class: 'page-head' }, el('h1', {}, 'Importar')), zone, file, results,
    el('p', { class: 'muted' }, 'Compatible con Bitwarden (JSON, JSON con contraseña y CSV), Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane y Proton Pass. Todo se procesa en este equipo.'));
}

function renderExport(page) {
  let format = 'encrypted_json';
  const warn = el('div', {});
  const drawWarn = () => warn.replaceChildren(format === 'encrypted_json'
    ? note('El archivo se cifra con la contraseña que elijas y es compatible con Bitwarden.')
    : note(`El archivo ${format.toUpperCase()} no va cifrado: cualquiera que lo abra verá tus contraseñas.${format === 'csv' ? ' Además, CSV solo incluye inicios de sesión y notas.' : ''}`, 'warn'));
  drawWarn();
  page.append(el('header', { class: 'page-head' }, el('h1', {}, 'Exportar')),
    seg([['encrypted_json', 'JSON cifrado'], ['json', 'JSON'], ['csv', 'CSV']], format, v => { format = v; drawWarn(); }, 'Formato'),
    warn,
    el('div', { class: 'actions' }, btn('Exportar', async () => {
      let password;
      if (format === 'encrypted_json') {
        password = await promptPassword({ title: 'Contraseña del archivo', text: 'Elige la contraseña que protegerá la exportación.' });
        if (!password) return;
        const again = await promptPassword({ title: 'Repite la contraseña del archivo', text: 'Para evitar errores al escribirla.' });
        if (again === null) return;
        if (again !== password) { toast('Las contraseñas no coinciden'); return; }
      } else if (!await confirmDialog({ title: 'Exportar sin cifrar', text: 'Tus contraseñas quedarán en texto plano en el disco.', ok: 'Continuar', cancel: 'Cancelar', danger: true })) return;
      const masterPassword = await promptPassword({ title: 'Contraseña maestra', text: 'Confirma que eres tú.' });
      if (masterPassword === null) return;
      const r = await send('export', { format, password, masterPassword });
      const url = URL.createObjectURL(new Blob([r.text], { type: r.mime }));
      el('a', { href: url, download: r.filename }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      toast('Exportación descargada', true);
    }, 'primary', 'upload')));
}

/* ---------- settings ---------- */
const PLACES = [['copias', 'Copias'], ['rellenar', 'Rellenar'], ['seguridad', 'Seguridad'], ['aspecto', 'Aspecto']];
const ago = v => { const m = Math.round((Date.now() - v) / 60000); return m < 1 ? 'ahora mismo' : m < 60 ? `hace ${m} min` : fmtDate(v); };

function renderSettings(page) {
  const save = patch => run(() => set(patch))();
  const sw = (label, key, hint, after) => line(label, toggle({ checked: !!settings[key], label, onChange: async v => { await save({ [key]: v }); after?.(); } }), hint);

  /* the copy in the cloud */
  const cloud = el('div', {});
  const CLOUD = { ok: 'Al día', saving: 'Guardando…', offline: 'Sin conexión. Se guardará al volver' };
  async function drawCloud() {
    const s = await send('cloudInfo');
    if (!cloud.isConnected) return;
    const copy = (ic, title, text) => el('div', { class: 'copy' }, el('span', { class: 'copy-icon' }, icon(ic)), el('div', {}, el('strong', {}, title), el('small', { class: 'muted' }, text)));
    if (!s.configured) return cloud.replaceChildren(copy('external', 'En la nube', 'Desactivada en esta versión de prueba.'));
    cloud.replaceChildren(...(s.active
      ? [el('div', { class: 'pad' }, copy(CLOUD[s.status] ? 'check' : 'warning', 'En la nube', `${CLOUD[s.status] || 'En pausa: revisa la copia'} · ${s.email || 'Sin cuenta'} · ${ago(s.time)}`),
        el('div', { class: 'actions' }, s.status === 'auth' && !s.mail ? googleButton('Volver a entrar con Google', () => openCloud('#google')) : btn('Actualizar ahora', async () => { await send('cloudSync'); await drawCloud(); }, '', 'refresh'), btn('Administrar', () => openCloud())))]
      : [el('div', { class: 'pad' }, copy('lock', 'En la nube, con tu cuenta', 'Se cifra aquí antes de subir. Si pierdes este equipo, la recuperas desde otro.'),
        s.email ? el('div', { class: 'actions' }, btn(`Seguir con ${s.email}`, () => openCloud(), 'primary')) : el('div', { class: 'actions' }, googleButton('Continuar con Google', () => openCloud('#google')), btn('Continuar con mi correo', () => openCloud('#correo'), '', 'mail')))]));
  }

  /* the copy in this computer */
  const file = el('div', {});
  const kept = p => p === DOWNLOAD || p === FOLDER; // Chrome writes these two; any other is a path of the file reader
  const path = input(settings.sourcePath && !kept(settings.sourcePath) ? settings.sourcePath : '~/Documents/bitwarden.json', null, { label: 'Ruta del archivo', placeholder: '~/Documents/bitwarden.json' });
  const testOut = el('p', { class: 'muted', role: 'status' });
  const reload = async () => { status = await send('status', { native: true }); settings = status.settings; drawFile(); };
  const askSeal = async () => {
    const password = await promptPassword({ title: 'Contraseña maestra', text: 'Con ella se cifra el archivo. Se abre en Clavero y también en Bitwarden.' });
    if (password) { await send('sealSource', { password }); return true; }
  };
  const FILE = {
    need_password: ['El archivo está cifrado con otra contraseña', 'Bloquea Clavero y entra con tu contraseña maestra. Si la cambiaste en otro equipo, usa allí la nueva.'],
    not_found: ['La carpeta no existe', 'Elige otra.'],
    folder_permission: ['La carpeta espera tu permiso', 'Pulsa «Permitir». Si Chrome ofrece «Permitir en cada visita», elígelo y no volverá a preguntar.'], native_unavailable: ['Esa ruta necesita el lector de archivos', 'Guarda la copia en Descargas y no hará falta nada más.'],
    download_asks: ['Chrome está puesto para preguntar dónde guardar cada archivo', 'Apágalo en su configuración, en Descargas, y vuelve a pulsar.'],
    no_downloads: ['Falta el permiso de Chrome', 'Pulsa el botón y acepta «Administrar tus descargas».'],
  };
  // The place first, with the click still fresh for Chrome; then the key of the copy, only for a vault opened before copies existed.
  const keepIn = (place, done) => async () => {
    let chosen;
    try { chosen = await place(); } catch (e) { if (e.message !== 'need_password' || !await askSeal()) { await reload(); throw e; } }
    await reload();
    if (chosen !== false && !status.sourceState?.error) toast(done, true);
  };
  const inDownloads = keepIn(useDownloads, 'Copia guardada en Descargas'), inFolder = keepIn(useFolder, 'Copia guardada en tu carpeta'), allow = keepIn(allowFolder, 'Copia al día');
  function drawFile() {
    const s = status.sourceState || {}, on = !!settings.sourcePath, simple = kept(settings.sourcePath), folder = settings.sourcePath === FOLDER;
    const missing = on && !simple && (status.native === false || s.error === 'native_unavailable');
    const json = simple || /\.json$/i.test(settings.sourcePath);
    const problem = missing ? FILE.native_unavailable : s.error && (simple && s.error === 'need_password'
      ? ['Falta tu contraseña maestra', 'Escríbela una vez para cifrar la copia.'] : FILE[s.error] || ['No se pudo guardar', ERRORS[s.error] || s.error]);
    const state = !on ? ['folder', 'En este equipo', 'Un archivo cifrado que se guarda solo con cada cambio, en Descargas o en la carpeta que elijas.']
      : problem ? ['warning', 'En este equipo', problem.join('. ')]
        : !s.mirror && s.lastSync ? ['eye', 'En este equipo', 'Solo se lee: Clavero trae lo que cambie en este archivo, pero no lo escribe.']
          : s.sealed ? ['check', 'En este equipo', `Al día y cifrado · ${ago(s.lastSync)}`] : ['warning', 'En este equipo', 'Al día, pero sin cifrar. Cualquiera que abra el archivo ve tus contraseñas.'];
    const save = async value => { await set({ sourcePath: value }, true); await reload(); };
    const edit = [field('Ruta (.json, .csv o .hush)', path), el('div', { class: 'actions' },
      btn(on && !simple ? 'Usar esta ruta' : 'Guardar aquí', async () => {
        const want = path.value.trim();
        if (/\.json$/i.test(want) && settings.sourceEncrypt && !status.sealReady && !await askSeal()) return;
        await save(want);
        if (status.sourceState && !status.sourceState.error) toast('Copia guardada en este equipo', true);
      }),
      btn('Probar', async () => {
        testOut.textContent = 'Probando…';
        try { const r = await send('testSource', { path: path.value.trim() }); testOut.textContent = `Correcto: ${r.path} · ${(r.size / 1024).toFixed(1)} KB`; }
        catch (e) { testOut.textContent = e.message === 'not_found' ? 'Aún no existe. Clavero lo crea al guardar aquí.' : msg(e); if (e.message === 'native_unavailable') { status.native = false; drawFile(); } }
      }),
      on && !simple && btn('Dejar de usarlo', async () => { await save(''); toast('El archivo sigue donde estaba'); })), testOut];
    file.replaceChildren(el('div', { class: 'pad' },
      el('div', { class: 'copy' }, el('span', { class: 'copy-icon' }, icon(state[0])), el('div', {}, el('strong', {}, state[1]), el('small', { class: 'muted' }, state[2]), on && el('small', { class: 'path' }, simple ? s.file : settings.sourcePath))),
      !on || missing ? el('div', { class: 'actions' }, btn('Guardar en Descargas', inDownloads, 'primary', 'download'), canPick && btn('Elegir otra carpeta', inFolder, '', 'folder'))
        : el('div', { class: 'actions' },
          simple && s.error === 'download_asks' && btn('Abrir la configuración', () => chrome.tabs.create({ url: 'chrome://settings/downloads' })),
          s.error === 'folder_permission' ? btn('Permitir', allow, 'primary', 'check') : simple && s.error ? btn('Guardar en Descargas', inDownloads, 'primary', 'download')
            : s.lastSync && json && s.mirror && !s.sealed && settings.sourceEncrypt && btn('Cifrar ahora', async () => { if (await askSeal()) { await reload(); toast('Archivo cifrado', true); } }, 'primary', 'lock'),
          simple ? s.file && !s.error && !folder && btn('Ver el archivo', async () => { const { download } = await chrome.storage.local.get('download'); chrome.downloads.show(download.id); }, '', 'folder')
            : btn('Sincronizar ahora', async () => { const r = await send('sync'); status.sourceState = r.sourceState; drawFile(); toast(`${r.added} añadidos · ${r.updated} actualizados`); }, '', 'refresh'),
          canPick && btn(folder ? 'Cambiar de carpeta' : 'Elegir otra carpeta', inFolder, '', 'folder'),
          folder && !s.error && btn('Volver a Descargas', inDownloads, '', 'download'),
          simple && btn('Dejar de guardar', async () => { await save(''); toast('El archivo sigue donde estaba'); }))),
    ...(on ? [json && line('Cifrar con la contraseña maestra', toggle({ checked: settings.sourceEncrypt, label: 'Cifrar con la contraseña maestra', onChange: run(async v => {
      if (!v && !await confirmDialog({ title: 'Dejar el archivo sin cifrar', text: 'Cualquiera que abra el archivo verá todas tus contraseñas.', ok: 'Dejar sin cifrar', danger: true })) return drawFile();
      if (v && !status.sealReady && !await askSeal()) return drawFile();
      await set({ sourceEncrypt: v });
      await reload();
    }) }), simple ? 'Para recuperarla, impórtala en Clavero o en Bitwarden con esa contraseña.' : 'Se abre en Clavero y en Bitwarden con esa contraseña.')] : []),
    // Only who has the file reader can pick a path.
    ...(status.native || on && !simple ? [fold(on && !simple ? 'Cambiar el archivo' : 'Escribir una ruta exacta', null, edit)] : []));
  }

  /* default users */
  const users = el('ol', { class: 'chips ordered' });
  const userInput = input('', null, { label: 'Nuevo usuario predeterminado', placeholder: 'Prefijo de usuario o correo' });
  const saveUsers = async list => { await set({ defaultUsers: list }); drawUsers(); };
  const drawUsers = () => {
    const list = settings.defaultUsers || [];
    const move = (i, d) => { const c = [...list]; [c[i], c[i + d]] = [c[i + d], c[i]]; return saveUsers(c); };
    users.replaceChildren(...list.map((u, i) => {
      const up = iconBtn('chevron', `Subir ${u}`, () => move(i, -1)), down = iconBtn('chevron', `Bajar ${u}`, () => move(i, 1));
      up.classList.add('up'); down.classList.add('down'); up.disabled = i === 0; down.disabled = i === list.length - 1;
      return el('li', { class: 'chip' }, el('span', {}, `${i + 1}. ${u}`), up, down, iconBtn('close', `Quitar ${u}`, () => saveUsers(list.filter((_, j) => j !== i))));
    }));
    if (!list.length) users.append(el('li', { class: 'muted' }, 'Ninguno. Añade tu usuario o correo.'));
  };
  const addForm = (inputEl, onAdd) => el('form', { class: 'inline-form', on: { submit: run(async e => { e.preventDefault(); const v = inputEl.value.trim(); if (!v) return; await onAdd(v); inputEl.value = ''; }) } }, inputEl, el('button', { class: 'btn', type: 'submit' }, 'Añadir'));
  drawUsers();

  /* blocked domains */
  const blocked = el('ul', { class: 'chips' });
  const domainInput = input('', null, { label: 'Dominio a bloquear', placeholder: 'ejemplo.com' });
  const drawBlocked = () => {
    const list = settings.blockedDomains || [];
    blocked.replaceChildren(...list.map(d => el('li', { class: 'chip' }, el('span', {}, d), iconBtn('close', `Quitar ${d}`, async () => { await set({ blockedDomains: list.filter(x => x !== d) }); drawBlocked(); }))));
    if (!list.length) blocked.append(el('li', { class: 'muted' }, 'Ninguno.'));
  };
  drawBlocked();

  /* Chrome's own password saving */
  const chromeBox = el('div', {});
  const api = () => chrome.privacy?.services?.passwordSavingEnabled;
  async function drawChrome() {
    let off = false;
    if (await chrome.permissions.contains({ permissions: ['privacy'] }) && api()) off = (await api().get({})).value === false;
    chromeBox.replaceChildren(line('Desactivar el guardado de contraseñas de Chrome', toggle({ checked: off, label: 'Desactivar el guardado de Chrome', onChange: run(async v => {
      // permissions.request must be the first await to keep the user gesture.
      if (!await chrome.permissions.request({ permissions: ['privacy'] })) { await drawChrome(); return; }
      if (v) await api().set({ value: false }); else await api().clear({});
      toast('Ajuste guardado', true);
      await drawChrome();
    }) }), 'Evita que Chrome ofrezca guardar además de Clavero. Pide un permiso opcional.'));
  }
  run(drawChrome)();

  /* Chrome only lets the user turn this on */
  const incognitoBox = el('div', {});
  run(async () => {
    if (await chrome.extension.isAllowedIncognitoAccess()) return;
    incognitoBox.append(line('Usar Clavero en incógnito', btn('Abrir', () => chrome.tabs.create({ url: `chrome://extensions/?id=${chrome.runtime.id}` })),
      'Activa «Permitir en modo Incógnito». Allí entra solo con la passkey de tus usuarios predeterminados.'));
  })();

  /* quick unlock */
  const quickBox = el('div', {});
  async function drawQuick() {
    const { quick } = await send('status');
    const bioOk = quick.bio || await bioAvailable();
    const change = fn => run(async () => { try { await fn(); } finally { await drawQuick(); } })();
    const master = () => promptPassword({ title: 'Contraseña maestra', text: 'Confirma que eres tú.' });
    quickBox.replaceChildren(
      line('Desbloquear con PIN', toggle({ checked: quick.pinSet, label: 'Desbloquear con PIN', onChange: on => change(async () => {
        if (!on) return send('setQuick', { pin: null });
        const pin = await promptPassword({ title: 'Elige un PIN', text: 'Mínimo 4 caracteres. Mejor 6 o más.', label: 'PIN' });
        if (!pin) return;
        if (pin.length < 4) throw new Error('short_pin');
        const again = await promptPassword({ title: 'Repite el PIN', label: 'PIN' });
        if (again === null) return;
        if (again !== pin) throw new Error('Los PIN no coinciden');
        const password = await master();
        if (!password) return;
        await send('setQuick', { pin, password });
        toast('PIN activado', true);
      }) }), 'Al abrir Chrome se pide una vez la contraseña maestra. Tras 5 fallos, también.'),
      line('Desbloquear con huella o rostro', bioOk ? toggle({ checked: !!quick.bio, label: 'Desbloquear con huella o rostro', onChange: on => change(async () => {
        if (!on) return send('setQuick', { bio: null });
        const password = await master();
        if (!password) return;
        let bio;
        try { bio = await bioCreate(); } catch (e) { throw e.name === 'NotAllowedError' ? new Error('Huella cancelada') : e; }
        await send('setQuick', { bio, password });
        toast('Huella activada', true);
      }) }) : '', bioOk ? 'Usa Windows Hello o Touch ID.' : 'Chrome no ofrece lector de huella en este equipo.'));
  }
  run(drawQuick)();

  const restartWarn = el('div', {});
  const drawRestart = () => restartWarn.replaceChildren(...(settings.lockOnRestart ? [] : [el('div', { class: 'pad' }, note('Sin bloqueo al reiniciar, la clave de la bóveda se guarda en el disco de este equipo. Quien acceda a tu perfil de Chrome podrá descifrarla.', 'warn'))]));
  drawRestart();

  /* master password */
  const oldPw = passwordInput('Contraseña actual'), newPw = passwordInput('Contraseña nueva', 'new-password'), newPw2 = passwordInput('Repite la nueva', 'new-password');
  const pwForm = el('form', { class: 'pad', on: { submit: run(async e => {
    e.preventDefault();
    if (newPw.value.length < 8) { toast('Usa al menos 8 caracteres'); return; }
    if (newPw.value !== newPw2.value) { toast('Las contraseñas no coinciden'); return; }
    await send('changePassword', { oldPassword: oldPw.value, newPassword: newPw.value });
    oldPw.value = newPw.value = newPw2.value = '';
    const {backup}=await chrome.storage.local.get('backup');
    if(backup && await confirmDialog({title:'Contraseña maestra cambiada',text:'La copia sigue protegida con la contraseña anterior. Renueva el código de recuperación para actualizarla.',ok:'Abrir copia en la nube',cancel:'Más tarde'})) await chrome.tabs.create({url:chrome.runtime.getURL('cloud/index.html')});
    else if(!backup)toast('Contraseña maestra cambiada',true);
  }) } }, field('Contraseña actual', oldPw), field('Contraseña nueva', newPw), field('Repite la nueva', newPw2), el('div', { class: 'actions' }, el('button', { class: 'btn primary', type: 'submit' }, 'Cambiar contraseña')));

  const mins = [[1, '1 minuto'], [5, '5 minutos'], [15, '15 minutos'], [30, '30 minutos'], [60, '1 hora'], [240, '4 horas'], [0, 'Nunca']];
  const secs = [[10, '10 segundos'], [20, '20 segundos'], [30, '30 segundos'], [60, '1 minuto'], [120, '2 minutos'], [300, '5 minutos']];
  const count = (n, one, many) => n ? `${n} ${n === 1 ? one : many}` : 'Ninguno';
  const panels = {
    copias: () => {
      drawFile(); run(drawCloud)();
      return [section('', cloud), section('', file),
        section('Traer y llevar', line('Traer contraseñas de otro gestor', btn('Importar', () => { location.hash = 'import'; }, '', 'download')), line('Sacar tus datos', btn('Exportar', () => { location.hash = 'export'; }, '', 'upload')))];
    },
    rellenar: () => [
      section('',
        sw('Rellenar al cargar la página', 'autofillOnLoad'),
        sw('Menú dentro de los campos', 'inlineMenu'),
        sw('Ofrecer guardar contraseñas', 'savePrompt'),
        sw('Ofrecer guardar códigos QR', 'offerCodes', 'Clavero lee el QR solo cuando pulsas Guardar.'),
        line('Registro en un clic', toggle({ checked: settings.quickSignup !== false, label: 'Registro en un clic', onChange: v => save({ quickSignup: v }) }), 'Rellena tus datos y una contraseña nueva, y la guarda al enviar.'),
        sw('Usar passkeys con Clavero', 'passkeys'),
        sw('Entrar al momento con tu passkey', 'passkeyNow', 'Cuando una web te pide la passkey, Clavero la usa sin preguntar. Apágalo para elegir siempre tú.')),
      section('',
        fold('Usuarios predeterminados', count(settings.defaultUsers?.length, 'usuario', 'usuarios'), el('p', { class: 'muted' }, 'Cuando haya varias cuentas, se rellena la que empiece por estos textos, en este orden. En un registro se usa el primero que aún no tenga cuenta en esa web.'), users, addForm(userInput, async v => {
          const list = settings.defaultUsers || [];
          if (!list.some(x => x.toLowerCase() === v.toLowerCase())) await saveUsers([...list, v]);
        })),
        fold('Webs donde Clavero no aparece', count(settings.blockedDomains?.length, 'web', 'webs').replace('Ninguno', 'Ninguna'), el('p', { class: 'muted' }, 'Sin autorrelleno, menú, avisos ni passkeys.'), blocked, addForm(domainInput, async v => {
          const host = v.toLowerCase().replace(/^[a-z]+:\/\//, '').split('/')[0];
          const list = settings.blockedDomains || [];
          if (host && !list.includes(host)) { await set({ blockedDomains: [...list, host] }); drawBlocked(); }
        })),
        line('Coincidencia predeterminada', picker('Coincidencia predeterminada', MATCH.map((l, n) => [n, l]), settings.defaultMatch ?? 0, v => save({ defaultMatch: Number(v) })), 'Cómo se decide que una cuenta es de una web.'),
        incognitoBox, chromeBox)],
    seguridad: () => [
      section('Para entrar', quickBox),
      section('Cuándo se cierra',
        line('Bloquear tras inactividad', picker('Bloquear tras inactividad', mins, settings.lockMinutes ?? 15, v => save({ lockMinutes: Number(v) }))),
        sw('Bloquear al bloquear el equipo', 'lockOnIdle'),
        sw('Bloquear al reiniciar el navegador', 'lockOnRestart', '', drawRestart),
        restartWarn,
        line('Vaciar portapapeles', picker('Vaciar portapapeles', secs, settings.clipboardSeconds ?? 30, v => save({ clipboardSeconds: Number(v) })))),
      section('', el('details', { class: 'fold' }, el('summary', {}, el('span', {}, 'Cambiar la contraseña maestra'), icon('chevron')), pwForm),
        line('Borrar Clavero de este equipo', btn('Borrar todo', async () => {
          if (!await confirmDialog({ title: 'Borrar todo', text: 'Se eliminan la bóveda local y los ajustes. No se puede deshacer.', ok: 'Borrar', cancel: 'Cancelar', danger: true })) return;
          const password = await promptPassword({ title: 'Contraseña maestra', text: 'Confirma para borrar.' });
          if (password === null) return;
          await send('wipe', { password });
          await boot();
        }, 'danger', 'trash'), 'El archivo de la copia no se toca.'))],
    aspecto: () => [section('', line('Tema', seg([['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']], settings.theme || 'auto', v => save({ theme: v }), 'Tema')), sw('Sonidos', 'sounds'))],
  };

  const box = el('div', { class: 'panel' });
  const tabs = el('nav', { class: 'seg places', 'aria-label': 'Apartados de Ajustes' }, PLACES.map(([id, label]) => el('a', { href: '#settings/' + id, dataset: { place: id } }, label)));
  let at = -1;
  page.turn = () => {
    const next = Math.max(0, PLACES.findIndex(([id]) => '#settings/' + id === location.hash));
    if (next === at) return;
    [...tabs.children].forEach((a, i) => i === next ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    box.replaceChildren(...panels[PLACES[next][0]]());
    if (at >= 0) { enter([...box.children], { x: Math.sign(next - at) * 20, y: 0 }); scrollTo(0, 0); }
    at = next;
  };
  page.turn();
  page.append(el('header', { class: 'page-head' }, el('h1', {}, 'Ajustes'), slide(tabs)), backupNotice(), box);
  const changed = (c, area) => {
    if (!page.isConnected) return chrome.storage.onChanged.removeListener(changed);
    if (area !== 'local' || PLACES[at][0] !== 'copias') return;
    if (c.backup || c.linked) run(drawCloud)();
    // never under the fingers of who is typing a path
    if (c.sourceState && !file.contains(document.activeElement)) { status.sourceState = c.sourceState.newValue; drawFile(); }
  };
  chrome.storage.onChanged.addListener(changed);
}

/* ---------- global ---------- */
addEventListener('hashchange', e => { if (view?.querySelector('.page-settings') && /#settings\b/.test(e.newURL)) view.querySelector('.page-settings').turn(); else route(); });
addEventListener('beforeunload', e => { if (vault.dirty) e.preventDefault(); });
addEventListener('keydown', e => {
  if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) {
    const s = document.querySelector('.search');
    if (s) { e.preventDefault(); s.focus(); }
  }
});
chrome.storage.onChanged.addListener((changes, area) => {
  // Lock or unlock from the popup, the timer or idle: redraw so no secrets stay on screen.
  if (area === 'session' && changes.key && (!changes.key.newValue) !== (!view)) boot();
});
boot();

chrome.runtime.onMessage.addListener(m => { if (m.type === 'hush.locked') boot(); if (m.type === 'hush.changed' && !vault.dirty && !location.hash.startsWith('#settings')) boot(); });
