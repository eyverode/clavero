import {initializeApp} from 'firebase/app';
import {initializeAuth, indexedDBLocalPersistence, GoogleAuthProvider, signInWithCredential, signOut as leave, deleteUser,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updatePassword, reload} from 'firebase/auth/web-extension';
import config from '../config.json';
export const projectId=config.projectId;
export const driveClient=config.driveClient;
let instance;
const auth=()=>instance ||= initializeAuth(initializeApp({projectId,appId:config.appId,apiKey:config.apiKey,authDomain:projectId+'.firebaseapp.com'}),{persistence:indexedDBLocalPersistence});
export async function signIn(token) { return (await signInWithCredential(auth(), GoogleAuthProvider.credential(token))).user; }
export async function account(){await auth().authStateReady(); return auth().currentUser;}
export async function signOut(){await leave(auth());}
export async function removeUser(){await deleteUser(await account());}
// With an email. `secret` comes from accountSecret(): the master password itself never gets here.
const spanish=()=>{const a=auth();a.languageCode='es';return a;};
export async function enterMail(email,secret,create){return (await (create?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth(),email,secret)).user;}
export async function askMail(){spanish();await sendEmailVerification(await account());}
export async function askReset(email){await sendPasswordResetEmail(spanish(),email);}
export async function changeSecret(secret){await updatePassword(await account(),secret);}
export async function checkMail(){const u=await account();await reload(u);if(u.emailVerified)await u.getIdToken(true);return u;}
