// The key-shaped header: draws itself to the width of the screen, cuts its teeth for the section in view and turns the ring.
import { teeth, key } from './key.js';

const bar = document.querySelector('#keybar'), ring = document.querySelector('#ring'), fan = ring.querySelector('.fan');
const path = bar.querySelector('.shaft path'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, depth = Array(6).fill(0), speed = Array(6).fill(0), want = depth, moving = false;

// Bow of 60 px, shaft of 44 and six teeth under the right end.
function draw() {
  const small = W < 700, pitch = small ? 17 : 26, gap = small ? 5 : 8;
  let d = `M30 0A30 30 0 0 1 50.400 8H${W - 14}Q${W} 8 ${W} 22V52`;
  depth.forEach((t, i) => { const x = W - 22 - i * pitch; d += `H${x}V${(52 + Math.max(0, t) * 2.4).toFixed(1)}H${x - pitch + gap}V52`; });
  path.setAttribute('d', d + 'H50.400A30 30 0 1 1 30 0ZM30 17a13 13 0 1 0 0 26a13 13 0 0 0 0-26Z');
}
function step() {
  let still = true;
  depth.forEach((x, i) => { speed[i] = (speed[i] + (want[i] - x) * .12) * .72; depth[i] = x + speed[i]; if (Math.abs(want[i] - x) > .02 || Math.abs(speed[i]) > .02) still = false; });
  draw(); moving = !still; if (moving) requestAnimationFrame(step);
}
function cut(name) {
  want = teeth(name).map(t => t < 2 ? 0 : t);
  if (calm) { depth = [...want]; draw(); } else if (!moving) { moving = true; requestAnimationFrame(step); }
}
new ResizeObserver(() => { W = bar.clientWidth; draw(); }).observe(bar);

// The colour follows what is behind the bar; the link and the cut, what is being read further down.
const parts = [...document.querySelectorAll('main > section, .hero, .end')], links = [...bar.querySelectorAll('nav a')];
const at = y => parts.find(p => { const r = p.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
let now, read;
function look() {
  const under = at(44), here = at(innerHeight * .3);
  bar.classList.toggle('open', !under?.matches('.hero'));
  bar.classList.toggle('white', !!under?.matches('.get'));
  if (here === now && read) return;
  now = here; read = true;
  const id = here?.id || '', link = links.find(a => a.hash === '#' + id);
  links.forEach(a => a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  cut(link?.textContent || ring.querySelector(`a[href$="#${id || '-'}"]`)?.dataset.key || 'Clavero');
}
addEventListener('scroll', look, { passive: true }); look();

// ---------- the ring ----------
const items = [...ring.querySelectorAll('[data-key]')], gap = 360 / items.length;
items.forEach((a, i) => { a.prepend(key(a.dataset.key)); const k = document.createElement('i'); k.style.setProperty('--a', i * gap + 'deg'); k.append(key(a.dataset.key)); fan.append(k); });
let turn = 0;
// The ring turns until the key of that section points at its name.
function point(i) {
  const f = fan.getBoundingClientRect(), a = items[i].getBoundingClientRect(); if (!f.top) return; // the ring is hidden on a phone
  const aim = Math.atan2(a.top + a.height / 2 - (f.top + f.height / 2), a.left - (f.left + f.width / 2)) * 180 / Math.PI;
  const goal = aim - i * gap; turn += ((goal - turn) % 360 + 540) % 360 - 180;
  fan.style.setProperty('--turn', turn + 'deg'); [...fan.children].forEach((k, j) => k.classList.toggle('on', j === i));
}
items.forEach((a, i) => { a.addEventListener('pointerenter', () => point(i)); a.addEventListener('focus', () => point(i)); a.addEventListener('click', () => ring.hidePopover()); });
ring.addEventListener('toggle', e => {
  const open = e.newState === 'open'; bar.classList.toggle('held', open); bar.querySelector('.bow').setAttribute('aria-expanded', open);
  if (open) { const i = items.findIndex(a => a.hash && a.hash === '#' + (now?.id || '')); point(Math.max(0, i)); }
});

// ---------- stars ----------
// The count comes from a file of eyver.top, so this page still asks nobody else for anything. With no stars it keeps the invitation.
if (location.hostname === 'eyver.top') fetch('/stars.json').then(r => r.json()).then(({ clavero: n }) => {
  if (!(n > 0)) return;
  bar.classList.add('counted');
  for (const b of document.querySelectorAll('[data-count]')) { b.textContent = n < 1000 ? n : (n / 1000).toFixed(1).replace('.0', '') + 'k'; b.title = `${n} ${bar.dataset.stars}`; }
}).catch(() => {});
