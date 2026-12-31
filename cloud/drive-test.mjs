// The copy in the Drive of each person, from end to end: Chrome's own sign-in window against a Google and a Drive that live in this process.
// CHROME=… node drive-test.mjs. SHOTS=folder saves the screens.
import {build} from 'esbuild';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {cp,mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {fakeDrive} from './fake-drive.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const box=fakeDrive(),asked=[];box.valid.clear();let tokens=0,session=true,down=false;
const server=createServer(async(q,r)=>{
  const u=new URL(q.url,'http://x');
  if(u.pathname==='/auth'){
    const p=u.searchParams;asked.push(Object.fromEntries(p));
    const t='tok'+ ++tokens,ok=session||p.get('prompt')!=='none';if(ok)box.valid.add(t);
    const back=ok?{access_token:t,expires_in:'3599',scope:p.get('scope'),state:p.get('state')}:{error:'interaction_required',state:p.get('state')};
    r.writeHead(302,{Location:p.get('redirect_uri')+'#'+new URLSearchParams(back)}).end();return;
  }
  if(down){q.socket.destroy();return;}
  const body=await new Promise(f=>{const c=[];q.on('data',d=>c.push(d)).on('end',()=>f(Buffer.concat(c).toString()));});
  const a=await box.fetch('http://x'+q.url,{method:q.method,body,headers:{Authorization:q.headers.authorization,'Content-Type':q.headers['content-type'],Range:q.headers.range}});
  r.writeHead(a.status,Object.fromEntries(a.headers)).end(Buffer.from(await a.arrayBuffer()));
});
await new Promise(f=>server.listen(0,'127.0.0.1',f));
const root='http://127.0.0.1:'+server.address().port,temp=await mkdtemp(join(tmpdir(),'clavero-drive-')),ext=join(temp,'ext'),open=[],password='Esto solo es un ejemplo 14$';
await cp(resolve('../extension'),ext,{recursive:true});
const edit=async(f,a,b)=>{const t=await readFile(join(ext,f),'utf8');assert.ok(t.includes(a),f);await writeFile(join(ext,f),t.replaceAll(a,b));};
await edit('manifest.json',"connect-src 'self'","connect-src 'self' "+root);
await edit('lib/drive.js','https://www.googleapis.com/',root+'/');
await edit('cloud/google.js','https://accounts.google.com/o/oauth2/v2/auth',root+'/auth');
await build({entryPoints:['src/identity.js'],bundle:true,format:'esm',platform:'browser',outfile:join(ext,'vendor/identity.js'),plugins:[{name:'client',setup(b){b.onLoad({filter:/config\.json$/},async({path})=>({loader:'json',contents:JSON.stringify({...JSON.parse(await readFile(path,'utf8')),driveClient:'1-demo.apps.googleusercontent.com'})}));}}]});
async function device(){
  const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[ext],userDataDir:join(temp,'p'+open.length),args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});open.push(browser);
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),page=await browser.newPage(),errors=[];
  await page.setViewport({width:1100,height:800});page.on('pageerror',e=>errors.push(e.message));await page.goto(new URL('/cloud/index.html',t.url()).href);
  const send=(type,data={})=>page.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data}),ok=async(type,data)=>{const r=await send(type,data);assert.ok(r?.ok,type+': '+r?.error);return r;};
  const until=async fn=>{let s;for(let i=0;i<100;i++){s=await ok('cloudInfo');if(fn(s))return s;await new Promise(r=>setTimeout(r,100));}throw Error('Never: '+fn+' '+JSON.stringify(s));};
  const names=async()=>(await ok('list')).items.map(i=>i.name).sort();
  const shot=async name=>{if(process.env.SHOTS){await new Promise(r=>setTimeout(r,900));await page.screenshot({path:join(process.env.SHOTS,'drive-'+name+'.png')});}};
  return {browser,page,errors,send,ok,until,names,shot,save:(name,more)=>ok('save',{item:{type:1,name,login:{username:'ana',password:'Ficticia-1'},...more}})};
}
const click=(d,text)=>d.page.waitForFunction(t=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.includes(t)&&!b.disabled);b?.click();return !!b;},{timeout:8000},text);
const sees=(d,text)=>d.page.waitForFunction(t=>document.body.innerText.includes(t),{timeout:8000},text).catch(async()=>{throw Error('No «'+text+'» in: '+await d.page.evaluate(()=>document.body.innerText));});
try{
  // The first device, by the screens a person sees.
  const a=await device();await a.ok('setup',{password});await a.save('Uno');await a.page.reload();
  await sees(a,'carpeta oculta de tu Google Drive');await a.shot('inicio');
  await click(a,'Continuar con Google');await sees(a,'ana@example.invalid');
  const q=asked[0];assert.equal(q.scope,'https://www.googleapis.com/auth/drive.appdata');assert.equal(q.redirect_uri,'https://ndnlfkegdgkhaifncggjpbgheobjloic.chromiumapp.org/');assert.equal(q.prompt,'select_account');
  const {groups,index}=await a.ok('cloudBegin',{password});assert.equal(box.files.length,0);
  await a.ok('cloudConfirm',{answers:index.map(i=>groups[i])});await a.until(s=>s.status==='ok');await a.page.reload();await sees(a,'Al día');await a.shot('lista');
  assert.ok(!(await a.page.evaluate(()=>document.body.innerText)).includes('cuenta de Clavero'));
  assert.equal(box.files.length,1);for(const secret of ['Uno','Ficticia-1',password,groups[0]+'-'+groups[1]])assert.ok(!box.files[0].text.includes(secret));
  // The second one recovers with Google and the master password.
  const b=await device();await click(b,'Continuar con Google');await sees(b,'Encontramos tu copia');
  assert.equal((await b.send('cloudRestore',{password:'INCORRECTA'})).error,'bad_password');assert.equal((await b.ok('cloudRestore',{password})).count,1);
  // Each one receives what the other saved, and a collision keeps both.
  await a.save('Dos');await a.until(s=>s.status==='ok');await b.ok('cloudSync');assert.deepEqual(await b.names(),['Dos','Uno']);
  down=true;await b.save('De B');await a.save('De A').catch(()=>{});await b.until(s=>s.status==='offline');await a.until(s=>s.status==='offline');down=false;
  await Promise.all([a.ok('cloudSync'),b.ok('cloudSync')]);await a.until(s=>s.status==='ok');await b.until(s=>s.status==='ok');
  for(const d of [a,b,a])await d.ok('cloudSync');await a.until(s=>s.status==='ok');await b.ok('cloudSync');await b.until(s=>s.status==='ok');
  assert.deepEqual(await a.names(),['De A','De B','Dos','Uno']);assert.deepEqual(await b.names(),['De A','De B','Dos','Uno']);assert.ok(box.files.length<=2);
  // The hour of the token ends: another one comes without a window.
  let before=asked.length;box.valid.clear();await a.save('Tres');await a.until(s=>s.status==='ok');assert.equal(asked.length,before+1);assert.equal(asked.at(-1).prompt,'none');assert.equal(asked.at(-1).login_hint,'ana@example.invalid');
  // Google closed the session: it asks to sign in again, and nothing local is lost.
  session=false;box.valid.clear();await a.save('Cuatro');await a.until(s=>s.status==='auth');session=true;await a.page.reload();await click(a,'Continuar con Google');await a.until(s=>s.status==='ok');
  await b.ok('cloudSync');assert.equal((await b.names()).length,6);
  // A full Drive says so.
  box.before=m=>m==='POST'&&[403,'storageQuotaExceeded'];await a.save('Cinco');await a.until(s=>s.status==='full');box.before=null;await a.page.reload();await sees(a,'está lleno');await a.ok('cloudSync');await a.until(s=>s.status==='ok');
  // The recovery code opens it with another master password.
  const c=await device();await click(c,'Continuar con Google');await sees(c,'Encontramos tu copia');assert.equal((await c.ok('cloudRestore',{code:groups.join('-'),newPassword:'Otra prueba diferente 2026!'})).count,7);await c.until(s=>s.status==='ok');
  await a.ok('cloudSync');await a.until(s=>s.status==='rekey');
  // Deleted: Drive is empty, the vault stays and the other device is told.
  await c.ok('cloudErase',{password:'Otra prueba diferente 2026!'});assert.equal(box.files.length,0);assert.equal((await c.names()).length,7);
  await b.ok('cloudSync');await b.until(s=>s.status==='gone');assert.equal((await b.names()).length,6);
  assert.deepEqual([...a.errors,...b.errors,...c.errors],[]);
  console.log('Drive OK: sign-in window, sealed file, second device, both edit offline, token renewed, session closed, full, recovery code, erased.');
}finally{await Promise.all(open.map(b=>b.close().catch(()=>{})));server.close();server.closeAllConnections();await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
