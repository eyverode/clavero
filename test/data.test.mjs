import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto_ from 'node:crypto';
import * as C from '../extension/lib/crypto.js';
import { totp } from '../extension/lib/totp.js';
import { generate, strength, WORDS } from '../extension/lib/generate.js';
import { parseImport } from '../extension/lib/import.js';
import { exportVault } from '../extension/lib/export.js';
import { mergeImport } from '../extension/lib/vault.js';

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const to32 = s => [...Buffer.from(s)].map(b => b.toString(2).padStart(8, '0')).join('').match(/.{1,5}/g).map(c => B32[parseInt(c.padEnd(5, '0'), 2)]).join('');

test('totp RFC 6238', async () => {
  const seeds = { SHA1: '12345678901234567890', SHA256: '12345678901234567890123456789012', SHA512: '1234567890123456789012345678901234567890123456789012345678901234' };
  const v = { 59: ['94287082', '46119246', '90693936'], 1111111109: ['07081804', '68084774', '25091201'], 1111111111: ['14050471', '67062674', '99943326'], 1234567890: ['89005924', '91819424', '93441116'], 2000000000: ['69279037', '90698825', '38618901'], 20000000000: ['65353130', '77737706', '47863826'] };
  for (const [t, codes] of Object.entries(v))
    for (const [i, alg] of Object.keys(seeds).entries())
      assert.equal((await totp(`otpauth://totp/x?secret=${to32(seeds[alg])}&algorithm=${alg}&digits=8`, t * 1000)).code, codes[i]);
  assert.match((await totp('steam://' + to32(seeds.SHA1), 59000)).code, /^[2-9BCDFGHJKMNPQRTVWXY]{5}$/);
  assert.equal((await totp('JBSW Y3DP ehpk 3pxp', 0)).code.length, 6);
  assert.equal(await totp('not base32!'), null);
});

test('argon2id and vault envelope', async () => {
  const e = new TextEncoder();
  const k = await C.argon2id(e.encode('password'), e.encode('somesalt'), { memKiB: 65536, iters: 2, lanes: 1, len: 32 });
  assert.equal(Buffer.from(k).toString('hex'), '09316115d5cf24ed5a15a31a3ba326e5cf32edc24702987c02b6566f61913cf7');
  const box = await C.encryptJSON(k, { a: 'ñ' });
  assert.deepEqual(await C.decryptJSON(k, box), { a: 'ñ' });
  await assert.rejects(C.decryptJSON(new Uint8Array(32), box), /bad_password/);
  assert.equal(C.makeEnvelope({ memKiB: 1, iters: 1, lanes: 1 }, k, box).kdf.alg, 'argon2id');
  assert.deepEqual(C.unb64url(C.b64url(k)), k);
});

const vault = {
  folders: [{ id: 'f1', name: 'Trabajo' }],
  items: [{
    id: 'i1', folderId: 'f1', type: 1, reprompt: 0, name: 'Demo, "x"', notes: 'a\nb', favorite: true, futureKey: { z: [1] },
    fields: [{ name: 'pin', value: '1', type: 1 }],
    login: { uris: [{ uri: 'https://a.test', match: null }], username: 'u', password: ' p,"w ', totp: null, extra: 1, fido2Credentials: [{ credentialId: 'c', keyValue: 'k', counter: '0', discoverable: 'true' }] },
    creationDate: '2020-01-01T00:00:00.000Z', revisionDate: '2021-01-01T00:00:00.000Z',
  }],
};

test('json round trip is lossless', async () => {
  const r = await parseImport('\uFEFF' + (await exportVault(vault, 'json')).text);
  assert.deepEqual({ folders: r.folders, items: r.items }, vault);
});

test('encrypted_json PBKDF2 round trip and errors', async () => {
  const { text } = await exportVault(vault, 'encrypted_json', 'clave');
  const r = await parseImport(text, { password: 'clave' });
  assert.deepEqual(r.items, vault.items);
  await assert.rejects(parseImport(text, { password: 'mala' }), /bad_password/);
  await assert.rejects(parseImport(text), /need_password/);
  await assert.rejects(parseImport('{"encrypted":true,"items":[]}'), /account_restricted/);
  await assert.rejects(parseImport('a,b\n1,2'), /unknown_format/);
});

// Built with node:crypto, independent of the code under test.
test('encrypted_json Argon2id', async () => {
  const salt = 'c29tZS1yYW5kb20tc2FsdA==';
  const s = crypto_.createHash('sha256').update(salt).digest();
  const master = await C.argon2id(new TextEncoder().encode('clave'), s, { memKiB: 16 * 1024, iters: 3, lanes: 4, len: 32 });
  const expand = i => crypto_.createHmac('sha256', master).update(i + '\x01').digest();
  const es = t => {
    const iv = crypto_.randomBytes(16), c = crypto_.createCipheriv('aes-256-cbc', expand('enc'), iv);
    const ct = Buffer.concat([c.update(t), c.final()]);
    return `2.${iv.toString('base64')}|${ct.toString('base64')}|${crypto_.createHmac('sha256', expand('mac')).update(Buffer.concat([iv, ct])).digest('base64')}`;
  };
  const file = JSON.stringify({ encrypted: true, passwordProtected: true, salt, kdfType: 1, kdfIterations: 3, kdfMemory: 16, kdfParallelism: 4, encKeyValidation_DO_NOT_EDIT: es('x'), data: es(JSON.stringify(vault)) });
  assert.deepEqual((await parseImport(file, { password: 'clave' })).items, vault.items);
});

const q = s => `"${s}"`;
const NOTE = 'linea 1\r\nlinea "2", fin';
const N = q(NOTE.replace(/"/g, '""'));
const fixtures = {
  bitwarden_csv: ['folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp', `F,1,login,S,${N},"a: 1\nb: 2",0,https://a.test,u,p,T`],
  chrome: ['name,url,username,password,note', `S,https://a.test,u,p,${N}`],
  firefox: ['"url","username","password","httpRealm","formActionOrigin","guid","timeCreated","timeLastUsed","timePasswordChanged"', `"https://a.test","u","p",${N},"","{g}","1600000000000","1600000000000","1600000000000"`],
  safari: ['Title,URL,Username,Password,Notes,OTPAuth', `S,https://a.test,u,p,${N},T`],
  '1password': ['Title,Url,Username,Password,OTPAuth,Favorite,Archived,Tags,Notes', `S,https://a.test,u,p,T,true,false,,${N}`],
  lastpass: ['url,username,password,totp,extra,name,grouping,fav', `https://a.test,u,p,T,${N},S,F,0`],
  keepass: ['"Account","Login Name","Password","Web Site","Comments"', `"S","u","p","https://a.test",${N}`],
  dashlane: ['username,username2,username3,title,password,note,url,category,otpSecret', `u,,,S,p,${N},https://a.test,F,T`],
  proton: ['type,name,url,email,username,password,note,totp,createTime,modifyTime,vault', `login,S,https://a.test,,u,p,${N},T,1600000000,1600000000,F`],
};
for (const [format, lines] of Object.entries(fixtures)) test('csv ' + format, async () => {
  const r = await parseImport('\uFEFF' + lines.join('\r\n') + '\r\n');
  assert.equal(r.format, format);
  assert.equal(r.items.length, 1);
  const i = r.items[0];
  assert.equal(i.login.username, 'u');
  assert.equal(i.login.password, 'p');
  assert.equal(i.login.uris[0].uri, 'https://a.test');
  if (format !== 'firefox') assert.equal(i.notes, NOTE);
  if (format === 'proton') assert.equal(i.creationDate, '2020-09-13T12:26:40.000Z');
});

test('csv export round trip', async () => {
  const r = await parseImport((await exportVault(vault, 'csv')).text);
  assert.equal(r.items[0].login.password, ' p,"w ');
  assert.equal(r.items[0].notes, 'a\nb');
  assert.equal(r.folders[0].name, 'Trabajo');
});

test('generator', () => {
  assert.ok(WORDS.length >= 1000);
  const p = generate({ type: 'password', length: 20 });
  assert.equal(p.length, 20);
  assert.ok(/[A-Z]/.test(p) && /[a-z]/.test(p) && /\d/.test(p) && /[!@#$%^&*]/.test(p) && !/[0O1lI]/.test(p));
  assert.equal(generate({ type: 'passphrase', words: 4 }).split('-').length, 4);
  assert.match(generate({ type: 'username', style: 'plus', email: 'a@b.co' }), /^a\+\w{8}@b\.co$/);
  assert.equal(strength('password1'), 0);
  assert.equal(strength(p), 4);
});

test('compressed vault: smaller, same content, and the plain format still opens', async () => {
  const key = new Uint8Array(32).fill(3), vault = { items: Array.from({ length: 50 }, (_, i) => ({ id: i, name: 'ñandú ' + i, login: { password: 'p' + i } })) };
  const plain = await C.encryptJSON(key, vault), zip = await C.encryptJSON(key, vault, true);
  assert.equal(plain.z, undefined);
  assert.ok(zip.ct.length < plain.ct.length / 2);
  for (const box of [plain, zip]) assert.deepEqual(await C.decryptJSON(key, C.makeEnvelope({}, new Uint8Array(16), box)), vault);
  await assert.rejects(C.decryptJSON(new Uint8Array(32), zip), /bad_password/);
});

test('syncing again: a renamed folder is not doubled and a deleted one stays deleted', () => {
  const at = '2026-01-01T00:00:00.000Z', old = { folders: [{ id: 'a', name: 'Casa' }, { id: 'b', name: 'Vieja' }], items: [] };
  const v = { folders: [{ id: 'a', name: 'Hogar', revisionDate: at }], items: [], tombstones: { b: at } };
  mergeImport(v, old);
  assert.deepEqual(v.folders.map(f => f.name), ['Hogar']);
});
