// The copy in Downloads, with invented data and without the native reader: CHROME=… node download-test.mjs. SHOTS=folder saves the screens.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,mkdir,rm,readFile,writeFile,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseImport} from '../extension/lib/import.js';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'clavero-dl-')),down=join(temp,'Descargas'),folder=join(down,'Clavero'),one='Clave de ejemplo 2026!',two='Otra clave de ejemplo 2027!',open=[];
// The permission is asked with a click and a bubble of Chrome: here it comes granted, in a copy.
const ext=join(temp,'ext');await cp(resolve('../extension'),ext,{recursive:true});
const m=JSON.parse(await readFile(join(ext,'manifest.json'),'utf8'));m.permissions.push('downloads','downloads.ui');m.optional_permissions=['privacy'];await writeFile(join(ext,'manifest.json'),JSON.stringify(m));
async function device(name,seed=true,asks=false){
  const profile=join(temp,name);
  if(seed){await mkdir(join(profile,'Default'),{recursive:true});await writeFile(join(profile,'Default/Preferences'),JSON.stringify({download:{default_directory:down,prompt_for_download:asks}}));}
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:profile,args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});open.push(browser);
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));await page.goto(new URL('/popup/popup.html',t.url()).href);
  const send=async(type,data={})=>{const r=await page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});assert.ok(r.ok,type+': '+r.error);return r;};
  const until=async fn=>{for(let i=0;i<120;i++){const s=await send('status');if(fn(s))return s;await new Promise(r=>setTimeout(r,60));}throw Error('Never: '+fn+' '+JSON.stringify((await send('status')).sourceState));};
  return {browser,page,errors,send,until,root:new URL('/',t.url()).href,add:name=>send('save',{item:{type:1,name,login:{username:'ana',password:'Ficticia-1'}}})};
}
const files=async()=>(await readdir(folder)).sort(),names=async(f,password)=>(await parseImport(await readFile(join(folder,f),'utf8'),{password,filename:'x.json'})).items.map(i=>i.name).sort();
const wait=async(fn,want)=>{let got;for(let i=0;i<100;i++){try{got=await fn();assert.deepEqual(got,want);return;}catch{await new Promise(r=>setTimeout(r,60));}}assert.deepEqual(got,want);};
try{
  let a=await device('a');await a.send('setup',{password:one});await a.add('Uno');await a.until(s=>s.sealReady);
  await a.send('setSettings',{settings:{sourcePath:'downloads:'}});
  let s=await a.until(s=>s.sourceState?.lastSync);assert.equal(s.sourceState.sealed,true);assert.equal(s.sourceState.error,null);
  assert.deepEqual(await files(),['clavero.json']);assert.ok(!(await readFile(join(folder,'clavero.json'),'utf8')).includes('Uno'));assert.deepEqual(await names('clavero.json',one),['Uno']);
  // Every change replaces the same file and leaves one entry in the list of downloads.
  for(const n of ['Dos','Tres'])await a.add(n);await wait(()=>names('clavero.json',one),['Dos','Tres','Uno']);
  await a.until(s=>!s.sourceState.error);assert.deepEqual(await files(),['clavero.json']);assert.equal(await a.page.evaluate(async()=>(await chrome.downloads.search({})).length),1);
  // Nothing changed: nothing is written.
  s=await a.send('sync');const at=s.sourceState.lastSync;assert.equal((await a.send('sync')).sourceState.lastSync,at);
  // Deleted by hand: it comes back as soon as Chrome notices.
  await rm(join(folder,'clavero.json'));{const t0=Date.now();let f=[];while(!(f=await files()).length&&Date.now()-t0<30000){await a.send('sync');await new Promise(r=>setTimeout(r,500));}assert.deepEqual(f,['clavero.json']);if(process.env.TIMES)console.log('back after',Date.now()-t0,'ms');}
  // The master password changes: the file follows, and goes on after closing Chrome.
  await a.send('changePassword',{oldPassword:one,newPassword:two});await wait(()=>names('clavero.json',two),['Dos','Tres','Uno']);await assert.rejects(names('clavero.json',one),/bad_password/);
  if(process.env.SHOTS)for(const [w,h] of [[1280,800],[390,780]]){const p=await a.browser.newPage();await p.setViewport({width:w,height:h});await p.goto(a.root+'options/options.html#settings/copias');await new Promise(r=>setTimeout(r,900));await p.screenshot({path:join(process.env.SHOTS,'descargas-'+w+'.png')});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.close();}
  assert.deepEqual(a.errors,[]);await a.browser.close();
  a=await device('a',false);await a.send('unlock',{password:two});await a.add('Cuatro');await wait(()=>names('clavero.json',two),['Cuatro','Dos','Tres','Uno']);assert.deepEqual(await files(),['clavero.json']);
  // A new install with an empty vault never replaces the copy that was there.
  const b=await device('b');await b.send('setup',{password:one});await b.until(s=>s.sealReady);await b.send('setSettings',{settings:{sourcePath:'downloads:'}});await b.until(s=>s.sourceState?.lastSync);
  assert.deepEqual(await files(),['clavero (1).json','clavero.json']);await b.add('Otra');await wait(()=>names('clavero (1).json',one),['Otra']);assert.deepEqual(await names('clavero.json',two),['Cuatro','Dos','Tres','Uno']);
  // Chrome asks where to save each file: it says so, once, and waits for a click.
  const c=await device('c',true,true);await c.send('setup',{password:one});await c.until(s=>s.sealReady);await c.send('setSettings',{settings:{sourcePath:'downloads:'}});await c.until(s=>s.sourceState?.error==='download_asks');
  const tries=()=>c.page.evaluate(()=>new Promise(r=>{let n=0;chrome.downloads.onCreated.addListener(()=>n++);setTimeout(()=>r(n),1200);}));
  const [n]=await Promise.all([tries(),c.add('Una')]);assert.equal(n,0);const [k]=await Promise.all([tries(),c.send('sync')]);assert.equal(k,1);
  // Turned off: the file stays.
  await b.send('setSettings',{settings:{sourcePath:''}});await b.add('Suelta');assert.deepEqual(await names('clavero (1).json',one),['Otra']);
  if(process.env.SHOTS){const p=await b.browser.newPage();await p.setViewport({width:1280,height:800});await p.goto(b.root+'options/options.html#settings/copias');await new Promise(r=>setTimeout(r,900));await p.screenshot({path:join(process.env.SHOTS,'descargas-apagada.png')});}
  console.log('Downloads OK: sealed, one file, no needless writes, deleted by hand, password changed, Chrome restarted, new install keeps the old copy, off.');
}finally{await Promise.all(open.map(b=>b.close().catch(()=>{})));await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
