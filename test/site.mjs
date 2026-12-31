// The landing in a real browser: CHROME=… node test/site.mjs [folder for shots]. Not a node --test file: it needs cloud/node_modules.
import { createRequire } from 'node:module'; import http from 'node:http'; import { readFile } from 'node:fs/promises'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url';
import { totp } from '../extension/lib/totp.js';
const need = createRequire(new URL('../cloud/package.json', import.meta.url)), puppeteer = need('puppeteer-core'), jsQR = need('jsqr');
const docs = new URL('../docs/', import.meta.url), type = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }, out = process.argv[2];
const srv = http.createServer(async (q, r) => { let p = q.url.split('?')[0].slice(1); if (!p || p.endsWith('/')) p += 'index.html'; try { r.setHeader('content-type', type[p.split('.').pop()] || 'application/octet-stream'); r.end(await readFile(new URL(p, docs))); } catch { r.statusCode = 404; r.end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function check(lang, theme, w, h) {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, pipe: true, args: ['--no-first-run', '--disable-background-networking'] }), name = `${lang}-${theme}-${w}`;
  try {
    const p = await b.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text())); p.on('requestfailed', q => errors.push(q.url()));
    const outside = []; p.on('request', q => !q.url().startsWith('http://127.0.0.1') && !q.url().startsWith('data:') && outside.push(q.url()));
    await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]); await p.setViewport({ width: w, height: h, isMobile: w < 500, hasTouch: w < 500 });
    await p.goto(`http://127.0.0.1:${srv.address().port}/${lang === 'es' ? 'es/' : ''}`); assert.equal(await p.title(), 'Clavero');
    const see = async (s, n) => { await p.evaluate(s => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector(s).scrollIntoView(); }, s); await sleep(700); if (out) await p.screenshot({ path: `${out}/${name}-${n}.png` }); };
    await sleep(2600); if (out) await p.screenshot({ path: `${out}/${name}-0.png` });
    await see('#codes', 1); await sleep(400);
    assert.equal(await p.$eval('#keybar nav a[aria-current]', n => n.hash), '#codes'); await p.click('.bow'); await sleep(700); if (out) await p.screenshot({ path: `${out}/${name}-menu.png` });
    const all = await p.$$eval('#ring nav a', a => a.map(n => [n.offsetHeight, n.hash && !document.querySelector(n.hash)])); assert.ok(all.length === 8 && all.every(([h, lost]) => h >= 44 && !lost), 'every section hangs from the ring'); await p.keyboard.press('Escape'); await sleep(400); assert.ok(!await p.$eval('#ring', n => n.matches(':popover-open')));
    const shown = await p.$eval('#now', n => n.textContent), good = [await totp('JBSWY3DPEHPK3PXP'), await totp('JBSWY3DPEHPK3PXP', Date.now() - 3000)].map(x => x.code); assert.ok(good.includes(shown), shown);
    await see('.keep', 2); await p.click('#d-keep'); await sleep(700); assert.match(await p.$eval('#d-code', n => n.value), /^\d{6}$/); assert.ok(await p.$eval('#d-ask', n => n.hidden)); if (out) { await p.screenshot({ path: `${out}/${name}-3.png` }); await p.evaluate(() => document.querySelector('#now').scrollIntoView({ block: 'center' })); await sleep(1100); await p.screenshot({ path: `${out}/${name}-8.png` }); }
    await p.click('#d-toast button'); assert.equal(await p.$eval('#d-code', n => n.value), ''); assert.ok(!await p.$eval('#d-ask', n => n.hidden));
    const qr = await p.$eval('.qr', async n => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(n).replace('<svg ', '<svg width="400" height="400" ')); await i.decode(); const c = new OffscreenCanvas(400, 400), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 400, 400); x.drawImage(i, 0, 0); return [...x.getImageData(0, 0, 400, 400).data]; }).then(d => (jsQR.default || jsQR)(Uint8ClampedArray.from(d), 400, 400)?.data); assert.match(qr || '', /^otpauth:\/\/totp\/Lumen.*JBSWY3DPEHPK3PXP/);
    await see('#safe', 4); const a = await p.$eval('#d-cipher', n => n.textContent); await p.type('#d-secret', '!'); await sleep(150); const c = await p.$eval('#d-cipher', n => n.textContent); assert.ok(a.length > 30 && a !== c);
    await see('.all', 5); await see('#limits', 6); await see('.said', 7);
    const wide = await p.evaluate(() => { const w = document.documentElement.clientWidth; return [document.documentElement.scrollWidth - w, ...[...document.querySelectorAll('section *')].filter(e => !e.closest('.shots, .reel') && (e.getBoundingClientRect().right > w + 1 || e.getBoundingClientRect().left < -1)).map(e => e.tagName + '.' + e.className).slice(0, 5)]; });
    assert.deepEqual(wide, [0], name + ' ' + wide); assert.deepEqual(errors, []); assert.deepEqual(outside, []); console.log('OK', name);
  } finally { await b.close(); }
}
const all = await Promise.allSettled([check('en', 'light', 1280, 800), check('es', 'dark', 1280, 800), check('es', 'light', 390, 780), check('en', 'dark', 390, 780)]);
srv.close(); for (const r of all) if (r.reason) { console.error(r.reason.message); process.exitCode = 1; }
