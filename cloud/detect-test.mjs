// Which lone e-mail fields count as the first step of a sign-in. Pages are intercepted: nothing goes online.
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const code=await readFile(new URL('../extension/content/detect.js',import.meta.url),'utf8');
const email='<label>Correo<input type="email" name="email"></label>';
const cases=[
 // [url, title, body, is a sign-in]
 ['https://console.example/auth/branding','Branding – Google Auth Platform',email+'<button>Siguiente</button>',false],
 ['https://console.example/auth/audience','Público – Google Auth Platform','<h1>Agregar usuarios</h1>'+email+'<button>Guardar</button>',false],
 ['https://app.example/access','Acceso al proyecto','<h1>Personas</h1>'+email+'<button>Invitar</button>',false],
 ['https://app.example/login','Example',email+'<button>Siguiente</button>',true],
 ['https://app.example/auth/login','Example',email+'<button>Continue</button>',true],
 ['https://app.example/auth','Example',email+'<button>Continue</button>',true],
 ['https://auth.example/u','Example',email+'<button>Continue</button>',true],
 ['https://app.example/auth/start','Example','<h1>Iniciar sesión</h1>'+email+'<button>Siguiente</button>',true],
 ['https://app.example/auth/step','Example','<input type="email" name="identifier"><button>Next</button>',true],
 ['https://app.example/auth/x','Example',email+'<input type="password"><button>Save</button>',true],
];
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,args:['--no-first-run','--disable-background-networking']});
try{
 const page=await browser.newPage();let html='';
 await page.setRequestInterception(true);
 page.on('request',r=>r.isNavigationRequest()?r.respond({contentType:'text/html; charset=utf-8',body:html}):r.abort());
 const bad=[];
 for(const [url,title,body,want] of cases){
  html='<!doctype html><title>'+title+'</title><form>'+body+'</form>';
  await page.goto(url);await page.evaluate(code);
  const got=await page.evaluate(()=>!!Object.values(globalThis).find(v=>v?.detect&&v?.deepActive).detect().username);
  if(got!==want)bad.push(url+' '+title+': '+got);
 }
 assert.deepEqual(bad,[]);
 console.log('OK '+cases.length+' pages: consoles left alone, sign-ins kept.');
}finally{await browser.close();}
