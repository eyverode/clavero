// Notifications are hints. Only the authenticated read and decryption can replace a vault.
import {doc,onSnapshot} from 'firebase/firestore';
export function listen(db,uid,emit) {
  let online=false;
  return onSnapshot(doc(db,'vaults',uid),{includeMetadataChanges:true},snapshot=>{
    if(snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) {
      if(online) emit({error:'offline'});
      online=false;
      return;
    }
    online=true;
    if(!snapshot.exists()) return emit({missing:true});
    const rev=snapshot.get('rev'), iv=snapshot.get('iv')?.toBase64?.();
    if(!Number.isSafeInteger(rev) || rev<1 || !iv) return emit({error:'format',fatal:true});
    emit({rev,iv});
  },err=>emit({error:['permission-denied','unauthenticated'].includes(err.code)?'auth':
    err.code==='resource-exhausted'?'quota':'offline',fatal:true}));
}
