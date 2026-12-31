// Orchestrator: autofill, two-step logins, inline menu, save prompt.
(() => {
  const H = (globalThis.__hush ||= {});
  if (H.started || !H.detect || !H.menu) return;
  H.started = true;

  const top_ = window === window.top;
  const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  let sameOrigin = top_;
  try { sameOrigin ||= window.top.location.origin === location.origin; } catch {}

  const typed = new WeakSet(); // edited by the user
  const filled = new WeakSet(); // autofilled once
  const ours = new WeakMap(); // password field -> {id, value} Clavero put there
  const seen = new WeakSet(); // already reported to the worker
  let cfg = { inlineMenu: true, savePrompt: true, blocked: false };
  let matches = null; // login Mini[] cache
  let chosen = null; // credential picked on this page (two-step)
  let lastUser = '';
  let asked = false;
  let dead = false;
  let stop = null;

  async function send(type, payload = {}) {
    if (dead) return null;
    try {
      return await chrome.runtime.sendMessage({ type, ...payload });
    } catch (e) {
      if (!chrome.runtime?.id || /invalidated/i.test(e?.message)) { dead = true; stop?.(); H.menu.hide(); }
      return null;
    }
  }

  function setValue(el, value) {
    const proto = el instanceof HTMLSelectElement ? HTMLSelectElement : el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // A ring that opens and fades: this field was filled by Clavero. Once per field, and never while typing.
  const lit = new WeakSet();
  function glow(el) {
    if (lit.has(el) || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lit.add(el);
    el.animate({ boxShadow: ['0 0 0 0 rgba(179,19,43,.55)', '0 0 0 7px rgba(179,19,43,0)'] }, { duration: 700, easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  function put(el, value, explicit) {
    if (!el || !value) return;
    if (!explicit && (filled.has(el) || typed.has(el) || el.value)) return;
    filled.add(el);
    if (explicit) typed.delete(el);
    setValue(el, value);
    glow(el);
  }

  function putPassword(el, fill, explicit) {
    put(el, fill.password, explicit);
    if (el && fill.password && el.value === fill.password) ours.set(el, { id: fill.id, value: fill.password });
  }

  function putTotp(el, code, explicit) {
    if (!el || !code) return;
    if (el.maxLength === 1) { // one box per digit
      let box = el.parentElement;
      for (let i = 0; box && i < 3 && box.querySelectorAll('input').length < code.length; i++) box = box.parentElement;
      const cells = [...(box?.querySelectorAll('input') || [])].filter((c) => c.maxLength === 1);
      if (cells.length >= code.length) { [...code].forEach((d, i) => put(cells[i], d, explicit)); return; }
    }
    put(el, code, explicit);
  }

  const plain = H.plain;

  // A list the page or the user already chose from is only changed by an explicit pick.
  function setSelect(el, wanted, explicit, key) {
    if (!explicit && (filled.has(el) || el.selectedIndex > 0)) return;
    const o = H.idPick([...el.options].map((x) => ({ value: x.value, text: x.text })), wanted.filter(Boolean), key);
    if (!o) return;
    filled.add(el);
    setValue(el, o.value);
    glow(el);
  }

  // A list the site draws by itself: open it as a person would, and take the option once it shows.
  const press = (el) => { for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) el.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, { bubbles: true, cancelable: true, composed: true, button: 0 })); };
  async function choose(el, wanted, key) {
    filled.add(el);
    const box = el.localName === 'input', before = box ? el.value : el.textContent;
    press(el);
    if (box && !el.readOnly) setValue(el, wanted[0]);
    for (let i = 0; i < 12; i++) {
      await new Promise((r) => setTimeout(r, 80));
      if (!el.isConnected) return;
      const id = el.getAttribute('aria-controls') || el.getAttribute('aria-owns'), root = (id && el.getRootNode().getElementById?.(id)) || document;
      const list = [...root.querySelectorAll('[role=option]')].filter((o) => o.getAttribute('aria-disabled') !== 'true' && H.visible(o));
      const hit = H.idPick(list.map((o) => ({ o, value: o.dataset.value || '', text: o.textContent })), wanted, key);
      if (hit) { press(hit.o); glow(el); return; }
    }
    if (box && !el.readOnly) setValue(el, before);
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
    filled.delete(el);
  }

  const same = (a, b) => (a || '').trim().toLowerCase() === (b || '').trim().toLowerCase();

  function fillCard(f, card) {
    const mm = String(card.expMonth || '').padStart(2, '0');
    const yyyy = String(card.expYear || '').length === 2 ? '20' + card.expYear : String(card.expYear || '');
    const one = (el, v, alts) => el && (el.localName === 'select' ? setSelect(el, [v, ...(alts || [])], true) : put(el, v, true));
    one(f.number, card.number);
    one(f.name, card.cardholderName);
    one(f.code, card.code);
    if (card.expMonth) one(f.expMonth, mm, [String(+card.expMonth)]);
    if (yyyy) one(f.expYear, f.expYear?.maxLength === 2 ? yyyy.slice(2) : yyyy, [yyyy.slice(2)]);
    if (card.expMonth && yyyy && f.exp) {
      const long = f.exp.maxLength >= 7 || /yyyy|aaaa/i.test(f.exp.placeholder);
      put(f.exp, f.exp.type === 'month' ? `${yyyy}-${mm}` : `${mm}/${long ? yyyy : yyyy.slice(2)}`, true);
    }
  }

  // explicit: a click asked for it. What the person typed in other fields stays as it is.
  let later = [];
  async function fillIdentity(d, id, explicit = true, anchor) {
    later.forEach(clearTimeout);
    const lists = writeIdentity(d, id, explicit, anchor);
    // Cities that load after the state, steps that open as others are filled.
    const url = location.href;
    later = [350, 1000, 2200, 4500].map((ms) => setTimeout(() => { if (location.href === url && !dead) writeIdentity(detectAt(anchor), id, false); }, ms));
    for (const [el, list, k] of lists) await choose(el, list, k); // one at a time: only one can be open
  }
  function writeIdentity(d, id, explicit, anchor) {
    const f = explicit || !Object.keys(d.identity).length ? d.idFields : d.identity, v = H.idValues(id, f), lists = [];
    if (!explicit && !later.length && !Object.keys(d.identity).length) return lists;
    for (const [k, el] of [...Object.entries(f), ...d.again]) {
      if (!v[k] || (explicit && el !== anchor && typed.has(el) && el.value)) continue;
      if (el.localName === 'select') setSelect(el, v[k], explicit, k);
      else if (el.getAttribute('role') === 'combobox' || el.localName === 'button') { if (explicit) lists.push([el, v[k], k]); }
      else put(el, H.idWrite(el, k, v[k]), explicit);
    }
    // The person's own fields go where the form uses the same words.
    const own = [...(id.custom || [])];
    for (const [name, el] of d.own) put(el, own.find((c) => c[0] === name)?.[1], explicit);
    if (own.length) for (const el of d.unknown) {
      const h = ` ${plain(`${H.hint(el)} ${H.beside(el)}`)} `, c = own.find(([name]) => plain(name).length > 2 && h.includes(` ${plain(name)} `));
      if (!c || (typed.has(el) && el.value)) continue;
      if (el.localName === 'select') setSelect(el, [c[1]], explicit); else if (el.localName !== 'button') put(el, c[1], explicit);
    }
    if (explicit) for (const [k, list] of H.choices(d.root)) { const hit = v[k] && !f[k] && H.idPick(list, v[k], k); if (hit) hit.el.click(); }
    return lists;
  }

  // Detection scoped to the form of `anchor` when it has one.
  const detectAt = (anchor) => { const root = anchor?.isConnected && anchor.form ? anchor.form : document; return Object.assign(H.detect(root, anchor), { root }); };

  function apply(fill, explicit, anchor, d = detectAt(anchor)) {
    if (fill.kind === 'card') return fillCard(d.card, fill.card);
    if (fill.kind === 'identity') return fillIdentity(d, fill.identity, true, anchor);
    if (fill.kind === 'totp') return putTotp(d.totp, fill.totp, explicit);
    if (explicit) chosen = fill;
    put(d.username, fill.username, explicit);
    const mismatch = !explicit && d.username?.value && fill.username && !same(d.username.value, fill.username);
    if (!mismatch) putPassword(d.password, fill, explicit);
    putTotp(d.totp, fill.totp, explicit);
  }

  async function fetchFill(id, kind = 'login', quiet = false) {
    const r = await send('page.fill', { id, kind, quiet });
    if (r?.ok) return r.fill;
    if (r?.error === 'reprompt') { H.menu.note(H.menu.reprompt); send('page.openPopup'); }
    return null;
  }

  function showPrompt(p) {
    if (p && cfg.savePrompt && !cfg.blocked) H.menu.prompt(p, (action) => send('page.saveDecision', { action }));
  }

  const wantsEmail = (el) => {
    if (!el) return false;
    const s = `${el.name} ${el.id} ${el.placeholder} ${el.getAttribute('aria-label') || ''} ${el.labels?.[0]?.textContent || ''}`;
    return el.type === 'email' || /\bemail\b/.test(el.autocomplete) || (/e-?mail|correo/i.test(s) && !/user|usuario/i.test(s));
  };
  const signupForm = (d) => d.signup && !/reset|recover|restablec|recuper|change|cambi|forgot|olvid/i
    .test(`${location.pathname} ${document.title} ${(d.newPasswords[0] || d.username)?.form?.getAttribute('action') || ''}`);

  async function quickSave(anchor) {
    const d = detectAt(anchor);
    const r = await send('page.quickSave', { username: d.username?.value || lastUser, wantsEmail: wantsEmail(d.username), signup: signupForm(d) });
    if (!r?.ok) { if (r?.error === 'locked') send('page.openPopup'); return; }
    const targets = d.newPasswords.length ? d.newPasswords : [d.password || anchor];
    const done = targets.filter(Boolean).map((t) => [t, t.value]);
    done.forEach(([t]) => put(t, r.value, true)); // an explicit click: the field must match what was saved
    if (d.username && !d.username.value) put(d.username, r.username, true);
    lastSent = JSON.stringify({ username: r.username, password: r.value });
    lastAt = Date.now();
    showSaved(r, () => done.forEach(([t, before]) => { if (t.value === r.value) setValue(t, before); }));
  }

  function showSaved(s, after) {
    H.menu.saved(s, async () => {
      if (!(await send('page.quickUndo', { undo: s.undo }))?.ok) return false;
      after?.();
      return true;
    });
  }

  async function ready(d) {
    asked = true;
    const res = await send('page.ready', {
      hasLogin: !!(d.password || d.newPasswords.length),
      hasUsernameOnly: !!(d.username && !d.password && !d.newPasswords.length),
      hasTotp: !!d.totp,
      hasCard: Object.keys(d.card).length > 0,
      hasIdentity: Object.keys(d.identity).length > 0,
      signs: d.unknown.slice(0, 60).map(H.sign),
      signup: signupForm(d),
      wantsEmail: wantsEmail(d.username),
    });
    if (!res?.ok) return;
    cfg = res;
    if (res.learned) H.learned = new Map([...(H.learned || []), ...res.learned]);
    scheduleOffer();
    matches = res.locked ? null : res.matches;
    showPrompt(res.pending);
    if (res.saved) showSaved(res.saved);
    if (res.blocked || !secure || !sameOrigin) return;
    let fill = res.autofill;
    const now = H.detect();
    if (res.quick) {
      const { username, email, password } = res.quick;
      // with its own e-mail field next to it, the user name goes without the domain
      put(now.username, now.identity.email && !wantsEmail(now.username) ? username.split('@')[0] : username, false);
      if (signupForm(now)) {
        now.newPasswords.forEach((t) => put(t, password, false));
        fillIdentity(now, { ...res.identity, username: username.split('@')[0], ...(email && { email }) }, false);
        return;
      }
    }
    if (res.identity && Object.keys(now.identity).length) fillIdentity(now, res.identity, false);
    // signup / change-password forms never get the old password
    if (now.newPasswords.length && !now.password) return;
    if (fill?.kind === 'login') {
      const user = now.username?.value || lastUser;
      let id = null;
      if (chosen && chosen.id !== fill.id && (!user || same(user, chosen.username))) fill = chosen;
      else if (user && !same(user, fill.username)) id = matches?.find((m) => same(m.username, user) && !m.reprompt)?.id;
      if (id) fill = (await fetchFill(id)) || fill;
      else if (lastUser && !now.username && !same(lastUser, fill.username)) return; // other account typed in step 1
    } else if (!fill && chosen) fill = chosen;
    if (fill && !res.quick) apply(fill, false, null, now);
  }

  const qrSelector='img, canvas, svg, table, a[href^="otpauth://totp/" i]';
  let offered='',offerTimer,setupContext;
  const es=/^es/i.test(navigator.language);
  function rectangle(el){
    const r=el.getBoundingClientRect();
    if (r.x<0 || r.y<0 || r.right>innerWidth+1 || r.bottom>innerHeight+1 || !el.checkVisibility?.({checkOpacity:true,checkVisibilityCSS:true}))return;
    if(el.localName!=='a' && (Math.min(r.width,r.height)<80 || Math.max(r.width,r.height)>740 || Math.abs(r.width-r.height)>r.width*.2))return;
    if(!r.width||!r.height)return;
    return {x:r.x,y:r.y,w:r.width,h:r.height,vw:innerWidth,vh:innerHeight};
  }
  function scheduleOffer(){
    if(!top_||!secure||!cfg.offerCodes||cfg.blocked||document.hidden||offered===location.href||offerTimer)return;
    offerTimer=setTimeout(()=>{offerTimer=null;offer();},180);
  }
  function offer(){
    if(offered===location.href || dead || !cfg.offerCodes || cfg.blocked || document.hidden || !document.hasFocus())return;
    const link=[...document.querySelectorAll('a[href^="otpauth://totp/" i]')].find(rectangle);
    let choices=[];
    if(!link){
      choices=[...document.querySelectorAll('img,canvas,svg,table')].filter(rectangle);
      if(!choices.length)return;
      if(setupContext===undefined){
        const text=plain((document.body?.innerText||'').slice(0,40000));
        const setup=/authenticator app|app (?:de )?autenticacion|aplicacion (?:de )?autenticacion|google authenticator|microsoft authenticator|two.factor authentication|verificacion en dos pasos|autenticacion de dos factores|\b(?:totp|2fa)\b/.test(text);
        setupContext=setup && /scan|escanea|configura|set ?up|qr|clave de configuracion/.test(text);
      }
      if(!setupContext)return;
      const score=e=>(/qr|authenticator/i.test([e.id,e.getAttribute('alt'),e.getAttribute('aria-label'),e.getAttribute('class')].join(' '))?1000:0)+e.getBoundingClientRect().width;
      choices=choices.sort((a,b)=>score(b)-score(a)).slice(0,4);
    }
    const url=location.href;
    if(H.menu.offerCode(cfg.locked,async action=>{
      if(location.href!==url || (link && !link.isConnected) || document.hidden || action==='later')return;
      if(action==='never'){await send('page.codeNever');cfg.blocked=true;return;}
      if(cfg.locked){offered='';await send('page.openPopup');return;}
      // Dismiss our overlay and wait for paint before reading up to four candidate regions.
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
      const rects=choices.filter(e=>e.isConnected).map(rectangle).filter(Boolean);
      if(location.href!==url || document.hidden)return;
      const r=await send('page.codeRead',link?{link:link.getAttribute('href')}:{rects});
      if(!r?.ok){
        H.menu.note(r?.error==='duplicate_otp'?(es?'Este código ya está en Clavero.':'Already saved in Clavero.'):(es?'No se pudo leer el QR. Abre Códigos en Clavero para añadirlo.':'Could not read the QR. Open Codes in Clavero to add it.'));
      }
    }))offered=url;
  }
  if(top_&&secure){
    H.qrTextChanged=()=>{
      if(setupContext===undefined)return;
      setupContext=undefined;
      scheduleOffer();
    };
    H.qrChange=n=>{if(cfg.offerCodes && offered!==location.href && n.nodeType===1 && (n.matches(qrSelector)||n.querySelector(qrSelector)))scheduleOffer();};
    addEventListener('focus',scheduleOffer);
    addEventListener('scroll',scheduleOffer,{passive:true});
    document.addEventListener('load',e=>{if(e.target.localName==='img')scheduleOffer();},true);
  }

  function scan() {
    scheduleOffer();
    if (dead) return;
    // cheap bail out: nothing to do on pages without inputs
    const d = H.detect();
    const fresh = [d.username, d.password, d.totp, ...d.newPasswords, d.card.number, ...Object.values(d.identity), ...(d.unknown.length > 1 ? d.unknown : [])]
      .filter((el) => el && !seen.has(el));
    fresh.forEach((el) => seen.add(el));
    if (fresh.length || (top_ && !asked)) ready(d);
  }

  // ---------- inline menu ----------
  const keyOf = (o, el) => Object.keys(o).find((k) => o[k] === el);

  async function openMenu(el) {
    if (!cfg.inlineMenu || cfg.blocked || !secure || !el) return;
    const d = detectAt(el);
    if (openIdentity(el, d) || el.localName !== 'input') return;
    const isNew = d.newPasswords.includes(el);
    const kind = el === d.username || el === d.password || isNew ? 'login' : el === d.totp ? 'totp' : keyOf(d.card, el) ? 'card' : null;
    if (!kind && el.type !== 'password') return;
    let list = [];
    let locked = false;
    if (!isNew && kind) {
      if (kind === 'login' && matches?.length) list = matches;
      else {
        const r = await send('page.matches', { kind });
        if (!r?.ok) return;
        locked = r.locked;
        list = r.matches || [];
        if (kind === 'login' && !locked) matches = list;
      }
    }
    if (H.deepActive() !== el) return;
    H.menu.show(el, {
      matches: list,
      locked,
      onPick: async (id) => { const f = await fetchFill(id, kind); if (f) apply(f, true, el); },
      onGenerate: el.type === 'password' && sameOrigin && top_ ? () => quickSave(el) : undefined,
      onUnlock: () => send('page.openPopup'),
    });
  }

  // ---------- the person's data ----------
  const personal = (el, d) => el !== d.username && el !== d.password && el !== d.totp && !d.newPasswords.includes(el) && !keyOf(d.card, el)
    && (keyOf(d.idFields, el) || d.again.find((x) => x[1] === el)?.[0] || d.own.some((x) => x[1] === el) && 'own'
      || (d.unknown.includes(el) && (Object.keys(d.idFields).length || d.unknown.length > 2) && 'unknown'));

  // The key next to the field, and the list below it while the field is empty.
  function openIdentity(el, d) {
    const key = personal(el, d);
    if (!key || (!cfg.identities && !cfg.locked)) return false;
    if (cfg.locked && key === 'unknown') return true;
    H.menu.badge(el, () => identityMenu(el, key, true));
    if (key !== 'unknown' && el.localName === 'input' && !el.value) identityMenu(el, key);
    return true;
  }
  async function identityMenu(el, key, clicked) {
    const r = await send('page.matches', { kind: 'identity' });
    if (!r?.ok) return;
    if (r.locked) { if (clicked) return send('page.openPopup'); return H.menu.show(el, { locked: true, onUnlock: () => send('page.openPopup') }); }
    const list = r.matches || [], known = key !== 'unknown';
    const all = async (id) => { const f = await fetchFill(id, 'identity'); if (f) { H.menu.hide(); apply(f, true, el); } };
    if (clicked && known && list.length === 1) return all(list[0].id); // one person, one click
    if (!clicked && H.deepActive() !== el) return;
    if (!known && list.length === 1) return piecesMenu(el, list[0].id);
    H.menu.show(el, { matches: list, sub: known ? H.menu.all : '', onPick: known ? all : (id) => piecesMenu(el, id), onPieces: known && list[0] ? () => piecesMenu(el, list[0].id) : undefined });
  }
  // One piece for one field. The site is remembered, so the next time it goes there by itself.
  async function piecesMenu(el, id) {
    const f = await fetchFill(id, 'identity', true);
    if (!f) return;
    H.menu.show(el, { matches: H.idPieces(f.identity), title: H.menu.choose, onPick: (key) => putPiece(el, key, f.identity) });
  }
  function putPiece(el, key, id) {
    const own = key.startsWith('custom:'), list = own ? [id.custom.find((c) => c[0] === key.slice(7))?.[1]] : H.idValues(id, {})[key];
    if (!list?.[0]) return;
    if (el.localName === 'select') setSelect(el, list, true, key);
    else if (el.localName === 'button' || el.getAttribute('role') === 'combobox') choose(el, list, key);
    else put(el, own ? list[0] : H.idWrite(el, key, list), true);
    const sign = H.sign(el);
    (H.learned ||= new Map()).set(sign, key);
    send('page.learn', { sign, key });
  }

  // ---------- typing ----------
  // Writes the rest of the user name, selected, so the next key replaces it and Backspace removes it.
  function complete(el, e) {
    const start = el.value;
    if (!start || e.isComposing || e.inputType !== 'insertText' || el.type === 'email') return; // email inputs have no selection
    if (el.selectionStart !== start.length) return;
    const names = matches.map((m) => m.username || '').filter((u) => u.toLowerCase().startsWith(start.toLowerCase()));
    if (!names.length || names.some((u) => same(u, start))) return;
    const whole = start + names[0].slice(start.length);
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, whole);
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    if (el.value === whole) el.setSelectionRange(start.length, whole.length);
  }

  // The password follows the user name. One the user typed is never touched.
  async function follow(el) {
    const { password: pw, totp } = detectAt(el);
    const mine = () => pw && (!pw.value || pw.value === ours.get(pw)?.value);
    const m = matches.find((x) => same(x.username, el.value) && !x.reprompt);
    if (chosen && chosen.id !== m?.id) chosen = null;
    if (pw?.value && mine()) {
      if (ours.get(pw).id === m?.id) return;
      setValue(pw, '');
    }
    const fill = m && (await fetchFill(m.id, 'login', true));
    if (!fill || !same(el.value, fill.username)) return;
    chosen = fill;
    if (mine()) putPassword(pw, fill, true);
    putTotp(totp, fill.totp, !!totp && !typed.has(totp));
  }

  async function onType(el, e) {
    if (!cfg.inlineMenu || cfg.blocked || !secure) return H.menu.hide();
    const d = detectAt(el);
    const query = el.value;
    const pick = (kind) => async (id) => { const f = await fetchFill(id, kind); if (f) apply(f, true, el); };
    if (el === d.username) {
      if (!matches?.length || (d.newPasswords.length && !d.password)) return H.menu.hide(); // sign-up
      const q = query.trim().toLowerCase();
      const starts = (m) => m.username.toLowerCase().startsWith(q);
      const list = matches.filter((m) => starts(m) || `${m.username}\n${m.name}`.toLowerCase().includes(q))
        .sort((a, b) => starts(b) - starts(a));
      if (sameOrigin) { complete(el, e); follow(el); } // other frames: only on an explicit pick
      const done = same(list[0]?.username, el.value);
      if (!q || !list.length || (list.length === 1 && done)) return H.menu.hide();
      return H.menu.show(el, { matches: list, typing: !done, onPick: pick('login') });
    }
    const key = !keyOf(d.card, el) && personal(el, d);
    if (key) {
      if (query.trim().length < 2 || !cfg.identities) return H.menu.hide();
      const r = await send('page.typed', { query });
      if (el.value !== query || H.deepActive() !== el) return;
      return H.menu.show(el, { matches: (r?.found || []).filter((x) => x.value !== query).map((x) => ({ id: x.value, name: x.value, username: H.idLabel(x.key) })), typing: true, onPick: (value) => put(el, value, true) });
    }
    const kind = keyOf(d.card, el) ? 'card' : null;
    if (!kind || !query) return H.menu.hide();
    const r = await send('page.matches', { kind, field: keyOf(d[kind], el), query });
    if (el.value !== query || H.deepActive() !== el) return;
    if (r?.exact && sameOrigin) { H.menu.hide(); return pick(kind)(r.exact); }
    H.menu.show(el, { matches: r?.matches || [], typing: true, onPick: pick(kind) });
  }

  function fillNew(value, el) {
    const d = detectAt(el);
    const targets = d.newPasswords.length ? d.newPasswords : [el || d.password].filter((x) => x?.localName === 'input');
    targets.forEach((t) => put(t, value, true));
  }

  const target = (e) => e.composedPath()[0];
  const FIELD = 'input,select,textarea,button[aria-haspopup=listbox],[role=combobox]';
  const onFocus = (e) => { const el = target(e)?.closest?.(FIELD); if (e.isTrusted && el) openMenu(el); };
  document.addEventListener('focusin', onFocus, true);
  document.addEventListener('click', onFocus, true);

  document.addEventListener('input', (e) => {
    const el = target(e);
    if (!e.isTrusted || !/^(input|textarea)$/.test(el?.localName)) return;
    typed.add(el);
    onType(el, e);
  }, true);

  // ---------- capture credentials ----------
  let lastSent = '';
  let lastAt = 0;

  function remember(d) {
    const v = d.username?.value.trim();
    if (v) lastUser = v;
  }

  async function capture(from) {
    if (cfg.blocked || !secure) return;
    const d = detectAt(from);
    remember(d);
    const current = d.password?.value || '';
    const next = d.newPasswords.map((p) => p.value).filter(Boolean);
    if (next.length > 1 && next[next.length - 1] !== next[next.length - 2]) return; // confirmation mismatch
    const neu = next[next.length - 1] || '';
    if (!current && !neu) return;
    // password step of a two-step login often keeps the user in a hidden field
    const username = d.username?.value.trim() || lastUser ||
      document.querySelector('input[autocomplete~="username"]')?.value || '';
    const msg = { username, password: current || neu };
    if (current && neu) msg.newPassword = neu;
    const key = JSON.stringify(msg);
    if (key === lastSent && Date.now() - lastAt < 3000) return;
    lastSent = key;
    lastAt = Date.now();
    const r = await send('page.submitted', msg);
    if (r?.ok) showPrompt(r.prompt);
    if (r?.saved) showSaved(r.saved);
  }

  document.addEventListener('submit', (e) => {
    const form = target(e);
    const input = form?.querySelector?.('input[type=password]') || form?.querySelector?.('input');
    if (input) capture(input);
  }, true);

  document.addEventListener('keydown', (e) => {
    const el = target(e);
    if (e.isTrusted && e.key === 'Enter' && el?.localName === 'input') capture(el);
  }, true);

  const SUBMITISH = /log ?in|sign ?in|sign ?up|iniciar|acceder|entrar|ingresar|continu|siguiente|next|regist|crear|create|guardar|save|cambiar|change|update|actualizar|enviar|submit|confirm/i;
  document.addEventListener('click', (e) => {
    if (!e.isTrusted) return;
    const b = e.composedPath().find((n) => n.matches?.('button,input[type=submit],input[type=image],[role=button],a[href="#"]'));
    if (!b) return;
    const submit = (b.form && b.type === 'submit') || SUBMITISH.test(`${b.textContent} ${b.value || ''} ${b.getAttribute('aria-label') || ''} ${b.id}`);
    if (!submit) return;
    const input = b.form?.querySelector('input[type=password]') || b.form?.querySelector('input');
    capture(input);
  }, true);

  document.addEventListener('change', (e) => {
    const el = target(e);
    if (e.isTrusted && el?.localName === 'input' && el.type !== 'password' && H.detect().username === el) remember({ username: el });
  }, true);

  // ---------- worker messages ----------
  chrome.runtime.onMessage.addListener((msg, sender, reply) => {
    if (sender.id !== chrome.runtime.id) return;
    if (msg?.type==='cs.codeReceipt' && top_ && msg.url===location.href) {
      H.menu.note(es?'Código guardado en Clavero.':'Code saved in Clavero.');
      reply({ok:true});return;
    }
    if (msg?.type==='cs.codeSaved' && top_ && msg.url===location.href) {
      const undo=async()=>!!(await send('page.codeUndo',{undo:msg.undo}))?.ok;
      if(!msg.code || document.hidden){
        H.menu.codeSaved(location.host,undo);
        reply({ok:true});return;
      }
      const input=H.detect().totp;
      const rect=input?.getBoundingClientRect();
      const canFill=input && H.visible(input) && rect.bottom>0 && rect.top<innerHeight && rect.right>0 && rect.left<innerWidth &&
        (!input.value || filled.has(input)) && !typed.has(input);
      if(canFill)putTotp(input,msg.code,filled.has(input));
      const label=canFill?[location.host,msg.username].filter(Boolean).join(' · '):(es?'Cópialo desde Clavero · ':'Copy from Clavero · ')+msg.code;
      H.menu.codeSaved(label,undo);
      reply({ok:true});
    } else if (msg?.type === 'cs.fill') {
      const ok = msg.origin === location.origin;
      if (ok) apply(msg.fill, true, H.deepActive());
      reply({ ok });
    } else if (msg?.type === 'cs.shortcutFill') {
      (async () => {
        const anchor = H.deepActive();
        const d = detectAt(anchor);
        if (!d.username && !d.password && !d.totp) return reply({ ok: false });
        const r = await send('page.matches', { kind: 'login' });
        const fill = r?.matches?.[0] && (await fetchFill(r.matches[0].id));
        if (fill) apply(fill, true, anchor);
        else if (r?.locked) send('page.openPopup');
        reply({ ok: !!fill });
      })();
      return true;
    } else if (msg?.type === 'cs.generate') {
      const a = H.deepActive();
      fillNew(msg.value, a?.localName === 'input' ? a : null);
      reply({ ok: true });
    } else if (msg?.type === 'cs.lockState') {
      matches = null;
      cfg.locked=msg.locked; H.menu.hideCode(); offered='';scheduleOffer();
      chosen = null;
      H.menu.hide();
      if (!msg.locked) {
        const d = H.detect();
        if (d.username || d.password || d.totp || Object.keys(d.idFields).length) ready(d);
      }
      reply({ ok: true });
    }
  });

  stop = H.observe(scan);
  scan();
})();
