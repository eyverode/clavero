// Fake HTTPS fixtures, with every request intercepted. Never load a real setup page.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import QRCode from 'qrcode';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'hush-page-')),ext=resolve('../extension');
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],
 args:['--disable-background-networking','--disable-sync','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND'],userDataDir:temp});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
try{
 const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:5000});
 const app=await browser.newPage();
 await app.goto(new URL('/popup/popup.html',t.url()).href);
 const send=async(type,payload={})=>{
   const r=await app.evaluate((type,payload)=>chrome.runtime.sendMessage({type,...payload}),type,payload);
   assert.ok(r.ok,type+' '+r.error);return r;
 };
 const password='Solo pruebas temporales 9!';
 await send('setup',{password});
 const page=await browser.newPage();
 page.setDefaultTimeout(6000);
 const cdp=await page.createCDPSession();
 await page.setRequestInterception(true);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const key='JBSWY3DPEHPK3PXP',uri='otpauth://totp/Demo:ana%40example.com?secret='+key+'&issuer=Demo';
 const png=await QRCode.toBuffer(uri,{width:250}),data=png.toString('base64');
 const svg=(await QRCode.toString(uri,{type:'svg'})).replace('<svg ','<svg width="250" height="250" ');
 const mod=QRCode.create(uri).modules;
 const table='<table style="border-spacing:0;border:20px solid white">'+Array.from({length:mod.size},(_,i)=>'<tr>'+Array.from({length:mod.size},(_,j)=>'<td style="padding:0;width:5px;height:5px;background:'+(mod.get(i,j)?'black':'white')+'"></td>').join('')+'</tr>').join('')+'</table>';
 const img='<img alt="QR" src="https://asset.example.invalid/qr.png" width="250" height="250">';
 const fixtures={img,svg,table,late:'<script>setTimeout(()=>document.body.insertAdjacentHTML("beforeend",'+JSON.stringify(img)+'),800)</script>',
  link:'<a href="'+uri+'">Open in authenticator</a>',
  canvas:'<canvas width="250" height="250"></canvas><script>const i=new Image();i.onload=()=>document.querySelector("canvas").getContext("2d").drawImage(i,0,0);i.src="data:image/png;base64,'+data+'"</script>'};
 const plainQr=img.replace(' alt="QR"','');
 fixtures.icons='<div>'+'<svg width="16" height="16"></svg>'.repeat(200)+'</div>'+plainQr;
 fixtures.avatar='<canvas width="96" height="96"></canvas>'+plainQr;
 fixtures.fourth='<canvas width="260" height="260"></canvas>'.repeat(3)+'<div>'+plainQr+'</div>';
 let type='img' ,title='Setup authenticator app',host='login.example.invalid',seq=0;
 page.on('request',r=>{
   if(r.url()==='https://asset.example.invalid/qr.png')return r.respond({contentType:'image/png',body:png});
   if(r.isNavigationRequest())return r.respond({contentType:'text/html; charset=utf-8',body:'<!doctype html><h1>'+title+'</h1><p>Scan the QR code</p>'+fixtures[type]+'<p><input autocomplete="one-time-code"></p>'});
   return r.abort();
 });
 const labels=async()=> (await cdp.send('Accessibility.getFullAXTree')).nodes.filter(n=>n.role.value==='button');
 async function press(regex){
   for(let tries=0;tries<62;tries++){
     const found=(await labels()).find(n=>regex.test(n.name?.value));
     if(found){
       await delay(320);
       const {model}=await cdp.send('DOM.getBoxModel',{backendNodeId:found.backendDOMNodeId});
       const [x,y,,,x2,y2]=model.content;
       await page.mouse.click((x+x2)/2,(y+y2)/2);
       return;
     }
     await delay(100);
   }
   throw Error('missing '+regex+' '+JSON.stringify((await labels()).map(n=>n.name.value)));
 }
 const go=async(mode,dpr=1)=>{
   type=mode; await page.setViewport({width:980,height:700,deviceScaleFactor:dpr});
   await page.goto('https://'+host+'/setup?n='+(++seq));
 };
 const yes=()=>press(/^(Save|Guardar)$/);
 const saved=async()=>{
   await page.waitForFunction(()=>/^\d{6}$/.test(document.querySelector('input').value));
 };
 const undo=async()=>{
   await press(/^(Undo|Deshacer)$/);
   await delay(400);
 };
 const login=async(username,totp)=> (await send('save',{item:{name:'Prueba',type:1,login:{username,totp,uris:[{uri:'https://'+host,match:1}]}}})).id;
 try{
   for(const [mode,dpr] of [['link',1],['img',1],['svg',1.25],['canvas',2],['table',1],['late',1.25],['icons',1],['avatar',1],['fourth',1]]){
     await go(mode,dpr);await yes();await saved();
     assert.equal((await send('list',{filter:'totp'})).items.length,1);
     await undo();assert.equal((await send('list',{filter:'totp'})).items.length,0);
     console.log('OK',mode,dpr);
   }
   host='login.shop.com';
   const shop=await login('ana@example.com',null);
   const before=(await send('list',{})).items.length;
   host='account.shop.com';
   await go('img');await yes();await saved();
   assert.equal((await send('list',{})).items.length,before);
   assert.equal((await send('list',{filter:'totp'})).items[0].id,shop);
   await undo();
   host='login.store.com';await login('another@example.com',null);
   host='account.store.com';await go('img');await yes();
   const mismatch=await browser.waitForTarget(t=>t.type()==='page' && t.url().includes('/popup/confirm.html#'),{timeout:5500});
   const chooser=await mismatch.page();await chooser.waitForSelector('.select-button');
   assert.equal(await chooser.$$eval('.select-option',els=>els.length),2);
   await chooser.close();await page.bringToFront();
   console.log('OK sibling hosts: match, no duplicate, ask if mismatch.');
   host='login.example.invalid';
   // Shift the isolated worker clock so that filling must wait for a new code.
   await go('link');
   const worker=await t.worker();
   await worker.evaluate(()=>{globalThis.realNow=Date.now;const shift=27000-Date.now()%30000;Date.now=()=>realNow()+shift;});
   await yes();
   for(let i=0;i<50 && !(await send('list',{filter:'totp'})).items.length;i++)await delay(25);
   assert.equal((await send('list',{filter:'totp'})).items.length,1);
   await app.bringToFront();await delay(3200);await page.bringToFront();
   await worker.evaluate(()=>{Date.now=realNow;delete globalThis.realNow;});
   assert.equal(await page.$eval('input',el=>el.value),'');
   await undo();
   assert.equal((await send('list',{filter:'totp'})).items.length,0);
   console.log('OK tab switch after save: receipt, no fill, undo.');
   const ana=await login('ana@example.com',null);
   await go('img');await yes();await saved();assert.equal((await send('list',{filter:'totp'})).items[0].id,ana);await undo();
   await login('bob@example.com',null);
   await go('img');await yes();await saved();assert.equal((await send('list',{filter:'totp'})).items[0].id,ana);await undo();
   const {item}=await send('get',{id:ana});item.login.totp='JBSWY3DPEHPK3PXR';await send('save',{item});
   await go('img');await yes();
   const target=await browser.waitForTarget(t=>t.type()==='page' && t.url().includes('/popup/confirm.html#'),{timeout:5500});
   const confirm=await target.page();await confirm.waitForSelector('.primary');
   assert.equal(await confirm.$eval('.primary',n=>n.textContent),'Cambiar código');
   await confirm.click('.primary');await page.bringToFront();await delay(450);await undo();
   assert.equal((await send('get',{id:ana})).item.login.totp,item.login.totp);
   host='other.different.invalid';
   await login('other@example.com',null);await login('more@example.com',null);
   await go('img');await yes();
   const choiceTarget=await browser.waitForTarget(t=>t.type()==='page' && t.url().includes('/popup/confirm.html#'),{timeout:6000});
   const choice=await choiceTarget.page();await choice.waitForSelector('.select-button');
   assert.equal(await choice.$$eval('.select-option',els=>els.length),3);
   await choice.close();await page.bringToFront();
   assert.equal((await send('list',{filter:'totp'})).items.length,1);
   for(const name of ['WhatsApp Web','Confirm payment']){ title=name;await go('img');await delay(800);assert.equal((await labels()).length,0); }
   title='Setup authenticator app';await send('lock');await go('img');await delay(800);
   assert.ok((await labels()).some(n=>/Unlock|Desbloquear/.test(n.name.value)));
   await send('unlock',{password});await go('img');await press(/Never on this site|Nunca en este sitio/);
   await delay(300);await go('img');await delay(800);assert.equal((await labels()).length,0);
   assert.deepEqual(errors,[]);
   console.log('OK zero, single, multiple, replacement, undo, payment/chat ignored, lock, never.');
 }catch(e){
   console.error(type,errors,(await labels()).map(n=>n.name.value));
   if(process.env.SHOTS)await page.screenshot({path:join(process.env.SHOTS,'failed-page.png')});
   throw e;
 }
}finally{await browser.close();await rm(temp,{recursive:true,force:true});}
