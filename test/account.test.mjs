import test from 'node:test';
import assert from 'node:assert/strict';
import {accountSecret,strong} from '../extension/lib/backup.js';
import {deriveKey,b64,b64url} from '../extension/lib/crypto.js';
test('the password of an account never is the master password nor the key',async()=>{
  const master='cuatro palabras sin relacion',a=await accountSecret('Ana@Example.com ',master);
  assert.equal(a,await accountSecret('ana@example.com',master)); // the same in every computer
  assert.match(a,/^[\w-]{43}$/);
  assert.notEqual(a,await accountSecret('eva@example.com',master));
  assert.notEqual(a,await accountSecret('ana@example.com',master+'.'));
  const key=await deriveKey(master,new Uint8Array(16));
  assert.ok(![b64(key),b64url(key),master].includes(a));
  assert.throws(()=>strong('corta'),/weak/);
});
