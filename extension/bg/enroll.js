import {parseOtp,totp} from '../lib/totp.js';
import {b64} from '../lib/crypto.js';
import {upsertItem, removeItem} from '../lib/vault.js';
import {parseUri} from '../lib/match.js';

const fail=(why='forbidden')=>{throw Error(why);};
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const normalize=s=>String(s||'').trim().toLowerCase();

export function enrollment({current,unlocked,topSecure,isBlocked,getSettings,offscreen,logins,mutate,checkReprompt,touch,block}) {
  const pending=new Map();
  function remember(record,ms) {
    const key=crypto.randomUUID();
    pending.set(key,{...record,until:Date.now()+ms});
    setTimeout(()=>pending.delete(key),ms);
    return key;
  }
  const clear=()=>pending.clear();
  function forget(tabId){
    for(const [key,v] of pending) if(v.tab.id===tabId)pending.delete(key);
  }
  chrome.tabs.onRemoved.addListener(forget);
  chrome.tabs.onUpdated.addListener((id,change)=>{if(change.url || change.status==='loading')forget(id);});
  async function check(ctx,focused=false) {
    const {tab,page}=ctx;
    const now=await chrome.tabs.get(tab.id), settings=await getSettings();
    if(!settings.offerCodes || !topSecure(ctx) || !now.active || now.url!==page.href ||
       isBlocked(settings,now.url) || (focused && !(await chrome.windows.get(now.windowId)).focused)) fail();
    return settings;
  }
  const same=(a,b)=>a.tab.id===b.tab.id && a.documentId===b.documentId && a.page.href===b.page.href;
  function lookup(token,type) {
    const r=pending.get(token);
    if (!r || r.type!==type || r.until<Date.now()) fail('expired');
    return r;
  }
  async function finish(ctx,secret,old,password) {
    await check(ctx);
    const m=await unlocked();
    if (old) await checkReprompt(old,password);
    await check(ctx);
    const o=parseOtp(secret,true), account=o.account || '';
    const host=ctx.page.hostname.replace(/^www\./,'');
    const entry=old || {type:1,name:host,login:{username:account,uris:[{uri:ctx.page.origin,match:1}]}};
    await touch();
    const item=await mutate(v=>{
      if(old && !v.items.includes(old))fail('stale');
      if(!old && m.vault.items!==ctx.items)fail('stale');
      for(const i of v.items) {
        const parsed=i.login?.totp && !i.deletedDate && parseOtp(i.login.totp);
        if(parsed && b64(parsed.key)===b64(o.key)) fail('duplicate_otp');
      }
      return upsertItem(v,{...entry,login:{...entry.login,totp:secret}});
    });
    const undo=remember({tab:ctx.tab,page:ctx.page,documentId:ctx.documentId,type:'undo',id:item.id,rev:item.revisionDate,previous:old?.login?.totp||null,created:!old},60000);
    // Saving has committed. Losing focus may cancel filling, never undo the save.
    const notify=payload=>chrome.tabs.sendMessage(ctx.tab.id,
      {type:'cs.codeSaved',url:ctx.page.href,undo,...payload},{documentId:ctx.documentId});
    try {
      let t=await totp(secret);
      if(t.remaining<=3 && t.period>3){
        await wait(t.remaining*1000-Date.now()%1000+30);
        t=await totp(secret);
      }
      if(!(await current())?.vault.items.includes(item)){
        // A lock or remote update after saving invalidates this fill, not the save.
        await chrome.tabs.sendMessage(ctx.tab.id,{type:'cs.codeReceipt',url:ctx.page.href},
          {documentId:ctx.documentId}).catch(()=>{});
        return;
      }
      await check(ctx);
      await notify({username:item.login.username,code:t.code});
    } catch {
      // Send a receipt only to this document, with neither account nor code.
      if(pending.has(undo))await notify({}).catch(()=>{});
    }
  }
  return {
    clear,
    page:{
      async 'page.codeNever'(_,ctx){
        await check(ctx,true);
        await block(ctx.page.hostname);
        forget(ctx.tab.id);
        return {};
      },
      async 'page.codeRead'({rects,link},ctx){
        const settings=await check(ctx,true),m=await unlocked();
        forget(ctx.tab.id);
        let secret=link;
        if (!link) {
          if(!Array.isArray(rects) || !rects.length || rects.length>4)fail();
          for(const rect of rects) if (!rect || !['x','y','w','h','vw','vh'].every(k=>Number.isFinite(rect[k]) && rect[k]>=0) ||
              Math.min(rect.w,rect.h)<80 || Math.max(rect.w,rect.h)>740 || Math.abs(rect.w-rect.h)>rect.w*.2 ||
              rect.x+rect.w>rect.vw+1 || rect.y+rect.h>rect.vh+1)fail();
          const image=await chrome.tabs.captureVisibleTab(ctx.tab.windowId,{format:'png'});
          await check(ctx,true);
          const result=await offscreen({scan:{image,rects}});
          secret=result?.code;
        }
        const otp=parseOtp(secret,true);
        if(!otp || !/^otpauth:\/\/totp\//i.test(secret) || otp.key.length<10)fail('invalid_otp');
        await check(ctx,true);
        if(await unlocked()!==m)fail('stale');
        // Group host-specific entries for enrollment only. Never broaden their fill rule.
        const domain=parseUri(ctx.page.href).domain;
        const candidates=m.vault.items.filter(i=>i.type===1 && !i.deletedDate && !i.archivedDate &&
          i.login?.uris?.some(u=>(u.match??settings.defaultMatch)===1 && parseUri(u.uri)?.domain===domain));
        const direct=await logins(m.vault,ctx.page.href,settings);
        const matches=[...new Set([...direct,...candidates])].filter(i=>i.login.uris.some(u=>
          u.match!==5 && parseUri(u.uri)?.domain===domain));
        const exact=matches.filter(i=>otp.account && normalize(i.login.username)===normalize(otp.account));
        const sameHost=i=>i.login.uris.some(u=>u.match!==5 && parseUri(u.uri)?.host===ctx.page.host);
        const old=exact.length===1?exact[0]:matches.length===1 && sameHost(matches[0])?matches[0]:null;
        const context={tab:{id:ctx.tab.id,url:ctx.tab.url},page:ctx.page,documentId:ctx.documentId,frameId:0,items:m.vault.items};
        const mismatch=old && otp.account && old.login.username && normalize(old.login.username)!==normalize(otp.account);
        if((matches.length && !old) || old?.reprompt || old?.login.totp || mismatch || otp.mismatch) {
          const token=remember({...context,type:'confirm',secret,choices:matches,selected:old?.id},300000);
          await chrome.windows.create({url:chrome.runtime.getURL('popup/confirm.html#'+token),type:'popup',width:430,height:500});
          return {confirm:true};
        }
        await finish(context,secret,old);
        return {};
      },
      async 'page.codeUndo'({undo},ctx) {
        const rec=lookup(undo,'undo');
        if(!same(ctx,rec))fail();
        await check(ctx,true);
        await unlocked();
        pending.delete(undo);
        await mutate(v=>{
          const item=v.items.find(i=>i.id===rec.id);
          if(!item || item.revisionDate!==rec.rev)fail('stale');
          if(rec.created)removeItem(v,item.id,true);
          else upsertItem(v,{...item,login:{...item.login,totp:rec.previous}});
        });
        return {};
      }
    },
    ui:{
      async codeOptions({token}){
        await unlocked();
        const rec=lookup(token,'confirm');
        await check(rec);
        const otp=parseOtp(rec.secret,true);
        return {host:rec.page.host,issuer:otp.issuer,account:otp.account,selected:rec.selected,
          choices:rec.choices.map(i=>({id:i.id,name:i.name,user:i.login.username,replace:!!i.login.totp,reprompt:i.reprompt===1}))};
      },
      async codeAccept({token,id,password,replace}){
        const rec=lookup(token,'confirm');
        const item=id?rec.choices.find(x=>x.id===id):null;
        if(id && !item || item?.login.totp && !replace)fail();
        pending.delete(token);
        await finish(rec,rec.secret,item,password);
        return {};
      }
    }
  };
}
