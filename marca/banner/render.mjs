// The README banners and the cards for links: CHROME=… node marca/banner/render.mjs <folder with puppeteer-core> <folder for frames>. Needs ffmpeg.
import { createRequire } from 'node:module'; import http from 'node:http'; import { mkdir, readFile } from 'node:fs/promises'; import { execFileSync } from 'node:child_process'; import { join } from 'node:path';
const [mods, out] = process.argv.slice(2), puppeteer = createRequire(join(mods, 'x.js'))('puppeteer-core'), root = new URL('../../', import.meta.url), FPS = 20;
const type = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2' };
const srv = http.createServer(async (q, r) => { const p = q.url.split('?')[0].slice(1); try { const b = await readFile(new URL(p, root)); r.setHeader('content-type', type[p.split('.').pop()] || ''); r.end(b); } catch { r.statusCode = 404; r.end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const b = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true }), page = async (q, width, height) => { const p = await b.newPage(); await p.setViewport({ width, height }); await p.goto(`http://127.0.0.1:${srv.address().port}/marca/banner/banner.html?${q}`); await p.waitForFunction('globalThis.set'); return p; };
try {
  for (const l of ['en', 'es']) { const p = await page(`card&lang=${l}`, 1200, 630); await p.screenshot({ path: join(root.pathname.slice(process.platform === 'win32' ? 1 : 0), `docs/card-${l}.png`) }); await p.close(); }
  for (const l of ['en', 'es', 'zh']) {
    const dir = join(out, l), p = await page(`lang=${l}`, 1280, 400), n = Math.round(await p.evaluate('total') * FPS); await mkdir(dir, { recursive: true });
    for (let i = 0; i < n; i++) { await p.evaluate(t => at(t), i / FPS); await p.screenshot({ path: join(dir, `${String(i).padStart(3, '0')}.png`), omitBackground: true, optimizeForSpeed: true }); }
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', join(dir, '%03d.png'), '-c:v', 'libwebp_anim', '-lossless', '1', '-loop', '0', join(root.pathname.slice(process.platform === 'win32' ? 1 : 0), `.github/banner-${l}.webp`)]);
    await p.close();
  }
} finally { await b.close(); srv.close(); }
