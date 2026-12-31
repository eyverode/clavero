// Inline menu and save prompt: closed shadow root, flat and opaque so any page behind it stays readable.
(() => {
  const H = (globalThis.__hush ||= {});
  if (H.menu) return;

  const CSS = `
  :host{color-scheme:light dark}
  *{box-sizing:border-box;margin:0;padding:0}
  .sheet{--text:#1d1012;--text2:#6a5659;--bg:#fff;--hover:#f6eceb;--soft:#efeae9;--line:rgba(29,16,18,.14);--accent:#b3132b;--fill:#b3132b;--on:#fff;
    color:var(--text);background:var(--bg);border:0;border-radius:18px;box-shadow:0 0 0 1px var(--line),0 14px 38px rgba(29,16,18,.22);
    font:13px/1.35 system-ui,-apple-system,"SF Pro Text","Segoe UI",sans-serif;text-align:left;padding:6px;overflow:auto;animation:in .22s cubic-bezier(.23,1,.32,1)}
  @media (prefers-color-scheme:dark){.sheet{--text:#fbf1f0;--text2:#c9b2b1;--bg:#241617;--hover:#35211f;--soft:#35211f;--line:rgba(251,241,240,.16);--accent:#ff8a96;--fill:#c81e39}}
  @keyframes in{from{opacity:0;transform:translateY(-4px) scale(.98)}}
  .gen{position:sticky;bottom:0;justify-content:center;font-weight:600;color:var(--on);background:var(--fill);min-height:42px;margin-top:4px}
  .gen:hover,.gen:focus{background:color-mix(in srgb,#000 14%,var(--fill))!important}
  .head{font-size:11px;font-weight:600;color:var(--text2);padding:4px 10px 6px}
  button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:12px}
  button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
  .item{display:flex;gap:10px;align-items:center;width:100%;padding:7px 10px}
  .item:hover,.item:focus,.item.first{background:var(--hover)}
  .av{flex:none;width:62px;color:var(--accent);display:grid}.av svg{display:block;width:62px;height:25px;overflow:visible}
  .key{position:static;display:grid;place-items:center;width:26px;height:26px;border-radius:9px;background:#b3132b;color:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.5),0 3px 10px rgba(29,16,18,.28);animation:pop .28s cubic-bezier(.3,1.4,.5,1);transition:transform .16s cubic-bezier(.23,1,.32,1)}
  .key svg{width:20px;height:9px;overflow:visible}.key:hover{transform:scale(1.1)}.key:active{transform:scale(.92)}
  .bare{all:unset;display:block}
  .link{display:block;width:100%;padding:9px 10px;font-weight:600;color:var(--accent);text-align:center;border-top:1px solid var(--line);border-radius:0 0 12px 12px;margin-top:4px}.link:hover,.link:focus{background:var(--hover)}
  .t{min-width:0;flex:1}
  .t div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .n{font-weight:600}.s{color:var(--text2);font-size:12px}
  .act{display:flex;flex-wrap:wrap;gap:8px;padding:8px 6px 4px;justify-content:flex-end}
  .btn{padding:8px 15px;font-weight:600;background:var(--soft);border-radius:11px}
  .btn:hover{background:var(--hover)}
  .note:not(.done) .act .btn{flex:1 1 auto;text-align:center;white-space:nowrap}
  .primary,.primary:hover{background:var(--fill);color:var(--on)}
  .body{padding:8px 10px}
  h2{font-size:15px;margin-bottom:4px}
  .btn,.item{transition:transform .16s cubic-bezier(.23,1,.32,1),background .15s}
  .btn:active{transform:scale(.95)}.item:active{transform:scale(.985)}
  .note{overflow:hidden;animation:drop .52s cubic-bezier(.3,1.36,.5,1)}
  .note.done{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px;padding:12px}
  .note.done .body{padding:0 8px;min-width:0}.note.done h2{margin:0}.note.done .s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.note.done .act{padding:0}
  .badge{width:46px;height:46px;animation:pop .4s .1s cubic-bezier(.3,1.4,.5,1) backwards}
  .badge svg{display:block;width:46px;height:46px;clip-path:circle(46%)}
  .badge .turn{transform-origin:50px 50px;animation:turn .5s .3s cubic-bezier(.23,1,.32,1) backwards}
  .badge .turn.back{animation-direction:reverse}
  .note.done .body>*{animation:rise .42s .16s cubic-bezier(.23,1,.32,1) backwards}.note.done .body>.s{animation-delay:.21s}.note.done .act{animation:rise .42s .27s cubic-bezier(.23,1,.32,1) backwards}
  .time{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--accent);transform-origin:left;transform:scaleX(0);animation:time linear}
  @keyframes drop{from{opacity:0;transform:translateY(-22px) scale(.94)}}
  @keyframes pop{from{opacity:0;transform:scale(.5)}}
  @keyframes turn{from{transform:scaleY(-1)}}
  @keyframes rise{from{opacity:0;transform:translateY(7px)}}
  @keyframes time{from{transform:scaleX(1)}}
  @media (prefers-reduced-motion:reduce){*,*::after{animation:none!important;transition:none!important}}`;

  const T = /^es/i.test(navigator.language)
    ? { all: 'Rellenar todo', piece: 'Elegir un dato', choose: '¿Qué va aquí?', badge: 'Rellenar con Clavero', gen: 'Generar y guardar contraseña', save: 'Guardada', update: 'Actualizada', undo: 'Deshacer', undone: 'Deshecho', locked: 'Clavero está bloqueado',
      tab: 'Tab para rellenar', noname: 'Sin nombre', master: 'pide contraseña maestra', askSave: '¿Guardar contraseña en Clavero?', askUpdate: '¿Actualizar contraseña en Clavero?',
      never: 'Nunca en este sitio', later: 'Ahora no', doSave: 'Guardar', doUpdate: 'Actualizar', close: 'Cerrar', reprompt: 'Este elemento pide la contraseña maestra: rellénalo desde el icono de Clavero.' }
    : { all: 'Fill everything', piece: 'Choose one piece', choose: 'What goes here?', badge: 'Fill with Clavero', gen: 'Generate and save password', save: 'Saved', update: 'Updated', undo: 'Undo', undone: 'Undone', locked: 'Clavero is locked',
      tab: 'Tab to fill', noname: 'No name', master: 'asks for master password', askSave: 'Save password in Clavero?', askUpdate: 'Update password in Clavero?',
      never: 'Never on this site', later: 'Not now', doSave: 'Save', doUpdate: 'Update', close: 'Close', reprompt: 'This item asks for the master password: fill it from the Clavero icon.' };

  const h = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  function layer(parent) {
    const host = document.createElement('div');
    host.style.cssText = 'all:initial!important;display:block!important;position:fixed!important;z-index:2147483647!important;margin:0!important;';
    const root = host.attachShadow({ mode: 'closed' });
    const style = h('style', null, CSS);
    const box = h('div', 'sheet');
    root.append(style, box);
    parent.append(host);
    if (host.showPopover) { host.popover = 'manual'; try { host.showPopover(); } catch {} }
    return { host, root, box };
  }

  function button(cls, fn, host) {
    const b = h('button', cls);
    b.type = 'button';
    b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep focus on the field
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      // ignore synthetic clicks and pages that made the overlay invisible
      if (!e.isTrusted || (host.checkVisibility && !host.checkVisibility({ checkOpacity: true, opacityProperty: true }))) return;
      fn();
    });
    return b;
  }

  let menu = null;
  let toast = null;

  function hide() {
    if (!menu) return;
    menu.off.abort();
    menu.host.remove();
    menu = null;
  }

  // typing: the list follows what the user writes, and Tab takes the first entry.
  function show(anchor, { matches = [], locked, typing, title, sub, onPick, onPieces, onGenerate, onUnlock }) {
    const key = JSON.stringify([!!locked, !!typing, title, matches.map((m) => m.id)]);
    const again = menu?.anchor === anchor;
    if (again && menu.key === key) return;
    hide();
    if (!locked && !matches.length && !onGenerate) return;
    const l = layer(anchor.closest('dialog[open]') || document.documentElement);
    const off = new AbortController();
    menu = { ...l, anchor, off, key };
    if (again) l.box.style.animation = 'none';
    const first = typing && !matches[0]?.reprompt ? matches[0] : null;
    const buttons = [];
    const item = (mark, name, sub, fn) => {
      const b = button('item', fn, l.host);
      const t = h('div', 't');
      t.append(h('div', 'n', name), h('div', 's', sub));
      const av = h('span', 'av');
      av.append(cutKey(mark));
      b.append(av, t);
      buttons.push(b);
      l.box.append(b);
    };
    l.box.append(h('div', 'head', title || (first ? `Clavero · ${T.tab}` : 'Clavero')));
    if (locked) item('Clavero', T.locked, '', () => { hide(); onUnlock?.(); });
    else for (const m of matches.slice(0, 20)) {
      item((m.name || '?').trim(), m.name || T.noname,
        [sub, m.username || m.subtitle].filter(Boolean).join(' · ') + (m.reprompt ? ` · ${T.master}` : ''), () => { hide(); onPick?.(m.id); });
    }
    if (first) buttons[0].classList.add('first');
    if (onPieces && !locked) {
      const b = button('link', () => { hide(); onPieces(); }, l.host);
      b.textContent = T.piece;
      buttons.push(b);
      l.box.append(b);
    }
    if (onGenerate && !locked) {
      const b = button('item gen', () => { hide(); onGenerate(); }, l.host);
      b.textContent = T.gen;
      buttons.push(b);
      l.box.append(b); // sticky at the bottom of the scrolling box
    }

    let raf = 0;
    const place = () => {
      raf = 0;
      if (!anchor.isConnected) return hide();
      const r = anchor.getBoundingClientRect();
      const w = Math.min(Math.max(r.width, 260), 340, innerWidth - 16);
      const below = innerHeight - r.bottom - 14;
      const up = below < 180 && r.top > below;
      const max = Math.max(90, Math.min(320, up ? r.top - 14 : below));
      l.box.style.width = w + 'px';
      l.box.style.maxHeight = max + 'px';
      l.host.style.setProperty('left', Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px', 'important');
      l.host.style.setProperty('top', (up ? Math.max(8, r.top - l.box.offsetHeight - 6) : r.bottom + 6) + 'px', 'important');
    };
    const later = () => { raf ||= requestAnimationFrame(place); };
    place();
    const o = { capture: true, signal: off.signal };
    addEventListener('scroll', later, { ...o, passive: true });
    addEventListener('resize', later, o);
    const outside = (e) => { const p = e.composedPath(); if (!p.includes(anchor) && !p.includes(l.host) && !p.includes(spot?.host)) hide(); };
    addEventListener('pointerdown', outside, o);
    addEventListener('focusin', outside, o);
    addEventListener('keydown', (e) => {
      if (!e.isTrusted) return;
      if (e.key === 'Escape') { e.stopPropagation(); anchor.focus(); hide(); return; }
      if (e.key === 'Tab') {
        const take = first && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && e.composedPath()[0] === anchor;
        hide();
        if (take) onPick?.(first.id);
        return;
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const i = buttons.indexOf(l.root.activeElement);
      if (i < 0 && !e.composedPath().includes(anchor)) return;
      e.preventDefault(); e.stopPropagation();
      const n = e.key === 'ArrowDown' ? i + 1 : (i < 0 ? buttons.length : i) - 1;
      buttons[(n + buttons.length) % buttons.length]?.focus();
    }, o);
  }

  // A small key at the end of the field. It stays while the person is in that field.
  let spot = null;
  function unbadge() { spot?.off.abort(); spot?.host.remove(); spot = null; }
  function badge(anchor, onClick) {
    if (spot?.anchor === anchor) return;
    unbadge();
    const l = layer(anchor.closest('dialog[open]') || document.documentElement), off = new AbortController();
    spot = { ...l, anchor, off };
    l.box.className = 'bare';
    const b = button('key', onClick, l.host);
    b.setAttribute('aria-label', T.badge);
    b.title = T.badge;
    b.append(cutKey('Clavero'));
    l.box.append(b);
    let raf = 0;
    const place = () => {
      raf = 0;
      if (!anchor.isConnected) return unbadge();
      const r = anchor.getBoundingClientRect(), wide = r.width > 150;
      // Inside at the right; a list and a date keep their own arrow, and a narrow field gets it outside.
      const arrow = anchor.localName !== 'input' && anchor.localName !== 'textarea' || anchor.type === 'date' || anchor.type === 'number' ? 28 : 6;
      const left = wide ? r.right - 26 - arrow : r.right + 6 + 26 > innerWidth ? r.left - 32 : r.right + 6;
      l.host.style.setProperty('left', Math.max(2, left) + 'px', 'important');
      l.host.style.setProperty('top', (anchor.localName === 'textarea' ? r.top + 6 : r.top + (r.height - 26) / 2) + 'px', 'important');
    };
    const slow = () => { raf ||= requestAnimationFrame(place); }, o = { capture: true, signal: off.signal };
    place();
    addEventListener('scroll', slow, { ...o, passive: true });
    addEventListener('resize', slow, o);
    const away = (e) => { const p = e.composedPath(); if (!p.includes(anchor) && !p.includes(l.host) && !p.includes(menu?.host)) unbadge(); };
    addEventListener('pointerdown', away, o);
    addEventListener('focusin', away, o);
  }

  // Leaves the way it came; a notice that replaces it does not wait.
  function closeToast(now) {
    const t = toast;
    toast = null;
    if (!t) return;
    if (now === true || matchMedia('(prefers-reduced-motion: reduce)').matches) return t.host.remove();
    t.host.style.setProperty('pointer-events', 'none', 'important');
    t.box.animate({ opacity: 0, transform: 'translateY(-14px) scale(.96)' }, { duration: 180, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' })
      .finished.finally(() => t.host.remove());
  }

  function card(title, lines) {
    closeToast(true);
    toast = layer(document.querySelector('dialog:modal') || document.documentElement);
    toast.host.style.setProperty('top', '14px', 'important');
    toast.host.style.setProperty('right', '14px', 'important');
    toast.box.classList.add('note');
    toast.box.style.width = Math.min(380, innerWidth - 28) + 'px';
    const body = h('div', 'body');
    body.setAttribute('role', 'alertdialog');
    body.setAttribute('aria-label', title);
    body.append(h('h2', null, title));
    for (const t of lines) if (t) body.append(h('div', 's', t));
    const act = h('div', 'act');
    toast.box.append(body, act);
    return act;
  }

  function prompt(p, onAction) {
    const update = p.mode === 'update';
    const act = card(update ? T.askUpdate : T.askSave, [p.name || p.host, p.username, p.name && p.name !== p.host ? p.host : '']);
    for (const [label, action, cls] of [[T.never, 'never', 'btn'], [T.later, 'dismiss', 'btn'], [update ? T.doUpdate : T.doSave, update ? 'update' : 'save', 'btn primary']]) {
      const b = button(cls, () => { closeToast(); onAction(action); }, toast.host);
      b.textContent = label;
      act.append(b);
    }
  }

  function note(text) {
    const act = card('Clavero', [text]);
    const mine = toast;
    const b = button('btn', closeToast, mine.host);
    b.textContent = T.close;
    act.append(b);
    setTimeout(() => { if (toast === mine) closeToast(); }, 5000);
  }

  const node = (tag, attrs, ...kids) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const a in attrs) n.setAttribute(a, attrs[a]); n.append(...kids); return n; };
  // The same key as in the popup (ui/key.js, which a content script cannot import): the cut comes from the name.
  function cutKey(name) {
    let n = 7;
    for (const c of name) n = (Math.imul(n, 31) + c.codePointAt(0)) >>> 0;
    n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); n = (n ^ n >>> 12) >>> 0;
    const cut = Array.from({ length: 6 }, (_, i) => n >>> i * 4 & 7);
    if (cut.filter((d) => d > 1).length < 3) { cut[1] = 7; cut[3] = 4; cut[4] = 6; }
    let d = 'M14 1.500A13.500 13.500 0 0 1 26.900 11H73V17';
    cut.forEach((v, i) => { const x = 68 - i * 7; d += `V${(17 + (v < 2 ? 0 : v * 1.7)).toFixed(1)}H${x}V17H${x - 2}`; });
    d += 'H27.300A13.500 13.500 0 1 1 14 1.500ZM14 10.800a4.200 4.200 0 1 0 0 8.400a4.200 4.200 0 0 0 0-8.400Z';
    return node('svg', { viewBox: '0 0 74 30', 'aria-hidden': 'true' }, node('path', { d, fill: 'currentColor', 'fill-rule': 'evenodd' }));
  }
  // The mark: its key turns when something is kept, and turns back when that is undone.
  const seal = (mark) => node('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' },
    node('circle', { cx: 50, cy: 50, r: 46, fill: '#b3132b' }),
    node('g', { class: mark === 'check' ? 'turn' : 'turn back' },
      node('path', { fill: '#fff', d: 'M37 32.500a17.500 17.500 0 0 1 16.400 11.500H97V57H89.500V67.500H80V57H73.500V63H64V57H53.100A17.500 17.500 0 1 1 37 32.500z' }),
      node('circle', { cx: 37, cy: 50, r: 7, fill: '#b3132b' })));

  // Confirmation with a drawn badge that closes by itself.
  function done(title, sub, mark, ms) {
    const act = card(title, [sub]);
    const mine = toast;
    const badge = h('div', 'badge');
    badge.append(seal(mark));
    mine.box.classList.add('done');
    mine.box.prepend(badge);
    mine.box.firstElementChild.nextElementSibling.setAttribute('role', 'status');
    const time = h('div', 'time');
    time.style.animationDuration = ms + 'ms';
    mine.box.append(time);
    setTimeout(() => { if (toast === mine) closeToast(); }, ms);
    return act;
  }

  function saved({ mode, username }, onUndo) {
    const act = done(T[mode], [location.hostname.replace(/^www\./, ''), username].filter(Boolean).join(' · '), 'check', 8000);
    const b = button('btn', async () => { if (await onUndo()) done(T.undone, '', 'back', 2600); }, toast.host);
    b.textContent = T.undo;
    act.append(b);
  }

  const es = /^es/i.test(navigator.language);
  function offerCode(locked,action) {
    if (toast) return false;
    const title = locked ? (es?'Clavero puede guardar este código':'Clavero can save this code') : (es?'¿Guardar el código en Clavero?':'Save the code in Clavero?');
    const act=card(title,[location.host,locked?(es?'Desbloquéalo para elegir la cuenta.':'Unlock to choose your account.'):(es?'Clavero leerá el QR cuando pulses Guardar.':'Clavero will read the QR when you click Save.')]);
    const mine=toast;
    mine.otp=true;
    const primary=locked?(es?'Desbloquear':'Unlock'):T.doSave;
    for(const [label,id] of [[T.never,'never'],[T.later,'later'],[primary,'ok']]){
      const b=button(id==='ok'?'btn primary':'btn',()=>{if(toast!==mine)return;closeToast(true);action(id);},mine.host);
      b.textContent=label;act.append(b);
    }
    return true;
  }
  function codeSaved(label,undo) {
    const act=done(es?'Código guardado':'Code saved',label,'check',10000);
    const mine=toast;mine.otp=true;
    const b=button('btn',async()=>{if(await undo())done(T.undone,'','back',2600);else note(es?'No se pudo deshacer.':'Could not undo.');},mine.host);
    b.textContent=T.undo;act.append(b);
  }
  const hideCode=()=>{if(toast?.otp)closeToast(true);};
  H.menu = { offerCode, codeSaved, hideCode, show, hide, badge, unbadge, all: T.all, choose: T.choose, prompt, note, saved, reprompt: T.reprompt };
})();
