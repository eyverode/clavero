import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validRpId, createCredential, getAssertion, credentialIdBytes, credentialIdB64url } from '../extension/lib/passkey.js';
import { b64url, unb64url } from '../extension/lib/crypto.js';

const sha = async d => new Uint8Array(await crypto.subtle.digest('SHA-256', d));
const origin = 'https://login.example.com';

// DER -> raw r||s, rejecting non-minimal integers.
function rawSig(d) {
  assert.equal(d[0], 0x30);
  assert.equal(d[1], d.length - 2);
  let o = 2;
  const int = () => {
    assert.equal(d[o], 2);
    let v = d.subarray(o + 2, o + 2 + d[o + 1]);
    o += 2 + v.length;
    assert.ok(!(v[0] & 0x80), 'negative');
    if (v.length > 1 && v[0] === 0) { assert.ok(v[1] & 0x80, 'non-minimal'); v = v.subarray(1); }
    const out = new Uint8Array(32);
    out.set(v, 32 - v.length);
    return out;
  };
  const r = int(), s = int();
  assert.equal(o, d.length);
  return new Uint8Array([...r, ...s]);
}

test('create then get verifies', async () => {
  const challenge = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const { fido2Credential: c, response: r } = await createCredential({
    origin,
    options: {
      rp: { id: 'example.com', name: 'Ex' }, user: { id: 'dXNlcg', name: 'eyv', displayName: 'E' },
      challenge, pubKeyCredParams: [{ type: 'public-key', alg: -7 }], authenticatorSelection: { residentKey: 'required' },
    },
  });
  assert.equal(c.discoverable, 'true');
  assert.equal(r.id, credentialIdB64url(c.credentialId));

  const data = unb64url(r.authenticatorData);
  assert.deepEqual(data.slice(0, 32), await sha(new TextEncoder().encode('example.com')));
  assert.equal(data[32], 0x5d);
  assert.deepEqual([...data.slice(33, 55)], [0, 0, 0, 0, ...new Array(16).fill(0), 0, 16]);
  assert.deepEqual(data.slice(55, 71), credentialIdBytes(c.credentialId));
  const cose = data.slice(71);
  assert.equal(cose.length, 77);
  assert.deepEqual([...cose.slice(0, 10)], [0xa5, 1, 2, 3, 0x26, 0x20, 1, 0x21, 0x58, 32]);
  const spki = unb64url(r.publicKey);
  assert.deepEqual([...cose.slice(10, 42), ...cose.slice(45)], [...spki.slice(-64)]);

  const att = unb64url(r.attestationObject);
  const prefix = [0xa3, 0x63, ...Buffer.from('fmt'), 0x64, ...Buffer.from('none'), 0x67, ...Buffer.from('attStmt'), 0xa0,
    0x68, ...Buffer.from('authData'), 0x58, data.length];
  assert.deepEqual([...att], [...prefix, ...data]);

  const key = await crypto.subtle.importKey('spki', spki, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  for (let i = 0; i < 64; i++) { // many signatures to exercise DER padding/stripping
    const a = await getAssertion({
      fido2Credential: c, origin,
      options: { rpId: 'example.com', challenge, allowCredentials: [{ id: r.id }] },
    });
    const cd = unb64url(a.clientDataJSON);
    assert.deepEqual(JSON.parse(new TextDecoder().decode(cd)), { type: 'webauthn.get', challenge, origin, crossOrigin: false });
    const ad = unb64url(a.authenticatorData);
    assert.equal(ad.length, 37);
    assert.equal(ad[32], 0x1d);
    assert.equal(a.userHandle, 'dXNlcg');
    assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, rawSig(unb64url(a.signature)),
      new Uint8Array([...ad, ...await sha(cd)])));
  }
  await assert.rejects(getAssertion({ fido2Credential: c, origin, options: { rpId: 'example.com', challenge, allowCredentials: [{ id: 'AAAA' }] } }));
  await assert.rejects(getAssertion({ fido2Credential: c, origin: 'https://evil.net', options: { rpId: 'example.com', challenge } }));
});

test('credential id forms', () => {
  assert.equal(credentialIdB64url('00010203-0405-0607-0809-0a0b0c0d0e0f'), 'AAECAwQFBgcICQoLDA0ODw');
  assert.deepEqual([...credentialIdBytes('b64.AQID')], [1, 2, 3]);
});

test('validRpId', () => {
  for (const [rp, o] of [['example.com', origin], ['login.example.com', origin], ['localhost', 'http://localhost:3000'],
    ['foo.github.io', 'https://foo.github.io'], ['banco.com.co', 'https://www.banco.com.co']]) assert.ok(validRpId(rp, o), rp);
  for (const [rp, o] of [['com', origin], ['com.co', 'https://banco.com.co'], ['github.io', 'https://foo.github.io'],
    ['github.io', 'https://github.io'], ['other.com', origin], ['ample.com', origin], ['a.login.example.com', origin],
    ['example.com', 'http://example.com'], ['127.0.0.1', 'https://127.0.0.1'], ['', origin]]) assert.ok(!validRpId(rp, o), rp);
});
