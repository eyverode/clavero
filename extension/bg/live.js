// The offscreen document owns the listener so Chrome can suspend its MV3 background
// worker between changes. No polling, keepalive messages or persistent Firestore cache.
let active;
export function watch(uid) {
  if ((active?.uid || null)===uid) return;
  active?.worker.terminate();
  active=null;
  if (!uid) return;
  const worker=new Worker(chrome.runtime.getURL('vendor/watch.js'),{type:'module'});
  active={worker,uid};
  const report=event=>{
    if(active?.worker!==worker)return;
    if(event.fatal) watch(null);
    chrome.runtime.sendMessage({target:'hush-watch',uid,event}).catch(()=>{});
  };
  worker.onmessage=e=>report(e.data);
  worker.onerror=()=>report({error:'offline',fatal:true});
  worker.postMessage({uid});
}
