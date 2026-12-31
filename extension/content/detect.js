// Field detection (es/en). autocomplete first, then type, then name/id/placeholder/aria/label.
(() => {
  const H = (globalThis.__hush ||= {});
  if (H.detect) return;

  const roots = new Set(); // open shadow roots
  let scanned = false;

  function findShadows(node) {
    if (!node) return false;
    let found = false;
    const check = (el) => {
      const s = el.shadowRoot;
      if (s && !roots.has(s)) { roots.add(s); found = true; H.onShadow?.(s); findShadows(s); }
    };
    if (node.nodeType === 1) check(node);
    for (const el of node.querySelectorAll?.('*') || []) check(el);
    return found;
  }

  function fields(root) {
    if (!scanned) { scanned = true; findShadows(document.documentElement); }
    const list = [...root.querySelectorAll('input,select,textarea')];
    if (root === document) {
      for (const r of roots) {
        if (!r.host.isConnected) roots.delete(r);
        else list.push(...r.querySelectorAll('input,select,textarea'));
      }
    }
    return list;
  }

  function visible(el) {
    if (!el?.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || r.right + scrollX <= 0 || r.bottom + scrollY <= 0) return false;
    return el.checkVisibility
      ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true })
      : getComputedStyle(el).visibility !== 'hidden';
  }

  const norm = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[_\-.\[\]]+/g, ' ');

  function hint(el) {
    let label = '';
    for (const l of el.labels || []) label += ' ' + l.textContent;
    const by = el.getAttribute('aria-labelledby');
    if (by) for (const id of by.split(' ')) label += ' ' + (el.getRootNode().getElementById?.(id)?.textContent || '');
    return norm([el.name, el.id, el.getAttribute('placeholder'), el.getAttribute('aria-label'),
      el.title, el.dataset.testid, label.slice(0, 120)].join(' '));
  }

  const RE = {
    search: /search|busca|busqueda|\bquery\b|\bq\b|filtr/,
    news: /newsletter|subscri|suscri|boletin|mailing/,
    user: /user|usuario|login|logon|e ?mail|correo|identifier|identificador|account|cuenta|documento|cedula|\bdni\b|phone|telefono|celular|apodo|nick/,
    strongUser: /\buser ?name\b|\buser ?id\b|\busuario\b|identifier|login ?fmt|\blogin\b|log ?in ?id/,
    loginCtx: /log ?in|log ?on|sign ?in|iniciar? ses|inicio de sesion|acceder|acceso|ingres[ao]|\bauth\b|\bentrar\b|sesion/,
    signup: /sign ?up|regist|create (an |your )?account|crea(r)? (tu |una )?cuenta|join now|unete|new account|nueva cuenta/,
    signupPage: /\b(sign ?up|register|registration|registro|registrarse|registrate|join|crear? (una |tu )?cuenta|create (an |your )?account)\b/,
    newPw: /new|nuev[ao]|confirm|repeat|repet|repit|verif|again|re ?enter|retype/,
    manage: /\b(save|add|invite|guardar|agregar|anadir|invitar)\b/,
    curPw: /current|actual|\bold\b|anterior/,
    totp: /\botp\b|totp|\b2fa\b|\bmfa\b|two ?factor|2 ?step|one ?time|verification ?code|codigo de (verificacion|seguridad de un solo|autenticacion)|auth(entication|enticator)? ?code|security ?code|app ?code|\btoken\b/,
    notTotp: /postal|\bzip\b|promo|coupon|cupon|descuento|gift|referr|invit|country|pais|card|tarjeta|cvv|cvc/,
    cvv: /\bcvv2?\b|\bcvc2?\b|\bcsc\b|card ?(security|verification)|codigo de seguridad de (la )?tarjeta/,
  };

  const AC_CARD = { 'cc-number': 'number', 'cc-name': 'name', 'cc-exp-month': 'expMonth', 'cc-exp-year': 'expYear', 'cc-exp': 'exp', 'cc-csc': 'code' };
  const CARD = [
    ['number', /card ?num|cc ?num|numero de (la |su |tu )?tarjeta|\bpan\b/],
    ['code', RE.cvv],
    ['expMonth', /(exp|venc|cad).*(month|\bmes\b|\bmm\b)|(month|\bmes\b).*(exp|venc|cad)|cc ?month/],
    ['expYear', /(exp|venc|cad).*(year|\bano\b|\byy)|(year|\bano\b).*(exp|venc|cad)|cc ?year/],
    ['exp', /expir|vencimiento|caducidad|\bexp ?date\b|mm ?\/ ?(yy|aa)/],
    ['name', /card ?holder|name on (the )?card|titular|nombre (en|de) la tarjeta|cc ?name/],
  ];
  const AC_ID = { 'honorific-prefix': 'title', 'given-name': 'firstName', 'additional-name': 'middleName', 'family-name': 'lastName',
    name: 'fullName', 'street-address': 'address1', 'address-line1': 'address1', 'address-line2': 'address2', 'address-line3': 'address3',
    'address-level2': 'city', 'address-level1': 'state', 'postal-code': 'postalCode', country: 'country', 'country-name': 'country',
    organization: 'company', email: 'email', tel: 'phone', 'tel-national': 'phone' };
  const ID = [
    ['fullName', /full ?name|nombre completo|nombres? (y|e) apellidos?|first and last name/],
    ['firstName', /first ?name|given ?name|\bfname\b|primer nombre|^ ?nombres?\b/],
    ['middleName', /middle ?name|segundo nombre/],
    ['lastName', /last ?name|family ?name|surname|\blname\b|apellido/],
    ['email', /e ?mail|correo/],
    ['phone', /phone|telefono|celular|movil|\btel\b/],
    ['address2', /address ?(line)? ?2|direccion 2|apartamento|\bapto?\b|suite/],
    ['address1', /address|direccion|street|calle/],
    ['city', /\bcity\b|ciudad|municipio|localidad/],
    ['state', /\bstate\b|province|provincia|departamento|\bregion\b|\bestado\b/],
    ['postalCode', /zip|postal/],
    ['country', /country|\bpais\b/],
    ['company', /company|empresa|organi[sz]ation/],
    ['ssn', /documento|cedula|\bdni\b|\bssn\b|identificacion|numero de identidad|national ?id/],
    ['fullName', /your name|tu nombre/],
  ];
  // A field called just "Name": the whole name, or the first one when the form also asks for the last.
  const BARE = /^(your |tu |su )?(name|nombres?)$/;
  const bare = (el) => [el.name, el.id, el.getAttribute('placeholder'), el.getAttribute('aria-label'), el.labels?.[0]?.textContent]
    .some((s) => BARE.test(norm(s).replace(/[*:]/g, ' ').trim()));

  const acTokens = (el) => (el.getAttribute('autocomplete') || '').toLowerCase().split(/\s+/);
  const TEXTY = /^(text|email|tel|number|password|search|url|)$/;

  function classify(el) {
    const type = (el.getAttribute('type') || '').toLowerCase();
    const tag = el.localName;
    if (tag === 'input' && !TEXTY.test(type)) return null;
    const ac = acTokens(el);
    const h = hint(el);
    for (const t of ac) if (AC_CARD[t]) return { k: 'card', f: AC_CARD[t], h };
    const acPw = ac.includes('current-password') || ac.includes('new-password');
    if (ac.includes('one-time-code')) return { k: 'totp', h };
    if (tag === 'input' && !acPw && RE.cvv.test(h)) return { k: 'card', f: 'code', h };
    if (tag === 'input' && !acPw && RE.totp.test(h) && !RE.notTotp.test(h)) return { k: 'totp', h };
    if (tag === 'input' && (type === 'password' || acPw)) return { k: 'password', ac, h };
    if (type === 'search' || el.getAttribute('role') === 'searchbox') return null;
    for (const [f, re] of CARD) if (re.test(h)) return { k: 'card', f, h };
    if (ac.includes('username') || ac.includes('webauthn')) return { k: 'user', strong: true, h };
    if (RE.search.test(h) || RE.news.test(h)) return null;
    let id = null;
    for (const t of ac) if (AC_ID[t]) { id = AC_ID[t]; break; }
    if (!id) id = ID.find(([, re]) => re.test(h))?.[0] || (type === 'email' ? 'email' : type === 'tel' ? 'phone' : null);
    if (id === 'ssn' && /\btip[oe]\b|\btype\b/.test(h)) id = null; // the kind of document, not its number
    const strong = RE.strongUser.test(h);
    const plain = !strong && !ac.some((t) => AC_ID[t]) && (!id || id === 'firstName') && bare(el);
    if (plain) id = 'fullName';
    if (strong && (!id || id === 'fullName' || id === 'firstName')) id = 'username';
    const userish = tag === 'input' && /^(text|email|tel|)$/.test(type) && (type === 'email' || ac.includes('email') || RE.user.test(h));
    if (userish) return { k: 'user', strong, id, h };
    if (id && id !== 'username') return { k: 'identity', f: id, plain, h };
    return tag === 'input' ? { k: 'text', h } : null;
  }

  // Text describing a form: attributes, headings, submit buttons.
  function context(el) {
    const box = el.form || el.closest('form,[role=form],[role=dialog],dialog,section,main') || el.parentElement;
    let s = '';
    if (box) {
      s = [box.id, box.getAttribute('name'), box.className, box.getAttribute('action'), box.getAttribute('aria-label')].join(' ');
      let n = 0;
      for (const b of box.querySelectorAll('button,input[type=submit],h1,h2,legend')) {
        s += ' ' + (b.value && b.localName === 'input' ? b.value : (b.textContent || '').slice(0, 60));
        if (++n > 8) break;
      }
    }
    // What the form does, without its links to the other one ("Already have an account? Sign in").
    let main = '';
    for (const b of box?.querySelectorAll('button[type=submit],button:not([type]),input[type=submit],h1,h2,legend') || []) main += ' ' + (b.localName === 'input' ? b.value : (b.textContent || '').slice(0, 60));
    main = norm(main);
    const signup = RE.signup.test(main) && !RE.loginCtx.test(main);
    // "/auth/branding" or "Google Auth Platform" manage sign-in; only a host or a last "/auth" is one.
    const where = [location.pathname.replace(/\/auth(?=\/.)/gi, ''), location.hostname, document.title.replace(/\bauth\b/gi, '')].join(' ');
    const login = RE.loginCtx.test(norm(where)) && !RE.manage.test(main);
    return { form: norm(s), signup, login, page: norm(location.pathname + ' ' + location.hostname + ' ' + document.title) };
  }

  let groups = new Map(), several = new Map(); // valid during one detect() call
  const hasSeveral = (n) => {
    let v = several.get(n);
    if (v === undefined) several.set(n, v = n.querySelectorAll('input').length > 1);
    return v;
  };
  function groupOf(el) {
    if (el.form) return el.form;
    let g = groups.get(el);
    if (g) return g;
    let n = el.parentElement;
    for (let i = 0; n && i < 5; i++, n = n.parentElement) if (hasSeveral(n)) { g = n; break; }
    groups.set(el, g ||= el.getRootNode());
    return g;
  }

  const deepActive = () => {
    let a = document.activeElement;
    while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
    return a;
  };

  function idsOf(list) {
    const ids = {};
    let plain = false;
    for (const x of list) {
      const f = x.k === 'identity' ? x.f : x.k === 'user' ? x.id : null;
      if (!f || ids[f]) continue;
      ids[f] = x.el;
      if (f === 'fullName') plain = x.plain;
    }
    if (plain && ids.lastName && !ids.firstName) { ids.firstName = ids.fullName; delete ids.fullName; }
    return ids;
  }

  function detect(root = document) {
    const out = { username: null, signup: false, password: null, newPasswords: [], totp: null, card: {}, identity: {} };
    groups = new Map();
    several = new Map();
    const all = fields(root).filter((el) => !el.disabled && !el.readOnly && visible(el))
      .map((el) => ({ el, ...classify(el) })).filter((x) => x.k);
    if (!all.length) return out;
    const active = deepActive();

    const pws = all.filter((x) => x.k === 'password');
    const focused = all.find((x) => x.el === active);
    if (pws.length) {
      const anchor = (focused && pws.find((p) => groupOf(p.el) === groupOf(focused.el))) || pws[0];
      const g = groupOf(anchor.el);
      const mine = pws.filter((p) => groupOf(p.el) === g || (anchor.el.form && p.el.form === anchor.el.form));
      let cur = mine.find((p) => p.ac.includes('current-password') || (!p.ac.includes('new-password') && RE.curPw.test(p.h)));
      let neu = mine.filter((p) => p !== cur && (p.ac.includes('new-password') || RE.newPw.test(p.h)));
      if (!cur && mine.length >= 3) { cur = mine[0]; neu = mine.slice(1); }
      else if (mine.length === 2 && !neu.length) { if (cur) neu = mine.filter((p) => p !== cur); else neu = mine; }
      else if (mine.length === 2 && !cur && neu.length === 1 && !neu[0].ac.includes('new-password')) neu = mine;
      else if (mine.length === 1 && !cur && !neu.length) {
        const c = context(anchor.el);
        const act = norm(anchor.el.form?.getAttribute('action'));
        if (c.signup || RE.signup.test(act) || (RE.signup.test(c.form + ' ' + c.page) && !RE.loginCtx.test(c.form))) neu = mine; else cur = mine[0];
      }
      out.password = cur?.el || null;
      out.newPasswords = neu.map((p) => p.el);
      // username: closest text-like field before the password in the same group
      const first = (cur || neu[0] || anchor).el;
      const before = all.filter((x) => (x.k === 'user' || x.k === 'text' || x.plain || x.f === 'email' || x.f === 'phone') && x.el.localName === 'input' &&
        (groupOf(x.el) === g || (first.form && x.el.form === first.form) || g.contains?.(x.el)) &&
        first.compareDocumentPosition(x.el) & Node.DOCUMENT_POSITION_PRECEDING);
      const near = [...before].reverse(); // a phone or a document only when nothing else can be the user
      out.username = (near.find((x) => x.k === 'user' && x.id !== 'phone' && x.id !== 'ssn') || near.find((x) => x.k === 'user') || near[0])?.el || null;
      out.signup = neu.length > 0 && !cur;
      if (out.signup) out.identity = idsOf(all.filter((x) => x.el !== out.username && (groupOf(x.el) === g || g.contains?.(x.el))));
    } else {
      // username-only step of a two-step login
      const users = all.filter((x) => x.k === 'user').sort((a, b) => (b.el === active) - (a.el === active));
      for (const u of users) {
        const c = context(u.el);
        const others = all.filter((x) => x.el !== u.el && groupOf(x.el) === groupOf(u.el) && x.k !== 'user').length;
        if (RE.news.test(c.form) || RE.search.test(u.h)) continue;
        // first step of a sign-up: the password comes later
        if (u.id !== 'phone' && u.id !== 'ssn' && !RE.loginCtx.test(c.page) &&
          (c.signup || ((RE.signup.test(c.form) || RE.signupPage.test(c.page)) && !RE.loginCtx.test(c.form)))) {
          out.username = u.el;
          out.signup = true;
          break;
        }
        if (others > 1) continue;
        if (u.strong || RE.loginCtx.test(c.form) || (c.login && !RE.signup.test(c.form))) { out.username = u.el; break; }
      }
    }

    const totps = all.filter((x) => x.k === 'totp');
    out.totp = (totps.find((x) => x.el === active) || totps[0])?.el || null;

    for (const x of all) if (x.k === 'card') out.card[x.f] ||= x.el;
    if (!out.card.number && !out.card.code) out.card = {};

    if (!pws.length) {
      const ids = idsOf(all.filter((x) => !out.signup || x.el !== out.username));
      if (out.signup || Object.keys(ids).length >= 3) out.identity = ids;
    }
    return out;
  }

  function observe(cb) {
    // The first change is handled at once; a page that keeps changing, every 300 ms at most.
    let timer = 0, last = -Infinity;
    const fire = () => { timer ||= setTimeout(() => { timer = 0; last = performance.now(); cb(); }, Math.max(10, last + 300 - performance.now())); };
    const inputs = document.getElementsByTagName('input'); // live, so asking is free
    const has = (n) => (inputs.length || roots.size) && n.nodeType === 1 && (n.localName === 'input' || n.querySelector('input'));
    const mo = new MutationObserver((muts) => {
      let hit = false;
      if (H.qrTextChanged && muts.some(m=>m.type!=='attributes' || m.attributeName==='hidden' || m.attributeName==='aria-hidden')) H.qrTextChanged();
      for (const m of muts) {
        if (m.type === 'attributes') { if (!hit && !timer && has(m.target)) hit = true; continue; }
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          H.qrChange?.(n);
          if (findShadows(n) || (!hit && !timer && has(n))) hit = true;
        }
      }
      if (hit) fire();
    });
    const opts = { childList: true, characterData: !!H.qrTextChanged, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden', 'type', 'disabled', 'readonly', 'aria-hidden'] };
    H.onShadow = (s) => mo.observe(s, opts);
    mo.observe(document.documentElement, opts);
    roots.forEach(H.onShadow);
    for (const ev of ['popstate', 'hashchange', 'pageshow']) addEventListener(ev, fire);
    for (const ev of ['transitionend', 'animationend']) document.addEventListener(ev, (e) => { if (!timer && e.target.nodeType === 1 && has(e.target)) fire(); }, true);
    globalThis.navigation?.addEventListener('navigatesuccess', fire);
    return () => mo.disconnect();
  }

  Object.assign(H, { detect, visible, observe, deepActive });
})();
