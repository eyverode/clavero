// Browser-level callback test. The token and the provider are fakes. DNS is disabled.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdtemp,cp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gone,NO_MAIL} from './auth-test.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const config=JSON.parse(await readFile('config.json'));
const temp=await mkdtemp(join(tmpdir(),'hush-link-')),ext=join(temp,'ext');
await cp('../extension',ext,{recursive:true});
await writeFile(join(ext,'vendor/identity.js'),"export const projectId="+JSON.stringify(config.projectId)+",driveClient='',signOut=async()=>{},removeUser=async()=>{},signIn=async token=>token==='dummy'?{uid:'test',email:'ana@example.invalid',emailVerified:true}:null,account=async()=>null;"+NO_MAIL);
const browser=await puppeteer.launch({executablePath:process.env.CHROME,pipe:true,headless:true,enableExtensions:[ext],userDataDir:join(temp,'profile'),args:['--disable-background-networking','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND']});
try{
 const t=await browser.waitForTarget(t=>t.type()==='service_worker'&&t.url().endsWith('bg/worker.js'),{timeout:7000});
 const id=new URL(t.url()).host;
 const app=await browser.newPage();
 await app.goto(new URL('/popup/popup.html',t.url()).href);
 assert.ok((await app.evaluate(()=>chrome.runtime.sendMessage({type:'cloudLink'}))).ok);
 const pending=await app.evaluate(async()=>(await chrome.storage.session.get('linkRequest')).linkRequest);
 assert.equal(await app.evaluate(async id=>(await chrome.windows.get((await chrome.tabs.get(id)).windowId)).type,pending.tab),'popup');
 const next=(await browser.pages()).find(p=>p!==app && p.url()!=='about:blank');
 assert.ok(next);
 const link='https://'+config.projectId+'.firebaseapp.com/#'+pending.nonce;
 async function local(page){
   await page.setRequestInterception(true);
   page.on('request',r=>r.respond({contentType:'text/html',body:'<!DOCTYPE html><title>Local link test</title>'}));
   await page.goto(link);
 }
 await local(next);
 const impostor=await browser.newPage();
 await local(impostor);
 const invoke=(page,state)=>page.evaluate(async(id,state)=>chrome.runtime.sendMessage(id,{type:'link',state,idToken:'dummy'}),id,state);
 assert.equal((await invoke(impostor,pending.nonce)).ok,false);
 assert.equal((await invoke(next,'wrong')).ok,false);
 // A refused account leaves the window usable.
 assert.equal((await next.evaluate(async(id,state)=>chrome.runtime.sendMessage(id,{type:'link',state,idToken:'other'}),id,pending.nonce)).ok,false);
 assert.equal((await invoke(next,pending.nonce).catch(gone)).ok,true);
 await new Promise(r=>next.isClosed()?r():next.once('close',r));
 assert.equal((await invoke(impostor,pending.nonce)).ok,false);
 assert.equal((await app.evaluate(()=>chrome.runtime.sendMessage({type:'cloudInfo'}))).email,'ana@example.invalid');
 console.log('Chrome OAuth callback: correct tab and state accepted once and its window closed; other tab, bad state, wrong account and replay rejected.');
}finally{await browser.close();await rm(temp,{recursive:true,force:true});}
