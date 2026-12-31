// Only the local Firebase emulator accepts its unsigned mock identities.
import {strict as assert} from 'node:assert';
import {randomBytes,randomUUID} from 'node:crypto';
import {remote} from '../extension/lib/remote.js';
import {packageBackup,openBackup,wrap,recoveryCode} from '../extension/lib/backup.js';
import {makeEnvelope,encryptJSON} from '../extension/lib/crypto.js';
const project='demo-hush', host='http://127.0.0.1:8184';
const go=(url,opts)=>fetch(url.replace('https://firestore.googleapis.com',host),opts);
const enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const user=(uid,sub=uid,email_verified=true,provider='google.com')=>({uid,getIdToken:async()=>[
 enc({alg:'none',typ:'JWT'}),enc({sub,user_id:sub,email_verified,aud:project,iss:'https://securetoken.google.com/'+project,exp:Math.floor(Date.now()/1000)+600,iat:Math.floor(Date.now()/1000),firebase:{sign_in_provider:provider}}),''].join('.')});
const uid=randomUUID(), alice=user(uid), db=remote(project,alice,go);
const key=randomBytes(32), obj={items:[{name:randomBytes(1200000).toString('base64')}],folders:[]};
const env=makeEnvelope({},randomBytes(16),await encryptJSON(key,obj,true));
const wrapKey=await wrap(key,recoveryCode().join(''));
const pack=await packageBackup(uid,1,env,key,wrapKey);
const url=host+'/v1/projects/'+project+'/databases/(default)/documents/vaults';
const headers={Authorization:'Bearer '+await alice.getIdToken()};
assert.equal((await fetch(url+'/'+uid)).status,403);
assert.equal(await db.head(),null);
assert.equal(pack.parts.length,2);
const head=await db.write(null,pack);
assert.equal((await db.head()).rev,1);
const parts=await db.parts(head);
assert.deepEqual((await openBackup(uid,head,parts,key)).vault,obj);
for(const u of [user(uid,'mallory'),user(uid,uid,false),user(uid,uid,false,'password'),user(uid,uid,true,'anonymous')]) {
 const rogue=remote(project,u,go);
 for(const attempt of [()=>rogue.head(),()=>rogue.parts(head),()=>rogue.erase(head),()=>rogue.write(head,{...pack,meta:{...pack.meta,rev:2}})]) await assert.rejects(attempt,/auth/);
}
// The same person with a confirmed email and a password.
assert.equal((await remote(project,user(uid,uid,true,'password'),go).head()).rev,1);
assert.equal((await fetch(url,{headers})).status,403);
assert.equal((await fetch(url+'/'+uid,{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({fields:{secret:{stringValue:'fake'}}})})).status,403);
await assert.rejects(db.write(null,pack));
const small=await packageBackup(uid,2,makeEnvelope({},randomBytes(16),await encryptJSON(key,{items:[],folders:[]},true)),key,wrapKey);
const head2=await db.write(head,small);
await assert.rejects(db.write(head,small));
await assert.rejects(db.erase(head));
assert.equal((await fetch(url+'/'+uid+'/parts/1',{headers})).status,404);
await db.erase(head2);
assert.equal(await db.head(),null);
assert.equal((await fetch(url+'/'+uid+'/parts/0',{headers})).status,404);
console.log('Firestore OK: private read/write/delete, exact schema, no lists, atomic 1.2 MB, stale writes, orphan cleanup.');
