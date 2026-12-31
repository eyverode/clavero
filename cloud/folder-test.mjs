// The first screens with no account and the copy in a folder of one's choice, with invented data: CHROME=… node folder-test.mjs. SHOTS=folder saves the screens.
// The window that picks a folder belongs to the system, so a private folder of Chrome takes its place: same handle, same calls.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,mkdir,rm,readFile,writeFile,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseImport} from '../extension/lib/import.js';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'clavero-folder-')),down=join(temp,'Descargas'),ext=join(temp,'ext'),password='Clave de ejemplo 2026!',open=[];
await cp(resolve('../extension'),ext,{recursive:true});
const m=JSON.parse(await readFile(join(ext,'manifest.json'),'utf8'));m.permissions.push('downloads','downloads.ui');m.optional_permissions=['privacy'];await writeFile(join(ext,'manifest.json'),JSON.stringify(m));
async function device(name){
  await mkdir(join(temp,name,'Default'),{recursive:true});await writeFile(join(temp,name,'Default/Preferences'),JSON.stringify({download:{default_directory:down}}));
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:join(temp,name),args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});open.push(browser);
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),worker=await t.worker(),root=new URL('/',t.url()).href,errors=[];
  const tab=async(path,w=1000,h=820)=>{
    const p=await browser.newPage();p.on('pageerror',e=>errors.push(e.message));await p.setViewport({width:w,height:h});
    await p.evaluateOnNewDocument(()=>{window.showDirectoryPicker=async()=>{if(window.closes)throw new DOMException('','AbortError');return (await navigator.storage.getDirectory()).getDirectoryHandle(window.pick||'Respaldo',{create:true});};});
    await p.goto(root+path);return p;
  };
  // What is in a folder, read from any page of the extension.
  const inside=(p,dir='Respaldo')=>p.evaluate(async dir=>{const d=await (await navigator.storage.getDirectory()).getDirectoryHandle(dir),out={};for await(const [n,f] of d.entries())out[n]=await (await f.getFile()).text();return out;},dir);
  return {browser,worker,root,tab,inside,errors};
}
const send=async(p,type,data={})=>{const r=await p.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});assert.ok(r.ok,type+': '+r.error);return r;};
const add=(p,name)=>send(p,'save',{item:{type:1,name,login:{username:'ana',password:'Ficticia-1'}}});
const says=(p,text)=>p.waitForFunction(t=>document.body.innerText.includes(t),{timeout:9000,polling:40},text).catch(async()=>{throw Error('Missing «'+text+'»: '+await p.evaluate(()=>document.body.innerText));});
const click=(p,text)=>p.waitForFunction(t=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim().startsWith(t)&&!b.disabled);b?.click();return !!b;},{timeout:6000,polling:40},text).catch(async()=>{throw Error('No button «'+text+'»: '+await p.evaluate(()=>document.body.innerText));});
const names=async text=>(await parseImport(text,{password,filename:'x.json'})).items.map(i=>i.name).sort();
const wait=async(fn,want)=>{let got;for(let i=0;i<100;i++){try{got=await fn();assert.deepEqual(got,want);return;}catch{await new Promise(r=>setTimeout(r,60));}}assert.deepEqual(got,want);};
const shot=async(p,name,w,h)=>{
  for(const [wide,high,dark] of [[w,h,false],[Math.min(w,390),h,true]]){
    await p.setViewport({width:wide,height:high});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);await new Promise(r=>setTimeout(r,450));
    if(process.env.SHOTS)await p.screenshot({path:join(process.env.SHOTS,name+(dark?'-osc':'-cla')+'.png')});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflows');
  }
  await p.setViewport({width:w,height:h});
};
const create=async(p,first=password,second=password)=>{
  const f=await p.$$('#view input[type=password]');assert.equal(f.length,2);for(const [i,v] of [first,second].entries()){await f[i].evaluate(n=>{n.value='';});await f[i].type(v);}
  await p.keyboard.press('Enter');
};
async function folder(){
  const a=await device('a');
  // The popup never asks for a password of nowhere: it offers the three ways in, and Ajustes sends to the same place.
  const pop=await a.tab('popup/popup.html',380,560);await says(pop,'Elige cómo entrar');
  assert.equal(await pop.$('input'),null);assert.deepEqual(await pop.$$eval('.start button',n=>n.map(b=>b.innerText.split('\n')[0].trim())),['Continuar con Google','Continuar con mi correo','Usar solo en este equipo']);
  assert.ok(await pop.evaluate(()=>{const s=document.querySelector('.start');return s.scrollHeight<=s.clientHeight;}),'the three ways must fit without scrolling');
  await shot(pop,'i-popup',380,560);
  const cut=()=>pop.$eval('.plate .turn',n=>n.getAttribute('d')),plain=await cut();await pop.hover('.start button:last-of-type');assert.notEqual(await cut(),plain);
  const set=await a.tab('options/options.html');await says(set,'Elige cómo entrar');assert.match(set.url(),/cloud\/index\.html/);await shot(set,'i-inicio',1000,820);
  await click(set,'Usar solo en este equipo');await says(set,'Solo en este equipo');await shot(set,'i-local',1000,820);
  await create(set,'corta','corta');await says(set,'al menos 8');await create(set,password,password+'x');await says(set,'no son iguales');await create(set);
  await says(set,'¿Dónde guardamos la copia?');await shot(set,'i-lugar',1000,820);
  // Closing the window of the system leaves the question where it was.
  await set.evaluate(()=>{window.closes=true;});await click(set,'Elegir otra carpeta');await new Promise(r=>setTimeout(r,300));await says(set,'¿Dónde guardamos la copia?');
  await set.evaluate(()=>{window.closes=false;});await click(set,'Elegir otra carpeta');await says(set,'Tu llavero está listo');await shot(set,'i-listo',1000,820);
  assert.deepEqual(Object.keys(await a.inside(set)),['clavero.json']);
  assert.deepEqual(await set.evaluate(async()=>{const s=await chrome.storage.local.get(['linked','backup','cloudHint']);return s;}),{cloudHint:false});
  // Every change goes to the same file, sealed.
  await add(set,'Uno');await add(set,'Dos');await wait(async()=>names((await a.inside(set))['clavero.json']),['Dos','Uno']);
  assert.ok(!(await a.inside(set))['clavero.json'].includes('Ficticia'));assert.deepEqual(Object.keys(await a.inside(set)),['clavero.json']);
  const one=(await send(set,'sync')).sourceState.lastSync;assert.equal((await send(set,'sync')).sourceState.lastSync,one);
  // Chrome takes the permission back: quiet while nothing changes, then it says so, and one click brings the copy up to date.
  await a.worker.evaluate(()=>{FileSystemHandle.prototype.queryPermission=async()=>globalThis.allowed?'granted':'prompt';});
  assert.equal((await send(set,'sync')).sourceState.error,null);
  await add(set,'Tres');await wait(async()=>(await send(set,'status')).sourceState.error,'folder_permission');assert.deepEqual(await names((await a.inside(set))['clavero.json']),['Dos','Uno']);
  await pop.reload();await says(pop,'espera permiso');await shot(pop,'i-permiso',380,560);
  const cfg=await a.tab('options/options.html#settings/copias',1280,800);await says(cfg,'La carpeta espera tu permiso');await shot(cfg,'a-permiso',1280,800);
  await a.worker.evaluate(()=>{globalThis.allowed=true;});await click(pop,'Permitir');await wait(async()=>names((await a.inside(set))['clavero.json']),['Dos','Tres','Uno']);await pop.waitForFunction(()=>!document.querySelector('.ask-folder'));
  await says(cfg,'Al día y cifrado');await says(cfg,'Respaldo/clavero.json');await shot(cfg,'a-carpeta',1280,800);
  // The same folder again keeps its file; another one gets its own, and never over a copy that was there.
  await click(cfg,'Cambiar de carpeta');await says(cfg,'Copia guardada en tu carpeta');assert.deepEqual(Object.keys(await a.inside(cfg)),['clavero.json']);
  await cfg.evaluate(async()=>{const d=await (await navigator.storage.getDirectory()).getDirectoryHandle('Otra',{create:true}),w=await (await d.getFileHandle('clavero.json',{create:true})).createWritable();await w.write('ajeno');await w.close();window.pick='Otra';});
  await click(cfg,'Cambiar de carpeta');await says(cfg,'Otra/clavero (1).json');await add(cfg,'Cuatro');await wait(async()=>names((await a.inside(cfg,'Otra'))['clavero (1).json']),['Cuatro','Dos','Tres','Uno']);
  assert.equal((await a.inside(cfg,'Otra'))['clavero.json'],'ajeno');assert.equal((await names((await a.inside(cfg))['clavero.json'])).length,3);
  // Back to Downloads, and the folder is left alone. The folder may also vanish.
  await cfg.evaluate(async()=>{await (await navigator.storage.getDirectory()).removeEntry('Otra',{recursive:true});});await add(cfg,'Cinco');await says(cfg,'La carpeta no existe');
  await click(cfg,'Guardar en Descargas');await wait(async()=>names(await readFile(join(down,'Clavero/clavero.json'),'utf8')),['Cinco','Cuatro','Dos','Tres','Uno']);
  await send(cfg,'changePassword',{oldPassword:password,newPassword:password+'2'});
  assert.deepEqual(a.errors,[]);
}
async function downloads(){
  const b=await device('b'),p=await b.tab('cloud/index.html#local');await says(p,'Solo en este equipo');await create(p);await says(p,'¿Dónde guardamos la copia?');await click(p,'Descargas');await says(p,'Tu llavero está listo');
  assert.deepEqual(await readdir(join(down,'Clavero')),['clavero.json']);
}
// The second one waits: both use the same Downloads.
try{await downloads();await rm(join(down,'Clavero'),{recursive:true});await folder();console.log('Folder OK: three ways in, only here, Downloads or a folder, one sealed file, permission lost and given back, same folder, another folder, folder gone.');}
finally{await Promise.all(open.map(b=>b.close().catch(()=>{})));await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
