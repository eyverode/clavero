import { maxParts } from './backup.js';
const numbers = ['v','rev','count'], blobs = ['iv','salt','rsalt','riv','rct','siv','sct'];
const int = n => ({integerValue:String(n)}), bytes = bytesValue => ({bytesValue});
const fail = s => {throw Error(s);};
export function remote(projectId, user, transport=fetch) {
  const root = 'projects/'+projectId+'/databases/(default)/documents';
  const doc = root+'/vaults/'+encodeURIComponent(user.uid);
  const part = n => doc+'/parts/'+n;
  let drift = 0;
  async function request(path, body, missing=false) {
    const token = await user.getIdToken();
    const start = Date.now();
    const r = await transport('https://firestore.googleapis.com/v1/'+path, {
      method:body?'POST':'GET', body:body && JSON.stringify(body), redirect:'error', cache:'no-store',
      signal:AbortSignal.timeout(15000), headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'}
    });
    const date = Date.parse(r.headers.get('Date'));
    if (date) drift = Math.round((date-(start+Date.now())/2)/1000);
    if (r.status === 404 && missing) return null;
    if (!r.ok) {
      const code = (await r.json().catch(()=>null))?.error?.status;
      if (['FAILED_PRECONDITION','ABORTED','ALREADY_EXISTS','NOT_FOUND'].includes(code)) fail('conflict');
      if ([401,403].includes(r.status)) fail('auth');
      if (r.status === 429) fail('quota');
      fail('offline');
    }
    return r.json();
  }
  return {
    async head() {
      const d = await request(doc,undefined,true);
      if (!d) return null;
      const m = {time:d.updateTime, drift};
      for (const k of numbers) m[k]=Number(d.fields[k]?.integerValue);
      for (const k of blobs) m[k]=d.fields[k]?.bytesValue;
      if (m.v !== 1 || !Number.isSafeInteger(m.rev) || m.rev < 1 || !Number.isInteger(m.count) || m.count < 1 || m.count > maxParts || !m.time || blobs.some(k=>!m[k])) fail('format');
      return m;
    },
    async parts(head) {
      return Promise.all(Array.from({length:head.count},async (_,i)=>{
        const d=await request(part(i));
        if (Number(d.fields.rev.integerValue)!==head.rev) fail('conflict');
        return d.fields.ct.bytesValue;
      }));
    },
    async write(previous, {meta,parts}) {
      if (meta.rev!==(previous?.rev||0)+1 || parts.length!==meta.count) fail('conflict');
      const fields = {};
      for (const k of numbers) fields[k]=int(meta[k]);
      for (const k of blobs) fields[k]=bytes(meta[k]);
      const writes=[{update:{name:doc,fields},currentDocument:previous?{updateTime:previous.time}:{exists:false}}];
      parts.forEach((ct,i)=>writes.push({update:{name:part(i),fields:{rev:int(meta.rev),ct:bytes(ct)}}}));
      for(let i=parts.length;i<previous?.count;i++) writes.push({delete:part(i)});
      const r=await request(root+':commit',{writes});
      return {...meta,time:r.writeResults[0].updateTime,drift};
    },
    async erase(previous) {
      const writes = [{delete:doc,currentDocument:{updateTime:previous.time}}];
      for(let i=0;i<maxParts;i++) writes.push({delete:part(i)});
      await request(root+':commit',{writes});
    }
  };
}
