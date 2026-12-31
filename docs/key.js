// The key of each account and the mark of Clavero. The cut comes from the name of the account, never from its password.
const NS = 'http://www.w3.org/2000/svg';
const node = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const a in attrs) n.setAttribute(a, attrs[a]); n.append(...kids); return n; };

// Six teeth, eight depths each. The same name always cuts the same key.
export function teeth(name) {
  let n = 7;
  for (const c of String(name)) n = (Math.imul(n, 31) + c.codePointAt(0)) >>> 0;
  n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); n = (n ^ n >>> 12) >>> 0;
  const cut = Array.from({ length: 6 }, (_, i) => n >>> i * 4 & 7);
  if (cut.filter(d => d > 1).length < 3) cut[1] = 7, cut[3] = 4, cut[4] = 6; // never a bare rod
  return cut;
}
// Box of 74 x 30. `hole` is the radius of the eye of the key: wide when it holds the icon of the site.
export function keyPath(name, hole = 4.2) {
  let d = 'M14 1.500A13.500 13.500 0 0 1 26.900 11H73V17';
  teeth(name).forEach((t, i) => { const x = 68 - i * 7; d += `V${(17 + (t < 2 ? 0 : t * 1.7)).toFixed(1)}H${x}V17H${x - 2}`; });
  return d + `H27.300A13.500 13.500 0 1 1 14 1.500Z` + `M14 ${15 - hole}a${hole} ${hole} 0 1 0 0 ${hole * 2}a${hole} ${hole} 0 0 0 0-${hole * 2}Z`;
}
export function key(name, hole) {
  return node('svg', { viewBox: '0 0 74 30', 'aria-hidden': 'true', class: 'key-cut' }, node('path', { d: keyPath(name, hole), fill: 'currentColor', 'fill-rule': 'evenodd' }));
}

// The mark: a key inside its seal. It turns when the vault opens and jams when the password is wrong.
export function mark(plate = false) {
  const box = document.createElement('span');
  box.className = plate ? 'mark plate' : 'mark';
  box.setAttribute('aria-hidden', 'true');
  box.append(plate
    ? node('svg', { viewBox: '0 0 74 30' }, node('path', { class: 'turn', d: keyPath('Clavero'), fill: 'currentColor', 'fill-rule': 'evenodd' }))
    : node('svg', { viewBox: '0 0 100 100' },
      node('circle', { class: 'seal', cx: 50, cy: 50, r: 46 }),
      node('g', { class: 'turn' }, node('path', { class: 'cut', d: 'M37 32.500a17.500 17.500 0 0 1 16.400 11.500H97V57H89.500V67.500H80V57H73.500V63H64V57H53.100A17.500 17.500 0 1 1 37 32.500z' }), node('circle', { class: 'eye', cx: 37, cy: 50, r: 7 }))));
  let timer;
  // The key of the large one takes the cut of another name. Every cut has the same steps, so CSS moves between them.
  box.cut = name => { if (plate) box.querySelector('.turn').setAttribute('d', keyPath(name)); return box; };
  // rest, typing, turn, stuck
  box.mood = (m, ms) => { clearTimeout(timer); box.dataset.mood = m; if (ms) timer = setTimeout(() => box.mood('rest'), ms); return box; };
  // The key goes into the lock while the field has something in it.
  box.guard = input => { const f = () => box.mood(input.value ? 'typing' : 'rest'); input.addEventListener('input', f); input.addEventListener('focus', f); return box; };
  return box.mood('rest');
}
