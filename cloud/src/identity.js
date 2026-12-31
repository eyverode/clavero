import {initializeApp} from 'firebase/app';
import {initializeAuth, indexedDBLocalPersistence, GoogleAuthProvider, signInWithCredential, signOut as leave, deleteUser} from 'firebase/auth/web-extension';
import config from '../config.json';
export const projectId=config.projectId;
export const driveClient=config.driveClient;
let instance;
const auth=()=>instance ||= initializeAuth(initializeApp({projectId,appId:config.appId,apiKey:config.apiKey,authDomain:projectId+'.firebaseapp.com'}),{persistence:indexedDBLocalPersistence});
export async function signIn(token) { return (await signInWithCredential(auth(), GoogleAuthProvider.credential(token))).user; }
export async function account(){await auth().authStateReady(); return auth().currentUser;}
export async function signOut(){await leave(auth());}
export async function removeUser(){await deleteUser(await account());}
