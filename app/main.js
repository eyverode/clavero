import {initializeApp} from 'firebase/app';
import {initializeAuth,inMemoryPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,signOut,signInWithEmailAndPassword} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
import {listen} from '../cloud/src/listen.js';
import {checkRevision} from '../extension/lib/backup.js';
import {remote} from '../extension/lib/remote.js';
import {deriveKey,unb64} from '../extension/lib/crypto.js';
import {openBackup,unwrap,accountSecret} from '../extension/lib/backup.js';
import {totp} from '../extension/lib/totp.js';
import config from '../cloud/config.json';
const view=document.querySelector('#view'),error=document.querySelector('#error');
const node=(tag,...children)=>{const n=document.createElement(tag);n.append(...children);return n;};
const show=(...children)=>{error.textContent='';view.replaceChildren(...children);};
function button(text,fn,primary=false){
 const b=node('button',text);
 b.className=primary?'btn primary':'btn';
 b.onclick=async()=>{b.disabled=true;error.textContent='';try{await fn();}catch(e){error.textContent=e.say||'No se pudo completar. Comprueba tus datos e inténtalo de nuevo.';}finally{b.disabled=false;}};
 return b;
}
const door=location.host===config.projectId+'.firebaseapp.com';
let auth,timeout,interval,closed=false,session;
function release(){
 clearInterval(interval);clearTimeout(timeout);timeout=null;
 session?.stop?.();
 session?.key?.fill(0);
 session=null;
}
function close(){
 closed=true;release();
 show(node('p','Sesión cerrada.'),button('Volver a entrar',()=>location.replace('/')));
 if(auth) signOut(auth).catch(()=>{});
}
function timeoutReset(){clearTimeout(timeout);timeout=setTimeout(close,120000);}
function read(vault){
 if(closed) return;
 const logins=vault.items.filter(x=>x.login&&!x.deletedDate&&!x.archivedDate);
 const items=logins.filter(x=>x.reprompt!==1);
 const previous=view.querySelector('input[type=search]');
 const focused=previous && previous===document.activeElement;
 const search=node('input');search.value=previous?.value||'';search.className='input';search.type='search';search.placeholder='Buscar servicio o cuenta';
 const list=node('section');
 function render(){
   clearInterval(interval);list.replaceChildren();
   const rows=[];
   for(const item of items.filter(x=>(x.name+' '+x.login.username).toLowerCase().includes(search.value.toLowerCase())).slice(0,30)){
     const box=node('article',node('strong',item.name),node('small',item.login.username||''));box.className='group account';
     if(item.login.totp){
       const code=node('code'),left=node('small');box.append(code,left);
       rows.push(async()=>{const t=await totp(item.login.totp);code.textContent=t?.code||'No disponible';left.textContent=t?t.remaining+' s':'';});
     }
     if(item.login.password){
       const value=node('output');
       box.append(value,button('Ver contraseña durante 10 s',()=>{
         value.textContent=item.login.password;setTimeout(()=>value.textContent='',10000);
       }));
     }
     list.append(box);
   }
   if(!list.childElementCount)list.append(node('p','Sin cuentas para mostrar.'));
   const update=()=>rows.forEach(fn=>fn().catch(()=>{}));update();interval=setInterval(update,1000);
 }
 search.oninput=render;
 show(node('h2','Tus cuentas'),node('p','Solo lectura · hasta 30 resultados. La sesión se cierra tras dos minutos sin actividad.'),button('Cerrar sesión',close),...(items.length!==logins.length?[node('p','Las cuentas que requieren otra confirmación solo se muestran en la extensión.')]:[]),search,list);
 render();
 if(focused)search.focus();
}
const google=(fn,text='Continuar con Google')=>{
 const b=button('',fn),logo=node('img');
 logo.src='google.svg';logo.alt='';logo.width=logo.height=20;
 b.className='btn google';b.append(logo,text);
 return b;
};
function ready(){
 return auth ||= initializeAuth(initializeApp({projectId:config.projectId,authDomain:config.projectId+'.firebaseapp.com',appId:config.appId,apiKey:config.apiKey}),{persistence:inMemoryPersistence,popupRedirectResolver:browserPopupRedirectResolver});
}
function withGoogle(){
 ready();
 const provider=new GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 return [auth,provider];
}
async function login(){
 const result=await signInWithPopup(...withGoogle());
 if(closed){await signOut(auth);return;}
 if(!result.user.emailVerified)throw Error();
 openSession(result.user);
}
// With an email. What travels is worked out from the master password, never the password itself.
const field=(type,label,auto)=>{const n=node('input');n.className='input';n.type=type;n.placeholder=label;n.setAttribute('aria-label',label);n.autocomplete=auto;return n;};
const say=text=>Object.assign(Error(),{say:text});
const enter=(go,...inputs)=>inputs.forEach(n=>n.addEventListener('keydown',e=>{if(e.key==='Enter')go.click();}));
function mail(){
 const who=field('email','Correo','username'),pw=field('password','Contraseña maestra','current-password');
 const go=button('Entrar',async()=>{
   const password=pw.value;pw.value='';
   let user;
   try{({user}=await signInWithEmailAndPassword(ready(),who.value.trim(),await accountSecret(who.value,password)));}
   catch(e){throw say(e.code==='auth/network-request-failed'?'Sin conexión. Vuelve a intentarlo.':'El correo o la contraseña no coinciden.');}
   if(closed||!user.emailVerified){await signOut(auth);throw say('Antes confirma tu correo con el enlace que te enviamos.');}
   openSession(user,password);
 },true);
 enter(go,who,pw);
 show(node('h2','Entra con tu correo'),who,pw,go,button('Volver',home));
 who.focus();
}
const home=()=>show(node('h2','Accede a tu copia'),node('p','Usa un equipo de confianza. La copia se abre aquí con tu contraseña maestra o tu código de recuperación.'),google(login),button('Continuar con mi correo',mail));
// The window the extension opens. It goes straight to Google and closes on its own when it comes back.
async function link(){
 const nonce=/^[\da-f-]{36}$/.test(location.hash.slice(1)) ? location.hash.slice(1) : sessionStorage.nonce;
 if(!nonce){location.replace('https://'+config.projectId+'.web.app/');return;}
 if(!globalThis.chrome?.runtime?.sendMessage){show(node('p','Abre esta ventana desde la extensión de Clavero.'));return;}
 const go=()=>{sessionStorage.nonce=nonce;show(node('p','Abriendo Google…'));return signInWithRedirect(...withGoogle());};
 const again=(title,text)=>show(node('h2',title),node('p',text),google(go,'Elegir una cuenta'));
 const back=sessionStorage.nonce===nonce;
 if(!back)return go();
 show(node('p','Terminando…'));
 const result=await getRedirectResult(withGoogle()[0]);
 if(!result)return again('Elige tu cuenta','No se terminó de entrar con Google.');
 const idToken=GoogleAuthProvider.credentialFromResult(result)?.idToken;
 await signOut(auth);
 const answer=idToken && result.user.emailVerified && await chrome.runtime.sendMessage(HUSH_EXTENSION_ID,{type:'link',state:nonce,idToken});
 if(!answer?.ok)return again('No se pudo vincular','Si ya tenías una copia, entra con la misma cuenta.');
 sessionStorage.clear();
 show(node('h2','Cuenta vinculada'),node('p','Sigue en Clavero.'));
}
// password: the one just typed for an account with an email, which usually opens the copy too.
function openSession(user,password){
 const db=remote(config.projectId,user);
 const current=session={head:null,key:null};
 const active=()=>session===current && !closed;
 timeoutReset();
 const byMail=password!==undefined;
 async function changeAccount(){
   if(!active())return;
   release();
   if(byMail){await signOut(auth);if(!closed)home();return;}
   show(node('h2','Elige otra cuenta'),google(login));
   await signOut(auth);
   if(!closed)await login();
 }
 function empty(){
   show(node('h2','Aún no hay copia'),node('p',user.email),
     node('p','En la extensión de Clavero, entra con esta misma cuenta. Cuando la copia esté lista, vuelve aquí.'),
     button('Buscar de nuevo',refresh,true),button('Usar otra cuenta',changeAccount),button('Cerrar sesión',close));
 }
 function unlock(recovery){
   const pw=node('input');pw.className='input';pw.type='password';pw.autocomplete='off';
   pw.placeholder=recovery?'Código de recuperación':'Contraseña maestra';
   show(node('h2','Abrir la copia'),node('p',user.email),pw,button('Abrir en este dispositivo',async()=>{
     const head=current.head,secret=pw.value;pw.value='';
     const key=recovery?await unwrap(head,secret):await deriveKey(secret,unb64(head.salt));
     try{
       const data=await openBackup(user.uid,head,await db.parts(head),key);
       if(!active() || current.head!==head || document.hidden)throw Error();
       current.key=key;
       read(data.vault);
     }finally{if(current.key!==key)key.fill(0);}
   },true),button(recovery?'Usar contraseña':'Usar código de recuperación',()=>unlock(!recovery)),button('Cerrar sesión',close));
 }
 let tail=Promise.resolve();
 function refresh(){
   const next=tail.then(async()=>{
     if(!active())return;
     const head=await db.head();
     if(!active())return;
     const old=current.head;
     if(!head && !old){empty();return;}
     try{checkRevision(old,head);}catch{close();return;}
     if(old?.time===head.time){error.textContent='';return;}
     if(old && head.salt!==old.salt){close();return;}
     if(!current.key){
       current.head=head;
       if(old)return;
       const first=password;password=null;
       const key=first&&await deriveKey(first,unb64(head.salt)),data=key&&await openBackup(user.uid,head,await db.parts(head),key).catch(()=>null);
       if(!active())return;
       if(!data||document.hidden){unlock(false);return;}
       current.key=key;read(data.vault);
       return;
     }
     const data=await openBackup(user.uid,head,await db.parts(head),current.key);
     if(!active())return;
     current.head=head;
     read(data.vault);
   });
   tail=next.catch(()=>{});
   return next;
 }
 const issue=()=>{if(active())error.textContent='No se pudo actualizar la copia. Comprueba tu conexión o vuelve a entrar.';};
 show(node('h2','Buscando tu copia…'),node('p',user.email),button('Buscar de nuevo',refresh),button('Cerrar sesión',close));
 refresh().catch(issue);
 current.stop=listen(getFirestore(auth.app),user.uid,event=>{
   if(!active())return;
   if(event.error){if(event.fatal)close();else issue();return;}
   if(event.rev===current.head?.rev && event.iv===current.head?.iv && !error.textContent)return;
   refresh().catch(issue);
 });
}
document.addEventListener('visibilitychange',()=>{if(document.hidden && session?.key)close();});
for(const ev of ['keydown','pointerdown']) document.addEventListener(ev,()=>{if(timeout&&!closed)timeoutReset();});
if(!door)window.addEventListener('pagehide',close);
if (!config.projectId) show(node('p','Copia en la nube desactivada en esta versión de prueba.'));
else if(door) link().catch(()=>show(node('h2','No se pudo entrar'),node('p','Comprueba tu conexión e inténtalo de nuevo.'),google(async()=>{sessionStorage.clear();location.reload();},'Probar otra vez')));
else home();
