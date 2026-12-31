import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';

// Exercise the read-only client against the same emulator as the extension.
// Replace provider UI and test identity in memory. Nothing is emitted to public/.
export async function checkWeb({browser,uid,email,fake,password,activate,edit}) {
  const source=(await readFile('../app/main.js','utf8')).replace(/import .* from 'firebase\/auth';/,`import {connectFirestoreEmulator} from 'firebase/firestore';
    window.logins=0;window.logouts=0;
    const initializeAuth=app=>{
      connectFirestoreEmulator(getFirestore(app),'127.0.0.1',8184,{mockUserToken:${JSON.stringify(fake)}});
      return {app};
    },signOut=async()=>{window.logouts++;},GoogleAuthProvider=class {setCustomParameters(o){window.promptChoice=o.prompt;}},
    signInWithRedirect=null,getRedirectResult=null,inMemoryPersistence={},browserPopupRedirectResolver={},signInWithPopup=async()=>{
      window.logins++;
      return {user:{...${JSON.stringify({uid,email,emailVerified:true})},getIdToken:async()=>${JSON.stringify(fake)}}};
    };`)
    .replace("import config from '../cloud/config.json';","const config={projectId:'demo-hush'};");
  const result=await build({stdin:{contents:source,resolveDir:process.cwd()+'/../app'},nodePaths:[process.cwd()+'/node_modules'],bundle:true,write:false,format:'esm',platform:'browser'});
  const page=await browser.newPage();
  const errors=[];
  page.setDefaultTimeout(14000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewport({width:390,height:844});
  let checks=0;
  await page.setRequestInterception(true);
  page.on('request',async r=>{
    const u=new URL(r.url());
    if(u.origin==='http://127.0.0.1:8184' && u.pathname.startsWith('/google.firestore.'))return r.continue();
    if(u.origin==='https://firestore.googleapis.com' && u.pathname.startsWith('/v1/projects/demo-hush/')){
      const headers={'Access-Control-Allow-Origin':'http://127.0.0.1:8184','Access-Control-Allow-Headers':'authorization,content-type'};
      if(r.method()==='OPTIONS')return r.respond({status:204,headers});
      assert.equal(r.method(),'GET'); if(!u.pathname.includes('/parts/'))checks++;
      const res=await fetch('http://127.0.0.1:8184'+u.pathname,{headers:{Authorization:r.headers().authorization}});
      return r.respond({status:res.status,contentType:'application/json',headers,body:await res.text()});
    }
    if(u.origin!=='http://127.0.0.1:8184')return r.abort();
    const name=u.pathname==='/'?'index.html':u.pathname.slice(1);
    if(!/^[\w.-]+$/.test(name))return r.abort();
    const type={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',webp:'image/webp',wasm:'application/wasm'}[name.split('.').pop()];
    if(!type)return r.abort();
    const body=name==='main.js'?Buffer.from(result.outputFiles[0].contents):await readFile('public/'+name);
    return r.respond({status:200,contentType:type,body});
  });
  try {
    await page.goto('http://127.0.0.1:8184/');
    await page.click('.google');
    const empty=()=>page.waitForFunction(()=>document.querySelector('h2')?.textContent==='Aún no hay copia');
    await empty();
    assert.ok((await page.$eval('#view',v=>v.textContent)).includes(email));
    assert.ok((await page.$eval('#view',v=>v.textContent)).includes('Continuar con Google'));
    const was=checks;
    await page.click('.primary');
    await page.waitForFunction(()=>!document.querySelector('.primary')?.disabled);
    assert.ok(checks>was);
    assert.equal(await page.evaluate(()=>window.logins),1);
    await page.click('::-p-text(Usar otra cuenta)');
    await page.waitForFunction(()=>window.logins===2);
    await empty();
    assert.deepEqual(await page.evaluate(()=>[window.logouts,window.promptChoice]),[1,'select_account']);
    console.log('Web OK: empty account, retry without login, change account.');
    await activate();
    await page.waitForSelector('input[type=password]');
    await page.type('input[type=password]',password);
    await page.click('.primary');
    await page.waitForFunction(()=>document.querySelector('code')?.textContent.length===6);
    assert.equal(await page.$$eval('article',rows=>rows.length),1);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.click('article button');
    assert.equal(await page.$eval('output',o=>o.textContent),'Ficticia');
    await edit();
    await page.waitForFunction(()=>document.querySelector('article strong')?.textContent==='Actualizada en la web');
    assert.equal(await page.$eval('output',o=>o.textContent),'');
    await page.click('section#view > button');
    assert.equal(await page.$('article'),null);
    assert.deepEqual(errors,[]);
    console.log('Mobile web OK: live creation and edit, encrypted read, local unlock, password reveal, code, logout.');
  } catch(e){console.error(errors,await page.$eval('#error',el=>el.textContent));throw e;}
  finally {await page.close();}
}
