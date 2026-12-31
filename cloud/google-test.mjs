// Google's window from end to end with the page that is deployed: extension, redirect, the provider of the Auth emulator, return and close.
// The emulator lives on another host than the page, so only here the browser runs without storage partitioning.
// Firebase loads one public script from apis.google.com: this is the only test that needs the network.
import {build} from 'esbuild';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {useAuthEmulator} from './auth-test.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'hush-google-')),ext=join(temp,'ext'),door='https://demo-hush.firebaseapp.com';
await cp(resolve('../extension'),ext,{recursive:true});await useAuthEmulator(ext);
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:join(temp,'p'),
  args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE apis.google.com','--disable-features=ThirdPartyStoragePartitioning,LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests']});
try{
  const worker=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),id=new URL(worker.url()).host;
  const source=(await readFile('../app/main.js','utf8'))
    .replace("import config from '../cloud/config.json';","import {connectAuthEmulator} from 'firebase/auth'; const config={apiKey:'demo',projectId:'demo-hush',appId:'demo'};")
    .replace(' return [auth,provider];'," if(!auth.emulatorConfig)connectAuthEmulator(auth,'http://127.0.0.1:9197',{disableWarnings:true});\n return [auth,provider];");
  assert.ok(source.includes('9197'));
  const js=(await build({stdin:{contents:source,resolveDir:resolve('../app')},nodePaths:[resolve('node_modules')],bundle:true,write:false,format:'esm',platform:'browser',define:{HUSH_EXTENSION_ID:JSON.stringify(id)}})).outputFiles[0].text;
  const csp=JSON.parse(await readFile('firebase.json')).hosting.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value
    .replace('frame-src','frame-src http://127.0.0.1:9197').replace('connect-src','connect-src http://127.0.0.1:9197');
  const page=await browser.newPage();await page.goto('chrome-extension://'+id+'/cloud/index.html');
  const send=(type,data={})=>page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data}),errors=[],visits=[];
  const opened=new Promise(r=>browser.on('targetcreated',async t=>{if(t.type()==='page')r(await t.page());}));
  await page.waitForSelector('.google');await page.click('.google');
  const popup=await opened;popup.on('pageerror',e=>errors.push(e.message));popup.on('console',m=>m.type()==='error'&&errors.push(m.text()));
  await popup.setRequestInterception(true);
  popup.on('framenavigated',f=>f===popup.mainFrame()&&visits.push(f.url().split('?')[0].split('#')[0]));
  popup.on('request',async r=>{
    const u=new URL(r.url());
    if(u.host==='127.0.0.1:9197'||u.host==='apis.google.com')return r.continue();
    if(u.origin!==door)return r.abort();
    const name=u.pathname.slice(1)||'index.html';
    if(name==='main.js')return r.respond({contentType:'text/javascript',body:js});
    const type={html:'text/html; charset=utf-8',css:'text/css',png:'image/png',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'}[name.split('.').pop()];
    r.respond({contentType:type,headers:{'Content-Security-Policy':csp},body:await readFile('public/'+name)});
  });
  // The first load may have failed before the interception was ready.
  const {nonce}=await page.evaluate(async()=>{let r;while(!(r=(await chrome.storage.session.get('linkRequest')).linkRequest))await new Promise(r=>setTimeout(r,30));return r;});
  if(!popup.url().startsWith('http'))await popup.goto(door+'/#'+nonce).catch(()=>{});
  const step=(s,what)=>popup.waitForSelector(s,{timeout:12000}).catch(async()=>{if(popup.isClosed())return;throw Error(what+' · '+popup.url().slice(0,120)+' · '+await popup.evaluate(()=>document.body.innerText)+' · '+errors);});
  await step('#add-account-button','Did not reach the provider on its own');
  if(process.env.SHOTS)await popup.screenshot({path:join(process.env.SHOTS,'google-emulador.png')});
  await popup.click('#add-account-button');await step('#autogen-button','No form');await popup.click('#autogen-button');
  const closed=new Promise(r=>popup.once('close',r));
  await popup.waitForFunction(()=>!document.querySelector('#sign-in').disabled);await popup.click('#sign-in');
  let timer;const late=new Promise(r=>{timer=setTimeout(r,15000,'late');});
  if(await Promise.race([closed,late])==='late')throw Error('The window did not close · '+popup.url().slice(0,120)+' · '+await popup.evaluate(()=>document.body.innerText)+' · '+errors);
  clearTimeout(timer);
  const info=await send('cloudInfo');assert.ok(info.email,'not linked');
  await page.waitForFunction(()=>!document.querySelector('.google-wait'),{timeout:5000});
  console.log('Google window OK: one click, straight to the provider, back, linked and closed. '+visits.length+' pages.',errors.length?errors:'');
}finally{await browser.close();await rm(temp,{recursive:true,force:true});}
