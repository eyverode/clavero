// Ajustes and the popup as a person uses them: HOST=path/to/hush-host CHROME=… node ui-test.mjs. SHOTS=folder saves the screens.
// The profile, with invented data, stays in the temporary folder of the system.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'hush-ui-')),profile=join(temp,'p'),password='Clave de ejemplo 2026!',errors=[],sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Without HOST (Chrome on Windows finds it in the registry, not in the profile) the part of the local file is left out.
const HOST=process.env.HOST;
await mkdir(join(profile,'NativeMessagingHosts'),{recursive:true});
if(HOST)await writeFile(join(profile,'NativeMessagingHosts/top.eyver.hush.json'),JSON.stringify({name:'top.eyver.hush',description:'Clavero',path:resolve(HOST),type:'stdio',allowed_origins:['chrome-extension://ndnlfkegdgkhaifncggjpbgheobjloic/']}));
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[resolve('../extension')],userDataDir:profile,args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});
try{
  const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),root=new URL('/',t.url()).href;
  const tab=async(path,w,h)=>{const p=await browser.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>m.type()==='error'&&errors.push(m.text()));await p.setViewport({width:w,height:h});await p.goto(root+path);return p;};
  const shot=async(p,name,w=0,h=0)=>{
    for(const dark of [false,true]){
      if(w)await p.setViewport({width:dark?390:w,height:dark?780:h});
      await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);await sleep(420);
      if(process.env.SHOTS)await p.screenshot({path:join(process.env.SHOTS,name+(dark?'-osc':'-cla')+'.png')});
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflows');
    }
    if(w)await p.setViewport({width:w,height:h});
  };
  const click=(p,s,text)=>p.evaluate((s,t)=>{const b=[...document.querySelectorAll(s)].find(b=>b.textContent.trim()===t);if(!b)throw Error('No '+t+' in '+document.body.innerText.slice(0,900));b.click();},s,text);
  const says=(p,text)=>p.waitForFunction(t=>document.body.innerText.includes(t),{timeout:6000,polling:40},text).catch(async()=>{throw Error('Missing «'+text+'»: '+await p.evaluate(()=>document.body.innerText));});
  const opens=async act=>{const next=new Promise(r=>browser.once('targetcreated',r));await act();const p=await (await next).page();await p.waitForFunction(()=>location.href!=='about:blank');const url=p.url();await p.close();return url;};
  const pop=await tab('popup/popup.html',380,560);
  await says(pop,'Elige cómo entrar');await shot(pop,'p-crear');
  const send=(type,data={})=>pop.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});
  assert.ok((await send('setup',{password})).ok);
  for(const [name,user] of [['Lumen','ana@example.com'],['Correo','ana'],['Banco de ejemplo','ana@example.com'],['Nube','ana']])assert.ok((await send('save',{item:{type:1,name,login:{username:user,password:'Ficticia-1'}}})).ok);
  await pop.reload();await says(pop,'Guarda una copia en la nube');assert.ok(await pop.$('.keep-copy .google img'));await shot(pop,'p-boveda');
  // Quick switches between tabs leave one highlight, on the chosen tab.
  for(const n of ['Códigos','Crear','Llaves','Códigos','Llaves'])await click(pop,'.tabs button',n);
  await sleep(500);const [seat,here]=await pop.evaluate(()=>['.tabs .pill','.tabs [aria-current]'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().left)));assert.equal(seat,here);
  await says(pop,'Lumen');await pop.evaluate(()=>[...document.querySelectorAll('.row')].find(r=>r.innerText.includes('Lumen')).click());await says(pop,'Rellenar en esta página');await pop.click('.back');await says(pop,'Guarda una copia');
  await pop.click('.keep-copy > .btn.icon');await pop.waitForFunction(()=>!document.querySelector('.keep-copy'));await pop.reload();await says(pop,'Lumen');assert.equal(await pop.$('.keep-copy'),null);

  const set=await tab('options/options.html#settings',1280,800);
  await says(set,'En la nube, con tu cuenta');await says(set,'En este equipo');await shot(set,'a-copias',1280,800);
  await sleep(1200);
  // One path, one click: the file appears sealed.
  if(HOST){
  const file=join(temp,'bitwarden.json');
  await set.$eval('.panel input',(n,v)=>{n.value=v;},file);await click(set,'.panel button','Guardar aquí');await says(set,'Al día y cifrado');
  assert.ok(!(await readFile(file,'utf8')).includes('Ficticia'));await shot(set,'a-copias-lista',1280,800);
  await set.click('.panel .switch');await says(set,'Dejar el archivo sin cifrar');await click(set,'dialog button','Dejar sin cifrar');await says(set,'pero sin cifrar');assert.ok((await readFile(file,'utf8')).includes('Ficticia-1'));
  await sleep(300);await set.click('.panel .switch');await says(set,'Al día y cifrado');assert.ok(!(await readFile(file,'utf8')).includes('Ficticia'));
  await set.click('.fold > summary');await sleep(350);await shot(set,'a-copias-ruta',1280,800);
  }
  // Everything that was in the long page is still here.
  const all={
    Rellenar:['Rellenar al cargar la página','Menú dentro de los campos','Ofrecer guardar contraseñas','Ofrecer guardar códigos QR','Registro en un clic','Usar passkeys con Clavero','Entrar al momento con tu passkey','Usuarios predeterminados','Webs donde Clavero no aparece','Coincidencia predeterminada','Usar Clavero en incógnito','Desactivar el guardado de contraseñas de Chrome'],
    Seguridad:['Desbloquear con PIN','Desbloquear con huella o rostro','Bloquear tras inactividad','Bloquear al bloquear el equipo','Bloquear al reiniciar el navegador','Vaciar portapapeles','Cambiar la contraseña maestra','Borrar Clavero de este equipo'],
    Aspecto:['Tema','Sonidos'],
    Copias:['Traer contraseñas de otro gestor','Sacar tus datos',...(HOST?['Cifrar con la contraseña maestra','Cambiar el archivo']:[])],
  };
  const tall=[];
  for(const [name,texts] of Object.entries(all)){
    await click(set,'.places a',name);for(const x of texts)await says(set,x);
    await sleep(300);tall.push([name,await set.evaluate(()=>document.documentElement.scrollHeight)]);await shot(set,'a-'+name.toLowerCase(),1280,800);
  }
  await click(set,'.places a','Rellenar');await set.click('.fold > summary');await sleep(300);await set.type('.fold[open] input','ana@example.com');await set.keyboard.press('Enter');await says(set,'1. ana@example.com');await shot(set,'a-usuarios',1280,800);
  await click(set,'.places a','Seguridad');await set.click('.fold > summary');await sleep(300);
  const two='Otra clave de ejemplo 2027!',pw=await set.$$('.fold[open] input');for(const [i,v] of [password,two,two].entries())await pw[i].type(v);await set.keyboard.press('Enter');await says(set,'Contraseña maestra cambiada');
  await click(set,'.places a','Copias');await says(set,'En la nube, con tu cuenta');
  assert.match(await opens(()=>set.click('.panel .google')),/cloud\/index\.html/);
  await set.goto(root+'options/options.html#settings/seguridad');await says(set,'Desbloquear con PIN');
  assert.deepEqual(errors,[]);
  console.log('UI OK'+(HOST?'':' (without the local file: no HOST)')+': Google in the popup, in Ajustes and when creating; '+(HOST?'sealed copy in one click; ':'')+'nothing missing. Page heights at 1280x800:',tall.map(x=>x.join(' ')).join(', '));
}finally{await browser.close();}
