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

  const plain = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

  // A list the page or the user already chose from is only changed by an explicit pick.
  function setSelect(el, wanted, explicit) {
    if (!explicit && (filled.has(el) || el.selectedIndex > 0)) return;
    const list = wanted.filter(Boolean).map(plain), options = [...el.options];
    const o = list.map((w) => options.find((x) => plain(x.value) === w || plain(x.text) === w)).find(Boolean)
      || options.find((x) => list.some((w) => w.length > 3 && plain(x.text).length > 3 && (plain(x.text).startsWith(w) || w.startsWith(plain(x.text)))));
    if (!o) return;
    filled.add(el);
    setValue(el, o.value);
    glow(el);
  }

  // "CO", "Colombia": every way to write the same country, the full name in the browser's language first.
  function countryNames(country) {
    const langs = [navigator.language, 'es', 'en'].map((l) => new Intl.DisplayNames(l, { type: 'region', fallback: 'none' }));
    const of = (code) => langs.map((d) => d.of(code)).filter(Boolean);
    let code = /^[a-z]{2}$/i.test(country.trim()) ? country.trim().toUpperCase() : '';
    for (let a = 65; !code && a < 91; a++) for (let b = 65; !code && b < 91; b++) {
      const c = String.fromCharCode(a, b);
      if (of(c).some((n) => plain(n) === plain(country))) code = c;
    }
    return code ? [...new Set([...of(code), code])] : [country];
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

  function fillIdentity(f, id, explicit = true) {
    const v = { ...id, fullName: [id.firstName, id.middleName, id.lastName].filter(Boolean).join(' ') };
    for (const [k, el] of Object.entries(f)) {
      if (!v[k]) continue;
      const names = k === 'country' ? countryNames(v[k]) : [v[k]];
      if (el.localName === 'select') setSelect(el, names, explicit);
      else put(el, names[0], explicit);
    }
  }

  // Detection scoped to the form of `anchor` when it has one.
  const detectAt = (anchor) => H.detect(anchor?.isConnected && anchor.form ? anchor.form : document);

  function apply(fill, explicit, anchor, d = detectAt(anchor)) {
    if (fill.kind === 'card') return fillCard(d.card, fill.card);
    if (fill.kind === 'identity') return fillIdentity(d.identity, fill.identity);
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
      signup: signupForm(d),
      wantsEmail: wantsEmail(d.username),
    });
    if (!res?.ok) return;
    cfg = res;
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
        fillIdentity(now.identity, { ...res.identity, username: username.split('@')[0], ...(email && { email }) }, false);
        return;
      }
    }
    if (res.identity) fillIdentity(now.identity, res.identity, false);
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
    const fresh = [d.username, d.password, d.totp, ...d.newPasswords, d.card.number, ...Object.values(d.identity)]
      .filter((el) => el && !seen.has(el));
    fresh.forEach((el) => seen.add(el));
    if (fresh.length || (top_ && !asked)) ready(d);
  }

  // ---------- inline menu ----------
  const keyOf = (o, el) => Object.keys(o).find((k) => o[k] === el);

  async function openMenu(el) {
    if (!cfg.inlineMenu || cfg.blocked || !secure || el?.localName !== 'input') return;
    const d = detectAt(el);
    const isNew = d.newPasswords.includes(el);
    const kind = el === d.username || el === d.password || isNew ? 'login' : el === d.totp ? 'totp' : keyOf(d.card, el) ? 'card' : keyOf(d.identity, el) ? 'identity' : null;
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
    const kind = keyOf(d.card, el) ? 'card' : keyOf(d.identity, el) ? 'identity' : null;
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
  const onFocus = (e) => { if (e.isTrusted && target(e)?.localName === 'input') openMenu(target(e)); };
  document.addEventListener('focusin', onFocus, true);
  document.addEventListener('click', onFocus, true);

  document.addEventListener('input', (e) => {
    const el = target(e);
    if (!e.isTrusted || el?.localName !== 'input') return;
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
        if (d.username || d.password || d.totp) ready(d);
      }
      reply({ ok: true });
    }
  });

  stop = H.observe(scan);
  scan();
})();
