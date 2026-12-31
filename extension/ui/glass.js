// Liquid Glass for the extension pages: each piece gets a displacement map of its own size, so its rim bends what is behind it.
const NS = 'http://www.w3.org/2000/svg';
const done = new Map();
let defs;

// Rounded box: how far each pixel is from the rim decides how much of the inside it shows (a backdrop filter cannot see past its own box).
export function rimMap(w, h, r, bezel) {
  const k = Math.min(1, 480 / Math.max(w, h)), W = Math.max(8, Math.round(w * k)), H = Math.max(8, Math.round(h * k));
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'), im = g.createImageData(W, H);
  const hx = w / 2, hy = h / 2, rad = Math.min(r, hx, hy);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = (x + .5) / k - hx, py = (y + .5) / k - hy, qx = Math.abs(px) - hx + rad, qy = Math.abs(py) - hy + rad;
    const mx = Math.max(qx, 0), my = Math.max(qy, 0), len = Math.hypot(mx, my), dist = rad - len - Math.min(Math.max(qx, qy), 0);
    let nx = 0, ny = 0;
    if (len > 0) { nx = mx / len; ny = my / len; } else if (qx > qy) nx = 1; else ny = 1;
    const t = Math.max(0, 1 - dist / bezel), p = t * t * (1.6 - .6 * t), i = (y * W + x) * 4;
    im.data[i] = 128 + 127 * nx * Math.sign(px) * p; im.data[i + 1] = 128 + 127 * ny * Math.sign(py) * p; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  return c.toDataURL();
}

function lens(w, h, r) {
  const key = `${w}x${h}x${r}`;
  if (done.has(key)) return done.get(key);
  const node = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const a in attrs) n.setAttribute(a, attrs[a]); n.append(...kids); return n; };
  if (!defs) { defs = node('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }); document.body.append(defs); }
  const id = 'lg' + done.size, bezel = Math.min(26, Math.min(w, h) * .46);
  defs.append(node('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' },
    node('feImage', { href: rimMap(w, h, r, bezel), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'm' }),
    node('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 5, result: 'b' }),
    node('feDisplacementMap', { in: 'b', in2: 'm', scale: -Math.round(bezel * 2.2), xChannelSelector: 'R', yChannelSelector: 'G' })));
  const css = `url(#${id}) saturate(1.7)`;
  done.set(key, css);
  return css;
}

const sizes = new ResizeObserver(list => {
  for (const { target: el } of list) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w && h) el.style.backdropFilter = lens(w, h, Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2));
  }
});
export function refract(el) {
  if (!matchMedia('(prefers-reduced-transparency: reduce)').matches) sizes.observe(el);
  return el;
}
