// WebAuthn software authenticator: ES256, attestation "none", signCount 0, AAGUID zeros.
import { b64url, unb64url } from './crypto.js';
import { registrableDomain } from './psl.js';

const ES256 = { name: 'ECDSA', namedCurve: 'P-256' };
const FLAGS = 0x01 | 0x04 | 0x08 | 0x10; // UP UV BE BS
const enc = new TextEncoder();
const sha256 = async d => new Uint8Array(await crypto.subtle.digest('SHA-256', d));

function concat(...parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

export function credentialIdBytes(str) {
  str = String(str || '');
  if (str.startsWith('b64.')) return unb64url(str.slice(4));
  if (/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(str))
    return Uint8Array.from(str.replace(/-/g, '').match(/../g), h => parseInt(h, 16));
  return unb64url(str);
}
export const credentialIdB64url = str => b64url(credentialIdBytes(str));

export function validRpId(rpId, origin) {
  let url;
  try { url = new URL(origin); } catch { return false; }
  const host = url.hostname;
  if (typeof rpId !== 'string' || !rpId || rpId !== rpId.toLowerCase()) return false;
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && (host === 'localhost' || host.endsWith('.localhost')))) return false;
  if (host.startsWith('[') || /^[\d.]+$/.test(host)) return false;
  if (rpId !== host && !host.endsWith('.' + rpId)) return false;
  if (rpId === 'localhost') return true;
  // A public suffix is one where prepending a label yields a new registrable domain.
  const probe = 'x.' + rpId;
  return !rpId.startsWith('.') && registrableDomain(probe) !== probe;
}

// CBOR head + the few types an attestation object and a COSE key need.
function head(major, n) {
  const m = major << 5;
  if (n < 24) return [m | n];
  if (n < 256) return [m | 24, n];
  return [m | 25, n >> 8, n & 255];
}
function cbor(v) {
  if (typeof v === 'number') return Uint8Array.from(v >= 0 ? head(0, v) : head(1, -1 - v));
  if (typeof v === 'string') { const s = enc.encode(v); return concat(Uint8Array.from(head(3, s.length)), s); }
  if (v instanceof Uint8Array) return concat(Uint8Array.from(head(2, v.length)), v);
  const entries = v instanceof Map ? [...v] : Object.entries(v); // caller provides canonical order
  return concat(Uint8Array.from(head(5, entries.length)), ...entries.flatMap(([k, x]) => [cbor(k), cbor(x)]));
}

// WebCrypto raw r||s -> ASN.1 DER with minimal integers.
function der(raw) {
  const int = b => {
    let i = 0;
    while (i < b.length - 1 && b[i] === 0) i++;
    const v = b.subarray(i);
    const pad = v[0] & 0x80 ? [0] : [];
    return concat(Uint8Array.from([2, v.length + pad.length, ...pad]), v);
  };
  const body = concat(int(raw.subarray(0, 32)), int(raw.subarray(32)));
  return concat(Uint8Array.from([0x30, body.length]), body);
}

function clientData(type, challenge, origin) {
  return enc.encode(JSON.stringify({
    type, challenge: b64url(unb64url(challenge)), origin: new URL(origin).origin, crossOrigin: false,
  }));
}

async function authData(rpId, flags, attested = new Uint8Array(0)) {
  return concat(await sha256(enc.encode(rpId)), Uint8Array.from([flags, 0, 0, 0, 0]), attested);
}

export async function createCredential({ options, origin }) {
  const rpId = options.rp?.id || new URL(origin).hostname;
  if (!validRpId(rpId, origin)) throw new Error('forbidden');
  const algs = options.pubKeyCredParams;
  if (algs?.length && !algs.some(p => p.alg === -7)) throw new Error('unsupported_algorithm');

  const pair = await crypto.subtle.generateKey(ES256, true, ['sign', 'verify']);
  const [pkcs8, spki, point] = await Promise.all([
    crypto.subtle.exportKey('pkcs8', pair.privateKey),
    crypto.subtle.exportKey('spki', pair.publicKey),
    crypto.subtle.exportKey('raw', pair.publicKey),
  ]).then(k => k.map(x => new Uint8Array(x)));

  const uuid = crypto.randomUUID();
  const id = credentialIdBytes(uuid);
  const cose = cbor(new Map([[1, 2], [3, -7], [-1, 1], [-2, point.slice(1, 33)], [-3, point.slice(33, 65)]]));
  const data = await authData(rpId, FLAGS | 0x40,
    concat(new Uint8Array(16), Uint8Array.from([0, id.length]), id, cose));
  const sel = options.authenticatorSelection || {};
  const discoverable = !!sel.requireResidentKey || sel.residentKey === 'required' || sel.residentKey === 'preferred';

  return {
    fido2Credential: {
      credentialId: uuid, keyType: 'public-key', keyAlgorithm: 'ECDSA', keyCurve: 'P-256',
      keyValue: b64url(pkcs8), rpId, userHandle: b64url(unb64url(options.user?.id || '')),
      userName: options.user?.name || '', counter: '0', rpName: options.rp?.name || rpId,
      userDisplayName: options.user?.displayName || '', discoverable: String(discoverable),
      creationDate: new Date().toISOString(),
    },
    response: {
      id: b64url(id), rawId: b64url(id), type: 'public-key',
      clientDataJSON: b64url(clientData('webauthn.create', options.challenge, origin)),
      attestationObject: b64url(cbor({ fmt: 'none', attStmt: {}, authData: data })),
      authenticatorData: b64url(data), publicKey: b64url(spki), publicKeyAlgorithm: -7,
      transports: ['internal', 'hybrid'],
    },
  };
}

export async function getAssertion({ fido2Credential: cred, options, origin }) {
  const rpId = options.rpId || new URL(origin).hostname;
  if (!validRpId(rpId, origin) || cred.rpId !== rpId) throw new Error('forbidden');
  const id = credentialIdB64url(cred.credentialId);
  const allow = options.allowCredentials;
  if (allow?.length && !allow.some(c => b64url(unb64url(c.id)) === id)) throw new Error('not_found');

  const key = await crypto.subtle.importKey('pkcs8', unb64url(cred.keyValue), ES256, false, ['sign']);
  const data = await authData(rpId, FLAGS);
  const client = clientData('webauthn.get', options.challenge, origin);
  const raw = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key,
    concat(data, await sha256(client))));
  return {
    id, rawId: id, type: 'public-key', clientDataJSON: b64url(client), authenticatorData: b64url(data),
    signature: b64url(der(raw)), userHandle: cred.userHandle ? b64url(unb64url(cred.userHandle)) : '',
  };
}
