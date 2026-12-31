import {send,h,icon,avatar,copy,toast} from '../ui/ui.js';
const divide = code => code.length===5 ? -1 : Math.ceil(code.length/2);
function ring(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 44 44');
 for(const cls of ['rail','left']){
   const c=document.createElementNS(svg.namespaceURI,'circle');
   for(const [k,v] of Object.entries({class:cls,cx:22,cy:22,r:20.5,pathLength:1,transform:'rotate(-90 22 22)'}))c.setAttribute(k,v);
   svg.append(c);
 }
 return svg;
}
export function codeRow(s,detail,fail){
 const tick=h('span',{class:'tick'},avatar(s,true));
 const shown=h('span',{class:'code','aria-hidden':'true'});
 const row=h('div',{class:'row code-row',tabindex:0,role:'button','aria-label':(s.reprompt?'Confirmar para ver ':'Copiar el código de ')+s.name},
   tick,h('div',null,h('strong',null,s.name),h('small',null,s.username||s.host||'Código temporal')),shown);
 let timer,expires=0;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 async function paint(){
   if(!row.isConnected)return;
   try{
     const t=await send('totp',{id:s.id,next:true});
     if(!row.isConnected)return;
     const left=Math.ceil((t.expires-Date.now())/1000);
     const remaining=Math.max(0,left);
     row.style.setProperty('--period',t.period);
     row.style.setProperty('--elapsed',t.period-remaining);
     if(expires!==t.expires){
       expires=t.expires;
       tick.replaceChildren(tick.firstChild,ring());
       shown.replaceChildren(h('span',{class:'now'},[...t.code].map((n,i)=>[i===divide(t.code)?h('i',{class:'gap'}):null,h('i',null,n)])));
     }
     if(t.next || calm){
       const pos=t.next && divide(t.next);
       const next=t.next?(pos>0?t.next.slice(0,pos)+' '+t.next.slice(pos):t.next):'';
       shown.querySelector('.next')?.remove();
       shown.append(h('span',{class:'next'},(calm?remaining+' s  ':'')+(next?'Luego '+next:'')));
     }
     const until=t.expires-Date.now();
     timer=setTimeout(paint,Math.max(30,calm?Math.min(1000,until):until-(remaining>5?5000:0))+12);
   }catch(e){ shown.textContent='No disponible'; if(e.message==='locked')fail(e); }
 }
 async function activate(){
   try{
     if(s.reprompt)return await detail(s);
     const result=await send('totp',{id:s.id});
     if(result.expires<=Date.now())return paint();
     await copy(result.code,'Código copiado');
     row.classList.add('copied');setTimeout(()=>row.classList.remove('copied'),800);
   }catch(e){fail(e);}
 }
 row.onclick=activate;
 row.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();activate();}};
 if(s.reprompt)shown.append(icon('lock'));
 else queueMicrotask(paint);
 row.stop=()=>clearTimeout(timer);
 return row;
}
