// The data of a person in forms like the ones that fail elsewhere. Invented data, pages intercepted: nothing goes online.
// CHROME=… node identity-test.mjs. SHOTS=folder saves the screens.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const temp=await mkdtemp(join(tmpdir(),'clavero-id-')),delay=ms=>new Promise(r=>setTimeout(r,ms));
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,pipe:true,enableExtensions:[resolve('../extension')],userDataDir:temp,args:['--lang=es','--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});
const opt=(...a)=>'<option value="">Seleccione</option>'+a.map(t=>Array.isArray(t)?`<option value="${t[0]}">${t[1]}</option>`:`<option>${t}</option>`).join('');
const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const pages={
 // Words in the cell before, no labels, meaningless names; surnames and names apart; lists with codes.
 tabla:`<h1>Registro de datos</h1><form><table>
  <tr><td>Tipo de documento</td><td><select name="c1">${opt(['1','CC'],['2','CE'],['3','PA'])}</select></td></tr><tr><td>Número de documento</td><td><input name="c2"></td></tr>
  <tr><td>Primer nombre</td><td><input name="c3"></td></tr><tr><td>Segundo nombre</td><td><input name="c4"></td></tr>
  <tr><td>Primer apellido</td><td><input name="c5"></td></tr><tr><td>Segundo apellido</td><td><input name="c6"></td></tr>
  <tr><td>Fecha de nacimiento</td><td><input name="c7" placeholder="dd/mm/aaaa"></td></tr><tr><td>Barrio</td><td><input name="c8"></td></tr>
  <tr><td>Celular</td><td><input name="c9" maxlength="10"></td></tr><tr><td>EPS</td><td><input name="c10"></td></tr><tr><td>Sexo</td><td><label><input type="radio" name="sexo" value="M">Masculino</label><label><input type="radio" name="sexo" value="F">Femenino</label></td></tr></table></form>`,
 // A shop in English: labels, a country list by code, a state that changes the list of cities.
 tienda:`<h1>Shipping address</h1><form><label>First name<input id="fn"></label><label>Last name<input id="ln"></label><label>Address<input id="ad"></label>
  <label>Country/Region<select id="co">${opt(['AR','Argentina'],['CO','Colombia'],['US','United States'])}</select></label><label>State<select id="st">${opt(['05','Antioquia'],['11','Bogotá, D.C.'],['76','Valle del Cauca'])}</select></label>
  <label>City<select id="ci" disabled>${opt()}</select></label><label>ZIP code<input id="zi"></label><label>Phone country code<select id="pc">${opt(['+1','+1 (US)'],['+57','+57 (CO)'],['+54','+54 (AR)'])}</select></label><label>Phone number<input id="ph" type="tel"></label>
  <label>Email<input id="em" type="email"></label><label>Confirm email<input id="em2" type="email"></label></form>
  <script>st.onchange=()=>setTimeout(()=>{ci.innerHTML='<option value="">-</option><option value="1">Cali</option><option value="2">Palmira</option>';ci.disabled=false;},700)</script>`,
 // Birth date in three lists under one legend, a date input, and lists drawn by the site.
 perfil:`<h1>Tu perfil</h1><form><label>Nombres<input id="no"></label><label>Apellidos<input id="ap"></label><fieldset><legend>Date of birth</legend><label>Day<select id="d">${opt(...Array.from({length:31},(_,i)=>i+1))}</select></label><label>Month<select id="m">${opt(...months.map((t,i)=>[i,t]))}</select></label><label>Year<select id="y">${opt(...Array.from({length:60},(_,i)=>2010-i))}</select></label></fieldset>
  <label>Fecha de nacimiento<input id="fe" type="date"></label><span id="lg">Género</span><button type="button" id="ge" aria-haspopup="listbox" aria-labelledby="lg ge">Elige</button><label for="na">Nacionalidad</label><input id="na" role="combobox" autocomplete="off"><div id="menu" hidden></div></form>
  <script>const menu=document.getElementById('menu');const list=(o,done)=>{menu.hidden=false;menu.innerHTML='';for(const t of o){const n=document.createElement('div');n.setAttribute('role','option');n.textContent=t;n.onclick=()=>{done(t);menu.hidden=true;};menu.append(n);}};
  ge.onclick=()=>setTimeout(()=>list(['Masculino','Femenino','Prefiero no decirlo'],t=>ge.textContent=t),120);na.oninput=e=>{if(!e.detail)setTimeout(()=>list(['Argentina','Colombia'].filter(t=>t.toLowerCase().startsWith(na.value.toLowerCase().slice(0,3))),t=>{na.value=t;na.dataset.ok=t;}),150);};</script>`,
 // Names nobody can guess: the person says once what goes there.
 raro:'<h1>Solicitud</h1><form><label>Xq<input name="x1"></label><label>Lugar de residencia habitual zona<input name="x2"></label><label>Referido por<input name="x3"></label><label>Observaciones<textarea name="x4"></textarea></label></form>',
 // What must stay empty.
 nada:'<form><label>Correo<input type="email" name="email"></label><label>Tu nombre<input name="nombre"></label><p>Suscríbete al boletín</p><button>Suscribirme</button></form><form role="search"><input type="search" name="q" placeholder="Buscar ciudad"></form>',
};
try{
 const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:10000}),root=new URL('/',t.url()).href,errors=[];
 const app=await browser.newPage();app.on('pageerror',e=>errors.push('app '+e.message));await app.goto(root+'popup/popup.html');
 const send=async(type,data={})=>{const r=await app.evaluate(m=>chrome.runtime.sendMessage(m),{type,...data});assert.ok(r.ok,type+' '+r.error);return r;};
 await send('setup',{password:'Solo pruebas temporales 9!'});
 const custom=(name,value)=>({name,value,type:0,linkedId:null});
 await send('save',{item:{type:4,name:'Ana',identity:{firstName:'Ana',middleName:'María',lastName:'de la Cruz Rojas',email:'ana@example.com',phone:'+57 300 123 4567',ssn:'1.023.456.789',address1:'Calle 10 # 5-20',address2:'Apto 301',city:'Cali',state:'Valle del Cauca',postalCode:'760001',country:'Colombia'},
  fields:[custom('Fecha de nacimiento','1995-03-07'),custom('Género','Femenino'),custom('Tipo de documento','Cédula de ciudadanía'),custom('Nacionalidad','Colombia'),custom('Barrio','San Fernando'),custom('EPS','Salud Demo')]}});
 const page=await browser.newPage(),cdp=await page.createCDPSession();page.on('pageerror',e=>errors.push('page '+e.message));await page.setViewport({width:760,height:820});await page.setRequestInterception(true);
 page.on('request',r=>r.isNavigationRequest()?r.respond({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="es"><style>body{font:15px system-ui;margin:30px}label{display:block;margin:10px 0}input:not([type=radio]),select,textarea,button{display:block;width:320px;height:36px;margin-top:4px}td{padding:4px 10px}</style>'+pages[new URL(r.url()).pathname.slice(1)]}):r.abort());
 const go=async name=>{await page.goto('https://form.example.invalid/'+name);await page.bringToFront();await delay(500);};
 const val=(...sel)=>page.evaluate(sel=>sel.map(s=>document.querySelector(s).value),sel);
 const until=async(fn,want,ms=5500)=>{let got;for(const end=Date.now()+ms;Date.now()<end;await delay(80)){got=await fn();try{assert.deepEqual(got,want);return;}catch{}}assert.deepEqual(got,want);};
 // Buttons of Clavero live in a closed root: they are found the way a screen reader does.
 const press=async re=>{for(let i=0;i<50;i++){const n=(await cdp.send('Accessibility.getFullAXTree')).nodes.find(n=>n.role?.value==='button'&&re.test(n.name?.value||''));if(n){await cdp.send('DOM.scrollIntoViewIfNeeded',{backendNodeId:n.backendDOMNodeId});await delay(330);const {model}=await cdp.send('DOM.getBoxModel',{backendNodeId:n.backendDOMNodeId}),[x,y,,,x2,y2]=model.content;await page.mouse.click((x+x2)/2,(y+y2)/2);return;}await delay(80);}throw Error('No button '+re);};
 const shot=async n=>{if(process.env.SHOTS){await delay(350);await page.screenshot({path:join(process.env.SHOTS,n+'.png')});}};
 const c=(...n)=>n.map(i=>`[name=c${i}]`);
 // Every case runs even if another fails, so one pass tells everything.
 const bad=[],step=async(name,fn)=>{try{await fn();}catch(e){bad.push(name+': '+e.message.split('\n')[0]+(e.actual!==undefined?' got '+JSON.stringify(e.actual)+' want '+JSON.stringify(e.expected):''));}};
 // On load, what is not private. The rest, with one click on the key of the field.
 await step('table',async()=>{await go('tabla');await until(()=>val(...c(3,4,5,6,8,9)),['Ana','María','de la Cruz','Rojas','San Fernando','3001234567']);assert.deepEqual(await val(...c(1,2,7)),['','','']);
 await page.click('[name=c2]');await shot('id-tabla');await press(/Rellenar con Clavero|Fill with/);
 await until(()=>val(...c(1,2,7,10)),['1','1.023.456.789','07/03/1995','Salud Demo']);assert.equal(await page.$eval('[name=sexo][value=F]',n=>n.checked),true);});
 // What the person wrote is kept.
 await step('typed',async()=>{await go('tabla');await page.click('[name=c8]');await page.$eval('[name=c8]',n=>n.select());await page.keyboard.type('Otro barrio');await page.click('[name=c2]');await press(/Rellenar con|Fill with/);await until(()=>val(...c(2,8)),['1.023.456.789','Otro barrio']);});
 await step('shop',async()=>{await go('tienda');await until(()=>val('#fn','#ln','#ad','#co','#st','#ci','#zi','#pc','#ph','#em','#em2'),['Ana','de la Cruz Rojas','Calle 10 # 5-20, Apto 301','CO','76','1','760001','+57','3001234567','ana@example.com','ana@example.com']);});
 await step('profile',async()=>{await go('perfil');await until(()=>val('#no','#ap'),['Ana María','de la Cruz Rojas']);await page.click('#fe');await press(/Rellenar con|Fill with/);
 await until(()=>val('#d','#m','#y','#fe'),['7','2','1995','1995-03-07']);await until(()=>page.evaluate(()=>[ge.textContent,na.dataset.ok]),['Femenino','Colombia']);});
 // A field nobody understands: choose the piece once, and the next visit it is already there.
 await step('learned',async()=>{await go('raro');assert.deepEqual(await val('[name=x1]','[name=x2]'),['','']);await page.click('[name=x1]');await press(/Rellenar con|Fill with/);await shot('id-elegir');await press(/^Barrio|^Neighborhood/);await until(()=>val('[name=x1]'),['San Fernando']);
 await go('raro');await until(()=>val('[name=x1]','[name=x3]'),['San Fernando','']);
 const kept=await app.evaluate(async()=>JSON.stringify(await chrome.storage.local.get(['learned'])));assert.ok(!/form\.example|Xq|San Fernando/.test(kept),kept);});
 // Typing offers the rest, and Tab takes it.
 await step('typing',async()=>{await page.click('[name=x3]');await page.keyboard.type('ana@',{delay:40});await delay(400);await shot('id-escribir');await page.keyboard.press('Tab');await until(()=>val('[name=x3]'),['ana@example.com']);});
 await step('newsletter',async()=>{await go('nada');await delay(700);assert.deepEqual(await val('[name=email]','[name=nombre]','[name=q]'),['','','']);});
 // The search of the popup: what belongs to the open page goes first.
 const uri=u=>({login:{username:'ana',password:'Ficticia-1',uris:[{uri:u,match:null}]}});
 for(const [name,u] of [['Alfa correo','https://alfa.example'],['Formulario','https://form.example.invalid'],['Foro','https://foro.example']])await send('save',{item:{type:1,name,...uri(u)}});
 await page.bringToFront();const id=await app.evaluate(async()=>(await chrome.tabs.query({})).find(t=>t.url?.includes('form.example'))?.id);
 const pop=await browser.newPage();pop.on('pageerror',e=>errors.push('popup '+e.message));await pop.setViewport({width:380,height:560});
 // In a tab of its own the popup would see itself: it is told which page is open.
 await pop.evaluateOnNewDocument(id=>{const real=chrome.runtime.sendMessage.bind(chrome.runtime);chrome.runtime.sendMessage=m=>{if(m.type==='forTab')m.tabId=id;(window.sentTypes||=[]).push(m.type+':'+(m.id||''));return real(m);};},id);
 await pop.goto(root+'popup/popup.html');await pop.waitForFunction(()=>document.body.innerText.includes('En esta página'));
 await step('search',async()=>{await pop.type('input[type=search]','fo',{delay:60});await pop.waitForFunction(()=>document.body.innerText.includes('Otras llaves'));await delay(300);
 assert.deepEqual(await pop.$$eval('.row',n=>n.map(r=>r.innerText.split('\n')[0])),['Formulario','Foro']);assert.equal(await pop.$eval('input[type=search]',n=>n.value),'formulario'.replace('fo','fo'));assert.match(await pop.$eval('.row.first',n=>n.innerText),/Enter rellena aquí/);});
 if(process.env.SHOTS)await pop.screenshot({path:join(process.env.SHOTS,'id-popup.png')});
 assert.deepEqual([...bad,...errors],[]);
 console.log('Identity OK: table without labels, shop with lists that load later, birth date in three ways, lists drawn by the site, a field learned, typing, nothing in a newsletter, and the search starts with the open page.');
}finally{await browser.close();await rm(temp,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});}
