import test from 'node:test';
import assert from 'node:assert/strict';
import {totp,parseOtp} from '../extension/lib/totp.js';
const secret='JBSWY3DPEHPK3PXP';
const uri='otpauth://totp/Google:ana?secret='+secret;
test('legacy entries continue to generate codes',async()=>{
  for(const raw of [secret+'JBSWY3DPEH',secret+'Z',uri+'&issuer=Google%20LLC',uri+'&digits=',uri+'#x']) assert.ok(await totp(raw,59000));
  for(const digits of [4,5,6,7,8,9,10]) assert.equal((await totp(uri+'&digits='+digits,59000)).code.length,digits);
  assert.ok(parseOtp(uri+'&issuer=Google%20LLC',true).mismatch);
});
test('new setup rejects malformed parameters and counter-based codes',async()=>{
  for(const raw of [uri+'&period=0',uri+'&digits=6.2',uri+'&algorithm=MD5',uri+'&secret='+secret,uri.replace('totp','hotp'),uri+'&counter=3']) assert.equal(parseOtp(raw,true),null);
  assert.equal((await totp(secret,29999)).remaining,1);
  assert.equal((await totp(secret,30000)).remaining,30);
});
