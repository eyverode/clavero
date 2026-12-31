// Passkeys on a page that asks for them, with invented accounts. Pages are intercepted: nothing goes online.
// CHROME=… node passkey-test.mjs. SHOTS=folder saves the cards.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'clavero-pk-')),delay=ms=>new Promise(r=>setTimeout(r,ms));
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[resolve('../extension')],userDataDir:temp,args:['--lang=es','--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});
const html=`<!doctype html><html lang="es"><title>Prueba</title><style>body{font:15px system-ui;margin:30px}</style><button id="in">Entrar</button><button id="up">Crear</button><script>
const buf=s=>new TextEncoder().encode(s),say=p=>p.then(c=>log.push(c.id),e=>log.push(e.name));window.log=[];
const get=()=>say(navigator.credentials.get({publicKey:{challenge:buf('reto'),rpId:location.hostname}}));
const make=(id,name,not=[])=>say(navigator.credentials.create({publicKey:{challenge:buf('reto'),rp:{id:location.hostname,name:'Prueba'},user:{id:buf(id),name,displayName:name},pubKeyCredParams:[{type:'public-key',alg:-7}],excludeCredentials:not.map(i=>({type:'public-key',id:Uint8Array.from(atob(i.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))}))}}));
document.getElementById('in').onclick=get;document.getElementById('up').onclick=()=>make(...window.who);if(location.hash==='#carga')get();</script></html>`;
try{
 const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),root=new URL('/',t.url()).href,errors=[];
 const app=await browser.newPage();app.on('pageerror',e=>errors.push('app '+e.message));await app.goto(root+'popup/popup.html');
 const send=async(type,data={})=>{const r=await app.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});assert.ok(r.ok,type+' '+r.error);return r;};
 await send('setup',{password:'Solo pruebas temporales 9!'});
 const login=(host,username)=>send('save',{item:{type:1,name:'Cuenta '+username,login:{username,password:'Ficticia-1',uris:[{uri:'https://'+host,match:null}]}}});
 const page=await browser.newPage(),cdp=await page.createCDPSession();page.on('pageerror',e=>errors.push('page '+e.message));await page.setViewport({width:760,height:620});
 // Without an authenticator, whatever Clavero leaves to the browser fails at once instead of opening a window.
 await cdp.send('WebAuthn.enable');await page.setRequestInterception(true);page.on('request',r=>r.isNavigationRequest()?r.respond({contentType:'text/html; charset=utf-8',body:html}):r.abort());
 const go=async(host,hash='')=>{await page.goto('about:blank');await page.goto(`https://${host}/${hash}`);await page.bringToFront();await delay(300);};
 // The card lives in a closed root: it is read the way a screen reader does.
 const nodes=async()=>(await cdp.send('Accessibility.getFullAXTree')).nodes;
 const buttons=async()=>(await nodes()).filter(n=>n.role?.value==='button').map(n=>n.name?.value||'').filter(n=>n!=='Entrar'&&n!=='Crear');
 const find=async re=>{for(let i=0;i<50;i++){const n=(await nodes()).find(n=>n.role?.value==='button'&&re.test(n.name?.value||''));if(n)return n;await delay(80);}throw Error('No button '+re+': '+(await buttons()).join(' | '));};
 const press=async re=>{const n=await find(re);await delay(420);const {model}=await cdp.send('DOM.getBoxModel',{backendNodeId:n.backendDOMNodeId}),q=model.content;await page.mouse.click((q[0]+q[4])/2,(q[1]+q[5])/2);};
 const log=async(n,ms=4000)=>{for(const end=Date.now()+ms;Date.now()<end;await delay(50)){const l=await page.evaluate(()=>log);if(l.length>=n)return l;}throw Error('No answer: '+(await buttons()).join(' | '));};
 const quiet=async ms=>{await delay(ms);return page.evaluate(()=>log.length);};
 const make=async(...who)=>{await page.evaluate(w=>{window.who=w;},who);await page.mouse.move(5,300);await page.click('#up');};
 const shot=async n=>{if(process.env.SHOTS)await page.screenshot({path:join(process.env.SHOTS,n+'.png')});};
 const bad=[],step=async(name,fn)=>{try{await fn();}catch(e){bad.push(name+': '+e.message.split('\n')[0]);}};
 const A='una.example.invalid',B='dos.example.invalid';let first,second;
 await login(A,'ana@example.com');await login(A,'luis@example.com');await login(B,'zoe@example.com');
 // Saving: first the account that is signed in.
 await step('recommend',async()=>{await go(A);await make('u1','luis@example.com');await find(/Guardar en luis@example.com/);const b=await buttons();assert.match(b[0],/^Guardar en luis@example.com.*Es la cuenta con la que estás/);await delay(200);await shot('pk-guardar');await press(/^Guardar en luis/);[first]=await log(1);assert.match(first,/^[\w-]{22}$/);});
 // That account has one: the site says so, and Clavero does not make another.
 await step('already there',async()=>{await go(A);await make('u1','luis@example.com',[first]);await press(/^Entendido/);assert.deepEqual(await log(1),['InvalidStateError']);});
 // One passkey and a click: in at once, nothing to choose.
 await step('at once',async()=>{await go(A);const t0=Date.now();await page.click('#in');assert.deepEqual(await log(1,1500),[first]);console.log('  signed in after the click in',Date.now()-t0,'ms');await delay(150);await shot('pk-entro');
 // The page asks again right away: that is a passkey it did not accept, so now the person decides.
 await page.click('#in');await find(/luis@example.com/);assert.equal(await quiet(2600),1);await press(/luis@example.com/);assert.deepEqual(await log(2),[first,first]);});
 // An account that is not in the vault gets its own.
 await step('new account',async()=>{await go(A);await make('u2','otra@example.net');await find(/Guardar como cuenta nueva/);assert.ok(!(await buttons()).some(b=>/^Guardar en/.test(b)));await press(/Guardar como cuenta nueva/);[second]=await log(1);assert.match(second,/^[\w-]{22}$/);assert.notEqual(second,first);});
 // Asked on load, with no click: time to stop it, and only once until Chrome closes.
 await step('on load',async()=>{await go(B);await make('z','zoe@example.com');await press(/^Guardar en zoe/);const [z]=await log(1);
 await go(B,'#carga');await find(/Elegir yo/);await shot('pk-cuenta');assert.equal(await page.evaluate(()=>log.length),0);assert.deepEqual(await log(1),[z]);
 await go(B,'#carga');await find(/zoe@example.com/);assert.equal(await quiet(2800),0);assert.ok(!(await buttons()).includes('Elegir yo'));});
 // Several accounts: the last used goes first, and choosing another stops it.
 await step('several',async()=>{await app.evaluate(()=>chrome.storage.session.remove('passkeyTurns'));await go(A);await page.click('#in');await find(/Elegir yo/);assert.match((await buttons())[0],/luis@example.com/);await shot('pk-varias');await press(/otra@example.net/);assert.deepEqual(await log(1),[second]);
 await app.evaluate(()=>chrome.storage.session.remove('passkeyTurns'));await go(A);await page.click('#in');await press(/Elegir yo/);assert.equal(await quiet(2600),0);});
 // An item that asks for the master password never signs in by itself. Neither does anything with the setting off.
 await step('setting off',async()=>{await app.evaluate(()=>chrome.storage.session.remove('passkeyTurns'));await send('setSettings',{settings:{passkeyNow:false}});await go(B);await page.click('#in');await find(/zoe@example.com/);assert.equal(await quiet(2600),0);await send('setSettings',{settings:{passkeyNow:true}});});
 await step('reprompt',async()=>{await app.evaluate(()=>chrome.storage.session.remove('passkeyTurns'));const {items}=await send('list',{});const z=items.find(i=>i.name==='Cuenta zoe@example.com');const {item}=await send('get',{id:z.id});await send('save',{item:{...item,reprompt:1}});await go(B);await page.click('#in');await find(/zoe@example.com/);assert.equal(await quiet(2600),0);});
 await step('locked',async()=>{await send('lock');await go(A);await page.click('#in');await find(/Desbloquear/);assert.equal(await quiet(300),0);await shot('pk-bloqueado');});
 assert.deepEqual([...bad,...errors],[]);
 console.log('Passkeys OK: saved in the account that is signed in, no second one, in at once after a click, no loops, time to stop it on load, several accounts, setting off, master password and locked.');
}finally{await browser.close();await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
