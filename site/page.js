import { refract } from './lens.js';
import { teeth, key, mark } from './key.js';
import { play } from './sound.js';
import { totp } from './totp.js';

const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.lens').forEach(refract);

// ---------- hero: the key of the name you type, cut by the same code the extension uses ----------
const cut = $('#cut'), who = $('#who'), names = who.dataset.names.split('|');
let depth = Array(6).fill(0), speed = Array(6).fill(0), want = teeth(who.value), moving = false, timer;
// The shaft is as long as the screen allows, so the six teeth are always in sight, above the name.
let W = 74, pitch = 7;
function draw() {
  let d = `M14 1.500A13.500 13.500 0 0 1 26.900 11H${W - 1}V17`;
  depth.forEach((t, i) => { const x = W - 6 - i * pitch; d += `V${(17 + Math.max(0, t) * 1.7).toFixed(2)}H${(x - pitch + 7).toFixed(2)}V17H${(x - pitch + 5).toFixed(2)}`; });
  cut.setAttribute('d', d + 'H27.300A13.500 13.500 0 1 1 14 1.500ZM14 10.800a4.200 4.200 0 1 0 0 8.400a4.200 4.200 0 0 0 0-8.400Z');
}
new ResizeObserver(([{ contentRect: r }]) => { W = Math.max(74, 30 * r.width / r.height); pitch = Math.min(11, 7 + (W - 74) / 12); cut.ownerSVGElement.setAttribute('viewBox', `0 0 ${W} 30`); draw(); }).observe(cut.ownerSVGElement);
function step() {
  let still = true;
  depth.forEach((x, i) => { const goal = want[i] < 2 ? 0 : want[i]; speed[i] = (speed[i] + (goal - x) * .11) * .74; depth[i] = x + speed[i]; if (Math.abs(goal - x) > .01 || Math.abs(speed[i]) > .01) still = false; });
  draw();
  moving = !still;
  if (moving) requestAnimationFrame(step);
}
function recut() {
  want = teeth(who.value.trim() || 'Clavero');
  if (calm) { depth = want.map(t => t < 2 ? 0 : t); draw(); } else if (!moving) { moving = true; requestAnimationFrame(step); }
}
who.addEventListener('input', recut);
who.addEventListener('focus', () => { clearTimeout(timer); who.select(); }, { once: true });
recut();
// It types a few names by itself until someone takes over.
if (!calm) {
  let n = 0, seen = true;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('#hero'));
  const write = (text, i) => { if (document.activeElement === who) return; who.value = text.slice(0, i); recut(); timer = setTimeout(() => i < text.length ? write(text, i + 1) : next(), i < text.length ? 85 : 2600); };
  const next = () => { if (!seen || document.hidden) { timer = setTimeout(next, 800); return; } n = (n + 1) % names.length; write(names[n], 1); };
  timer = setTimeout(next, 2600);
}

// ---------- demo ----------
const demo = $('#demo'), pw = $('#d-pw'), pw2 = $('#d-pw2'), menu = $('#d-menu'), toast = $('#d-toast');
let ctx, gone;
const sound = n => { try { ctx ||= new AudioContext(); ctx.resume(); play(ctx, n); } catch {} };
const show = el => { menu.style.top = el.offsetTop + el.offsetHeight + 8 + 'px'; menu.hidden = false; };
for (const el of [pw, pw2]) { el.addEventListener('focus', () => show(el)); el.addEventListener('click', () => show(el)); }
document.addEventListener('pointerdown', e => { if (!menu.contains(e.target) && e.target !== pw && e.target !== pw2) menu.hidden = true; });
demo.addEventListener('keydown', e => { if (e.key === 'Escape') menu.hidden = true; });
demo.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== pw && e.relatedTarget !== pw2) menu.hidden = true; });
demo.addEventListener('submit', e => e.preventDefault());
function note(title, line, undo) {
  clearTimeout(gone);
  const text = document.createElement('div'), sub = document.createElement('span'), face = mark().mood(undo ? 'turn' : 'rest');
  text.append(Object.assign(document.createElement('b'), { textContent: title })); sub.textContent = line; text.append(sub);
  toast.replaceChildren(face, text);
  if (undo) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: demo.dataset.undo });
    b.onclick = undo; toast.append(b, document.createElement('i'));
    face.mood('rest'); setTimeout(() => face.mood('turn'), 320);
  }
  toast.hidden = true; void toast.offsetWidth; toast.hidden = false;
  gone = setTimeout(() => { toast.hidden = true; }, undo ? 8000 : 2200);
}
$('#d-gen').addEventListener('click', () => {
  const set = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*';
  const value = Array.from(crypto.getRandomValues(new Uint32Array(20)), n => set[n % set.length]).join('');
  for (const el of [pw, pw2]) { el.value = value; el.classList.remove('lit'); void el.offsetWidth; el.classList.add('lit'); }
  menu.hidden = true;
  sound('save');
  note(demo.dataset.saved, $('#d-mail').value || 'ana@example.com', () => { pw.value = pw2.value = ''; sound('undo'); note(demo.dataset.undone, $('#d-mail').value); });
});

// ---------- codes ----------
const KEY = 'JBSWY3DPEHPK3PXP', now = $('#now'), next = $('#next'), digits = [...now.children], code = $('#d-code'), ask = $('#d-ask');
let clock, current = '';
async function tick() {
  const at = Date.now(), { code: c, remaining: left } = await totp(KEY, at), half = x => x.slice(0, 3) + ' ' + x.slice(3);
  if (c !== current) { current = c; digits.forEach((d, i) => { if (d.textContent !== c[i]) { d.textContent = c[i]; if (!calm) d.animate([{ transform: 'translateY(.18em) scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 35, fill: 'backwards', easing: 'cubic-bezier(.32,1.28,.5,1)' }); } }); }
  $('#left').style.transform = `scaleX(${(left - 1) / 29})`;
  if (left <= 5) next.textContent = next.dataset.next + ' ' + half((await totp(KEY, at + 30000)).code);
  next.classList.toggle('on', left <= 5);
}
new IntersectionObserver(([e]) => { clearInterval(clock); if (e.isIntersecting) { tick(); clock = setInterval(tick, 1000); } }).observe(now);
const reopen = () => { ask.hidden = false; };
$('#d-later').addEventListener('click', () => { ask.hidden = true; code.focus(); });
$('#d-keep').addEventListener('click', async () => {
  ask.hidden = true;
  code.value = (await totp(KEY)).code; code.classList.remove('lit'); void code.offsetWidth; code.classList.add('lit');
  sound('save');
  note($('#setup').dataset.saved, 'lumen.example · ana@example.com', () => { code.value = ''; sound('undo'); note(demo.dataset.undone, 'lumen.example'); reopen(); });
});
$('#setup').addEventListener('submit', e => e.preventDefault());

// ---------- a secret, as it would be uploaded ----------
const secret = $('#d-secret'), cipher = $('#d-cipher');
let aes, turn = 0;
async function lock() {
  const mine = ++turn, iv = crypto.getRandomValues(new Uint8Array(12));
  aes ||= await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, new TextEncoder().encode(secret.value)));
  if (mine === turn) cipher.textContent = btoa(String.fromCharCode(...iv, ...ct));
}
secret.addEventListener('input', lock); lock();

$('#asleep').append(mark());
const menuKey = $('#d-key'); if (menuKey) menuKey.append(key('Lumen'));
