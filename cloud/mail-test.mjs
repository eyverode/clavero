// An account with an email, from the first screen to the website, as a person would do it. Needs the emulators of Auth (9197) and Firestore (8184).
// The emails are read from the Auth emulator: none is sent. SHOTS=folder saves the screens.
import {build} from 'esbuild';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {cp,mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {useAuthEmulator} from './auth-test.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
let profiles=0;
const temp=await mkdtemp(join(tmpdir(),'clavero-mail-')),ext=join(temp,'ext'),open=[],site='https://demo-hush.web.app';
const email='ana-'+randomUUID().slice(0,8)+'@example.com',one='Cuatro palabras sin relacion 14',two='Otras palabras distintas 2027',three='Tercera frase larga para volver 9',sent=[];
await cp(resolve('../extension'),ext,{recursive:true});
await writeFile(join(ext,'lib/remote.js'),(await readFile(join(ext,'lib/remote.js'),'utf8')).replaceAll('https://firestore.googleapis.com','http://127.0.0.1:8184'));
await useAuthEmulator(ext);
// As in the real manifest: Clavero does nothing on its own website.
await writeFile(join(ext,'manifest.json'),(await readFile(join(ext,'manifest.json'),'utf8')).replace(/https:\/\/[\w-]+\.web\.app\/\*/g,site+'/*'));
const mails=async type=>(await (await fetch('http://127.0.0.1:9197/emulator/v1/projects/demo-hush/oobCodes')).json()).oobCodes.filter(c=>c.email===email&&c.requestType===type);
async function device(){
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:join(temp,'p'+ ++profiles),
    args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests']});open.push(browser);
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),errors=[];
  // Everything the worker sends, to look for what must never leave.
  const net=await t.createCDPSession();await net.send('Network.enable');net.on('Network.requestWillBeSent',e=>sent.push(e.request.url+' '+(e.request.postData||'')));
  const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));await page.setViewport({width:1000,height:900});
  const visit=(hash='')=>page.goto('about:blank').then(()=>page.goto(new URL('/cloud/index.html'+hash,t.url()).href));
  const send=(type,data={})=>page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data}),ok=async(type,data)=>{const r=await send(type,data);assert.ok(r?.ok,type+': '+r?.error);return r;};
  return {browser,page,errors,visit,send,ok,until:async fn=>{let s;for(let i=0;i<80;i++){s=await ok('cloudInfo');if(fn(s))return s;await new Promise(r=>setTimeout(r,100));}throw Error('Never: '+fn+' '+JSON.stringify(s));}};
}
const title=(d,text)=>d.page.waitForFunction(t=>document.querySelector('#view h1,#view h2')?.textContent===t,{timeout:15000,polling:30},text).catch(async()=>{throw Error('Expected «'+text+'», got: '+await d.page.evaluate(()=>document.body.innerText));});
const alert=(d,text)=>d.page.waitForFunction(t=>document.querySelector('#error').textContent.includes(t),{timeout:9000,polling:30},text).catch(async()=>{throw Error('No alert «'+text+'»: '+await d.page.evaluate(()=>document.body.innerText));});
const click=(d,text)=>d.page.waitForFunction(t=>{const b=[...document.querySelectorAll('#view button')].find(b=>b.innerText.trim().startsWith(t)&&!b.disabled);b?.click();return !!b;},{timeout:6000,polling:30},text).catch(async()=>{throw Error('No button «'+text+'»: '+await d.page.evaluate(()=>document.body.innerText));});
const fill=async(d,...values)=>{const f=await d.page.$$('#view input');assert.equal(f.length,values.length);for(const [i,v] of values.entries()){await f[i].evaluate(n=>{n.value='';});await f[i].type(v);}await d.page.keyboard.press('Enter');};
const shot=async(d,name)=>{
  for(const [w,dark] of [[1000,false],[390,true]]){
    await d.page.setViewport({width:w,height:900});await d.page.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);await new Promise(r=>setTimeout(r,450));
    if(process.env.SHOTS)await d.page.screenshot({path:join(process.env.SHOTS,name+(dark?'-osc':'-cla')+'.png')});
    assert.ok(await d.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflows');
  }
  await d.page.setViewport({width:1000,height:900});
};
const keepCode=async d=>{
  await title(d,'Tu código de recuperación');const groups=await d.page.$$eval('.recovery b',n=>n.map(x=>x.textContent));
  await click(d,'Ya lo guardé');await title(d,'Comprueba que lo tienes');
  await d.page.$eval('.recovery input',(n,code)=>{n.value=code;n.dispatchEvent(new Event('input'));},groups.join('-'));await title(d,'Tu copia está lista');return groups.join('-');
};
// The website that is deployed, with the emulators behind it.
const source=(await readFile('../app/main.js','utf8'))
  .replace("import config from '../cloud/config.json';","import {connectAuthEmulator} from 'firebase/auth'; import {connectFirestoreEmulator} from 'firebase/firestore'; const config={apiKey:'demo',projectId:'demo-hush',appId:'demo'};")
  .replace("function ready(){\n return auth ||=","function ready(){\n if(auth)return auth;\n auth =").replace("popupRedirectResolver:browserPopupRedirectResolver});\n}","popupRedirectResolver:browserPopupRedirectResolver});\n connectAuthEmulator(auth,'http://127.0.0.1:9197',{disableWarnings:true});connectFirestoreEmulator(getFirestore(auth.app),'127.0.0.1',8184);return auth;\n}");
assert.ok(source.includes("9197',{disable")&&source.includes('8184'));
const js=(await build({stdin:{contents:source,resolveDir:resolve('../app')},nodePaths:[resolve('node_modules')],bundle:true,write:false,format:'esm',platform:'browser',define:{HUSH_EXTENSION_ID:'"x"'}})).outputFiles[0].text;
const csp=JSON.parse(await readFile('firebase.json')).hosting.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value.replace('connect-src','connect-src http://127.0.0.1:9197 http://127.0.0.1:8184');
async function web(browser,query=''){
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewport({width:1000,height:900});await page.setRequestInterception(true);
  page.on('request',async r=>{
    const u=new URL(r.url());if(u.host.startsWith('127.0.0.1'))return r.continue();
    if(u.host==='firestore.googleapis.com'){
      const headers={'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'authorization,content-type'};if(r.method()==='OPTIONS')return r.respond({status:204,headers});
      const a=await fetch('http://127.0.0.1:8184'+u.pathname,{headers:{Authorization:r.headers().authorization}});return r.respond({status:a.status,contentType:'application/json',headers,body:await a.text()});
    }
    if(u.origin!==site)return r.abort();
    const name=u.pathname.slice(1)||'index.html';if(name==='main.js')return r.respond({contentType:'text/javascript',body:js});
    const type={html:'text/html; charset=utf-8',css:'text/css',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'}[name.split('.').pop()];
    r.respond({contentType:type,headers:{'Content-Security-Policy':csp},body:await readFile('public/'+name)});
  });
  await page.goto(site+'/'+query);return {page,errors};
}
// The links open a page of Firebase. The emulator has its own; for a new password it takes it in the address.
const follow=async(c,extra='')=>assert.equal((await fetch(c.oobLink+extra)).status,200);
try{
  // A new account and an empty vault: one password, one link, one code.
  const [a,b,c]=await Promise.all([device(),device(),device()]);
  await a.visit();await title(a,'Elige cómo entrar');await click(a,'Continuar con mi correo');await title(a,'Entra con tu correo');await shot(a,'c-entrar');
  await fill(a,'ana',one);await alert(a,'no parece completo');await fill(a,email,one);await alert(a,'no coinciden');
  await click(a,'No tengo cuenta');await title(a,'Crea tu cuenta');assert.equal(await a.page.$eval('input[type=email]',n=>n.value),email);await shot(a,'c-crear');
  await fill(a,email,'corta','corta');await alert(a,'fácil de adivinar');await fill(a,email,one,two);await alert(a,'no son iguales');await fill(a,email,one,one);
  await title(a,'Confirma tu correo');await shot(a,'c-confirma');
  assert.equal((await a.send('cloudBegin',{password:one})).error,'verify');
  // The page may be closed while the email arrives.
  await a.visit();await title(a,'Confirma tu correo');
  await follow((await mails('VERIFY_EMAIL')).at(-1));await title(a,'Protege tu copia');await fill(a,one);await keepCode(a);await shot(a,'c-lista');
  await a.until(s=>s.active&&s.status==='ok'&&s.mail&&!s.drive);
  await a.ok('save',{item:{type:1,name:'Uno',login:{username:'ana',password:'Ficticia-1'}}});await a.until(s=>s.status==='ok');
  // Another computer: email and password, and everything is back in one step. Creating it twice leads to signing in.
  await b.visit('#correo');await click(b,'No tengo cuenta');await title(b,'Crea tu cuenta');await fill(b,email,one,one);await title(b,'Entra con tu correo');await alert(b,'ya tiene cuenta');
  await b.page.$$('#view input').then(f=>f[1].type(one));await b.page.keyboard.press('Enter');await title(b,'Bóveda recuperada');assert.deepEqual((await b.ok('list')).items.map(i=>i.name),['Uno']);
  // What one saves reaches the other by itself.
  await b.ok('save',{item:{type:1,name:'Dos',login:{username:'ana',password:'Ficticia-2'}}});for(let i=0;i<80&&(await a.ok('list')).items.length<2;i++)await new Promise(r=>setTimeout(r,100));assert.equal((await a.ok('list')).items.length,2);
  // The website opens the copy with the same email and password.
  const r=await web(a.browser);await title(r,'Accede a tu copia');await click(r,'Continuar con mi correo');await fill(r,email,'No es esta, seguro');await alert(r,'no coinciden');await fill(r,email,one);await title(r,'Tus cuentas');
  assert.match(await r.page.evaluate(()=>document.body.innerText),/Dos/);await shot(r,'w-cuentas');await r.page.close();
  // A new master password is also the one of the account.
  await a.ok('changePassword',{oldPassword:one,newPassword:two});assert.equal((await a.ok('cloudInfo')).status,'rekey');await a.visit();await click(a,'Cambiar el código');await title(a,'Cambia tu código');await fill(a,two);const code=await keepCode(a);
  await c.visit();assert.equal((await c.send('cloudMail',{email,password:one})).error,'bad_password');
  // Forgotten: the link changes the one of the account, and the recovery code opens the copy.
  await c.visit('#correo');await click(c,'Olvidé mi contraseña');await title(c,'Vuelve a entrar');await shot(c,'c-olvide');await fill(c,email);await title(c,'Mira tu correo');await shot(c,'c-paso');
  const temp=await c.page.$eval('.pass code',n=>n.textContent);assert.match(temp,/^[a-z2-9]{20}$/);await click(c,'Ya la pegué');await alert(c,'Todavía no coincide');
  await follow((await mails('PASSWORD_RESET')).at(-1),'&newPassword='+temp);await click(c,'Ya la pegué');await title(c,'Encontramos tu copia');await shot(c,'c-anterior');await fill(c,code,three,three);await title(c,'Bóveda recuperada');assert.equal((await c.ok('list')).items.length,2);await c.until(s=>s.status==='ok');
  // The one for a single use no longer opens the account, and a computer with its own vault can do the same.
  assert.equal((await c.send('cloudMailTemp',{email,pass:temp,password:three})).error,'bad_password');
  await c.ok('cloudMailReset',{email});await follow((await mails('PASSWORD_RESET')).at(-1),'&newPassword=otra-de-paso');await c.ok('cloudMailTemp',{email,pass:'otra-de-paso',password:three});await c.ok('cloudMail',{email,password:three});
  // Everything goes at once: the copy and the account.
  await c.ok('cloudErase',{password:three,removeAccount:true});assert.equal((await c.ok('cloudInfo')).email,undefined);assert.equal((await c.ok('list')).items.length,2);
  assert.equal((await c.send('cloudMail',{email,password:three})).error,'bad_password');
  assert.ok(sent.length>20,'the worker was not watched');for(const s of [one,two,three,'Ficticia-1'])assert.ok(!sent.some(x=>x.includes(s)||x.includes(encodeURIComponent(s))),'a secret left the computer');
  assert.deepEqual([...a.errors,...b.errors,...c.errors,...r.errors],[]);
  console.log('Email OK: account, link, closed page, second computer in one step, website, new password, forgotten with the code, deleted. '+sent.length+' requests without a master password.');
}finally{await Promise.all(open.map(b=>b.close().catch(()=>{})));await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
