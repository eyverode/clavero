// Read individual Google Authenticator transfer QR frames. No network or disk.
import {unb64} from './crypto.js';
import {parseOtp} from './totp.js';
const fail=()=>{throw Error('invalid_batch');};
const utf8=new TextDecoder('utf-8',{fatal:true});
function fields(bytes) {
  let i=0;
  const number=()=>{
    let n=0n;
    for(let shift=0n;shift<70n && i<bytes.length;shift+=7n) {
      const x=bytes[i++];
      n|=BigInt(x&127)<<shift;
      if(x<128) return n;
    }
    fail();
  };
  const result=[];
  while(i<bytes.length) {
    const tag=Number(number()), id=Math.floor(tag/8);
    if(!id || tag>0xffffffff) fail();
    const wire=tag%8;
    if(wire===0) result.push([id,number()]);
    else if(wire===2) {
      const len=Number(number());
      if(i+len>bytes.length)fail();
      result.push([id,bytes.subarray(i,i+len)]);i+=len;
    } else fail();
  }
  return result;
}
function base32(bytes) {
  let s='',bits=0,n=0;
  const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  for(const b of bytes) {
    n=(n<<8)|b;bits+=8;
    while(bits>=5) {bits-=5;s+=abc[(n>>>bits)&31];}
  }
  return bits?s+abc[(n<<(5-bits))&31]:s;
}
function entry(data){
  const f=Object.fromEntries(fields(data));
  if(!(f[1] instanceof Uint8Array) || f[1].length<10 || f[1].length>512 || f[6]!==2n) return null;
  const algo=['SHA1','SHA1','SHA256','SHA512'][Number(f[4]??0)];
  const digits=[6,6,8][Number(f[5]??0)];
  if(!algo || !digits) return null;
  const name=utf8.decode(f[2]||new Uint8Array()).trim(), issuer=utf8.decode(f[3]||new Uint8Array()).trim();
  if(!name && !issuer) return null;
  const q=new URLSearchParams({secret:base32(f[1]),algorithm:algo,digits:String(digits),issuer});
  const uri='otpauth://totp/'+encodeURIComponent(name)+'?'+q;
  return parseOtp(uri,true)?uri:null;
}
export function readFrame(raw) {
  if(raw.length>16384)fail();
  const url=new URL(raw);
  if(url.protocol!=='otpauth-migration:' || url.host!=='offline' || url.searchParams.getAll('data').length!==1)fail();
  const f=fields(unb64(url.searchParams.get('data').replace(/ /g,'+')));
  const meta=Object.fromEntries(f.filter(([k])=>k!==1));
  const size=Number(meta[3]??1), index=Number(meta[4]??0);
  if((meta[2]??1n)!==1n || !Number.isInteger(size) || size<1 || size>64 || !Number.isInteger(index) || index<0 || index>=size || (size>1 && meta[5]===undefined))fail();
  const items=f.filter(([k])=>k===1).map(([,b])=>entry(b));
  if (!items.length || items.length>100) fail();
  return {id:String(meta[5]??0),size,index,items};
}
export function collect(frames,raw) {
  const f=readFrame(raw);
  const first=frames.values().next().value;
  if(first && (first.id!==f.id || first.size!==f.size))fail();
  if(frames.has(f.index) && JSON.stringify(frames.get(f.index))!==JSON.stringify(f))fail();
  frames.set(f.index,f);
  if(frames.size!==f.size)return {received:frames.size,total:f.size};
  return {items:Array.from({length:f.size},(_,i)=>frames.get(i).items).flat()};
}
