import {h,send,applyTheme,icon,confirmDialog,promptPassword,enter,shake,copy,sound,mark,toast,googleButton} from '../ui/ui.js';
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
  recent:'Se borró la copia. Vuelve a entrar con Google para eliminar la cuenta de Clavero.',format:'Formato de copia incompatible.',missing:'No hay copia asociada.'
};
const p=t=>h('p',null,t);
const face=mark();
document.querySelector('header').prepend(face);
const show=(title,...body)=>{
  error.textContent='';face.mood('rest');
  const nodes=[h('h1',{tabindex:'-1'},title),...body.filter(Boolean)];
  view.replaceChildren(...nodes);enter(nodes);
  (view.querySelector('input')||nodes[0]).focus({preventScroll:true});
};
// The whole path on one screen: what is done, where you are and what is left.
const PATH=['Google','Código','Lista'];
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
const time=t=>new Date(t).toLocaleString('es');
const unlink=()=>button('Cerrar sesión en este equipo',async()=>{await send('cloudPause');await refresh();});
const connect=()=>googleButton('Continuar con Google',()=>google().catch(issue));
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
// Only the newest call may draw: a sign-in and a sync can ask for the same page at once.
let turn=0;
async function refresh(){
  const mine=++turn, s=await send('cloudInfo');
  if(mine!==turn)return;
  if (!s.configured || !s.email) return show('Copia en la nube',
    p('Si pierdes este equipo, entra desde otro con Google y tu contraseña maestra o tu código de recuperación.'),
    h('div',{class:'group'},h('ul',{class:'facts'},[
      ['lock','La bóveda completa se cifra aquí antes de subir, incluidas contraseñas, claves de códigos y papelera.'],
      s.drive && ['folder','Va a una carpeta oculta de tu Google Drive, con tu propio espacio. Clavero no puede ver tus otros archivos.'],
      ['key','Google confirma quién eres. Conserva otra forma de entrar en Google fuera de Clavero.'],
      ['shield','Puedes apagar la copia o borrarla. Tu bóveda sigue en este equipo.']
    ].filter(Boolean).map(([ic,t])=>h('li',null,icon(ic),h('span',null,t))))),
    s.configured?connect():p('En esta versión de prueba la nube está desactivada. Los códigos funcionan sin conexión.'),
    h('small',{class:'muted'},'Al continuar, Google conocerá tu correo y cuándo usas la copia.'));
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
    return show('Copia en la nube',p(s.email),p(r.found?messages.exists:'No hay copia. Crea tu bóveda en Clavero para empezar.'),...extra);
  }
  const state={ok:'Al día',saving:'Guardando…',offline:'Sin conexión. Se guardará al volver.'}[s.status]||messages[s.status]||'En pausa';
  show('Copia en la nube',h('div',{class:'group'},h('div',{class:'sync-state'},icon(s.status==='ok'?'check':'clock'),h('div',null,h('strong',null,state),h('small',null,s.email+' · '+time(s.time))))),
    Math.abs(s.drift)>=20 && p('La hora del equipo parece desajustada. Activa la hora automática para que los códigos coincidan.'),
    s.conflicts>0 && p('Versiones en conflicto conservadas en Archivo o como carpetas separadas: '+s.conflicts+'.'),
    s.status==='conflict' && button('Combinar y conservar las dos versiones',async()=>{await send('cloudSync',{merge:true});await refresh();},'primary'),
    s.status==='auth' && connect(),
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
function begin(email,extra,renew){
  const pw=input('Contraseña maestra','current-password');
  const go=button('Crear mi código',async()=>{
    const password=pw.value;
    try{
      const {groups,index}=await send('cloudBegin',{password});
      pw.value='';
      recovery({groups,index,again:()=>begin(email,extra,renew)});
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
    p('Son seis grupos. Con ellos y tu cuenta de Google abres la copia si olvidas la contraseña maestra.'),
    cells(c.groups,g=>h('b',null,g)),
    h('div',{class:'ways'},
      button([icon('copy'),'Copiar'],()=>copy(code,'Copiado. Pégalo pronto: Clavero limpia el portapapeles')),
      button([icon('download'),'Guardar'],()=>{
        const text='Clavero: código de recuperación\n\n'+code+'\n\n'+c.groups.map((g,i)=>(i+1)+'  '+g).join('\n')+
          '\n\nCreado el '+time(Date.now())+'.\nPara usarlo: instala Clavero en un perfil sin bóveda, elige «Recuperar con Google» y después «Usar código de recuperación».\nGuárdalo fuera de este equipo: si lo pierdes, este archivo se va con él.\n';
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
  const s=await send('cloudInfo');
  step(4,'Tu copia está lista',[p('Guardada el '+time(s.time)+' con '+s.email+'. Desde ahora se actualiza sola.'),
    p(s.web?'Para ver tus cuentas desde otro sitio, abre la web y entra con esta misma cuenta.':'Para tenerla en otro equipo, instala allí Clavero y elige «Recuperar con Google».'),
    s.web && button([icon('external'),'Abrir la web'],()=>chrome.tabs.create({url:s.web}),'primary'),button('Ver el estado de la copia',refresh)]);
  face.mood('turn',2600);sound('save');
}
const BACK=['Google','Abrir','Lista'];
function restore(email,t,withCode=false){
  const pw=input('Contraseña maestra'),code=input('Código de recuperación'),fresh=input('Nueva contraseña maestra','new-password'),repeat=input('Repite la contraseña','new-password');
  const go=button('Recuperar',async()=>{
    if(withCode && (!code.value||fresh.value!==repeat.value)) throw Error('bad_password');
    const result=await send('cloudRestore',withCode?{code:code.value,newPassword:fresh.value}:{password:pw.value});
    step(4,'Bóveda recuperada',[p(result.count===1?'Volvió 1 elemento.':'Volvieron '+result.count+' elementos.'),button('Abrir Clavero',()=>chrome.runtime.openOptionsPage(),'primary')],BACK);
    face.mood('turn',2600);
  },'primary');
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
  if (area==='local' && (changes.linked?.newValue || changes.backup?.newValue && view.querySelector('.sync-state'))) refresh().catch(issue);
});
// The Google button of the popup and of Ajustes lands here with the window already asked for.
send('status').then(async s=>{
  applyTheme(s.settings);
  const now=location.hash==='#google';history.replaceState(null,'',location.pathname);
  if(now && !s.locked && !(await send('cloudInfo')).email)return google();
  return refresh();
}).catch(issue);
