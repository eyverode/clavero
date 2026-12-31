import {h,icon} from './ui.js';
export function backupNotice(){
  const n=h('button',{class:'btn backup-notice',type:'button',hidden:true,on:{click:()=>chrome.tabs.create({url:chrome.runtime.getURL('cloud/index.html')})}});
  const messages={
    auth:'Vuelve a entrar con Google', conflict:'Hay cambios de otro equipo', rekey:'Revisa la nueva contraseña maestra',
    rollback:'La versión de la nube es anterior', gone:'Se eliminó la copia de la nube',
    too_large:'La copia no cabe', quota:'Se alcanzó el límite de la nube', full:'Tu Google Drive está lleno', integrity:'No se pudo verificar la copia'
  };
  function draw(s){
    const problem=s && !s.paused && !['ok','saving','offline'].includes(s.status);
    const clock=s && !s.paused && Math.abs(s.head?.drift)>=20;
    n.hidden=!problem&&!clock;
    if(!n.hidden)n.replaceChildren(icon('warning'),h('span',null,problem?'Copia en pausa · '+(messages[s.status]||'Revisar la copia'):'Comprueba la hora automática del equipo'),icon('chevron'));
  }
  const changed=(c,area)=>{
    if(!n.isConnected)chrome.storage.onChanged.removeListener(changed);
    else if(area==='local' && c.backup)draw(c.backup.newValue);
  };
  chrome.storage.onChanged.addListener(changed);
  chrome.storage.local.get('backup').then(r=>draw(r.backup));
  return n;
}
