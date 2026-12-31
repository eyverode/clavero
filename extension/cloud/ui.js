import {h,send,applyTheme,icon,confirmDialog,promptPassword,enter,shake,copy,sound,mark,toast,googleButton} from '../ui/ui.js';
import {start} from '../ui/start.js';
import {canPick,useDownloads,useFolder} from '../ui/place.js';
import {strong} from '../lib/backup.js';
import {strength} from '../lib/generate.js';
import {readGroups} from './code.js';
const view=document.querySelector('#view'), error=document.querySelector('#error');
const messages={
  bad_password:'La contraseña o el código no coinciden.', weak:'Elige una contraseña maestra fuerte de 14 caracteres o más. Puedes cambiarla en Ajustes.',
  conflict:'Hay cambios de otro equipo.', rollback:'La copia es anterior a tu última versión. Se detuvo la actualización.',
  gone:'Se borró la copia en otro equipo. Tu bóveda local sigue aquí.', empty:'Primero guarda al menos una cuenta en tu bóveda.',
  locked:'Desbloquea Clavero para continuar.', auth:'Vuelve a entrar con Google.', offline:'No se pudo conectar. Vuelve a intentarlo.',
  challenge:'El código no coincide o ha caducado. Genera uno nuevo.', exists:'Ya existe una bóveda. Usa otro perfil vacío para recuperar.',
  too_large:'La copia no cabe. Tu bóveda se sigue guardando en este equipo.', quota:'Se alcanzó el límite del servicio. Vuelve a intentarlo más tarde.', full:'Tu Google Drive está lleno. Libera espacio y vuelve a intentarlo.',
  rekey:'La contraseña maestra cambió. Renueva el código si la cambiaste aquí. Si cambió en otro equipo, recupera en un perfil vacío.',
  stale:'La bóveda cambió durante la operación. Vuelve a intentarlo.', integrity:'La copia no superó la verificación. Se conserva tu bóveda local.',
  recent:'Se borró la copia. Vuelve a entrar con Google para eliminar la cuenta de Clavero.',format:'Formato de copia incompatible.',missing:'No hay copia asociada.',
  taken:'Ese correo ya tiene cuenta. Entra con ella.', email:'Revisa el correo: no parece completo.', verify:'Falta confirmar tu correo con el enlace que te enviamos.',
  other:'Esta bóveda ya está vinculada a otra cuenta. Entra con esa, o borra antes su copia.', again:'Ha pasado un rato. Cierra la sesión, vuelve a entrar con tu correo y repite este paso.',
  mismatch:'Las contraseñas no son iguales.', short:'Usa al menos 8 caracteres.', disabled:'La cuenta con correo no está disponible en esta versión.',
  no_downloads:'Chrome no dio permiso para guardar en Descargas. Puedes elegir otra carpeta.', download_asks:'Chrome está puesto para preguntar dónde guardar cada archivo. Apágalo en su configuración, en Descargas, o elige una carpeta.',
  folder_permission:'Chrome no dio permiso para escribir en esa carpeta. Elige otra o vuelve a probar.', source_error:'No se pudo escribir ahí. Elige otra carpeta.'
};
const p=t=>h('p',null,t);
const small=mark(),plate=mark(true);
document.querySelector('header').prepend(small);
document.querySelector('main').prepend(plate);
const face={mood:(...a)=>{small.mood(...a);plate.mood(...a);},guard:i=>{small.guard(i);plate.guard(i);}};
// large: the first screens wear the big key of the brand instead of the header.
const show=(title,...body)=>{
  error.textContent='';face.mood('rest');document.body.classList.remove('large');plate.cut('Clavero');
  const nodes=[h('h1',{tabindex:'-1'},title),...body.filter(Boolean)];
  view.replaceChildren(...nodes);enter(nodes);
  (view.querySelector('input')||nodes[0]).focus({preventScroll:true});
};
// The whole path on one screen: what is done, where you are and what is left.
const PATH=['Cuenta','Código','Lista'];
function step(n,title,body,names=PATH){
  show(title,...body);
  view.prepend(h('ol',{class:'steps'},names.map((name,i)=>h('li',{class:i+1<n?'done':i+1===n?'now':'','aria-current':i+1===n?'step':null},
    h('span',null,i+1<n?icon('check'):String(i+1)),name))));
}
// Browsers send a form of several fields only through a submit button, so Enter is handled here.
const form=(submit,...body)=>h('div',{class:'stack',on:{keydown:e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();submit();}}}},body);
const issue=e=>{
  if(e.message==='locked')return unlock();
  if(e.message==='recent')show('Copia en la nube',back());
  error.textContent=messages[e.message]||'No se pudo completar. Inténtalo de nuevo.';
  if(!view.children.length)view.append(button('Reintentar',refresh));
};
const button=(title,fn,cls='')=>h('button',{type:'button',class:'btn '+cls,on:{click:async e=>{
  const btn=e.currentTarget;btn.disabled=true;error.textContent='';
  try{await fn();}catch(e){issue(e);}finally{btn.disabled=false;}
}}},title);
const input=(label,auto='off')=>h('input',{type:'password',class:'input',placeholder:label,'aria-label':label,autocomplete:auto});
const back=()=>button('Volver',refresh);
const quiet=(title,fn)=>button(title,fn,'quiet');
const time=t=>new Date(t).toLocaleString('es');
const unlink=()=>button('Cerrar sesión en este equipo',async()=>{await send('cloudPause');await refresh();});
const connect=()=>googleButton('Continuar con Google',()=>google().catch(issue));
const withMail=()=>button([icon('mail'),'Continuar con mi correo'],()=>mail());
async function google(old){
  turn++;
  step(1,'Elige tu cuenta',[p('Se abrió una ventana de Google. Esta página sigue sola cuando acabes.'),h('div',{class:'waiting google-wait',role:'status'},h('i'),'Esperando a Google…')]);
  await send('cloudLink',{old}).catch(e=>{stopped();throw e;});
}
const stopped=()=>step(1,'No se terminó de entrar',[p('La ventana de Google se cerró antes de acabar.'),googleButton('Probar otra vez',()=>google().catch(issue)),button('Volver',refresh,'quiet')]);
function unlock(){
  const pw=input('Contraseña maestra','current-password');
  const go=button('Desbloquear',async()=>{await send('unlock',{password:pw.value});pw.value='';await refresh();},'primary');
  show('Clavero está bloqueado',p('Desbloquéalo para seguir con tu copia.'),form(()=>go.click(),pw,go));
  face.guard(pw);
}

/* ---------- the start: three ways in ---------- */
function welcome(){
  turn++;
  const [,body]=start(to=>to==='#google'?google().catch(issue):to==='#correo'?mail().catch(issue):local(),plate);
  show('');view.replaceChildren(body);enter([...body.children]);
  large();
  body.querySelector('h1').focus({preventScroll:true});
}
const large=()=>{document.body.classList.add('large');};
const labelled=(label,node)=>h('label',{class:'field'},h('span',null,label),node);
// A new master password: twice, with its strength at hand. An account needs a strong one, because its copy leaves this computer.
function newMaster(needs){
  const pw=input('Contraseña maestra','new-password'),two=input('Repite la contraseña','new-password');
  const bars=[0,1,2,3].map(()=>h('i')),label=h('span',{class:'muted'}),meter=h('div',{class:'meter'},bars,label);
  pw.addEventListener('input',()=>{
    const s=pw.value?strength(pw.value):0;
    bars.forEach((b,i)=>b.classList.toggle('on',i<s));
    meter.style.setProperty('--level',s<3?'var(--danger)':'var(--ok)');
    label.textContent=pw.value?['Muy débil','Débil','Regular','Buena','Excelente'][s]:'';
  });
  return {pw,nodes:[labelled('Contraseña maestra',pw),meter,h('small',{class:'muted'},needs?'14 caracteres o más. Una frase larga es más fácil de recordar.':'8 caracteres o más. Una frase larga es más fácil de recordar.'),labelled('Repite la contraseña',two)],
    read(){
      if(needs)try{strong(pw.value);}catch{throw Error('weak_new');}
      else if(pw.value.length<8)throw Error('short');
      if(pw.value!==two.value)throw Error('mismatch');
      return pw.value;
    }};
}
messages.weak_new='Esa contraseña es fácil de adivinar. Usa 14 caracteres o más, por ejemplo cuatro palabras sin relación.';
const noReturn=code=>h('div',{class:'notice'},icon('warning'),h('span',null,'Nadie puede recuperarla por ti. Si la olvidas'+(code?' y no tienes tu código de recuperación':'')+', pierdes el acceso.'));

/* ---------- with an email ---------- */
// While this path runs it draws by itself, and the changes it makes in storage do not.
let own=false;
async function alone(fn){own=true;try{return await fn();}finally{own=false;}}
async function mail(create=false,email=''){
  turn++;
  const s=await send('cloudInfo');
  const who=h('input',{type:'email',class:'input',autocomplete:'username',spellcheck:'false',value:email});
  // With a vault here, the account opens with the master password it already has.
  const fresh=create&&!s.exists&&newMaster(true),pw=fresh?fresh.pw:input('Contraseña maestra','current-password');
  who.addEventListener('input',()=>plate.cut(who.value.trim()||'Clavero'));
  const go=button(create?'Crear cuenta':'Entrar',()=>alone(async()=>{
    const address=who.value.trim();
    if(!/^\S+@\S+\.\S+$/.test(address))throw Error('email');
    const password=fresh?fresh.read():pw.value;
    face.mood('turn');
    let r;
    try{r=await send('cloudMail',{email:address,password,create});}
    catch(e){
      face.mood('stuck',500);shake(view.querySelector('.stack'));
      if(e.message==='taken'){await mail(false,address);error.textContent=messages.taken;return;}
      if(e.message==='quota')throw Error('tries');
      throw Error(e.message==='bad_password'?s.exists?'mail_here':'mail_wrong':e.message);
    }
    if(create&&!s.exists)await send('setup',{password});
    return r.verified?enterWith(address,password):confirm(address,password);
  }),'primary');
  show(create?'Crea tu cuenta':'Entra con tu correo',
    p(create?s.exists?'Tu cuenta se abre con la contraseña maestra que ya usas aquí.':'Una sola contraseña abre tu cuenta y cifra tus llaves. No sale de este equipo: Clavero envía otra que se calcula con ella.'
      :'Escribe tu correo y tu contraseña maestra. Si hay una copia, la traemos.'),
    form(()=>go.click(),labelled('Correo',who),...(fresh?fresh.nodes:[labelled('Contraseña maestra',pw)]),fresh&&noReturn(true),go),
    h('div',{class:'more'},quiet(create?'Ya tengo cuenta':'No tengo cuenta, crear una',()=>mail(!create,who.value.trim())),
      !create&&quiet('Olvidé mi contraseña',()=>forgot(who.value.trim())),quiet('Volver',refresh)));
  large();plate.cut(email||'Clavero');face.guard(pw);
  (email?pw:who).focus({preventScroll:true});
}
Object.assign(messages,{tries:'Demasiados intentos. Espera unos minutos y vuelve a probar.',mail_wrong:'El correo o la contraseña no coinciden.',
  mail_here:'No coincide. Usa la contraseña maestra de esta bóveda: tu cuenta tiene que abrirse con la misma.'});
function forgot(email){
  const who=h('input',{type:'email',class:'input',autocomplete:'username',value:email});
  const go=button('Enviarme el enlace',async()=>{
    const address=who.value.trim();
    if(!/^\S+@\S+\.\S+$/.test(address))throw Error('email');
    await send('cloudMailReset',{email:address});
    pass(address,(await send('cloudInfo')).exists);
  },'primary');
  show('Vuelve a entrar',p('Necesitas dos cosas: tu correo, para entrar en la cuenta, y tu código de recuperación o tu contraseña anterior, para abrir la copia.'),
    form(()=>go.click(),labelled('Correo',who),go),p('Sin ninguno de los dos nadie puede abrir tus llaves, tampoco Clavero.'),quiet('Volver',()=>mail(false,who.value.trim())));
}
// The page of the link belongs to Firebase and sees what is typed there: it gets a password for one use, never the master one.
function pass(email,exists){
  const temp=[...crypto.getRandomValues(new Uint8Array(20))].map(n=>'abcdefghijkmnpqrstuvwxyz23456789'[n&31]).join('');
  const pw=exists&&input('Contraseña maestra','current-password');
  const go=button('Ya la pegué',()=>alone(async()=>{
    try{await send('cloudMailTemp',{email,pass:temp,password:pw?pw.value:undefined});}
    catch(e){throw Error(e.message==='bad_password'?'temp_wrong':e.message);}
    if(exists)return refresh();
    const r=await send('cloudInspect');
    return r.found?restore(email,r.time,true):refresh();
  }),'primary');
  show('Mira tu correo',p('Si '+email+' tiene cuenta, en un momento llega un enlace. La página que abre pide una contraseña nueva: pega esta clave de paso.'),
    h('div',{class:'pass'},h('code',null,temp),button([icon('copy'),'Copiar'],()=>copy(temp,'Clave copiada'))),
    h('div',{class:'notice'},icon('warning'),h('span',null,'No escribas allí tu contraseña maestra. Clavero cambia esta clave en cuanto vuelves.')),
    p('Deja esta página abierta mientras tanto.'),
    form(()=>go.click(),pw&&labelled('Contraseña maestra de esta bóveda',pw),go),quiet('Volver',()=>mail(false,email)));
}
messages.temp_wrong='Todavía no coincide. Guarda la clave de paso en la página del enlace y vuelve a probar.';
// The account waits for the link of the email. It can be opened anywhere, also on the phone.
async function confirm(email,password){
  const mine=++turn;
  step(1,'Confirma tu correo',[p('Enviamos un enlace a '+email+'. Ábrelo donde quieras, también en el teléfono: esta página sigue sola.'),
    h('div',{class:'waiting mail-wait',role:'status'},h('i'),'Esperando tu confirmación…'),
    p('¿No llega? Mira en el correo no deseado.'),
    button('Enviar otra vez',async()=>{await send('cloudMailSend');toast('Enviado otra vez',true);}),
    quiet('Usar otro correo',async()=>{turn++;await send('cloudPause');await mail(true);})]);
  while(mine===turn){
    await new Promise(r=>setTimeout(r,3000));
    if(mine!==turn)return;
    const r=await alone(()=>send('cloudMailCheck')).catch(()=>null);
    if(mine===turn&&r?.verified)return enterWith(email,password).catch(issue);
  }
}
// Signed in, and the master password maybe still at hand: whatever can be done without asking for it again is done.
async function enterWith(email,password){
  if(!password)return refresh();
  const s=await send('cloudInfo');
  if(s.active)return refresh();
  const r=await send('cloudInspect');
  if(r.resume){await send('cloudResume');return refresh();}
  if(r.found){
    if(s.exists)return refresh();
    try{return recovered(await send('cloudRestore',{password}));}
    catch(e){
      if(e.message!=='bad_password')throw e;
      restore(email,r.time);error.textContent='Entraste, pero la copia sigue cerrada con tu contraseña anterior. Escríbela o usa tu código de recuperación.';return;
    }
  }
  if(!s.exists)await send('setup',{password});
  return code(password,()=>begin(email,[]));
}

/* ---------- only here ---------- */
function local(){
  turn++;
  const fresh=newMaster(false);
  const go=button('Crear mi llavero',()=>alone(async()=>{
    const password=fresh.read();
    face.mood('turn');
    await send('setup',{password});
    await chrome.storage.local.set({cloudHint:false}); // this person already said no to the cloud
    place();
  }),'primary');
  show('Solo en este equipo',p('Tu contraseña maestra cifra tus llaves aquí mismo. Sin cuenta, y sin enviar nada a ninguna nube.'),
    form(()=>go.click(),...fresh.nodes,noReturn(),go),quiet('Volver',refresh));
  large();plate.cut('Este equipo');face.guard(fresh.pw);
}
function place(){
  const done=text=>{
    show('Tu llavero está listo',p(text),button([icon('download'),'Traer mis contraseñas'],()=>chrome.tabs.create({url:chrome.runtime.getURL('options/options.html#import')}),'primary'),button('Abrir Clavero',()=>chrome.runtime.openOptionsPage()));
    large();face.mood('turn',2600);sound('save');
  };
  const keep=(use,text)=>async()=>{if(await use()!==false)done(text);};
  show('¿Dónde guardamos la copia?',p('Es un archivo cifrado que se actualiza solo con cada cambio. Si Chrome se borra, con él y tu contraseña lo recuperas todo.'),
    h('div',{class:'stack places'},
      button([icon('download'),h('span',null,h('strong',null,'Descargas'),h('small',null,'En una carpeta llamada Clavero'))],keep(useDownloads,'La copia cifrada vive en Descargas, dentro de Clavero.'),'door chosen'),
      canPick&&button([icon('folder'),h('span',null,h('strong',null,'Elegir otra carpeta'),h('small',null,'Un disco externo, Documentos o donde prefieras'))],keep(useFolder,'La copia cifrada vive en la carpeta que elegiste.'),'door')),
    quiet('Ahora no',()=>done('Sin copia, tus llaves están solo dentro de Chrome. Puedes guardarla cuando quieras en Ajustes, Copias.')));
  large();
}

// Only the newest call may draw: a sign-in and a sync can ask for the same page at once.
let turn=0;
async function refresh(){
  const mine=++turn, s=await send('cloudInfo');
  if(mine!==turn)return;
  if (s.configured && !s.exists && !s.email) return welcome();
  if (s.email && s.verify) return confirm(s.email);
  if (!s.configured || !s.email) return show('Copia en la nube',
    p('Si pierdes este equipo, entra desde otro con tu cuenta y tu contraseña maestra o tu código de recuperación.'),
    h('div',{class:'group'},h('ul',{class:'facts'},[
      ['lock','La bóveda completa se cifra aquí antes de subir, incluidas contraseñas, claves de códigos y papelera.'],
      s.drive && ['folder','Con Google va a una carpeta oculta de tu Google Drive, con tu propio espacio. Clavero no puede ver tus otros archivos.'],
      ['mail','Con tu correo va al servidor de Clavero, que solo ve tu correo, el tamaño y la fecha.'],
      ['key','Tu cuenta dice quién eres; tu contraseña maestra abre la copia. Conserva otra forma de entrar en tu correo fuera de Clavero.'],
      ['shield','Puedes apagar la copia o borrarla. Tu bóveda sigue en este equipo.']
    ].filter(Boolean).map(([ic,t])=>h('li',null,icon(ic),h('span',null,t))))),
    s.configured&&withMail(),s.configured?connect():p('En esta versión de prueba la nube está desactivada. Los códigos funcionan sin conexión.'),
    h('small',{class:'muted'},'Las cuentas son de Google o de Firebase, que también es de Google: conocerá tu correo y cuándo usas la copia.'));
  if (!s.active) {
    show('Copia en la nube',p(s.email),h('div',{class:'waiting',role:'status'},h('i'),'Buscando tu copia…'),button('Buscar de nuevo',refresh),unlink());
    const r=await send('cloudInspect');
    if(mine!==turn)return;
    if (r.resume) return show('Reanudar la copia',p(s.email),button('Reanudar',async()=>{await send('cloudResume');await refresh();},'primary'),unlink());
    if (r.found && !s.exists) return restore(s.email,r.time);
    const extra=[button('Usar otra cuenta',async()=>{await send('cloudPause');await refresh();},'quiet'),!s.drive && !r.found && button('Eliminar cuenta de Clavero sin copia',async()=>{
        if(!await confirmDialog({title:'¿Eliminar la cuenta de Clavero?',text:'Tu cuenta de Google y tus datos locales se conservarán.',ok:'Eliminar',danger:true}))return;
        const password=s.exists?await promptPassword({title:'Contraseña maestra'}):undefined;
        if(password===null)return;
        await send('cloudDeleteEmptyAccount',{password});await refresh();
      },'quiet')];
    if (s.drive && s.old && !s.exists && !r.found) extra.unshift(button('Buscar una copia anterior a Google Drive',()=>google(true)));
    if (s.exists && !r.found) return begin(s.email,extra);
    if (!r.found) return master(s.email,extra);
    return show('Copia en la nube',p(s.email),p(messages.exists),...extra);
  }
  const state={ok:'Al día',saving:'Guardando…',offline:'Sin conexión. Se guardará al volver.'}[s.status]||messages[s.status]||'En pausa';
  show('Copia en la nube',h('div',{class:'group'},h('div',{class:'sync-state'},icon(s.status==='ok'?'check':'clock'),h('div',null,h('strong',null,state),h('small',null,s.email+' · '+time(s.time))))),
    Math.abs(s.drift)>=20 && p('La hora del equipo parece desajustada. Activa la hora automática para que los códigos coincidan.'),
    s.conflicts>0 && p('Versiones en conflicto conservadas en Archivo o como carpetas separadas: '+s.conflicts+'.'),
    s.status==='conflict' && button('Combinar y conservar las dos versiones',async()=>{await send('cloudSync',{merge:true});await refresh();},'primary'),
    s.status==='auth' && (s.mail?button([icon('mail'),'Volver a entrar'],()=>mail(false,s.email),'primary'):connect()),
    !s.drive && s.old && p('Las copias nuevas van a tu propio Google Drive. Para pasar esta, bórrala aquí abajo y vuelve a entrar con Google.'),
    button('Actualizar ahora',async()=>{await send('cloudSync');await refresh();}),
    button('Cambiar el código de recuperación',()=>begin(s.email,[back()],true)),unlink(),
    button('Borrar la copia de la nube',()=>erase(false),'danger'),!s.drive && button('Borrar la copia y la cuenta de Clavero',()=>erase(true),'danger'));
}
async function erase(removeAccount){
  if (!await confirmDialog({title:'¿Borrar la copia?',text:'Se eliminará la copia de la nube'+(removeAccount?' y tu cuenta de Clavero':'')+'. Tu bóveda local y tu cuenta de Google seguirán intactas.',ok:'Borrar',danger:true})) return;
  const password=await promptPassword({title:'Contraseña maestra',text:'Confirma para borrar la copia.'});
  if (!password) return;
  await send('cloudErase',{password,removeAccount});await refresh();
}
// Signed in with nothing kept yet: the vault begins here.
function master(email,extra){
  const fresh=newMaster(true);
  const go=button('Crear mi llavero',()=>alone(async()=>{
    const password=fresh.read();
    face.mood('turn');
    await send('setup',{password});
    await code(password,()=>begin(email,[]));
  }),'primary');
  step(2,'Crea tu contraseña maestra',[p(email+' aún no tiene copia, así que empiezas de cero. Con esta contraseña se cifra todo antes de salir de aquí.'),
    form(()=>go.click(),...fresh.nodes,noReturn(true),go),...extra]);
  face.guard(fresh.pw);
}
async function code(password,again){
  const {groups,index}=await send('cloudBegin',{password});
  recovery({groups,index,again});
}
function begin(email,extra,renew){
  const pw=input('Contraseña maestra','current-password');
  const go=button('Crear mi código',async()=>{
    const password=pw.value;
    try{
      await code(password,()=>begin(email,extra,renew));
      pw.value='';
    }catch(e){
      if(e.message==='weak'&&!view.querySelector('.fix'))go.after(h('button',{type:'button',class:'btn fix',on:{click:()=>chrome.tabs.create({url:chrome.runtime.getURL('options/options.html#settings/seguridad')})}},'Cambiarla en Ajustes'));
      throw e;
    }
  },'primary');
  step(2,renew?'Cambia tu código':'Protege tu copia',[p(email),
    p(renew?'Confirma tu contraseña maestra. El código anterior dejará de funcionar.':'Escribe tu contraseña maestra. Clavero te dará un código para entrar si algún día la olvidas.'),
    form(()=>go.click(),pw,go),...extra]);
  face.guard(pw);
}
const cells=(groups,cell)=>h('ol',{class:'group recovery'},groups.map((g,i)=>h('li',null,h('small',null,String(i+1)),cell(g,i))));
function recovery(c){
  const code=c.groups.join('-');
  step(2,'Tu código de recuperación',[
    p('Son seis grupos. Con ellos y tu cuenta abres la copia si olvidas la contraseña maestra.'),
    cells(c.groups,g=>h('b',null,g)),
    h('div',{class:'ways'},
      button([icon('copy'),'Copiar'],()=>copy(code,'Copiado. Pégalo pronto: Clavero limpia el portapapeles')),
      button([icon('download'),'Guardar'],()=>{
        const text='Clavero: código de recuperación\n\n'+code+'\n\n'+c.groups.map((g,i)=>(i+1)+'  '+g).join('\n')+
          '\n\nCreado el '+time(Date.now())+'.\nPara usarlo: instala Clavero en un perfil sin bóveda, entra con tu cuenta y después elige «Usar código de recuperación».\nGuárdalo fuera de este equipo: si lo pierdes, este archivo se va con él.\n';
        const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
        h('a',{href:url,download:'Clavero, código de recuperación.txt'}).click();
        setTimeout(()=>URL.revokeObjectURL(url),10000);
        toast('Archivo guardado. Pásalo a otro lugar',true);
      }),
      button([icon('note'),'Imprimir'],()=>window.print())),
    p('Guárdalo fuera de este equipo. Si pierdes este código y la contraseña maestra, nadie podrá abrir la copia, tampoco Clavero.'),
    button('Ya lo guardé',()=>check(c),'primary')]);
  face.mood('typing');
}
function check(c){
  const [one,two]=c.index.map(i=>i+1),good=new Set();
  const fields=c.index.map(i=>h('input',{class:'input','aria-label':'Grupo '+(i+1),autocomplete:'off',autocapitalize:'characters',spellcheck:'false'}));
  fields.forEach((field,k)=>field.addEventListener('input',()=>{
    error.textContent='';
    const read=readGroups(field.value);
    if(read.length===6)fields.forEach((f,n)=>{f.value=read[c.index[n]];});
    else if(field.value!==read[0])field.value=read[0];
    for(const [n,f] of fields.entries()){
      const right=f.value===c.groups[c.index[n]],wrong=f.value.length===6&&!right;
      f.classList.toggle('ok',right);f.setAttribute('aria-invalid',wrong);
      right?good.add(n):good.delete(n);
      if(wrong&&(n===k||read.length===6)){shake(f);sound('error');error.textContent='El grupo '+(c.index[n]+1)+' no coincide con el que te dimos. Revísalo.';}
    }
    if(good.size===2)finish(c,fields.map(f=>f.value));
    else if(good.has(k))fields[1-k].focus();
  }));
  step(2,'Comprueba que lo tienes',[p('Escribe los grupos '+one+' y '+two+' en sus casillas. También puedes pegar el código entero.'),
    cells(c.groups,(g,i)=>fields[c.index.indexOf(i)]||h('b',{'aria-label':'oculto'},'••••••')),
    button('No lo anoté, ver el código otra vez',()=>recovery(c),'quiet')]);
}
async function finish(c,answers){
  step(3,'Guardando tu copia',[h('div',{class:'waiting',role:'status'},h('i'),'Cifrando y subiendo…')]);
  try{await send('cloudConfirm',{answers});}
  catch(e){
    if(e.message==='locked')return unlock();
    const old=['challenge','conflict'].includes(e.message);
    step(3,'La copia no se guardó',[p('Tu bóveda sigue intacta en este equipo.'),button(old?'Crear otro código':'Probar otra vez',old?c.again:()=>finish(c,answers),'primary'),back()]);
    error.textContent=messages[e.message]||messages.offline;
    return;
  }
  const s=await send('cloudInfo'),{count}=await send('status');
  step(4,'Tu copia está lista',[p('Guardada el '+time(s.time)+' con '+s.email+'. Desde ahora se actualiza sola.'),
    p(s.web?'Para ver tus cuentas desde otro sitio, abre la web y entra con esta misma cuenta.':'Para tenerla en otro equipo, instala allí Clavero y entra con esta misma cuenta.'),
    !count && button([icon('download'),'Traer mis contraseñas'],()=>chrome.tabs.create({url:chrome.runtime.getURL('options/options.html#import')}),'primary'),
    s.web && button([icon('external'),'Abrir la web'],()=>chrome.tabs.create({url:s.web}),count?'primary':''),button('Ver el estado de la copia',refresh)]);
  face.mood('turn',2600);sound('save');
}
const BACK=['Cuenta','Abrir','Lista'];
function recovered(result){
  step(4,'Bóveda recuperada',[p(result.count===1?'Volvió 1 elemento.':'Volvieron '+result.count+' elementos.'),button('Abrir Clavero',()=>chrome.runtime.openOptionsPage(),'primary')],BACK);
  face.mood('turn',2600);
}
function restore(email,t,withCode=false){
  const pw=input('Contraseña maestra'),code=input('Código de recuperación'),fresh=input('Nueva contraseña maestra','new-password'),repeat=input('Repite la contraseña','new-password');
  const go=button('Recuperar',()=>alone(async()=>{
    if(withCode && (!code.value||fresh.value!==repeat.value)) throw Error('bad_password');
    recovered(await send('cloudRestore',withCode?{code:code.value,newPassword:fresh.value}:{password:pw.value}));
  }),'primary');
  step(2,'Encontramos tu copia',[p(email+' · '+time(t)),
    p(withCode?'Escribe tu código y elige otra contraseña maestra. Protegerá también la copia: vuelve a vincular los demás equipos en perfiles vacíos.':'Escribe tu contraseña maestra para traerla a este equipo.'),
    form(()=>go.click(),...(withCode?[code,fresh,repeat]:[pw]),go),
    button(withCode?'Usar mi contraseña':'Usar código de recuperación',()=>restore(email,t,!withCode),'quiet'),
    button('Usar otra cuenta',async()=>{await send('cloudPause');await refresh();},'quiet')],BACK);
  face.guard(withCode?fresh:pw);
}
chrome.runtime.onMessage.addListener(m=>{
  if(m.type==='hush.locked') {document.querySelectorAll('dialog').forEach(d=>d.remove());unlock();}
  if(m.type==='hush.linkClosed' && view.querySelector('.google-wait'))stopped();
});
chrome.storage.onChanged.addListener((changes,area)=>{
  if (!own && area==='local' && (changes.linked?.newValue || changes.backup?.newValue && view.querySelector('.sync-state'))) refresh().catch(issue);
});
// The Google button of the popup and of Ajustes lands here with the window already asked for.
send('status').then(async s=>{
  applyTheme(s.settings);
  const to=location.hash;history.replaceState(null,'',location.pathname);
  if(to && !(s.exists && s.locked)){
    const {email,exists}=await send('cloudInfo');
    if(to==='#google' && !email)return google();
    if(to==='#correo' && !email)return mail();
    if(to==='#local' && !exists)return local();
  }
  return refresh();
}).catch(issue);
