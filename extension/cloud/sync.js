import { b64, unb64, deriveKey, decryptJSON, encryptJSON, makeEnvelope } from '../lib/crypto.js';
import { strong, accountSecret, wrap, unwrap, recoveryCode, packageBackup, openBackup, checkRevision, reconcile } from '../lib/backup.js';
import { remote } from '../lib/remote.js';
import { drive } from '../lib/drive.js';
import { grant, token, forget } from './google.js';
import { projectId, driveClient, signIn, signOut, account, removeUser, enterMail, askMail, askReset, changeSecret, checkMail } from '../vendor/identity.js';
const fail = code => { throw Error(code); };
const errors = new Set(['locked','bad_password','offline','auth','weak','conflict','gone','rollback','format','integrity','quota','too_large','empty','exists','rekey','challenge','disabled','stale','missing','recent','closed','full','verify','taken','email','other','again']);
const AUTH = {'email-already-in-use':'taken','invalid-email':'email','invalid-credential':'bad_password','wrong-password':'bad_password','user-not-found':'bad_password',
  'too-many-requests':'quota','network-request-failed':'offline','requires-recent-login':'again'};
const safe = e => errors.has(e.message) ? e.message : e.code?.startsWith('auth/') ? AUTH[e.code.slice(5)] || 'auth' : 'offline';
const { local, session } = chrome.storage;
const state = async () => (await local.get('backup')).backup;
const profile = u => ({uid:u.uid,email:u.email});
// New copies go to the Drive of each person. The ones already in Firestore stay there.
const known = place => place === 'drive' ? !!driveClient : !!place && place === projectId;
const origin = 'https://'+projectId+'.web.app';
// Google's page lives on the domain Firebase registers with it, so its window goes straight to the accounts.
const door = 'https://'+projectId+'.firebaseapp.com';
let tail = Promise.resolve(), timer;
const serial = fn => {
  const run = tail.then(fn);
  tail = run.catch(()=>{});
  return run.catch(e=>fail(safe(e)));
};
async function connection() {
  const { linked } = await local.get('linked');
  if (!linked) fail(projectId || driveClient ? 'auth' : 'disabled');
  if (linked.drive) return {u:linked, db:drive(renew=>token(linked.email,renew))};
  if (!projectId) fail('disabled');
  const u = await account();
  if (!u || u.uid !== linked.uid) fail('auth');
  if (!u.emailVerified) fail(linked.mail ? 'verify' : 'auth');
  return {u, db:remote(projectId,u)};
}
function snapshot(u,head,env,conflicts=0) {
  return {backup:{...profile(u), projectId:u.drive?'drive':projectId, head, conflicts, status:'ok'}, backupBase:env};
}
function complete(data, env, key) {
  return {env, key, vault:data, kdf:env.kdf};
}
export function installCloud({ unlocked, verifyPassword, getEnvelope, queue, currentMemory, setMemory, syncSource, offscreen }) {
  let generation=0;
  // Until 1.2.0 the copies lived in another project. They moved with the same uid, revision and iv, but with a new time and a new sign-in.
  serial(async()=>{
    const s=await state();
    if (s?.projectId==='hushorb' && projectId && projectId!=='hushorb') await local.set({backup:{...s,projectId,status:'auth',head:{...s.head,moved:true}}});
  }).catch(()=>{});
  async function watching() {
    const {backup:s,linked}=await local.get(['backup','linked']);
    if(!s || s.paused || s.projectId==='drive' || !known(s.projectId) || s.uid!==linked?.uid ||
       ['auth','gone','rollback','rekey','integrity','format','quota'].includes(s.status))return null;
    return await session.getBytesInUse('key') ? s.uid : null;
  }
  async function stop() {
    generation++;
    clearTimeout(timer);
    await offscreen({watch:null}).catch(()=>{});
  }
  async function follow() {
    if((await state())?.projectId==='drive')return; // nothing to listen to, and stop() would drop a pending save
    const before=generation, uid=await watching();
    if(before!==generation)return;
    if(!uid)return stop();
    try {
      if(!(await offscreen({watch:uid}))?.ok)fail('offline');
    } catch {
      const s=await state();
      if(s?.uid===uid && !s.paused && s.status==='ok')await local.set({backup:{...s,status:'offline'}});
    }
  }
  const notify=({uid,event})=>serial(async()=>{
    if(!uid || uid!==await watching())return;
    const s=await state();
    if(event.error){
      if(s.status==='ok' || s.status==='offline')await local.set({backup:{...s,status:event.error}});
      if(event.fatal)await stop();
      return;
    }
    if(event.rev===s.head.rev && event.iv===s.head.iv && !['offline','stale'].includes(s.status))return;
    // Never trust the notification for a write, deletion or rollback. Check the
    // latest authenticated revision through the same serial path as manual sync.
    await run(false);
  });
  async function apply(previous, next, patch) {
    return queue(async()=>{
      const before = await getEnvelope();
      if (previous ? before?.iv !== previous.iv || !currentMemory() : before) fail('stale');
      await local.set({...patch, vault:next.env,sourceDirty:true});
      setMemory({key:next.key,vault:next.vault,kdf:next.kdf});
      if (!previous) await session.set({key:b64(next.key),lastActive:Date.now()});
      if (previous) syncSource();
      chrome.runtime.sendMessage({type:'hush.changed'}).catch(()=>{});
    });
  }
  async function push(u, db, prior, env, key, recovery, conflicts) {
    const pack = await packageBackup(u.uid,(prior?.rev||0)+1,env,key,recovery);
    let head;
    try { head = await db.write(prior,pack); }
    catch (error) {
      if (error.message==='auth' || error.message==='conflict') {
        const actual=await db.head();
        checkRevision(prior,actual);
        if (actual?.time!==prior?.time) fail('conflict');
      }
      throw error;
    }
    await local.set(snapshot(u,head,env,conflicts));
    return head;
  }
  async function sync(merge=false) {
    const s=await state();
    if (!s || s.paused || !known(s.projectId)) return;
    const m=await unlocked();
    const {u,db}=await connection();
    if (u.uid!==s.uid) fail('auth');
    const env=await getEnvelope();
    if (env.kdf.salt!==s.head.salt) fail('rekey');
    const dirty=env.iv!==s.head.iv;
    // Firestore can evaluate the revision rule before the write precondition.
    // Read metadata first so an offline edit is classified as a conflict, not a login failure.
    const head=await db.head();
    checkRevision(s.head,head);
    if (m!==currentMemory() || (await getEnvelope()).iv!==env.iv) fail('stale');
    if (head.rev!==s.head.rev) {
      if (head.salt!==env.kdf.salt) fail('rekey');

      const other=await openBackup(u.uid,head,await db.parts(head),m.key);
      if (!dirty) return apply(env,complete(other.vault,other.env,m.key),snapshot(u,head,other.env,s.conflicts));
      const base=(await local.get('backupBase')).backupBase;
      if (base?.iv!==s.head.iv) fail('stale');
      const merged=reconcile(await decryptJSON(m.key,base),m.vault,other.vault);
      if (merged.conflicts && !merge) fail('conflict');
      const next=makeEnvelope(m.kdf,unb64(m.kdf.salt),await encryptJSON(m.key,merged.vault,true));
      await apply(env,complete(merged.vault,next,m.key),snapshot(u,head,other.env,s.conflicts+merged.conflicts));
      schedule();
    } else if (dirty) {
      if (!m.vault.items.length && !Object.keys(m.vault.tombstones||{}).length) {
        // A vault that began empty may stay so; one that had accounts never loses them without a trace.
        const {backupBase:base}=await local.get('backupBase');
        if (!base || (await decryptJSON(m.key,base)).items.length) fail('empty');
      }
      await push(u,db,head,env,m.key,head,s.conflicts);
    } else if (s.status!=='ok' || Math.abs(head.drift-s.head.drift)>5) {
      await local.set({backup:{...s,head,status:'ok'}});
    }
  }
  async function run(merge) {
    try {
      try { await sync(merge); }
      catch(e) {
        // A competing commit or changing fragment can race a read. Re-read once.
        if(!['stale','conflict'].includes(e.message))throw e;
        await sync(merge);
      }
    }
    catch(e) {
      const s=await state(), status=safe(e);
      if (s && status!=='locked' && s.status!==status) await local.set({backup:{...s,status}});
      if (merge) throw e;
    } finally {
      if (await state()) await follow();
    }
  }
  function schedule() {
    clearTimeout(timer);
    timer=setTimeout(()=>serial(()=>run(false)).catch(()=>{}),650);
  }
  async function disconnect() {
    await stop();
    await session.remove(['linkRequest','recoveryChallenge']);
    const s=await state();
    if (s) await local.set({backup:{...s,paused:true}});
    const {linked}=await local.get('linked');
    if (linked) await (linked.drive ? forget() : signOut());
    await local.remove(['linked','backupCheck']);
  }
  async function link(idToken) {
    if (typeof idToken!=='string' || idToken.length>12000) fail('auth');
    const u=await signIn(idToken);
    const previous=await state();
    if (!u?.emailVerified || (previous && u.uid!==previous.uid)) { await signOut(); fail('auth'); }
    // `at` makes every sign-in a change, so an open page notices even the same account.
    await local.set({linked:{...profile(u),at:Date.now()}});
    if (previous && !previous.paused) schedule();
  }
  // An account with an email. The vault of this computer, if there is one, has to share its password.
  async function enter({email,password,create}) {
    if (!projectId) fail('disabled');
    email=String(email||'').trim(); password=String(password||'');
    if (create) strong(password);
    const previous=await state(), env=await getEnvelope();
    if (previous && create) fail('other');
    if (env) await unlocked();
    const mine=!env || await verifyPassword(password).then(()=>true,e=>{if(e.message!=='bad_password')throw e;return false;});
    if (!mine && !previous) fail('bad_password');
    const u=await enterMail(email,await accountSecret(email,password),create);
    if (previous && u.uid!==previous.uid) { await signOut(); fail('other'); }
    // stale: the master password changed with the account closed, so the account still has the one before.
    await local.set({linked:{...profile(u),mail:true,pending:!u.emailVerified,stale:!mine,at:Date.now()}});
    if (create) await askMail().catch(()=>{}); // the page has a button to send it again
    if (previous && !previous.paused && u.emailVerified) schedule();
    return {verified:u.emailVerified};
  }
  // After the email of a forgotten password. Firebase's page only takes a password as it is typed, so the person pastes there a random one
  // made by Clavero, and here it gives way to the one worked out from the master password: at once with a vault, or when the copy opens.
  async function enterTemp({email,pass,password}) {
    email=String(email||'').trim();
    const previous=await state(), env=await getEnvelope();
    if (env) { await unlocked(); await verifyPassword(password); }
    const u=await enterMail(email,String(pass||''),false);
    if (previous && u.uid!==previous.uid) { await signOut(); fail('other'); }
    if (env) await changeSecret(await accountSecret(email,password));
    await local.set({linked:{...profile(u),mail:true,pending:!u.emailVerified,stale:!env,at:Date.now()}});
    if (previous && !previous.paused && u.emailVerified) schedule();
  }
  const mailLinked=async()=>{const {linked}=await local.get('linked');return linked?.mail ? linked : null;};
  // Not in the serial line while the window is open: it can take minutes.
  async function linkDrive() {
    const previous=await state();
    const t=await grant(previous?.email).catch(async e=>{
      if (e.message==='closed') await chrome.runtime.sendMessage({type:'hush.linkClosed'}).catch(()=>{});
      else fail(safe(e));
    });
    if (!t) return;
    await serial(async()=>{
      const u=await drive(async()=>t).who();
      if (previous && u.uid!==previous.uid) { await forget(); fail('auth'); }
      await local.set({linked:{...u,drive:true,at:Date.now()}});
      if (previous && !previous.paused) schedule();
    });
  }
  chrome.runtime.onMessageExternal.addListener((msg,sender,reply)=>{
    if (!projectId || sender.origin!==door || sender.frameId!==0 || sender.url?.split('#')[0]!==door+'/' || msg?.type!=='link') return false;
    serial(async()=>{
      const {linkRequest:r}=await session.get('linkRequest');
      if (!r || sender.tab?.id!==r.tab || r.nonce!==msg.state || r.until<Date.now()) fail('auth');
      // A wrong account leaves the request open: the same window can try another one.
      await link(msg.idToken);
      await session.remove('linkRequest');
      return r.tab;
    }).then(tab=>{reply({ok:true});chrome.tabs.remove(tab).catch(()=>{});},()=>reply({ok:false}));
    return true;
  });
  chrome.tabs.onRemoved.addListener(async id=>{
    const {linkRequest:r}=await session.get('linkRequest');
    if (r?.tab!==id) return;
    await session.remove('linkRequest');
    chrome.runtime.sendMessage({type:'hush.linkClosed'}).catch(()=>{});
  });
  const openDoor=()=>serial(async()=>{
    if (!projectId) fail('disabled');
    const nonce=crypto.randomUUID(), width=500, height=680, {linkRequest:old}=await session.get('linkRequest');
    const over=await chrome.windows.getLastFocused().catch(()=>null), {tabs:[tab]}=await chrome.windows.create({
      url:'about:blank',type:'popup',width,height,...(over?.width>=width && over.height>=height &&
        {left:Math.round(over.left+(over.width-width)/2),top:Math.round(over.top+(over.height-height)/2)})});
    await session.set({linkRequest:{nonce,tab:tab.id,until:Date.now()+600000}});
    await chrome.tabs.update(tab.id,{url:door+'/#'+nonce});
    if (old) chrome.tabs.remove(old.tab).catch(()=>{});
  });
  // Deleting an account asks for a fresh sign-in. With an email there is no window to open: the password was just typed.
  async function recent(password) {
    const mail=await mailLinked();
    if (mail && password) await enterMail(mail.email,await accountSecret(mail.email,password));
  }
  const handlers = {
    async cloudInfo() {
      const {linked,backup}=await local.get(['linked','backup']);
      const exists=await local.getBytesInUse('vault')>0;
      if (exists) await unlocked();
      const inDrive=backup ? backup.projectId==='drive' : linked ? !!linked.drive : !!driveClient;
      const info={configured:!!(projectId||driveClient),drive:inDrive,old:!!(projectId&&driveClient)&&!linked?.mail,mail:!!linked?.mail,verify:!!linked?.pending,web:inDrive?null:origin,exists, email:linked?.email,active:!!backup&&!backup.paused,
        status:backup?.status, time:backup?.head.time, drift:backup?.head.drift, conflicts:backup?.conflicts};
      if (info.active && info.status==='ok' && (await getEnvelope()).iv!==backup.head.iv) info.status='saving';
      return info;
    },
    cloudLink:async({old})=>{
      if (await getEnvelope()) await unlocked();
      const s=await state();
      return driveClient && !old && (!s || s.projectId==='drive') ? linkDrive() : openDoor();
    },
    cloudMail:msg=>serial(()=>enter(msg)),
    cloudMailSend:()=>serial(askMail),
    cloudMailTemp:msg=>serial(()=>enterTemp(msg)),
    cloudMailReset:({email})=>serial(()=>askReset(String(email||'').trim())),
    // The person opened the link of the email, here or on the phone.
    cloudMailCheck:()=>serial(async()=>{
      const linked=await mailLinked() || fail('auth');
      if (!linked.pending) return {verified:true};
      const u=await checkMail();
      if (u.uid!==linked.uid) fail('auth');
      if (u.emailVerified) await local.set({linked:{...linked,pending:false}});
      return {verified:u.emailVerified};
    }),
    cloudInspect:()=>serial(async()=>{
      if (await getEnvelope()) await unlocked();
      const {db}=await connection(), head=await db.head(), s=await state();
      if (s) checkRevision(s.head,head);
      return {found:!!head,time:head?.time,resume:!!s};
    }),
    cloudResume:()=>serial(async()=>{
      await unlocked();
      const s=await state(), {u}=await connection();
      if (!s || s.uid!==u.uid || !known(s.projectId)) fail('auth');
      await local.set({backup:{...s,paused:false}});
      await run(false);
    }),
    cloudBegin:({password})=>serial(async()=>{
      await verifyPassword(password);
      strong(password);
      const {u,db}=await connection(), s=await state(), head=await db.head();
      if (s && !(await unlocked()).vault.items.length) fail('empty');
      if (!s && head) fail('exists');
      if (s) {
        checkRevision(s.head,head);
        if (head.time!==s.head.time || u.uid!==s.uid) fail('conflict');
      }
      const mail=await mailLinked();
      if (mail?.stale) {
        await changeSecret(await accountSecret(mail.email,password));
        await local.set({linked:{...mail,stale:false}});
      }
      const groups=recoveryCode(), pick=crypto.getRandomValues(new Uint8Array(2));
      const index=[pick[0]%3,3+pick[1]%3];
      await session.set({recoveryChallenge:{groups,index,uid:u.uid,salt:(await getEnvelope()).kdf.salt,time:head?.time,until:Date.now()+900000}});
      chrome.alarms.create('expireCloudChallenge',{when:Date.now()+901000});
      return {groups,index};
    }),
    cloudConfirm:({answers})=>serial(async()=>{
      const {recoveryChallenge:c}=await session.get('recoveryChallenge');
      const m=await unlocked(), env=await getEnvelope(), {u,db}=await connection();
      if (!c || c.until<Date.now() || c.uid!==u.uid || c.salt!==env.kdf.salt || !c.index.every((n,i)=>c.groups[n]===answers?.[i]?.trim().toUpperCase())) fail('challenge');
      const code=c.groups.join(''), recovery=await wrap(m.key,code);
      if (b64(await unwrap(recovery,code))!==b64(m.key)) fail('integrity');
      const prior=await db.head();
      if (prior?.time!==c.time || m!==currentMemory()) fail('conflict');
      await push(u,db,prior,env,m.key,recovery,0);
      // Kept until here: a lost connection can be retried with the code the person already saved.
      await session.remove('recoveryChallenge');
      await follow();
    }),
    cloudRestore:({password,code,newPassword})=>serial(async()=>{
      if (await getEnvelope()) fail('exists');
      const {u,db}=await connection(), head=await db.head();
      if (!head) fail('missing');
      if (code) strong(newPassword);
      const key=code ? await unwrap(head,code) : await deriveKey(password,unb64(head.salt));
      const {env,vault}=await openBackup(u.uid,head,await db.parts(head),key);
      const mail=await mailLinked();
      if (mail && (code || mail.stale)) { // one password for both, or none
        await changeSecret(await accountSecret(mail.email,code ? newPassword : password));
        await local.set({linked:{...mail,stale:false}});
      }
      if (!code) await apply(null,complete(vault,env,key),snapshot(u,head,env));
      else {
        const salt=crypto.getRandomValues(new Uint8Array(16)), fresh=await deriveKey(newPassword,salt);
        const next=makeEnvelope({},salt,await encryptJSON(fresh,vault,true));
        // Save locally first. If offline during re-keying, the existing cloud copy remains recoverable.
        const patch=snapshot(u,head,env);
        patch.backup.status='rekey';
        await apply(null,complete(vault,next,fresh),patch);
        await push(u,db,head,next,fresh,await wrap(fresh,code),0);
      }
      await follow();
      return {count:vault.items.length};
    }),
    cloudSync:({merge})=>serial(async()=>{await unlocked();await run(!!merge);}),
    cloudPause:()=>serial(disconnect),
    cloudDeleteEmptyAccount:({password})=>serial(async()=>{
      if(await getEnvelope()) await verifyPassword(password);
      const {db}=await connection();
      if(await state() || await db.head()) fail('exists');
      try {await recent(password);await removeUser();} catch {await disconnect(); fail('recent');}
      await disconnect();
    }),
    cloudErase:({password,removeAccount})=>serial(async()=>{
      await verifyPassword(password);
      const {u,db}=await connection(), s=await state();
      if (!s || s.uid!==u.uid) fail('auth');
      const head=await db.head();
      if (head && head.time!==s.head.time) fail('conflict');
      if (head) await db.erase(head);
      await local.remove(['backup','backupBase']);
      if (removeAccount && !u.drive) {
        try {await recent(password);await removeUser();} catch { await disconnect(); fail('recent'); }
      }
      await disconnect();
    })
  };
  // The existing alarm handles recovery from a lost worker or failed upload only.
  // A healthy subscription needs no timed Firestore reads.
  async function tick(){
    const backup=await state();
    if (!backup || backup.paused || !known(backup.projectId)) return;
    const retry=backup.status==='offline' || backup.status==='stale' ||
      (backup.status==='ok' && backup.head.iv!==(await getEnvelope())?.iv);
    if(retry) schedule();
    else if(backup.projectId==='drive') {
      // Drive does not call back: look for changes from other computers every five minutes, only with the vault open.
      const {driveSeen=0}=await session.get('driveSeen');
      if(Date.now()-driveSeen<300000 || !await session.getBytesInUse('key'))return;
      await session.set({driveSeen:Date.now()});
      schedule();
    }
    else if(await watching()) await follow();
  }
  const changeAccount=(email,old,next)=>serial(async()=>{
    try { await enterMail(email,await accountSecret(email,old)); } catch(e) { fail(safe(e)==='bad_password' ? 'auth' : safe(e)); }
    await changeSecret(await accountSecret(email,next));
  });
  return {handlers,schedule,tick,watching,notify,stop,changeAccount,disconnect:()=>serial(disconnect)};
}
