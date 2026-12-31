import assert from 'node:assert/strict';
// A Drive in memory, with the same answers as the real one for the calls that Clavero makes.
export function fakeDrive(){
 const files=[];let clock=Date.parse('2026-12-30T10:00:00Z'),next=1;
 const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{Date:new Date().toUTCString()}});
 const refuse=(status,reason)=>json({error:{errors:[{reason}]}},status);
 const box={files,valid:new Set(['t1']),before:null,async fetch(url,{method='GET',headers={},body}={}){
  const u=new URL(url),id=u.pathname.split('/files/')[1];
  if(!box.valid.has(headers.Authorization?.slice(7)))return refuse(401,'authError');
  const stop=await box.before?.(method,u);if(stop)return refuse(...stop);
  if(u.pathname.endsWith('/about'))return json({user:{permissionId:'77',emailAddress:'ana@example.invalid'}});
  if(method==='POST'){
   const [,meta,text]=body.split('--'+/boundary=(\S+)/.exec(headers['Content-Type'])[1]).map(s=>s.slice(s.indexOf('\r\n\r\n')+4,-2));
   const f={id:'f'+next++,...JSON.parse(meta),text,createdTime:new Date(clock++).toISOString()};
   assert.deepEqual(f.parents,['appDataFolder']);files.push(f);return json({id:f.id,createdTime:f.createdTime});
  }
  if(!id){assert.equal(u.searchParams.get('spaces'),'appDataFolder');return json({files:files.map(({id,name,createdTime})=>({id,name,createdTime}))});}
  const i=files.findIndex(f=>f.id===id);if(i<0)return refuse(404,'notFound');
  if(method==='DELETE'){files.splice(i,1);return new Response(null,{status:204});}
  const r=/bytes=0-(\d+)/.exec(headers.Range||'');return new Response(r?files[i].text.slice(0,+r[1]+1):files[i].text,{status:r?206:200});
 }};
 return box;
}
