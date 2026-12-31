import test from 'node:test';
import assert from 'node:assert/strict';
import {drive} from '../extension/lib/drive.js';
import {fakeDrive} from '../cloud/fake-drive.mjs';
const pack=(rev,mark='x',parts=['AAAA','BBBB'])=>({meta:{v:1,rev,count:parts.length,...Object.fromEntries(['iv','salt','rsalt','riv','rct','siv','sct'].map(k=>[k,k+mark]))},parts});
const open=(box,token=async()=>'t1')=>drive(token,box.fetch);
test('drive: writes, reads back and keeps only the last two revisions',async()=>{
 const box=fakeDrive(),db=open(box);
 assert.equal(await db.head(),null);assert.deepEqual(await db.who(),{uid:'drive:77',email:'ana@example.invalid'});
 let head=null;for(let rev=1;rev<=4;rev++)head=await db.write(head,pack(rev));
 assert.deepEqual(box.files.map(f=>f.name),['clavero-3.json','clavero-4.json']);
 const read=await db.head();assert.equal(read.rev,4);assert.equal(read.time,head.time);assert.deepEqual(await db.parts(read),['AAAA','BBBB']);
 await assert.rejects(db.write(head,pack(9)),/conflict/);
 await db.erase();assert.equal(box.files.length,0);
});
test('drive: of two devices writing the same revision, one wins and the other knows it',async()=>{
 const box=fakeDrive(),a=open(box),b=open(box),first=await a.write(null,pack(1));
 const got=await Promise.allSettled([a.write(first,pack(2,'a')),b.write(first,pack(2,'b'))]);
 assert.deepEqual(got.map(r=>r.status).sort(),['fulfilled','rejected']);assert.equal(got.find(r=>r.reason).reason.message,'conflict');
 const head=await a.head();assert.equal(head.time,got.find(r=>r.value).value.time);assert.equal(box.files.filter(f=>f.name==='clavero-2.json').length,1);
 // A device that was behind takes its file back.
 const later=await a.write(head,pack(3));await assert.rejects(b.write(first,pack(2,'c')),/conflict/);assert.equal((await b.head()).time,later.time);
});
test('drive: one new token after a refusal, and each error by its name',async()=>{
 const box=fakeDrive(),asked=[];box.valid=new Set(['t2']);
 const db=open(box,async renew=>{asked.push(renew);return renew?'t2':'t1';});
 assert.equal(await db.head(),null);assert.deepEqual(asked,[false,true]);
 box.valid.clear();await assert.rejects(db.head(),/auth/);box.valid.add('t1');
 for(const [answer,name] of [[[403,'storageQuotaExceeded'],'full'],[[403,'userRateLimitExceeded'],'quota'],[[429,'x'],'quota'],[[403,'insufficientPermissions'],'auth'],[[500,'backendError'],'offline']]){
  box.before=()=>answer;await assert.rejects(open(box).write(null,pack(1)),new RegExp(name));}
 box.before=null;assert.equal(box.files.length,0);
});
test('drive: ignores foreign files and refuses a damaged one',async()=>{
 const box=fakeDrive(),db=open(box);box.files.push({id:'z',name:'otro.json',text:'{}',createdTime:new Date().toISOString()});
 assert.equal(await db.head(),null);await db.write(null,pack(1));
 const f=box.files.at(-1);f.text='{"v":1';await assert.rejects(db.head(),/format/);
 f.text=JSON.stringify({...pack(1).meta,rev:7})+'\nAAAA';await assert.rejects(db.head(),/format/);
 await db.erase();assert.deepEqual(box.files.map(f=>f.id),['z']);
});
