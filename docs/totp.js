const STEAM = '23456789BCDFGHJKMNPQRTVWXY';

function base32(s) {
  s = s.replace(/[\s-]/g, '').replace(/=+$/, '').toUpperCase();
  if (!s || /[^A-Z2-7]/.test(s)) return null;
  const out = [];
  let bits = 0, val = 0;
  for (const c of s) {
    val = ((val << 5) | 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c)) & 0xffff;
    bits += 5;
    if (bits >= 8) { bits -= 8; out.push((val >> bits) & 255); }
  }
  return out.length ? new Uint8Array(out) : null;
}

export function parseOtp(value, strict = false) {
  let secret = String(value ?? '').trim(), algo = 'SHA-1', digits = 6, period = 30, steam = false;
  let issuer = '', account = '', mismatch = false;
  if (!secret || secret.length > 4096) return null;
  if (/^steam:\/\//i.test(secret)) { steam = true; secret = secret.slice(8); }
  else if (/^otpauth:/i.test(secret)) {
    let u, label;
    try {
      u = new URL(secret);
      label = decodeURIComponent(u.pathname.slice(1));
    } catch { return null; }
    if (u.host.toLowerCase() !== 'totp' || u.username || u.password || (strict && u.hash)) return null;
    const q = u.searchParams;
    if ((strict && ['algorithm','digits','period','secret','issuer','encoder'].some(k => q.getAll(k).length > 1)) || q.has('counter')) return null;
    secret = q.get('secret') || '';
    const alg = (q.get('algorithm') ?? 'SHA1').toUpperCase().replace('-', '');
    if (!/^SHA(1|256|512)$/.test(alg)) return null;
    algo = alg.replace('SHA', 'SHA-');
    if (strict && (!/^\d{1,5}$/.test(q.get('period') ?? '30') || !/^(6|7|8)$/.test(q.get('digits') ?? '6'))) return null;
    period = Number(q.get('period') || 30);
    digits = Number(q.get('digits') || 6);
    if (!Number.isSafeInteger(digits) || digits < 4 || digits > 10 || !Number.isSafeInteger(period) || period < 1 || (strict && period > 86400)) return null;
    steam = q.get('encoder')?.toLowerCase() === 'steam';
    if (strict && q.has('encoder') && !steam) return null;
    const sep = label.indexOf(':');
    const prefix = sep < 0 ? '' : label.slice(0, sep).trim();
    issuer = q.get('issuer')?.trim() || prefix;
    account = label.slice(sep + 1).trim();
    mismatch = !!prefix && prefix !== issuer;
    if (strict && /[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/.test(issuer + account)) return null;
  }
  const key = base32(secret);
  return key ? { key, algo, digits, period, steam, issuer, account, mismatch } : null;
}

export async function totp(secretOrUri, nowMs = Date.now()) {
  const parsed = parseOtp(secretOrUri);
  if (!parsed || !Number.isSafeInteger(nowMs) || nowMs < 0) return null;
  const { key, algo, digits, period, steam } = parsed;
  const sec = Math.floor(nowMs / 1000);
  const msg = new DataView(new ArrayBuffer(8));
  msg.setBigUint64(0, BigInt(Math.floor(sec / period)));
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: algo }, false, ['sign']);
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', k, msg.buffer));
  const o = h[h.length - 1] & 15;
  let n = ((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) >>> 0;
  let code = '';
  if (steam) for (let i = 0; i < 5; i++) { code += STEAM[n % 26]; n = Math.floor(n / 26); }
  else code = String(n % 10 ** digits).padStart(digits, '0');
  return { code, period, remaining: period - (sec % period) };
}
