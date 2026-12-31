// Dedicated extension worker. Uses the same Firebase Auth IndexedDB session as the
// background worker. It never receives a master password, vault key or vault parts.
import {getApp} from 'firebase/app';
import {getFirestore} from 'firebase/firestore';
import {account} from './identity.js';
import {listen} from './listen.js';

self.onmessage=async ({data:{uid}})=>{
  try {
    const user=await account();
    if (!user?.emailVerified || user.uid!==uid) {
      postMessage({error:'auth',fatal:true});
      return;
    }
    listen(getFirestore(getApp()),uid,event=>postMessage(event));
  } catch { postMessage({error:'offline',fatal:true}); }
};
