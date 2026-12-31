import test from 'node:test';
import assert from 'node:assert/strict';
import {readFrame,collect} from '../extension/lib/migration.js';
import {totp,parseOtp} from '../extension/lib/totp.js';

function sample(index,group=3,type=2){
 const msg=(field,s)=>[field*8+2,s.length,...s];
 const item=[...msg(1,Buffer.from('12345678901234567890')),...msg(2,Buffer.from('Demo:ana@example.invalid')),...msg(3,Buffer.from('Demo')),32,1,40,2,48,type];
 const data=Buffer.from([...msg(1,item),16,1,24,2,32,index,40,group]).toString('base64');
 return 'otpauth-migration://offline?data='+encodeURIComponent(data);
}
test('migration preserves issuer, digits and expected RFC code',async()=>{
 const {items}=readFrame(sample(0));
 assert.equal(parseOtp(items[0]).issuer,'Demo');
 assert.equal(parseOtp(items[0]).account,'ana@example.invalid');
 assert.equal((await totp(items[0],59000)).code,'94287082');
});
test('out of order frames, repeats, mixed group and unsupported counters',()=>{
 const frames=new Map();
 for(let i=0;i<2;i++)assert.deepEqual(collect(frames,sample(1)),{received:1,total:2});
 assert.throws(()=>collect(frames,sample(0,4)));
 assert.throws(()=>collect(frames,sample(2)));
 const {items}=collect(frames,sample(0,3,1));
 assert.equal(items.length,2);
 assert.equal(items[0],null);
 assert.ok(items[1]);
});
test('malformed transfers do not import anything',()=>{
 for(const data of ['','AQ==','CoCAgIA=','CgMKAQ==','AA=='])assert.throws(()=>readFrame('otpauth-migration://offline?data='+data));
});
