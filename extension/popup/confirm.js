import {h,send,select,promptPassword} from '../ui/ui.js';
const token=location.hash.slice(1);
const view=document.querySelector('#view');
const error=document.querySelector('#error');
function fail(e){
  error.textContent=e.message==='reprompt'?'Contraseña incorrecta. Vuelve a leer el código.':e.message==='duplicate_otp'?'La clave ya está en Clavero.':'Vuelve a leer el código desde la página.';
}
chrome.runtime.onMessage.addListener(m=>{if(m.type==='hush.locked')window.close();});
send('codeOptions',{token}).then(r=>{
  const text=h('p',{class:'muted'});
  const save=h('button',{class:'btn primary',type:'button'});
  const choice=id=>r.choices.find(i=>i.id===id);
  const draw=id=>{
    const item=choice(id);
    text.textContent=item?.replace?'Esta cuenta ya tiene un código. El anterior dejará de estar en Clavero.':'Comprueba el sitio y la cuenta antes de guardar.';
    save.textContent=item?.replace?'Cambiar código':'Guardar código';
  };
  const picker=select({value:r.selected||'',options:[{value:'',label:'Nueva cuenta'},...r.choices.map(i=>({value:i.id,label:[i.name,i.user].filter(Boolean).join(' · ')}))],onChange:draw});
  draw(picker.value);
  save.onclick=async()=>{
    const item=choice(picker.value);
    let password;
    if(item?.reprompt){password=await promptPassword({title:'Confirma tu identidad'});if(password===null)return;}
    save.disabled=true;
    try{await send('codeAccept',{token,id:item?.id,password,replace:item?.replace});window.close();}
    catch(e){fail(e);}
  };
  view.append(h('h1',null,r.host),h('p',null,[r.issuer,r.account].filter(Boolean).join(' · ')),picker,text,save,h('button',{class:'btn',on:{click:()=>window.close()}},'Ahora no'));
}).catch(fail);
