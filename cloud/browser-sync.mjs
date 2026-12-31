import {useAuthEmulator,useEmulatedGoogle,NO_MAIL} from './auth-test.mjs';
import {build} from 'esbuild';
import {checkWeb} from './web-test.mjs';
// Test-only build in a temporary directory. The Google provider is simulated, Firestore is the real emulator.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const temp=await mkdtemp(join(tmpdir(),'hush-sync-')),ext=join(temp,'ext'),instances=[];
let email='ana@example.invalid',uid=randomUUID();
const password='Esto solo es un ejemplo 14$';
const root='http://127.0.0.1:8184';
const enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const token=()=>[enc({alg:'none',typ:'JWT'}),enc({sub:uid,user_id:uid,email_verified:true,aud:'demo-hush',iss:'https://securetoken.google.com/demo-hush',exp:Math.floor(Date.now()/1000)+600,iat:Math.floor(Date.now()/1000),firebase:{sign_in_provider:'google.com'}}),''].join('.');
async function device(){
 const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],
 args:['--disable-background-networking','--disable-sync','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],userDataDir:join(temp,'profile-'+instances.length)});
 instances.push(browser);
 const t=await browser.waitForTarget(t=>t.type()==='service_worker' && t.url().endsWith('bg/worker.js'),{timeout:6000});
 const page=await browser.newPage();
 page.setDefaultTimeout(5000);
 page.on('pageerror',e=>console.error(e.message));
 await page.goto(new URL('/cloud/index.html',t.url()).href);
 const link=process.env.AUTH_EMULATOR?async()=>{
   const user=await useEmulatedGoogle(browser,page,ok);
   uid=user.uid;email=user.email;
 }:()=>page.evaluate(linked=>chrome.storage.local.set({linked}),{uid,email});
 const send=(type,payload={})=>page.evaluate((type,payload)=>chrome.runtime.sendMessage({type,...payload}),type,payload);
 const ok=async(type,payload)=>{const r=await send(type,payload);assert.ok(r?.ok,type+' '+r?.error);return r;};
 const info=()=>ok('cloudInfo');
 const until=async check=>{for(let i=0;i<40;i++){const s=await info();if(check(s))return;await new Promise(r=>setTimeout(r,200));}throw Error('timeout '+JSON.stringify(await info()));};
 // Wait on the browser's local state only. Do not trigger an extension refresh.
 const changed=async (from,timeout=8000)=>page.waitForFunction(async from=>
   (await chrome.storage.local.get('backup')).backup?.head.rev>from,{timeout,polling:50},from).catch(async e=>{
     console.error('Missed notification',await info(), await page.evaluate(async()=>({contexts:(await chrome.runtime.getContexts({})).map(c=>c.contextType),rev:(await chrome.storage.local.get('backup')).backup?.head.rev})));
     throw e;
   });
 const version=()=>page.evaluate(async()=>(await chrome.storage.local.get('backup')).backup?.head.rev);
 return {send,ok,info,link,until,page,changed,version,browser};
}
async function test(){
 await cp(resolve('../extension'),ext,{recursive:true});
 const edit=async(path,a,b)=>writeFile(join(ext,path),(await readFile(join(ext,path),'utf8')).replaceAll(a,b));
 await edit('manifest.json',"connect-src 'self'","connect-src 'self' "+root);
 await edit('lib/remote.js','https://firestore.googleapis.com',root);
 if(process.env.AUTH_EMULATOR)await useAuthEmulator(ext);
 else {
 await writeFile(join(ext,'vendor/identity.js'),"export const projectId='demo-hush',driveClient='',signIn=()=>{},signOut=()=>{},removeUser=()=>{},account=async()=>({..."+JSON.stringify({uid,email,emailVerified:true})+",getIdToken:async()=>"+JSON.stringify(token())+"});"+NO_MAIL);
 const workerSource=(await readFile('src/watch.js','utf8')).replace("import {account} from './identity.js';",`import {initializeApp} from 'firebase/app';
   import {connectFirestoreEmulator} from 'firebase/firestore';
   const app=initializeApp({projectId:'demo-hush'});
   connectFirestoreEmulator(getFirestore(app),'127.0.0.1',8184,{mockUserToken:${JSON.stringify(token())}});
   const account=async()=>({uid:${JSON.stringify(uid)},emailVerified:true});`);
 await build({stdin:{contents:workerSource,resolveDir:resolve('src')},bundle:true,format:'esm',platform:'browser',outfile:join(ext,'vendor/watch.js')});
 }
 const a=await device();
 await a.ok('setup',{password});
 await a.link();
 assert.equal((await a.ok('cloudBegin',{password})).groups.length,6); // an empty vault may begin its copy too
 const item={type:1,name:'Prueba',login:{username:email,password:'Ficticia',totp:'JBSWY3DPEHPK3PXP'}};
 const {id}=await a.ok('save',{item});
 const challenge=await a.ok('cloudBegin',{password});
 assert.equal((await a.send('cloudConfirm',{answers:['aaa','bbb']})).error,'challenge');
 const {groups,index}=await a.ok('cloudBegin',{password});
 await checkWeb({browser:instances[0],uid,email,fake:token(),password,
   activate:()=>a.ok('cloudConfirm',{answers:index.map(i=>groups[i])}),
   edit:async()=>{await a.ok('save',{item:{...item,id,name:'Actualizada en la web'}});await a.until(s=>s.status==='ok');}});
 assert.equal((await a.info()).status,'ok');
 const b=await device();await b.link();
 assert.ok((await b.ok('cloudInspect')).found);
 assert.equal((await b.send('cloudRestore',{password:'INCORRECTA'})).error,'bad_password');
 assert.equal((await b.info()).exists,false);
 assert.equal((await b.ok('cloudRestore',{password})).count,1);
 assert.equal((await b.ok('get',{id})).item.login.password,'Ficticia');
 assert.equal((await b.send('cloudRestore',{password})).error,'exists');
 const draft=(await b.ok('get',{id})).item;
 const first=await b.version(),start=Date.now();
 await a.ok('save',{item:{...item,id,name:'Modificada'}});
 await a.until(s=>s.status==='ok');
 await b.changed(first);
 console.log('Live A → B, save to verified receipt:',Date.now()-start,'ms');
 assert.equal((await b.send('save',{item:{...draft,name:'Edición antigua'}})).error,'stale');
 assert.equal((await b.ok('get',{id})).item.name,'Modificada');
 if(process.env.IDLE_TEST){
   const rev=await b.version();
   await b.page.close();
   await delay(36500);
   const workerAsleep=!b.browser.targets().some(t=>t.type()==='service_worker' && t.url().endsWith('bg/worker.js'));
   assert.ok(workerAsleep,'Chrome has not suspended the background worker');
   const time=Date.now();
   await a.ok('save',{item:{...item,id,name:'En reposo'}});
   await a.until(s=>s.status==='ok');
   await delay(1200);
   const probe=await b.browser.newPage();
   await probe.goto('chrome-extension://'+new URL(a.page.url()).host+'/bg/offscreen.html');
   await probe.waitForFunction(async rev=>(await chrome.storage.local.get('backup')).backup?.head.rev>rev,{timeout:4000},rev);
   const received=await probe.evaluate(async()=>(await chrome.storage.local.get('backup')).backup?.head.rev);
   assert.ok(received>rev,'No live change after closing the UI');
   console.log('Idle receiver OK, UI closed, worker suspended:',workerAsleep,'verified by',Date.now()-time,'ms');
   await probe.close();
   return;
 }
 const beforeLock=await b.version();
 await b.ok('lock');
 await a.ok('save',{item:{...item,id,name:'Mientras está bloqueada'}});
 await a.until(s=>s.status==='ok');
 await delay(900);
 assert.equal(await b.version(),beforeLock);
 await b.ok('unlock',{password});
 await b.changed(beforeLock);
 assert.equal((await b.ok('get',{id})).item.name,'Mientras está bloqueada');
 console.log('Locked: no update until unlock. Stale editor blocked.');
 await b.ok('cloudPause');
 await b.ok('save',{item:{name:'Solo B',type:2,notes:'local'}});
 await a.ok('save',{item:{name:'Solo A',type:2,notes:'remota'}});
 await a.until(s=>s.status==='ok');
 await b.link();await b.ok('cloudResume');
 await b.until(s=>s.status==='ok');
 assert.equal((await b.ok('list')).items.length,3);
 await a.changed((await b.version())-1);
 assert.equal((await a.ok('list')).items.length,3);
 console.log('Live B → A, merged offline edits.');
 // A copy linked to the project used until 1.2.0: the update points it at the new one and it goes on without losing anything.
 const place=await b.page.evaluate(async()=>{const {backup:s}=await chrome.storage.local.get('backup');
   await chrome.storage.local.set({backup:{...s,projectId:'hushorb',head:{...s.head,time:'2026-01-01T00:00:00.000000Z'}}});return s.projectId;});
 await (await b.browser.targets().find(t=>t.type()==='service_worker' && t.url().endsWith('bg/worker.js')).worker()).close();
 await b.until(s=>s.status==='auth');
 await b.link();await b.ok('cloudSync');
 await b.until(s=>s.status==='ok');
 const after=await b.page.evaluate(async()=>(await chrome.storage.local.get('backup')).backup);
 assert.equal(after.projectId,place);assert.ok(!after.head.moved && after.head.time>'2026-01-02');
 await b.ok('save',{item:{name:'Tras la mudanza',type:2,notes:'nueva'}});
 await b.until(s=>s.status==='ok');
 await a.changed((await b.version())-1);
 assert.equal((await a.ok('list')).items.length,4);
 console.log('Moved from the old project: same copy accepted, signed in again, new save received.');
 await b.ok('cloudPause');
 await b.ok('save',{item:{...item,id,name:'Cambio B'}});
 await a.ok('save',{item:{...item,id,name:'Cambio A'}});
 await a.until(s=>s.status==='ok');
 await b.link();await b.ok('cloudResume');
 await b.until(s=>s.status==='conflict');
 await b.ok('cloudSync',{merge:true});
 await b.until(s=>s.status==='ok' && s.conflicts===1);
 assert.equal((await b.ok('list',{filter:'archive'})).items.length,1);
 const c=await device();await c.link();
 const newPassword='Otra prueba diferente 2026!';
 assert.equal((await c.ok('cloudRestore',{code:groups.join('-'),newPassword})).count,5);
 await c.ok('lock');await c.ok('unlock',{password:newPassword});
 await a.until(s=>s.status==='rekey');
 await c.ok('cloudErase',{password:newPassword});
 assert.equal((await c.info()).active,false);
 assert.equal((await c.ok('get',{id})).item.login.password,'Ficticia');
 console.log('Three temporary browser profiles OK: enrollment, wrong key rejection, recovery, push, pull, offline edits, archived conflict, new password, deletion without local loss.');
}
try{await test();}finally{
 await Promise.all(instances.map(b=>b.close()));await rm(temp,{recursive:true,force:true});
}
