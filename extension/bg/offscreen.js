import {watch} from './live.js';
import { play, has } from '../ui/sound.js';

let audio, file;
// Clears the clipboard only if it still holds the value Clavero copied (compared by SHA-256).
const box = document.getElementById('t');

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
}

async function clearIf(hash) {
  box.value = '';
  box.focus();
  document.execCommand('paste');
  const current = box.value;
  box.value = '';
  if (!current || await sha256(current) !== hash) return;
  const onCopy = e => { e.clipboardData.setData('text/plain', ''); e.preventDefault(); };
  document.addEventListener('copy', onCopy);
  box.value = ' ';
  box.select();
  document.execCommand('copy');
  document.removeEventListener('copy', onCopy);
  box.value = '';
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.target !== 'offscreen' || sender.id !== chrome.runtime.id || sender.tab) return false;
  if (Object.hasOwn(msg,'watch')) {
    watch(msg.watch);
    reply({ok:true});
    return false;
  }
  if (Object.hasOwn(msg, 'file')) { // a worker cannot make the address of a file
    if (file) URL.revokeObjectURL(file);
    file = msg.file && URL.createObjectURL(new Blob([msg.file], { type: 'application/json' }));
    reply({ url: file });
    return false;
  }
  if (msg.scan) { decodeRegion(msg.scan).then(code=>reply({code}),()=>reply({})); return true; }
  if (msg.sound) {
    if (has(msg.sound)) { audio ||= new AudioContext(); audio.resume(); play(audio, msg.sound); }
    reply({ ok: true });
    return false;
  }
  clearIf(msg.hash).then(() => reply({ ok: true }), () => reply({ ok: false }));
  return true;
});

async function decodeRegion({image,rects}) {
  const pixels=Uint8Array.from(atob(image.slice(image.indexOf(',')+1)),c=>c.charCodeAt(0));
  const img=await createImageBitmap(new Blob([pixels],{type:'image/png'}));
  try {
    const {default:jsQR}=await import('../vendor/qr.js');
    for(const {x,y,w,h,vw,vh} of rects) {
      const sx=img.width/vw,sy=img.height/vh;
      if(!Number.isFinite(sx+sy) || Math.abs(sx-sy)>0.08*Math.max(sx,sy))continue;
      const side=Math.min(1300,Math.max(300,Math.round(w*sx)));
      const canvas=new OffscreenCanvas(side+40,side+40),ctx=canvas.getContext('2d');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,x*sx,y*sy,w*sx,h*sy,20,20,side,side);
      const data=jsQR(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)?.data;
      if(/^otpauth:\/\/totp\//i.test(data))return data;
    }
    return null;
  } finally { img.close(); }
}
