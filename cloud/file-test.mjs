// The .json copy with the real native reader and invented data: HOST=path/to/hush-host CHROME=… node file-test.mjs
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,rm,readFile,writeFile,stat} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseImport} from '../extension/lib/import.js';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'hush-file-')),open=[],one='Clave de ejemplo 2026!',two='Otra clave de ejemplo 2027!';
async function device(){
  const profile=join(temp,'p'+open.length);await mkdir(join(profile,'NativeMessagingHosts'),{recursive:true});
  await writeFile(join(profile,'NativeMessagingHosts/top.eyver.hush.json'),JSON.stringify({name:'top.eyver.hush',description:'Clavero',path:resolve(process.env.HOST),type:'stdio',allowed_origins:['chrome-extension://ndnlfkegdgkhaifncggjpbgheobjloic/']}));
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[resolve('../extension')],userDataDir:profile,args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});open.push(browser);
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),page=await browser.newPage();
  await page.goto(new URL('/popup/popup.html',t.url()).href);
  const raw=(type,data={})=>page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});
  const send=async(type,data)=>{const r=await raw(type,data);assert.ok(r.ok,type+': '+r.error);return r;};
  const until=async fn=>{for(let i=0;i<100;i++){const s=await send('status');if(fn(s))return s;await new Promise(r=>setTimeout(r,60));}throw Error('Never: '+fn+' '+JSON.stringify(await send('status')));};
  return {page,raw,send,until,add:(name,password='Ficticia-1')=>send('save',{item:{type:1,name,login:{username:'ana',password}}})};
}
const names=async(file,password)=>(await parseImport(await readFile(file,'utf8'),{password,filename:'x.json'})).items.map(i=>i.name).sort();
const wait=async(fn,want)=>{let got;for(let i=0;i<80;i++){try{got=await fn();assert.deepEqual(got,want);return;}catch{await new Promise(r=>setTimeout(r,60));}}assert.deepEqual(got,want);};
try{
  const a=await device();await a.send('setup',{password:one});await a.add('Uno');await a.until(s=>s.sealReady);
  // Made from nothing, sealed.
  const file=join(temp,'bitwarden.json');
  await a.send('setSettings',{settings:{sourcePath:file}});
  let text=await readFile(file,'utf8');assert.ok(!text.includes('Ficticia')&&!text.includes('Uno'));assert.equal(JSON.parse(text).passwordProtected,true);
  assert.deepEqual(await names(file,one),['Uno']);await assert.rejects(names(file,two),/bad_password/);
  assert.equal((await stat(file)).mode&0o777,0o600);
  await a.add('Dos');await wait(()=>names(file,one),['Dos','Uno']);
  let s=await a.until(s=>s.sourceState?.lastSync);assert.equal(s.sourceState.sealed,true);assert.equal(s.sourceState.mirror,true);
  // PIN: the copy goes on without the master password.
  await a.send('setQuick',{pin:'2468',password:one});await a.send('lock');await a.send('unlockPin',{pin:'2468'});await a.add('Tres');await wait(()=>names(file,one),['Dos','Tres','Uno']);
  // A file that does not open is never replaced.
  const good=await readFile(file,'utf8'),broken=JSON.stringify({...JSON.parse(good),salt:'AAAAAAAAAAAAAAAAAAAAAA=='});
  await writeFile(file,broken);await a.add('Cuatro');s=await a.until(s=>s.sourceState?.error);assert.equal(s.sourceState.error,'need_password');assert.equal(await readFile(file,'utf8'),broken);
  await writeFile(file,good);await a.send('sync');await wait(()=>names(file,one),['Cuatro','Dos','Tres','Uno']);
  // Off and on again.
  await a.send('setSettings',{settings:{sourceEncrypt:false}});assert.ok((await readFile(file,'utf8')).includes('Ficticia-1'));
  await a.send('setSettings',{settings:{sourceEncrypt:true}});assert.ok(!(await readFile(file,'utf8')).includes('Ficticia-1'));
  // A second computer with the same password reads it, shares its key and both write.
  const b=await device();await b.send('setSettings',{settings:{sourcePath:file}});await b.send('setup',{password:one});
  await b.until(s=>s.count===4);await b.add('Cinco');await wait(()=>names(file,one),['Cinco','Cuatro','Dos','Tres','Uno']);
  await a.send('sync');assert.equal((await a.send('status')).count,5);assert.equal((await a.send('status')).sourceState.error,null);
  // The master password changes: so does the file, and the other computer stops without touching it.
  await a.send('changePassword',{oldPassword:one,newPassword:two});
  await wait(()=>names(file,two),['Cinco','Cuatro','Dos','Tres','Uno']);await assert.rejects(names(file,one),/bad_password/);
  text=await readFile(file,'utf8');await b.add('Seis');s=await b.until(s=>s.sourceState?.error);assert.equal(await readFile(file,'utf8'),text);
  // Changed twice while the file could not be written: it still opens and catches up.
  await rm(file);await mkdir(file);await a.send('changePassword',{oldPassword:two,newPassword:one});await a.send('changePassword',{oldPassword:one,newPassword:two+'x'});
  await rm(file,{recursive:true});await writeFile(file,text);await a.send('sync');await wait(()=>names(file,two+'x'),['Cinco','Cuatro','Dos','Tres','Uno']);
  // The plain file of an earlier version, with keys Clavero does not know, is sealed on the first unlock.
  const c=await device(),old=join(temp,'antes.json');await c.send('setup',{password:one});await c.until(s=>s.sealReady);
  await c.page.evaluate(()=>chrome.storage.local.remove('fileKey'));
  await writeFile(old,JSON.stringify({encrypted:false,collections:[{id:'x'}],folders:[],items:[{id:'1b4a5c1e-0000-4000-8000-000000000001',type:1,name:'Antigua',login:{username:'ana',password:'En claro'}}]}));
  await c.send('setSettings',{settings:{sourcePath:old}});await c.add('Nueva');await wait(()=>names(old),['Antigua','Nueva']);assert.equal((await c.send('status')).sourceState.sealed,false);
  await c.send('lock');await c.send('unlock',{password:one});await c.until(s=>s.sourceState?.sealed);assert.deepEqual(await names(old,one),['Antigua','Nueva']);assert.ok(!(await readFile(old,'utf8')).includes('En claro'));
  await c.send('setSettings',{settings:{sourceEncrypt:false}});assert.deepEqual(JSON.parse(await readFile(old,'utf8')).collections,[{id:'x'}]);
  console.log('File OK: sealed by default, PIN, unreadable file kept, off and on, two computers, password changed once and twice, plain file of 1.2.0 sealed.');
}finally{await Promise.all(open.map(b=>b.close()));await rm(temp,{recursive:true,force:true});}
