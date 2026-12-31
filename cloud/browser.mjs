import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import QRCode from 'qrcode';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const ext=resolve('../extension'),temp=await mkdtemp(join(tmpdir(),'hush-fake-'));
const key=JSON.parse(await readFile(ext+'/manifest.json')).key;
const id=createHash('sha256').update(Buffer.from(key,'base64')).digest('hex').slice(0,32).replace(/./g,c=>String.fromCharCode(97+parseInt(c,16)));
const url='chrome-extension://'+id+'/';
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:!process.env.DEMO,pipe:true,
  enableExtensions:[ext],args:['--disable-background-networking','--disable-sync','--no-first-run','--no-default-browser-check','--disable-dev-shm-usage','--host-resolver-rules=MAP * ~NOTFOUND'],userDataDir:temp});
try {
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>{console.error(e.message);errors.push(e.message);});
 page.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,100));});
 page.setDefaultTimeout(5000);
 await page.setViewport({width:380,height:560,deviceScaleFactor:2});
 const wait=selector=>page.waitForSelector(selector);
 const click=async text=>{await page.waitForFunction(t=>Array.from(document.querySelectorAll('button')).some(b=>b.innerText.trim()===t),{},text);await page.evaluate(t=>Array.from(document.querySelectorAll('button')).find(b=>b.innerText.trim()===t).click(),text);};
 const send=(type,args={})=>page.evaluate((type,args)=>chrome.runtime.sendMessage({type,...args}),type,args);
 const snap=async name=>{if(process.env.SHOTS){await new Promise(r=>setTimeout(r,650));await page.screenshot({path:join(process.env.SHOTS,name+'.png')});}};
 await page.goto(url+'popup/popup.html');
 try{
 await wait('#pw');
 const password='Un ejemplo largo para pruebas 39!';
 await page.type('#pw',password);await page.type('#pw2',password);await click('Crear bóveda');
 await click('Códigos');await wait('.code-empty');
 await click('Añadir cuenta');await snap('add');
 await page.click('.otp-option:nth-child(3)');
 await wait('.otp-add');
 await page.type('.otp-add input[type=password]','JBSWY3DPEHPK3PXP');
 await page.type('.otp-fields input','Acme Mail');
 await page.type('.otp-fields label:nth-child(2) input','ana@example.com');
 await click('Guardar código');await wait('.code-row .now');
 await page.click('[aria-label="Añadir cuenta"]');
 const img=join(temp,'code.png');
 await QRCode.toFile(img,'otpauth://totp/Banco%20Demo:ana%40example.com?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ&issuer=Banco%20Demo');
 await (await wait('input[type=file]')).uploadFile(img);
 await wait('.otp-add .totp-code');
 await click('Guardar código');
 await page.waitForFunction(()=>document.querySelectorAll('.code-row').length===2);
 for (const [i,name] of ['Cine Norte','Estudio Lumen','Universidad del Valle de Aburrá'].entries()){
   const seed=['JBSWY3DPEHPK3PXS','JBSWY3DPEHPK3PXT','JBSWY3DPEHPK3PXU'][i];
   const r=await send('save',{item:{name,type:1,login:{username:'ana@example.com',totp:'otpauth://totp/x?secret='+seed+'&digits='+(i===2?8:6)}}});assert.ok(r.ok);
 }
 await click('Códigos');
 await page.waitForFunction(()=>document.querySelectorAll('.now').length===5);
 await new Promise(r=>setTimeout(r,1500));await snap('codes');
 await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);await snap('codes-dark');
 if(process.env.DEMO){console.log('Demo ready, close the browser to exit.');await new Promise(r=>browser.once('disconnected',r));}
 else{
 await page.type('input[type=search]','Banco');
 await page.waitForFunction(()=>document.querySelectorAll('.now').length===1);
 const list=await send('list',{filter:'totp'});assert.equal(list.items.length,5);
 const r=await send('save',{item:{name:'Privada',type:1,reprompt:1,login:{totp:'JBSWY3DPEHPK3PXP'}}});
 assert.equal((await send('totp',{id:r.id})).error,'reprompt');
 assert.ok((await send('totp',{id:r.id,password})).ok);
 const record=await page.evaluate(()=>chrome.storage.local.get('vault'));
 assert.ok(!JSON.stringify(record).includes('Acme Mail'));
 await send('lock');await wait('#pw');
 assert.equal((await send('totp',{id:r.id,password})).error,'locked');
 await page.type('#pw',password);await click('Abrir');await click('Códigos');await wait('.code-row');
 await page.goto(url+'cloud/index.html');await wait('#view h1');
 await snap('cloud');assert.deepEqual(errors,[]);
 console.log('Chrome OK: extension ID, setup, manual, QR, six accounts, protected item, search, lock/unlock, cloud UI.');
 }
 }catch(e){if(!page.isClosed())console.error((await page.evaluate(()=>document.body.innerText)).slice(0,300));throw e;}
}finally{await browser.close();await rm(temp,{recursive:true,force:true});}
