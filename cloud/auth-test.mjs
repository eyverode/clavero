// Optional integration path for the official Firebase Authentication emulator.
// Production Auth SDK and Google credential handling, synthetic identity only.
import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const sub=randomUUID();
const email=sub+'@example.invalid';
// For the tests that replace vendor/identity.js: the part of the email, which they do not use.
export const NO_MAIL=['enterMail','askMail','askReset','changeSecret','checkMail'].map(n=>'export const '+n+'=async()=>{throw Error("disabled");};').join('');
export async function useAuthEmulator(ext){
  const manifest=join(ext,'manifest.json');
  const m=JSON.parse(await readFile(manifest,'utf8'));
  m.externally_connectable.matches=['https://demo-hush.firebaseapp.com/*'];
  m.content_security_policy.extension_pages=m.content_security_policy.extension_pages.replace(/connect-src [^;]+;/,"connect-src 'self' http://127.0.0.1:8184 http://127.0.0.1:9197;");
  await writeFile(manifest,JSON.stringify(m));
  const patch={
    name:'emulators-only',
    setup(b){
      b.onLoad({filter:/src[\\/]identity\.js$/}, async ({path})=>{
        const contents=(await readFile(path,'utf8'))
          .replace("import config from '../config.json';","import {connectAuthEmulator} from 'firebase/auth/web-extension'; const config={apiKey:'demo',projectId:'demo-hush',appId:'demo'};")
          .replace('export async function signIn', "connectAuthEmulator(auth(),'http://127.0.0.1:9197',{disableWarnings:true}); export async function signIn");
        return {contents,resolveDir:resolve('src')};
      });
      b.onLoad({filter:/src[\\/]watch\.js$/}, async ({path})=>{
        const contents="import {connectFirestoreEmulator} from 'firebase/firestore';\n"+(await readFile(path,'utf8'))
          .replace('    listen(getFirestore', "    connectFirestoreEmulator(getFirestore(getApp()),'127.0.0.1',8184);\n    listen(getFirestore");
        return {contents,resolveDir:resolve('src')};
      });
    }
  };
  await build({entryPoints:['src/watch.js','src/identity.js'],plugins:[patch],outdir:join(ext,'vendor'),bundle:true,platform:'browser',format:'esm'});
}
// Plays the page of Google in the window the extension opened.
export const gone=e=>{if(!/closed|detached/i.test(e.message))throw e;return {ok:true};};
export async function answerGoogle(browser,page,claims={sub,email}){
  const nonce=await page.evaluate(async()=>{for(;;){const {linkRequest:r}=await chrome.storage.session.get('linkRequest');if(r)return r.nonce;await new Promise(r=>setTimeout(r,30));}});
  let popup;while(!(popup=(await browser.pages()).find(p=>p.url().includes(nonce)||p.url().startsWith('chrome-error:'))))await new Promise(r=>setTimeout(r,30));
  await popup.setRequestInterception(true);
  popup.on('request',r=>r.respond({contentType:'text/html',body:'<!doctype html><title>Local identity test</title>'}));
  await popup.goto('about:blank');await popup.goto('https://demo-hush.firebaseapp.com/#'+nonce);
  const closed=new Promise(r=>popup.once('close',r));
  const result=await popup.evaluate(({id,claims})=>chrome.runtime.sendMessage(id,{
    type:'link',state:location.hash.slice(1),idToken:JSON.stringify({...claims,email_verified:true})
  }),{id:new URL(page.url()).host,claims}).catch(gone); // the window may close before its answer gets here
  assert.equal(result?.ok,true,'Emulated Google identity was not linked');
  await closed;
}
export async function useEmulatedGoogle(browser,page,send){
  await send('cloudLink');
  await answerGoogle(browser,page);
  const user=await page.evaluate(async()=>(await chrome.storage.local.get('linked')).linked);
  assert.equal(user.email,email);
  console.log('Auth emulator OK: Google credential, extension callback and verified account.');
  return user;
}
