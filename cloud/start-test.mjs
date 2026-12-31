// The whole start of the cloud copy, clicked and typed as a person would, plus the return on a second computer.
// Google's window is replaced; Firebase Auth and Firestore are the official emulators. SHOTS=folder saves every screen.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,rm,readFile,writeFile,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {useAuthEmulator,answerGoogle} from './auth-test.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'hush-start-')),ext=join(temp,'ext'),root='http://127.0.0.1:8184',open=[];
const password='Esto solo es un ejemplo 14$',sub=randomUUID(),email='ana@example.invalid'.replace('ana','ana-'+sub.slice(0,8));
await cp(resolve('../extension'),ext,{recursive:true});
const remote=join(ext,'lib/remote.js');
await writeFile(remote,(await readFile(remote,'utf8')).replaceAll('https://firestore.googleapis.com',root));
await useAuthEmulator(ext);
async function device(who={sub,email}){
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:join(temp,'p'+open.length),
    args:['--disable-background-networking','--disable-sync','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  open.push(browser);
  const worker=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000});
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:1000,height:820});
  const visit=()=>page.goto(new URL('/cloud/index.html',worker.url()).href);
  await visit();
  const send=(type,data={})=>page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});
  const title=text=>page.waitForFunction(t=>document.querySelector('#view h1')?.textContent===t,{timeout:9000,polling:30},text).catch(async()=>{throw Error('Expected «'+text+'», got: '+await page.evaluate(()=>document.body.innerText));});
  const click=text=>page.evaluate(t=>{const b=[...document.querySelectorAll('#view button')].find(b=>b.textContent.trim()===t);if(!b)throw Error('No button '+t);b.click();},text);
  const alert=()=>page.$eval('#error',n=>n.textContent);
  const now=()=>page.$$eval('.steps .now',n=>n.map(x=>x.textContent).join());
  const shot=async name=>{
    if(!process.env.SHOTS)return;
    for(const [w,dark] of [[1000,false],[390,true]]){
      await page.setViewport({width:w,height:820});
      await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
      await new Promise(r=>setTimeout(r,500));
      await page.screenshot({path:join(process.env.SHOTS,name+(dark?'-390':'-1000')+'.png')});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflows at '+w);
    }
  };
  return {home:worker.url(),browser,page,send,title,click,alert,now,shot,errors,visit,google:()=>answerGoogle(browser,page,who)};
}
try{
  const a=await device();
  assert.ok((await a.send('setup',{password})).ok);
  assert.ok((await a.send('save',{item:{type:1,name:'Prueba',login:{username:'ana',password:'Ficticia'}}})).ok);
  await a.visit();await a.title('Copia en la nube');await a.shot('1-inicio');
  await a.click('Continuar con Google');await a.title('Elige tu cuenta');
  await a.page.evaluate(async()=>{let r;while(!(r=(await chrome.storage.session.get('linkRequest')).linkRequest))await new Promise(r=>setTimeout(r,30));await chrome.tabs.remove(r.tab);});
  await a.title('No se terminó de entrar');await a.shot('2-cerrada');
  // The button of the popup and of Ajustes arrives with the window already asked for.
  await a.page.goto('about:blank');await a.page.goto('chrome-extension://'+new URL(a.home).host+'/cloud/index.html#google');
  await a.title('Elige tu cuenta');await a.google();await a.title('Protege tu copia');
  assert.equal(await a.now(),'2Código');await a.shot('3-protege');
  await a.page.type('#view input','no es esta');await a.page.keyboard.press('Enter');
  await a.page.waitForFunction(()=>document.querySelector('#error').textContent.includes('no coinciden'),{timeout:9000});
  await a.page.$eval('#view input',n=>{n.value='';});
  await a.page.type('#view input',password);await a.page.keyboard.press('Enter');
  await a.title('Tu código de recuperación');
  const groups=await a.page.$$eval('.recovery b',n=>n.map(x=>x.textContent));
  assert.equal(groups.length,6);assert.deepEqual(await a.page.$$eval('.recovery small',n=>n.map(x=>x.textContent)),['1','2','3','4','5','6']);
  await a.shot('4-codigo');
  const cdp=await a.browser.target().createCDPSession();
  await cdp.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:temp});
  await a.click('Guardar');
  let file;for(let i=0;i<40&&!file;i++){file=(await readdir(temp)).find(n=>n.endsWith('.txt'));await new Promise(r=>setTimeout(r,100));}
  assert.ok(file,'no file');const saved=await readFile(join(temp,file),'utf8');
  assert.ok(saved.includes(groups.join('-')));assert.ok(!saved.includes(email),'the file must not name the account');
  // A password saved meanwhile must not void the code.
  assert.ok((await a.send('save',{item:{type:1,name:'Mientras',login:{username:'ana',password:'Otra'}}})).ok);
  await a.click('Ya lo guardé');await a.title('Comprueba que lo tienes');
  const hidden=await a.page.$$eval('.recovery li',n=>n.map(x=>!x.querySelector('input')&&x.querySelector('b').textContent));
  assert.equal(hidden.filter(x=>x==='••••••').length,4);
  const at=hidden.flatMap((x,i)=>x===false?[i]:[]);assert.equal(at.length,2);
  await a.shot('5-comprueba');
  const focused=()=>a.page.evaluate(()=>document.activeElement.getAttribute('aria-label'));
  assert.equal(await focused(),'Grupo '+(at[0]+1));
  const wrong=groups[at[0]]==='000000'?'111111':'000000';
  await a.page.keyboard.type(wrong);
  assert.match(await a.alert(),new RegExp('grupo '+(at[0]+1)+' no coincide'));
  await a.shot('6-falla');
  await a.click('No lo anoté, ver el código otra vez');await a.title('Tu código de recuperación');
  assert.deepEqual(await a.page.$$eval('.recovery b',n=>n.map(x=>x.textContent)),groups);
  await a.click('Ya lo guardé');await a.title('Comprueba que lo tienes');
  await a.page.keyboard.type(groups[at[0]].toLowerCase());
  assert.equal(await focused(),'Grupo '+(at[1]+1));await a.shot('7-una-bien');
  // The connection drops once: the same code still works.
  await a.page.evaluate(()=>{const real=chrome.runtime.sendMessage.bind(chrome.runtime);let once=true;
    chrome.runtime.sendMessage=m=>m.type==='cloudConfirm'&&once?(once=false,Promise.resolve({ok:false,error:'offline'})):real(m);});
  await a.page.keyboard.type(groups[at[1]]);
  await a.title('La copia no se guardó');await a.shot('8-sin-conexion');
  await a.click('Probar otra vez');await a.title('Tu copia está lista');
  assert.equal(await a.page.$$eval('.steps .done',n=>n.length),3);await a.shot('9-lista');
  const info=await a.send('cloudInfo');assert.equal(info.active,true);assert.equal(info.status,'ok');
  assert.equal(await a.page.evaluate(async()=>(await chrome.storage.session.get('recoveryChallenge')).recoveryChallenge),undefined);
  await a.click('Ver el estado de la copia');await a.title('Copia en la nube');await a.shot('10-estado');
  await a.send('lock');await a.title('Clavero está bloqueado');await a.shot('11-bloqueado');
  await a.page.type('#view input',password);await a.page.keyboard.press('Enter');await a.title('Copia en la nube');
  await a.click('Cambiar el código de recuperación');await a.title('Cambia tu código');

  const b=await device();
  await b.title('Elige cómo entrar');await b.click('Continuar con Google');await b.google();await b.title('Encontramos tu copia');await b.shot('12-recupera');
  await b.click('Usar código de recuperación');
  const inputs=await b.page.$$('#view input');assert.equal(inputs.length,3);
  await inputs[0].type(groups.join('-'));await inputs[1].type('Otra prueba diferente 2026!');await inputs[2].type('Otra prueba diferente 2026!');
  await b.shot('13-con-codigo');await b.page.keyboard.press('Enter');await b.title('Bóveda recuperada');await b.shot('14-recuperada');
  assert.equal((await b.send('list')).items.length,2);
  // Nothing anywhere: Google, one master password, the code, and the empty vault is already kept.
  const c=await device({sub:randomUUID(),email:'eva-'+sub.slice(0,8)+'@example.invalid'});
  await c.title('Elige cómo entrar');await c.click('Continuar con Google');await c.google();await c.title('Crea tu contraseña maestra');await c.shot('15-de-cero');
  const news=await c.page.$$('#view input');assert.equal(news.length,2);for(const n of news)await n.type(password);await c.page.keyboard.press('Enter');
  await c.title('Tu código de recuperación');const theirs=await c.page.$$eval('.recovery b',n=>n.map(x=>x.textContent));
  await c.click('Ya lo guardé');await c.title('Comprueba que lo tienes');
  await c.page.$eval('.recovery input',(n,code)=>{n.value=code;n.dispatchEvent(new Event('input'));},theirs.join('-'));await c.title('Tu copia está lista');await c.shot('16-lista-vacia');
  assert.equal((await c.send('cloudInfo')).status,'ok');
  assert.ok((await c.send('save',{item:{type:1,name:'Primera',login:{username:'eva',password:'Ficticia'}}})).ok);assert.ok((await c.send('cloudSync')).ok);assert.equal((await c.send('cloudInfo')).status,'ok');
  assert.deepEqual([...a.errors,...b.errors,...c.errors],[]);
  console.log('Start OK: window closed and opened again, six numbered groups, file, wrong group, see again, retry offline, done, lock, return with the code, from nothing with Google.');
}finally{await Promise.all(open.map(b=>b.close()));await rm(temp,{recursive:true,force:true});}
