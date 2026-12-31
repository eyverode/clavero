var Dd=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ad=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},NE=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],u=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|u&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},bd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,u=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|u>>4,_=(u&15)<<2|l>>6,A=l&63;c||(A=64,a||(_=64)),n.push(t[h],t[d],t[_],t[A])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Ad(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):NE(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],u=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||u==null||l==null||d==null)throw new Qu;let _=i<<2|u>>4;if(n.push(_),l!==64){let A=u<<4&240|l>>2;if(n.push(A),d!==64){let C=l<<6&192|d;n.push(C)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Qu=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},PE=function(r){let e=Ad(r);return bd.encodeByteArray(e,!0)},Ks=function(r){return PE(r).replace(/\./g,"")},ba=function(r){try{return bd.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OE=()=>vd().__FIREBASE_DEFAULTS__,xE=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},FE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,LE=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Id=new Set;function Ju(r){Id.has(r)||(Id.add(r),console.warn(`[@firebase/util] ${r}`))}function kE(r){if(typeof r!="string")return!1;let e=LE.exec(r);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function VE(r){if(!r||typeof r!="object"||Array.isArray(r))return;let e=r;if("forceEnvironment"in e&&(Ju("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!FE.test(t))Ju(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let n of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[n];kE(s)||(Ju(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var ME=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&ba(r[1]);return e?VE(JSON.parse(e)):void 0},$u=()=>{try{return Dd()||OE()||xE()||ME()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Sd=r=>$u()?.emulatorHosts?.[r],Rd=r=>{let e=Sd(r);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},Yu=()=>$u()?.config;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mr=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nd(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[Ks(JSON.stringify(t)),Ks(JSON.stringify(a)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Pd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(lt())}function GE(){let r=$u()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Od(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function xd(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Fd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ld(){return!GE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Xu(){try{return typeof indexedDB=="object"}catch{return!1}}function kd(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var UE="FirebaseError",ct=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=UE,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,jt.prototype.create)}},jt=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?HE(i,n):"Error",u=`${this.serviceName}: ${a} (${s}).`;return new ct(s,u,n)}};function HE(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),u=e[a];n+=r.substring(t,s)+(u!=null?String(u):`<${a}?>`),t=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(Td(i)&&Td(a)){if(!Kt(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function Td(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function va(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Er(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function _r(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vd(r,e){let t=new Wu(r,e);return t.subscribe.bind(t)}var Wu=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");qE(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=zu),s.error===void 0&&(s.error=zu),s.complete===void 0&&(s.complete=zu);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function qE(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function zu(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JI=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pt(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yr(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Zu(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ct=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ec=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new mr;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(KE(e))try{this.getOrInitializeService({instanceIdentifier:Mn})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Mn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Mn){return this.instances.has(e)}getOptions(e=Mn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let u=this.normalizeInstanceIdentifier(i);n===u&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:jE(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Mn){return this.component?this.component.multipleInstances?e:Mn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function jE(r){return r===Mn?void 0:r}function KE(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sa=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ec(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Md;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(Md||(Md={}));var Gd;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Gd||(Gd={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JE=[],ie;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(ie||(ie={}));var zE={debug:ie.DEBUG,verbose:ie.VERBOSE,info:ie.INFO,warn:ie.WARN,error:ie.ERROR,silent:ie.SILENT},QE=ie.INFO,WE={[ie.DEBUG]:"log",[ie.VERBOSE]:"log",[ie.INFO]:"info",[ie.WARN]:"warn",[ie.ERROR]:"error"},$E=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=WE[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},pn=class{constructor(e){this.name=e,this._logLevel=QE,this._logHandler=$E,this._userLogHandler=null,JE.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?zE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ie.DEBUG,...e),this._logHandler(this,ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ie.VERBOSE,...e),this._logHandler(this,ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ie.INFO,...e),this._logHandler(this,ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ie.WARN,...e),this._logHandler(this,ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ie.ERROR,...e),this._logHandler(this,ie.ERROR,...e)}};var YE=(r,e)=>e.some(t=>r instanceof t),Ud,Hd;function XE(){return Ud||(Ud=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ZE(){return Hd||(Hd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var qd=new WeakMap,nc=new WeakMap,jd=new WeakMap,tc=new WeakMap,sc=new WeakMap;function e_(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Nt(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&qd.set(t,r)}).catch(()=>{}),sc.set(e,r),e}function t_(r){if(nc.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});nc.set(r,e)}var rc={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return nc.get(r);if(e==="objectStoreNames")return r.objectStoreNames||jd.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Nt(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Kd(r){rc=r(rc)}function n_(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Ra(this),e,...t);return jd.set(n,e.sort?e.sort():[e]),Nt(n)}:ZE().includes(r)?function(...e){return r.apply(Ra(this),e),Nt(qd.get(this))}:function(...e){return Nt(r.apply(Ra(this),e))}}function r_(r){return typeof r=="function"?n_(r):(r instanceof IDBTransaction&&t_(r),YE(r,XE())?new Proxy(r,rc):r)}function Nt(r){if(r instanceof IDBRequest)return e_(r);if(tc.has(r))return tc.get(r);let e=r_(r);return e!==r&&(tc.set(r,e),sc.set(e,r)),e}var Ra=r=>sc.get(r);function zd(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),u=Nt(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Nt(a.result),c.oldVersion,c.newVersion,Nt(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),u.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),u}var s_=["get","getKey","getAll","getAllKeys","count"],i_=["put","add","delete","clear"],ic=new Map;function Jd(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(ic.get(e))return ic.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=i_.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||s_.includes(t)))return;let i=async function(a,...u){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(u.shift())),(await Promise.all([l[t](...u),s&&c.done]))[0]};return ic.set(e,i),i}Kd(r=>({...r,get:(e,t,n)=>Jd(e,t)||r.get(e,t,n),has:(e,t)=>!!Jd(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(a_(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function a_(r){return r.getComponent()?.type==="VERSION"}var uc="@firebase/app",Qd="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zt=new pn("@firebase/app"),o_="@firebase/app-compat",u_="@firebase/analytics-compat",c_="@firebase/analytics",l_="@firebase/app-check-compat",B_="@firebase/app-check",h_="@firebase/auth",f_="@firebase/auth-compat",d_="@firebase/crashlytics",p_="@firebase/database",C_="@firebase/data-connect",g_="@firebase/database-compat",m_="@firebase/functions",E_="@firebase/functions-compat",__="@firebase/installations",y_="@firebase/installations-compat",w_="@firebase/messaging",D_="@firebase/messaging-compat",I_="@firebase/performance",T_="@firebase/performance-compat",A_="@firebase/remote-config",b_="@firebase/remote-config-compat",v_="@firebase/storage",S_="@firebase/storage-compat",R_="@firebase/firestore",N_="@firebase/ai",P_="@firebase/firestore-compat",O_="firebase",x_="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cc="[DEFAULT]",F_={[uc]:"fire-core",[o_]:"fire-core-compat",[c_]:"fire-analytics",[u_]:"fire-analytics-compat",[B_]:"fire-app-check",[l_]:"fire-app-check-compat",[h_]:"fire-auth",[f_]:"fire-auth-compat",[d_]:"fire-cls",[p_]:"fire-rtdb",[C_]:"fire-data-connect",[g_]:"fire-rtdb-compat",[m_]:"fire-fn",[E_]:"fire-fn-compat",[__]:"fire-iid",[y_]:"fire-iid-compat",[w_]:"fire-fcm",[D_]:"fire-fcm-compat",[I_]:"fire-perf",[T_]:"fire-perf-compat",[A_]:"fire-rc",[b_]:"fire-rc-compat",[v_]:"fire-gcs",[S_]:"fire-gcs-compat",[R_]:"fire-fst",[P_]:"fire-fst-compat",[N_]:"fire-vertex","fire-js":"fire-js",[O_]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Na=new Map,L_=new Map,lc=new Map;function Wd(r,e){try{r.container.addComponent(e)}catch(t){zt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Cn(r){let e=r.name;if(lc.has(e))return zt.debug(`There were multiple attempts to register component ${e}.`),!1;lc.set(e,r);for(let t of Na.values())Wd(t,r);for(let t of L_.values())Wd(t,r);return!0}function zs(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Qt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Jt=new jt("app","Firebase",k_);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bc=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ct("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Jt.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wr=x_;function dc(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:cc,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Jt.create("bad-app-name",{appName:String(s)});if(t||(t=Yu()),!t)throw Jt.create("no-options");let i=Na.get(s);if(i)if(Kt(t,i.options)){if(Kt(n,i.config))return i;throw Jt.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Jt.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Sa(s);for(let c of lc.values())a.addComponent(c);let u=new Bc(t,n,a);return Na.set(s,u),u}function Qs(r=cc){let e=Na.get(r);if(!e&&r===cc&&Yu())return dc();if(!e)throw Jt.create("no-app",{appName:r});return e}function It(r,e,t){let n=F_[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),zt.warn(a.join(" "));return}Cn(new Ct(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V_="firebase-heartbeat-database",M_=1,Js="firebase-heartbeat-store",ac=null;function Zd(){return ac||(ac=zd(V_,M_,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Js)}catch(t){console.warn(t)}}}}).catch(r=>{throw Jt.create("idb-open",{originalErrorMessage:r.message})})),ac}async function G_(r){try{let t=(await Zd()).transaction(Js),n=await t.objectStore(Js).get(ep(r));return await t.done,n}catch(e){if(e instanceof ct)zt.warn(e.message);else{let t=Jt.create("idb-get",{originalErrorMessage:e?.message});zt.warn(t.message)}}}async function $d(r,e){try{let n=(await Zd()).transaction(Js,"readwrite");await n.objectStore(Js).put(e,ep(r)),await n.done}catch(t){if(t instanceof ct)zt.warn(t.message);else{let n=Jt.create("idb-set",{originalErrorMessage:t?.message});zt.warn(n.message)}}}function ep(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U_=1024,H_=30,hc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new fc(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=Yd();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>H_){let s=j_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){zt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Yd(),{heartbeatsToSend:t,unsentEntries:n}=q_(this._heartbeatsCache.heartbeats),s=Ks(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return zt.warn(e),""}}};function Yd(){return new Date().toISOString().substring(0,10)}function q_(r,e=U_){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Xd(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Xd(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var fc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Xu()?kd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await G_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return $d(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return $d(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};function Xd(r){return Ks(JSON.stringify({version:2,heartbeats:r})).length}function j_(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K_(r){Cn(new Ct("platform-logger",e=>new oc(e),"PRIVATE")),Cn(new Ct("heartbeat",e=>new hc(e),"PRIVATE")),It(uc,Qd,r),It(uc,Qd,"esm2020"),It("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */K_("");var J_="firebase",z_="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */It(J_,z_,"app");var tp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},np={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wt,pc;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,E){function w(){}w.prototype=E.prototype,T.F=E.prototype,T.prototype=new w,T.prototype.constructor=T,T.D=function(v,I,R){for(var y=Array(arguments.length-2),st=2;st<arguments.length;st++)y[st-2]=arguments[st];return E.prototype[I].apply(v,y)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,E,w){w||(w=0);let v=Array(16);if(typeof E=="string")for(var I=0;I<16;++I)v[I]=E.charCodeAt(w++)|E.charCodeAt(w++)<<8|E.charCodeAt(w++)<<16|E.charCodeAt(w++)<<24;else for(I=0;I<16;++I)v[I]=E[w++]|E[w++]<<8|E[w++]<<16|E[w++]<<24;E=T.g[0],w=T.g[1],I=T.g[2];let R=T.g[3],y;y=E+(R^w&(I^R))+v[0]+3614090360&4294967295,E=w+(y<<7&4294967295|y>>>25),y=R+(I^E&(w^I))+v[1]+3905402710&4294967295,R=E+(y<<12&4294967295|y>>>20),y=I+(w^R&(E^w))+v[2]+606105819&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(E^I&(R^E))+v[3]+3250441966&4294967295,w=I+(y<<22&4294967295|y>>>10),y=E+(R^w&(I^R))+v[4]+4118548399&4294967295,E=w+(y<<7&4294967295|y>>>25),y=R+(I^E&(w^I))+v[5]+1200080426&4294967295,R=E+(y<<12&4294967295|y>>>20),y=I+(w^R&(E^w))+v[6]+2821735955&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(E^I&(R^E))+v[7]+4249261313&4294967295,w=I+(y<<22&4294967295|y>>>10),y=E+(R^w&(I^R))+v[8]+1770035416&4294967295,E=w+(y<<7&4294967295|y>>>25),y=R+(I^E&(w^I))+v[9]+2336552879&4294967295,R=E+(y<<12&4294967295|y>>>20),y=I+(w^R&(E^w))+v[10]+4294925233&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(E^I&(R^E))+v[11]+2304563134&4294967295,w=I+(y<<22&4294967295|y>>>10),y=E+(R^w&(I^R))+v[12]+1804603682&4294967295,E=w+(y<<7&4294967295|y>>>25),y=R+(I^E&(w^I))+v[13]+4254626195&4294967295,R=E+(y<<12&4294967295|y>>>20),y=I+(w^R&(E^w))+v[14]+2792965006&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(E^I&(R^E))+v[15]+1236535329&4294967295,w=I+(y<<22&4294967295|y>>>10),y=E+(I^R&(w^I))+v[1]+4129170786&4294967295,E=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(E^w))+v[6]+3225465664&4294967295,R=E+(y<<9&4294967295|y>>>23),y=I+(E^w&(R^E))+v[11]+643717713&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^E&(I^R))+v[0]+3921069994&4294967295,w=I+(y<<20&4294967295|y>>>12),y=E+(I^R&(w^I))+v[5]+3593408605&4294967295,E=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(E^w))+v[10]+38016083&4294967295,R=E+(y<<9&4294967295|y>>>23),y=I+(E^w&(R^E))+v[15]+3634488961&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^E&(I^R))+v[4]+3889429448&4294967295,w=I+(y<<20&4294967295|y>>>12),y=E+(I^R&(w^I))+v[9]+568446438&4294967295,E=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(E^w))+v[14]+3275163606&4294967295,R=E+(y<<9&4294967295|y>>>23),y=I+(E^w&(R^E))+v[3]+4107603335&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^E&(I^R))+v[8]+1163531501&4294967295,w=I+(y<<20&4294967295|y>>>12),y=E+(I^R&(w^I))+v[13]+2850285829&4294967295,E=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(E^w))+v[2]+4243563512&4294967295,R=E+(y<<9&4294967295|y>>>23),y=I+(E^w&(R^E))+v[7]+1735328473&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^E&(I^R))+v[12]+2368359562&4294967295,w=I+(y<<20&4294967295|y>>>12),y=E+(w^I^R)+v[5]+4294588738&4294967295,E=w+(y<<4&4294967295|y>>>28),y=R+(E^w^I)+v[8]+2272392833&4294967295,R=E+(y<<11&4294967295|y>>>21),y=I+(R^E^w)+v[11]+1839030562&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^E)+v[14]+4259657740&4294967295,w=I+(y<<23&4294967295|y>>>9),y=E+(w^I^R)+v[1]+2763975236&4294967295,E=w+(y<<4&4294967295|y>>>28),y=R+(E^w^I)+v[4]+1272893353&4294967295,R=E+(y<<11&4294967295|y>>>21),y=I+(R^E^w)+v[7]+4139469664&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^E)+v[10]+3200236656&4294967295,w=I+(y<<23&4294967295|y>>>9),y=E+(w^I^R)+v[13]+681279174&4294967295,E=w+(y<<4&4294967295|y>>>28),y=R+(E^w^I)+v[0]+3936430074&4294967295,R=E+(y<<11&4294967295|y>>>21),y=I+(R^E^w)+v[3]+3572445317&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^E)+v[6]+76029189&4294967295,w=I+(y<<23&4294967295|y>>>9),y=E+(w^I^R)+v[9]+3654602809&4294967295,E=w+(y<<4&4294967295|y>>>28),y=R+(E^w^I)+v[12]+3873151461&4294967295,R=E+(y<<11&4294967295|y>>>21),y=I+(R^E^w)+v[15]+530742520&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^E)+v[2]+3299628645&4294967295,w=I+(y<<23&4294967295|y>>>9),y=E+(I^(w|~R))+v[0]+4096336452&4294967295,E=w+(y<<6&4294967295|y>>>26),y=R+(w^(E|~I))+v[7]+1126891415&4294967295,R=E+(y<<10&4294967295|y>>>22),y=I+(E^(R|~w))+v[14]+2878612391&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~E))+v[5]+4237533241&4294967295,w=I+(y<<21&4294967295|y>>>11),y=E+(I^(w|~R))+v[12]+1700485571&4294967295,E=w+(y<<6&4294967295|y>>>26),y=R+(w^(E|~I))+v[3]+2399980690&4294967295,R=E+(y<<10&4294967295|y>>>22),y=I+(E^(R|~w))+v[10]+4293915773&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~E))+v[1]+2240044497&4294967295,w=I+(y<<21&4294967295|y>>>11),y=E+(I^(w|~R))+v[8]+1873313359&4294967295,E=w+(y<<6&4294967295|y>>>26),y=R+(w^(E|~I))+v[15]+4264355552&4294967295,R=E+(y<<10&4294967295|y>>>22),y=I+(E^(R|~w))+v[6]+2734768916&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~E))+v[13]+1309151649&4294967295,w=I+(y<<21&4294967295|y>>>11),y=E+(I^(w|~R))+v[4]+4149444226&4294967295,E=w+(y<<6&4294967295|y>>>26),y=R+(w^(E|~I))+v[11]+3174756917&4294967295,R=E+(y<<10&4294967295|y>>>22),y=I+(E^(R|~w))+v[2]+718787259&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~E))+v[9]+3951481745&4294967295,T.g[0]=T.g[0]+E&4294967295,T.g[1]=T.g[1]+(I+(y<<21&4294967295|y>>>11))&4294967295,T.g[2]=T.g[2]+I&4294967295,T.g[3]=T.g[3]+R&4294967295}n.prototype.v=function(T,E){E===void 0&&(E=T.length);let w=E-this.blockSize,v=this.C,I=this.h,R=0;for(;R<E;){if(I==0)for(;R<=w;)s(this,T,R),R+=this.blockSize;if(typeof T=="string"){for(;R<E;)if(v[I++]=T.charCodeAt(R++),I==this.blockSize){s(this,v),I=0;break}}else for(;R<E;)if(v[I++]=T[R++],I==this.blockSize){s(this,v),I=0;break}}this.h=I,this.o+=E},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var E=1;E<T.length-8;++E)T[E]=0;E=this.o*8;for(var w=T.length-8;w<T.length;++w)T[w]=E&255,E/=256;for(this.v(T),T=Array(16),E=0,w=0;w<4;++w)for(let v=0;v<32;v+=8)T[E++]=this.g[w]>>>v&255;return T};function i(T,E){var w=u;return Object.prototype.hasOwnProperty.call(w,T)?w[T]:w[T]=E(T)}function a(T,E){this.h=E;let w=[],v=!0;for(let I=T.length-1;I>=0;I--){let R=T[I]|0;v&&R==E||(w[I]=R,v=!1)}this.g=w}var u={};function c(T){return-128<=T&&T<128?i(T,function(E){return new a([E|0],E<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return k(l(-T));let E=[],w=1;for(let v=0;T>=w;v++)E[v]=T/w|0,w*=4294967296;return new a(E,0)}function h(T,E){if(T.length==0)throw Error("number format error: empty string");if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(T.charAt(0)=="-")return k(h(T.substring(1),E));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let w=l(Math.pow(E,8)),v=d;for(let R=0;R<T.length;R+=8){var I=Math.min(8,T.length-R);let y=parseInt(T.substring(R,R+I),E);I<8?(I=l(Math.pow(E,I)),v=v.j(I).add(l(y))):(v=v.j(w),v=v.add(l(y)))}return v}var d=c(0),_=c(1),A=c(16777216);r=a.prototype,r.m=function(){if(F(this))return-k(this).m();let T=0,E=1;for(let w=0;w<this.g.length;w++){let v=this.i(w);T+=(v>=0?v:4294967296+v)*E,E*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(C(this))return"0";if(F(this))return"-"+k(this).toString(T);let E=l(Math.pow(T,6));var w=this;let v="";for(;;){let I=te(w,E).g;w=q(w,I.j(E));let R=((w.g.length>0?w.g[0]:w.h)>>>0).toString(T);if(w=I,C(w))return R+v;for(;R.length<6;)R="0"+R;v=R+v}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function C(T){if(T.h!=0)return!1;for(let E=0;E<T.g.length;E++)if(T.g[E]!=0)return!1;return!0}function F(T){return T.h==-1}r.l=function(T){return T=q(this,T),F(T)?-1:C(T)?0:1};function k(T){let E=T.g.length,w=[];for(let v=0;v<E;v++)w[v]=~T.g[v];return new a(w,~T.h).add(_)}r.abs=function(){return F(this)?k(this):this},r.add=function(T){let E=Math.max(this.g.length,T.g.length),w=[],v=0;for(let I=0;I<=E;I++){let R=v+(this.i(I)&65535)+(T.i(I)&65535),y=(R>>>16)+(this.i(I)>>>16)+(T.i(I)>>>16);v=y>>>16,R&=65535,y&=65535,w[I]=y<<16|R}return new a(w,w[w.length-1]&-2147483648?-1:0)};function q(T,E){return T.add(k(E))}r.j=function(T){if(C(this)||C(T))return d;if(F(this))return F(T)?k(this).j(k(T)):k(k(this).j(T));if(F(T))return k(this.j(k(T)));if(this.l(A)<0&&T.l(A)<0)return l(this.m()*T.m());let E=this.g.length+T.g.length,w=[];for(var v=0;v<2*E;v++)w[v]=0;for(v=0;v<this.g.length;v++)for(let I=0;I<T.g.length;I++){let R=this.i(v)>>>16,y=this.i(v)&65535,st=T.i(I)>>>16,On=T.i(I)&65535;w[2*v+2*I]+=y*On,$(w,2*v+2*I),w[2*v+2*I+1]+=R*On,$(w,2*v+2*I+1),w[2*v+2*I+1]+=y*st,$(w,2*v+2*I+1),w[2*v+2*I+2]+=R*st,$(w,2*v+2*I+2)}for(T=0;T<E;T++)w[T]=w[2*T+1]<<16|w[2*T];for(T=E;T<2*E;T++)w[T]=0;return new a(w,0)};function $(T,E){for(;(T[E]&65535)!=T[E];)T[E+1]+=T[E]>>>16,T[E]&=65535,E++}function Q(T,E){this.g=T,this.h=E}function te(T,E){if(C(E))throw Error("division by zero");if(C(T))return new Q(d,d);if(F(T))return E=te(k(T),E),new Q(k(E.g),k(E.h));if(F(E))return E=te(T,k(E)),new Q(k(E.g),E.h);if(T.g.length>30){if(F(T)||F(E))throw Error("slowDivide_ only works with positive integers.");for(var w=_,v=E;v.l(T)<=0;)w=De(w),v=De(v);var I=pe(w,1),R=pe(v,1);for(v=pe(v,2),w=pe(w,2);!C(v);){var y=R.add(v);y.l(T)<=0&&(I=I.add(w),R=y),v=pe(v,1),w=pe(w,1)}return E=q(T,I.j(E)),new Q(I,E)}for(I=d;T.l(E)>=0;){for(w=Math.max(1,Math.floor(T.m()/E.m())),v=Math.ceil(Math.log(w)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),R=l(w),y=R.j(E);F(y)||y.l(T)>0;)w-=v,R=l(w),y=R.j(E);C(R)&&(R=_),I=I.add(R),T=q(T,y)}return new Q(I,T)}r.B=function(T){return te(this,T).h},r.and=function(T){let E=Math.max(this.g.length,T.g.length),w=[];for(let v=0;v<E;v++)w[v]=this.i(v)&T.i(v);return new a(w,this.h&T.h)},r.or=function(T){let E=Math.max(this.g.length,T.g.length),w=[];for(let v=0;v<E;v++)w[v]=this.i(v)|T.i(v);return new a(w,this.h|T.h)},r.xor=function(T){let E=Math.max(this.g.length,T.g.length),w=[];for(let v=0;v<E;v++)w[v]=this.i(v)^T.i(v);return new a(w,this.h^T.h)};function De(T){let E=T.g.length+1,w=[];for(let v=0;v<E;v++)w[v]=T.i(v)<<1|T.i(v-1)>>>31;return new a(w,T.h)}function pe(T,E){let w=E>>5;E%=32;let v=T.g.length-w,I=[];for(let R=0;R<v;R++)I[R]=E>0?T.i(R+w)>>>E|T.i(R+w+1)<<32-E:T.i(R+w);return new a(I,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,pc=np.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=h,Wt=np.Integer=a}).apply(typeof tp<"u"?tp:typeof self<"u"?self:typeof window<"u"?window:{});function ke(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Pa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},$t={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Cc,Q_,Dr,gc,Ws,Oa,mc,Ec,_c;(function(){var r,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Pa=="object"&&Pa];for(var B=0;B<o.length;++B){var f=o[B];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(o,B){if(B)e:{var f=n;o=o.split(".");for(var p=0;p<o.length-1;p++){var S=o[p];if(!(S in f))break e;f=f[S]}o=o[o.length-1],p=f[o],B=B(p),B!=p&&B!=null&&e(f,o,{configurable:!0,writable:!0,value:B})}}s("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(o){return o||function(B){var f=[],p;for(p in B)Object.prototype.hasOwnProperty.call(B,p)&&f.push([p,B[p]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function u(o){var B=typeof o;return B=="object"&&o!=null||B=="function"}function c(o,B,f){return o.call.apply(o.bind,arguments)}function l(o,B,f){return l=c,l.apply(null,arguments)}function h(o,B){var f=Array.prototype.slice.call(arguments,1);return function(){var p=f.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function d(o,B){function f(){}f.prototype=B.prototype,o.Z=B.prototype,o.prototype=new f,o.prototype.constructor=o,o.Ob=function(p,S,P){for(var H=Array(arguments.length-2),se=2;se<arguments.length;se++)H[se-2]=arguments[se];return B.prototype[S].apply(p,H)}}var _=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let B=o.length;if(B>0){let f=Array(B);for(let p=0;p<B;p++)f[p]=o[p];return f}return[]}function C(o,B){for(let p=1;p<arguments.length;p++){let S=arguments[p];var f=typeof S;if(f=f!="object"?f:S?Array.isArray(S)?"array":f:"null",f=="array"||f=="object"&&typeof S.length=="number"){f=o.length||0;let P=S.length||0;o.length=f+P;for(let H=0;H<P;H++)o[f+H]=S[H]}else o.push(S)}}class F{constructor(B,f){this.i=B,this.j=f,this.h=0,this.g=null}get(){let B;return this.h>0?(this.h--,B=this.g,this.g=B.next,B.next=null):B=this.i(),B}}function k(o){a.setTimeout(()=>{throw o},0)}function q(){var o=T;let B=null;return o.g&&(B=o.g,o.g=o.g.next,o.g||(o.h=null),B.next=null),B}class ${constructor(){this.h=this.g=null}add(B,f){let p=Q.get();p.set(B,f),this.h?this.h.next=p:this.g=p,this.h=p}}var Q=new F(()=>new te,o=>o.reset());class te{constructor(){this.next=this.g=this.h=null}set(B,f){this.h=B,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let De,pe=!1,T=new $,E=()=>{let o=Promise.resolve(void 0);De=()=>{o.then(w)}};function w(){for(var o;o=q();){try{o.h.call(o.g)}catch(f){k(f)}var B=Q;B.j(o),B.h<100&&(B.h++,o.next=B.g,B.g=o)}pe=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function I(o,B){this.type=o,this.g=this.target=B,this.defaultPrevented=!1}I.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,B=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let f=()=>{};a.addEventListener("test",f,B),a.removeEventListener("test",f,B)}catch{}return o})();function y(o){return/^[\s\xa0]*$/.test(o)}function st(o,B){I.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,B)}d(st,I),st.prototype.init=function(o,B){let f=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=B,B=o.relatedTarget,B||(f=="mouseover"?B=o.fromElement:f=="mouseout"&&(B=o.toElement)),this.relatedTarget=B,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&st.Z.h.call(this)},st.prototype.h=function(){st.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var On="closure_listenable_"+(Math.random()*1e6|0),Zm=0;function eE(o,B,f,p,S){this.listener=o,this.proxy=null,this.src=B,this.type=f,this.capture=!!p,this.ha=S,this.key=++Zm,this.da=this.fa=!1}function Ba(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ha(o,B,f){for(let p in o)B.call(f,o[p],p,o)}function tE(o,B){for(let f in o)B.call(void 0,o[f],f,o)}function wf(o){let B={};for(let f in o)B[f]=o[f];return B}let Df="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function If(o,B){let f,p;for(let S=1;S<arguments.length;S++){p=arguments[S];for(f in p)o[f]=p[f];for(let P=0;P<Df.length;P++)f=Df[P],Object.prototype.hasOwnProperty.call(p,f)&&(o[f]=p[f])}}function fa(o){this.src=o,this.g={},this.h=0}fa.prototype.add=function(o,B,f,p,S){let P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);let H=Iu(o,B,p,S);return H>-1?(B=o[H],f||(B.fa=!1)):(B=new eE(B,this.src,P,!!p,S),B.fa=f,o.push(B)),B};function Du(o,B){let f=B.type;if(f in o.g){var p=o.g[f],S=Array.prototype.indexOf.call(p,B,void 0),P;(P=S>=0)&&Array.prototype.splice.call(p,S,1),P&&(Ba(B),o.g[f].length==0&&(delete o.g[f],o.h--))}}function Iu(o,B,f,p){for(let S=0;S<o.length;++S){let P=o[S];if(!P.da&&P.listener==B&&P.capture==!!f&&P.ha==p)return S}return-1}var Tu="closure_lm_"+(Math.random()*1e6|0),Au={};function Tf(o,B,f,p,S){if(Array.isArray(B)){for(let P=0;P<B.length;P++)Tf(o,B[P],f,p,S);return null}return f=vf(f),o&&o[On]?o.J(B,f,u(p)?!!p.capture:!1,S):nE(o,B,f,!1,p,S)}function nE(o,B,f,p,S,P){if(!B)throw Error("Invalid event type");let H=u(S)?!!S.capture:!!S,se=vu(o);if(se||(o[Tu]=se=new fa(o)),f=se.add(B,f,p,H,P),f.proxy)return f;if(p=rE(),f.proxy=p,p.src=o,p.listener=f,o.addEventListener)R||(S=H),S===void 0&&(S=!1),o.addEventListener(B.toString(),p,S);else if(o.attachEvent)o.attachEvent(bf(B.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return f}function rE(){function o(f){return B.call(o.src,o.listener,f)}let B=sE;return o}function Af(o,B,f,p,S){if(Array.isArray(B))for(var P=0;P<B.length;P++)Af(o,B[P],f,p,S);else p=u(p)?!!p.capture:!!p,f=vf(f),o&&o[On]?(o=o.i,P=String(B).toString(),P in o.g&&(B=o.g[P],f=Iu(B,f,p,S),f>-1&&(Ba(B[f]),Array.prototype.splice.call(B,f,1),B.length==0&&(delete o.g[P],o.h--)))):o&&(o=vu(o))&&(B=o.g[B.toString()],o=-1,B&&(o=Iu(B,f,p,S)),(f=o>-1?B[o]:null)&&bu(f))}function bu(o){if(typeof o!="number"&&o&&!o.da){var B=o.src;if(B&&B[On])Du(B.i,o);else{var f=o.type,p=o.proxy;B.removeEventListener?B.removeEventListener(f,p,o.capture):B.detachEvent?B.detachEvent(bf(f),p):B.addListener&&B.removeListener&&B.removeListener(p),(f=vu(B))?(Du(f,o),f.h==0&&(f.src=null,B[Tu]=null)):Ba(o)}}}function bf(o){return o in Au?Au[o]:Au[o]="on"+o}function sE(o,B){if(o.da)o=!0;else{B=new st(B,this);let f=o.listener,p=o.ha||o.src;o.fa&&bu(o),o=f.call(p,B)}return o}function vu(o){return o=o[Tu],o instanceof fa?o:null}var Su="__closure_events_fn_"+(Math.random()*1e9>>>0);function vf(o){return typeof o=="function"?o:(o[Su]||(o[Su]=function(B){return o.handleEvent(B)}),o[Su])}function ze(){v.call(this),this.i=new fa(this),this.M=this,this.G=null}d(ze,v),ze.prototype[On]=!0,ze.prototype.removeEventListener=function(o,B,f,p){Af(this,o,B,f,p)};function Ze(o,B){var f,p=o.G;if(p)for(f=[];p;p=p.G)f.push(p);if(o=o.M,p=B.type||B,typeof B=="string")B=new I(B,o);else if(B instanceof I)B.target=B.target||o;else{var S=B;B=new I(p,o),If(B,S)}S=!0;let P,H;if(f)for(H=f.length-1;H>=0;H--)P=B.g=f[H],S=da(P,p,!0,B)&&S;if(P=B.g=o,S=da(P,p,!0,B)&&S,S=da(P,p,!1,B)&&S,f)for(H=0;H<f.length;H++)P=B.g=f[H],S=da(P,p,!1,B)&&S}ze.prototype.N=function(){if(ze.Z.N.call(this),this.i){var o=this.i;for(let B in o.g){let f=o.g[B];for(let p=0;p<f.length;p++)Ba(f[p]);delete o.g[B],o.h--}}this.G=null},ze.prototype.J=function(o,B,f,p){return this.i.add(String(o),B,!1,f,p)},ze.prototype.K=function(o,B,f,p){return this.i.add(String(o),B,!0,f,p)};function da(o,B,f,p){if(B=o.i.g[String(B)],!B)return!0;B=B.concat();let S=!0;for(let P=0;P<B.length;++P){let H=B[P];if(H&&!H.da&&H.capture==f){let se=H.listener,Oe=H.ha||H.src;H.fa&&Du(o.i,H),S=se.call(Oe,p)!==!1&&S}}return S&&!p.defaultPrevented}function iE(o,B){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(B)>2147483647?-1:a.setTimeout(o,B||0)}function Sf(o){o.g=iE(()=>{o.g=null,o.i&&(o.i=!1,Sf(o))},o.l);let B=o.h;o.h=null,o.m.apply(null,B)}class aE extends v{constructor(B,f){super(),this.m=B,this.l=f,this.h=null,this.i=!1,this.g=null}j(B){this.h=arguments,this.g?this.i=!0:Sf(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ss(o){v.call(this),this.h=o,this.g={}}d(Ss,v);var Rf=[];function Nf(o){ha(o.g,function(B,f){this.g.hasOwnProperty(f)&&bu(B)},o),o.g={}}Ss.prototype.N=function(){Ss.Z.N.call(this),Nf(this)},Ss.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ru=a.JSON.stringify,oE=a.JSON.parse,uE=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Pf(){}function Of(){}var Rs={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Nu(){I.call(this,"d")}d(Nu,I);function Pu(){I.call(this,"c")}d(Pu,I);var xn={},xf=null;function pa(){return xf=xf||new ze}xn.Ia="serverreachability";function Ff(o){I.call(this,xn.Ia,o)}d(Ff,I);function Ns(o){let B=pa();Ze(B,new Ff(B))}xn.STAT_EVENT="statevent";function Lf(o,B){I.call(this,xn.STAT_EVENT,o),this.stat=B}d(Lf,I);function et(o){let B=pa();Ze(B,new Lf(B,o))}xn.Ja="timingevent";function kf(o,B){I.call(this,xn.Ja,o),this.size=B}d(kf,I);function Ps(o,B){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},B)}function Os(){this.g=!0}Os.prototype.ua=function(){this.g=!1};function cE(o,B,f,p,S,P){o.info(function(){if(o.g)if(P){var H="",se=P.split("&");for(let me=0;me<se.length;me++){var Oe=se[me].split("=");if(Oe.length>1){let Le=Oe[0];Oe=Oe[1];let Rt=Le.split("_");H=Rt.length>=2&&Rt[1]=="type"?H+(Le+"="+Oe+"&"):H+(Le+"=redacted&")}}}else H=null;else H=P;return"XMLHTTP REQ ("+p+") [attempt "+S+"]: "+B+`
`+f+`
`+H})}function lE(o,B,f,p,S,P,H){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+S+"]: "+B+`
`+f+`
`+P+" "+H})}function pr(o,B,f,p){o.info(function(){return"XMLHTTP TEXT ("+B+"): "+hE(o,f)+(p?" "+p:"")})}function BE(o,B){o.info(function(){return"TIMEOUT: "+B})}Os.prototype.info=function(){};function hE(o,B){if(!o.g)return B;if(!B)return null;try{let P=JSON.parse(B);if(P){for(o=0;o<P.length;o++)if(Array.isArray(P[o])){var f=P[o];if(!(f.length<2)){var p=f[1];if(Array.isArray(p)&&!(p.length<1)){var S=p[0];if(S!="noop"&&S!="stop"&&S!="close")for(let H=1;H<p.length;H++)p[H]=""}}}}return Ru(P)}catch{return B}}var Ca={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Vf={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Mf;function Ou(){}d(Ou,Pf),Ou.prototype.g=function(){return new XMLHttpRequest},Mf=new Ou;function xs(o){return encodeURIComponent(String(o))}function fE(o){var B=1;o=o.split(":");let f=[];for(;B>0&&o.length;)f.push(o.shift()),B--;return o.length&&f.push(o.join(":")),f}function cn(o,B,f,p){this.j=o,this.i=B,this.l=f,this.S=p||1,this.V=new Ss(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Gf}function Gf(){this.i=null,this.g="",this.h=!1}var Uf={},xu={};function Fu(o,B,f){o.M=1,o.A=ma(St(B)),o.u=f,o.R=!0,Hf(o,null)}function Hf(o,B){o.F=Date.now(),ga(o),o.B=St(o.A);var f=o.B,p=o.S;Array.isArray(p)||(p=[String(p)]),td(f.i,"t",p),o.C=0,f=o.j.L,o.h=new Gf,o.g=Ed(o.j,f?B:null,!o.u),o.P>0&&(o.O=new aE(l(o.Y,o,o.g),o.P)),B=o.V,f=o.g,p=o.ba;var S="readystatechange";Array.isArray(S)||(S&&(Rf[0]=S.toString()),S=Rf);for(let P=0;P<S.length;P++){let H=Tf(f,S[P],p||B.handleEvent,!1,B.h||B);if(!H)break;B.g[H.key]=H}B=o.J?wf(o.J):{},o.u?(o.v||(o.v="POST"),B["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,B)):(o.v="GET",o.g.ea(o.B,o.v,null,B)),Ns(),cE(o.i,o.v,o.B,o.l,o.S,o.u)}cn.prototype.ba=function(o){o=o.target;let B=this.O;B&&hn(o)==3?B.j():this.Y(o)},cn.prototype.Y=function(o){try{if(o==this.g)e:{let se=hn(this.g),Oe=this.g.ya(),me=this.g.ca();if(!(se<3)&&(se!=3||this.g&&(this.h.h||this.g.la()||ud(this.g)))){this.K||se!=4||Oe==7||(Oe==8||me<=0?Ns(3):Ns(2)),Lu(this);var B=this.g.ca();this.X=B;var f=dE(this);if(this.o=B==200,lE(this.i,this.v,this.B,this.l,this.S,se,B),this.o){if(this.U&&!this.L){t:{if(this.g){var p,S=this.g;if((p=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(p)){var P=p;break t}}P=null}if(o=P)pr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,ku(this,o);else{this.o=!1,this.m=3,et(12),Fn(this),Fs(this);break e}}if(this.R){o=!0;let Le;for(;!this.K&&this.C<f.length;)if(Le=pE(this,f),Le==xu){se==4&&(this.m=4,et(14),o=!1),pr(this.i,this.l,null,"[Incomplete Response]");break}else if(Le==Uf){this.m=4,et(15),pr(this.i,this.l,f,"[Invalid Chunk]"),o=!1;break}else pr(this.i,this.l,Le,null),ku(this,Le);if(qf(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),se!=4||f.length!=0||this.h.h||(this.m=1,et(16),o=!1),this.o=this.o&&o,!o)pr(this.i,this.l,f,"[Invalid Chunked Response]"),Fn(this),Fs(this);else if(f.length>0&&!this.W){this.W=!0;var H=this.j;H.g==this&&H.aa&&!H.P&&(H.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),ju(H),H.P=!0,et(11))}}else pr(this.i,this.l,f,null),ku(this,f);se==4&&Fn(this),this.o&&!this.K&&(se==4?pd(this.j,this):(this.o=!1,ga(this)))}else SE(this.g),B==400&&f.indexOf("Unknown SID")>0?(this.m=3,et(12)):(this.m=0,et(13)),Fn(this),Fs(this)}}}catch{}};function dE(o){if(!qf(o))return o.g.la();let B=ud(o.g);if(B==="")return"";let f="",p=B.length,S=hn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Fn(o),Fs(o),"";o.h.i=new a.TextDecoder}for(let P=0;P<p;P++)o.h.h=!0,f+=o.h.i.decode(B[P],{stream:!(S&&P==p-1)});return B.length=0,o.h.g+=f,o.C=0,o.h.g}function qf(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function pE(o,B){var f=o.C,p=B.indexOf(`
`,f);return p==-1?xu:(f=Number(B.substring(f,p)),isNaN(f)?Uf:(p+=1,p+f>B.length?xu:(B=B.slice(p,p+f),o.C=p+f,B)))}cn.prototype.cancel=function(){this.K=!0,Fn(this)};function ga(o){o.T=Date.now()+o.H,jf(o,o.H)}function jf(o,B){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Ps(l(o.aa,o),B)}function Lu(o){o.D&&(a.clearTimeout(o.D),o.D=null)}cn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(BE(this.i,this.B),this.M!=2&&(Ns(),et(17)),Fn(this),this.m=2,Fs(this)):jf(this,this.T-o)};function Fs(o){o.j.I==0||o.K||pd(o.j,o)}function Fn(o){Lu(o);var B=o.O;B&&typeof B.dispose=="function"&&B.dispose(),o.O=null,Nf(o.V),o.g&&(B=o.g,o.g=null,B.abort(),B.dispose())}function ku(o,B){try{var f=o.j;if(f.I!=0&&(f.g==o||Vu(f.h,o))){if(!o.L&&Vu(f.h,o)&&f.I==3){try{var p=f.Ba.g.parse(B)}catch{p=null}if(Array.isArray(p)&&p.length==3){var S=p;if(S[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<o.F)Ia(f),wa(f);else break e;qu(f),et(18)}}else f.xa=S[1],0<f.xa-f.K&&S[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Ps(l(f.Va,f),6e3));zf(f.h)<=1&&f.ta&&(f.ta=void 0)}else kn(f,11)}else if((o.L||f.g==o)&&Ia(f),!y(B))for(S=f.Ba.g.parse(B),B=0;B<S.length;B++){let me=S[B],Le=me[0];if(!(Le<=f.K))if(f.K=Le,me=me[1],f.I==2)if(me[0]=="c"){f.M=me[1],f.ba=me[2];let Rt=me[3];Rt!=null&&(f.ka=Rt,f.j.info("VER="+f.ka));let Vn=me[4];Vn!=null&&(f.za=Vn,f.j.info("SVER="+f.za));let fn=me[5];fn!=null&&typeof fn=="number"&&fn>0&&(p=1.5*fn,f.O=p,f.j.info("backChannelRequestTimeoutMs_="+p)),p=f;let dn=o.g;if(dn){let Aa=dn.g?dn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Aa){var P=p.h;P.g||Aa.indexOf("spdy")==-1&&Aa.indexOf("quic")==-1&&Aa.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(Mu(P,P.h),P.h=null))}if(p.G){let Ku=dn.g?dn.g.getResponseHeader("X-HTTP-Session-Id"):null;Ku&&(p.wa=Ku,ye(p.J,p.G,Ku))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-o.F,f.j.info("Handshake RTT: "+f.T+"ms")),p=f;var H=o;if(p.na=md(p,p.L?p.ba:null,p.W),H.L){Qf(p.h,H);var se=H,Oe=p.O;Oe&&(se.H=Oe),se.D&&(Lu(se),ga(se)),p.g=H}else fd(p);f.i.length>0&&Da(f)}else me[0]!="stop"&&me[0]!="close"||kn(f,7);else f.I==3&&(me[0]=="stop"||me[0]=="close"?me[0]=="stop"?kn(f,7):Hu(f):me[0]!="noop"&&f.l&&f.l.qa(me),f.A=0)}}Ns(4)}catch{}}var CE=class{constructor(o,B){this.g=o,this.map=B}};function Kf(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Jf(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function zf(o){return o.h?1:o.g?o.g.size:0}function Vu(o,B){return o.h?o.h==B:o.g?o.g.has(B):!1}function Mu(o,B){o.g?o.g.add(B):o.h=B}function Qf(o,B){o.h&&o.h==B?o.h=null:o.g&&o.g.has(B)&&o.g.delete(B)}Kf.prototype.cancel=function(){if(this.i=Wf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Wf(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let B=o.i;for(let f of o.g.values())B=B.concat(f.G);return B}return A(o.i)}var $f=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function gE(o,B){if(o){o=o.split("&");for(let f=0;f<o.length;f++){let p=o[f].indexOf("="),S,P=null;p>=0?(S=o[f].substring(0,p),P=o[f].substring(p+1)):S=o[f],B(S,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function ln(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let B;o instanceof ln?(this.l=o.l,Ls(this,o.j),this.o=o.o,this.g=o.g,ks(this,o.u),this.h=o.h,Gu(this,nd(o.i)),this.m=o.m):o&&(B=String(o).match($f))?(this.l=!1,Ls(this,B[1]||"",!0),this.o=Vs(B[2]||""),this.g=Vs(B[3]||"",!0),ks(this,B[4]),this.h=Vs(B[5]||"",!0),Gu(this,B[6]||"",!0),this.m=Vs(B[7]||"")):(this.l=!1,this.i=new Gs(null,this.l))}ln.prototype.toString=function(){let o=[];var B=this.j;B&&o.push(Ms(B,Yf,!0),":");var f=this.g;return(f||B=="file")&&(o.push("//"),(B=this.o)&&o.push(Ms(B,Yf,!0),"@"),o.push(xs(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&o.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(Ms(f,f.charAt(0)=="/"?_E:EE,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",Ms(f,wE)),o.join("")},ln.prototype.resolve=function(o){let B=St(this),f=!!o.j;f?Ls(B,o.j):f=!!o.o,f?B.o=o.o:f=!!o.g,f?B.g=o.g:f=o.u!=null;var p=o.h;if(f)ks(B,o.u);else if(f=!!o.h){if(p.charAt(0)!="/")if(this.g&&!this.h)p="/"+p;else{var S=B.h.lastIndexOf("/");S!=-1&&(p=B.h.slice(0,S+1)+p)}if(S=p,S==".."||S==".")p="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){p=S.lastIndexOf("/",0)==0,S=S.split("/");let P=[];for(let H=0;H<S.length;){let se=S[H++];se=="."?p&&H==S.length&&P.push(""):se==".."?((P.length>1||P.length==1&&P[0]!="")&&P.pop(),p&&H==S.length&&P.push("")):(P.push(se),p=!0)}p=P.join("/")}else p=S}return f?B.h=p:f=o.i.toString()!=="",f?Gu(B,nd(o.i)):f=!!o.m,f&&(B.m=o.m),B};function St(o){return new ln(o)}function Ls(o,B,f){o.j=f?Vs(B,!0):B,o.j&&(o.j=o.j.replace(/:$/,""))}function ks(o,B){if(B){if(B=Number(B),isNaN(B)||B<0)throw Error("Bad port number "+B);o.u=B}else o.u=null}function Gu(o,B,f){B instanceof Gs?(o.i=B,DE(o.i,o.l)):(f||(B=Ms(B,yE)),o.i=new Gs(B,o.l))}function ye(o,B,f){o.i.set(B,f)}function ma(o){return ye(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Vs(o,B){return o?B?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ms(o,B,f){return typeof o=="string"?(o=encodeURI(o).replace(B,mE),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function mE(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Yf=/[#\/\?@]/g,EE=/[#\?:]/g,_E=/[#\?]/g,yE=/[#\?@]/g,wE=/#/g;function Gs(o,B){this.h=this.g=null,this.i=o||null,this.j=!!B}function Ln(o){o.g||(o.g=new Map,o.h=0,o.i&&gE(o.i,function(B,f){o.add(decodeURIComponent(B.replace(/\+/g," ")),f)}))}r=Gs.prototype,r.add=function(o,B){Ln(this),this.i=null,o=Cr(this,o);let f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(B),this.h+=1,this};function Xf(o,B){Ln(o),B=Cr(o,B),o.g.has(B)&&(o.i=null,o.h-=o.g.get(B).length,o.g.delete(B))}function Zf(o,B){return Ln(o),B=Cr(o,B),o.g.has(B)}r.forEach=function(o,B){Ln(this),this.g.forEach(function(f,p){f.forEach(function(S){o.call(B,S,p,this)},this)},this)};function ed(o,B){Ln(o);let f=[];if(typeof B=="string")Zf(o,B)&&(f=f.concat(o.g.get(Cr(o,B))));else for(o=Array.from(o.g.values()),B=0;B<o.length;B++)f=f.concat(o[B]);return f}r.set=function(o,B){return Ln(this),this.i=null,o=Cr(this,o),Zf(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[B]),this.h+=1,this},r.get=function(o,B){return o?(o=ed(this,o),o.length>0?String(o[0]):B):B};function td(o,B,f){Xf(o,B),f.length>0&&(o.i=null,o.g.set(Cr(o,B),A(f)),o.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],B=Array.from(this.g.keys());for(let p=0;p<B.length;p++){var f=B[p];let S=xs(f);f=ed(this,f);for(let P=0;P<f.length;P++){let H=S;f[P]!==""&&(H+="="+xs(f[P])),o.push(H)}}return this.i=o.join("&")};function nd(o){let B=new Gs;return B.i=o.i,o.g&&(B.g=new Map(o.g),B.h=o.h),B}function Cr(o,B){return B=String(B),o.j&&(B=B.toLowerCase()),B}function DE(o,B){B&&!o.j&&(Ln(o),o.i=null,o.g.forEach(function(f,p){let S=p.toLowerCase();p!=S&&(Xf(this,p),td(this,S,f))},o)),o.j=B}function IE(o,B){let f=new Os;if(a.Image){let p=new Image;p.onload=h(Bn,f,"TestLoadImage: loaded",!0,B,p),p.onerror=h(Bn,f,"TestLoadImage: error",!1,B,p),p.onabort=h(Bn,f,"TestLoadImage: abort",!1,B,p),p.ontimeout=h(Bn,f,"TestLoadImage: timeout",!1,B,p),a.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else B(!1)}function TE(o,B){let f=new Os,p=new AbortController,S=setTimeout(()=>{p.abort(),Bn(f,"TestPingServer: timeout",!1,B)},1e4);fetch(o,{signal:p.signal}).then(P=>{clearTimeout(S),P.ok?Bn(f,"TestPingServer: ok",!0,B):Bn(f,"TestPingServer: server error",!1,B)}).catch(()=>{clearTimeout(S),Bn(f,"TestPingServer: error",!1,B)})}function Bn(o,B,f,p,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),p(f)}catch{}}function AE(){this.g=new uE}function Ea(o){this.i=o.Sb||null,this.h=o.ab||!1}d(Ea,Pf),Ea.prototype.g=function(){return new _a(this.i,this.h)};function _a(o,B){ze.call(this),this.H=o,this.o=B,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(_a,ze),r=_a.prototype,r.open=function(o,B){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=B,this.readyState=1,Hs(this)},r.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let B={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(B.body=o),(this.H||a).fetch(new Request(this.D,B)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Us(this)),this.readyState=0},r.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Hs(this)),this.g&&(this.readyState=3,Hs(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;rd(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function rd(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}r.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var B=o.value?o.value:new Uint8Array(0);(B=this.B.decode(B,{stream:!o.done}))&&(this.response=this.responseText+=B)}o.done?Us(this):Hs(this),this.readyState==3&&rd(this)}},r.Oa=function(o){this.g&&(this.response=this.responseText=o,Us(this))},r.Na=function(o){this.g&&(this.response=o,Us(this))},r.ga=function(){this.g&&Us(this)};function Us(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Hs(o)}r.setRequestHeader=function(o,B){this.A.append(o,B)},r.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],B=this.h.entries();for(var f=B.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=B.next();return o.join(`\r
`)};function Hs(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(_a.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function sd(o){let B="";return ha(o,function(f,p){B+=p,B+=":",B+=f,B+=`\r
`}),B}function Uu(o,B,f){e:{for(p in f){var p=!1;break e}p=!0}p||(f=sd(f),typeof o=="string"?f!=null&&xs(f):ye(o,B,f))}function Ie(o){ze.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Ie,ze);var bE=/^https?$/i,vE=["POST","PUT"];r=Ie.prototype,r.Fa=function(o){this.H=o},r.ea=function(o,B,f,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);B=B?B.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Mf.g(),this.g.onreadystatechange=_(l(this.Ca,this));try{this.B=!0,this.g.open(B,String(o),!0),this.B=!1}catch(P){id(this,P);return}if(o=f||"",f=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var S in p)f.set(S,p[S]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let P of p.keys())f.set(P,p.get(P));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(f.keys()).find(P=>P.toLowerCase()=="content-type"),S=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(vE,B,void 0)>=0)||p||S||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[P,H]of f)this.g.setRequestHeader(P,H);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(P){id(this,P)}};function id(o,B){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=B,o.o=5,ad(o),ya(o)}function ad(o){o.A||(o.A=!0,Ze(o,"complete"),Ze(o,"error"))}r.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Ze(this,"complete"),Ze(this,"abort"),ya(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ya(this,!0)),Ie.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?od(this):this.Xa())},r.Xa=function(){od(this)};function od(o){if(o.h&&typeof i<"u"){if(o.v&&hn(o)==4)setTimeout(o.Ca.bind(o),0);else if(Ze(o,"readystatechange"),hn(o)==4){o.h=!1;try{let P=o.ca();e:switch(P){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var B=!0;break e;default:B=!1}var f;if(!(f=B)){var p;if(p=P===0){let H=String(o.D).match($f)[1]||null;!H&&a.self&&a.self.location&&(H=a.self.location.protocol.slice(0,-1)),p=!bE.test(H?H.toLowerCase():"")}f=p}if(f)Ze(o,"complete"),Ze(o,"success");else{o.o=6;try{var S=hn(o)>2?o.g.statusText:""}catch{S=""}o.l=S+" ["+o.ca()+"]",ad(o)}}finally{ya(o)}}}}function ya(o,B){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let f=o.g;o.g=null,B||Ze(o,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function hn(o){return o.g?o.g.readyState:0}r.ca=function(){try{return hn(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(o){if(this.g){var B=this.g.responseText;return o&&B.indexOf(o)==0&&(B=B.substring(o.length)),oE(B)}};function ud(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function SE(o){let B={};o=(o.g&&hn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(y(o[p]))continue;var f=fE(o[p]);let S=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let P=B[S]||[];B[S]=P,P.push(f)}tE(B,function(p){return p.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function qs(o,B,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||B}function cd(o){this.za=0,this.i=[],this.j=new Os,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=qs("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=qs("baseRetryDelayMs",5e3,o),this.Za=qs("retryDelaySeedMs",1e4,o),this.Ta=qs("forwardChannelMaxRetries",2,o),this.va=qs("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Kf(o&&o.concurrentRequestLimit),this.Ba=new AE,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=cd.prototype,r.ka=8,r.I=1,r.connect=function(o,B,f,p){et(0),this.W=o,this.H=B||{},f&&p!==void 0&&(this.H.OSID=f,this.H.OAID=p),this.F=this.X,this.J=md(this,null,this.W),Da(this)};function Hu(o){if(ld(o),o.I==3){var B=o.V++,f=St(o.J);if(ye(f,"SID",o.M),ye(f,"RID",B),ye(f,"TYPE","terminate"),js(o,f),B=new cn(o,o.j,B),B.M=2,B.A=ma(St(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(B.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=B.A,f=!0),f||(B.g=Ed(B.j,null),B.g.ea(B.A)),B.F=Date.now(),ga(B)}gd(o)}function wa(o){o.g&&(ju(o),o.g.cancel(),o.g=null)}function ld(o){wa(o),o.v&&(a.clearTimeout(o.v),o.v=null),Ia(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Da(o){if(!Jf(o.h)&&!o.m){o.m=!0;var B=o.Ea;De||E(),pe||(De(),pe=!0),T.add(B,o),o.D=0}}function RE(o,B){return zf(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=B.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Ps(l(o.Ea,o,B),Cd(o,o.D)),o.D++,!0)}r.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let S=new cn(this,this.j,o),P=this.o;if(this.U&&(P?(P=wf(P),If(P,this.U)):P=this.U),this.u!==null||this.R||(S.J=P,P=null),this.S)e:{for(var B=0,f=0;f<this.i.length;f++){t:{var p=this.i[f];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(B+=p,B>4096){B=f;break e}if(B===4096||f===this.i.length-1){B=f+1;break e}}B=1e3}else B=1e3;B=hd(this,S,B),f=St(this.J),ye(f,"RID",o),ye(f,"CVER",22),this.G&&ye(f,"X-HTTP-Session-Id",this.G),js(this,f),P&&(this.R?B="headers="+xs(sd(P))+"&"+B:this.u&&Uu(f,this.u,P)),Mu(this.h,S),this.Ra&&ye(f,"TYPE","init"),this.S?(ye(f,"$req",B),ye(f,"SID","null"),S.U=!0,Fu(S,f,null)):Fu(S,f,B),this.I=2}}else this.I==3&&(o?Bd(this,o):this.i.length==0||Jf(this.h)||Bd(this))};function Bd(o,B){var f;B?f=B.l:f=o.V++;let p=St(o.J);ye(p,"SID",o.M),ye(p,"RID",f),ye(p,"AID",o.K),js(o,p),o.u&&o.o&&Uu(p,o.u,o.o),f=new cn(o,o.j,f,o.D+1),o.u===null&&(f.J=o.o),B&&(o.i=B.G.concat(o.i)),B=hd(o,f,1e3),f.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),Mu(o.h,f),Fu(f,p,B)}function js(o,B){o.H&&ha(o.H,function(f,p){ye(B,p,f)}),o.l&&ha({},function(f,p){ye(B,p,f)})}function hd(o,B,f){f=Math.min(o.i.length,f);let p=o.l?l(o.l.Ka,o.l,o):null;e:{var S=o.i;let se=-1;for(;;){let Oe=["count="+f];se==-1?f>0?(se=S[0].g,Oe.push("ofs="+se)):se=0:Oe.push("ofs="+se);let me=!0;for(let Le=0;Le<f;Le++){var P=S[Le].g;let Rt=S[Le].map;if(P-=se,P<0)se=Math.max(0,S[Le].g-100),me=!1;else try{P="req"+P+"_"||"";try{var H=Rt instanceof Map?Rt:Object.entries(Rt);for(let[Vn,fn]of H){let dn=fn;u(fn)&&(dn=Ru(fn)),Oe.push(P+Vn+"="+encodeURIComponent(dn))}}catch(Vn){throw Oe.push(P+"type="+encodeURIComponent("_badmap")),Vn}}catch{p&&p(Rt)}}if(me){H=Oe.join("&");break e}}H=void 0}return o=o.i.splice(0,f),B.G=o,H}function fd(o){if(!o.g&&!o.v){o.Y=1;var B=o.Da;De||E(),pe||(De(),pe=!0),T.add(B,o),o.A=0}}function qu(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Ps(l(o.Da,o),Cd(o,o.A)),o.A++,!0)}r.Da=function(){if(this.v=null,dd(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Ps(l(this.Wa,this),o)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,et(10),wa(this),dd(this))};function ju(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function dd(o){o.g=new cn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var B=St(o.na);ye(B,"RID","rpc"),ye(B,"SID",o.M),ye(B,"AID",o.K),ye(B,"CI",o.F?"0":"1"),!o.F&&o.ia&&ye(B,"TO",o.ia),ye(B,"TYPE","xmlhttp"),js(o,B),o.u&&o.o&&Uu(B,o.u,o.o),o.O&&(o.g.H=o.O);var f=o.g;o=o.ba,f.M=1,f.A=ma(St(B)),f.u=null,f.R=!0,Hf(f,o)}r.Va=function(){this.C!=null&&(this.C=null,wa(this),qu(this),et(19))};function Ia(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function pd(o,B){var f=null;if(o.g==B){Ia(o),ju(o),o.g=null;var p=2}else if(Vu(o.h,B))f=B.G,Qf(o.h,B),p=1;else return;if(o.I!=0){if(B.o)if(p==1){f=B.u?B.u.length:0,B=Date.now()-B.F;var S=o.D;p=pa(),Ze(p,new kf(p,f)),Da(o)}else fd(o);else if(S=B.m,S==3||S==0&&B.X>0||!(p==1&&RE(o,B)||p==2&&qu(o)))switch(f&&f.length>0&&(B=o.h,B.i=B.i.concat(f)),S){case 1:kn(o,5);break;case 4:kn(o,10);break;case 3:kn(o,6);break;default:kn(o,2)}}}function Cd(o,B){let f=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(f*=2),f*B}function kn(o,B){if(o.j.info("Error code "+B),B==2){var f=l(o.bb,o),p=o.Ua;let S=!p;p=new ln(p||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ls(p,"https"),ma(p),S?IE(p.toString(),f):TE(p.toString(),f)}else et(2);o.I=0,o.l&&o.l.pa(B),gd(o),ld(o)}r.bb=function(o){o?(this.j.info("Successfully pinged google.com"),et(2)):(this.j.info("Failed to ping google.com"),et(1))};function gd(o){if(o.I=0,o.ja=[],o.l){let B=Wf(o.h);(B.length!=0||o.i.length!=0)&&(C(o.ja,B),C(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function md(o,B,f){var p=f instanceof ln?St(f):new ln(f);if(p.g!="")B&&(p.g=B+"."+p.g),ks(p,p.u);else{var S=a.location;p=S.protocol,B=B?B+"."+S.hostname:S.hostname,S=+S.port;let P=new ln(null);p&&Ls(P,p),B&&(P.g=B),S&&ks(P,S),f&&(P.h=f),p=P}return f=o.G,B=o.wa,f&&B&&ye(p,f,B),ye(p,"VER",o.ka),js(o,p),p}function Ed(o,B,f){if(B&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return B=o.Aa&&!o.ma?new Ie(new Ea({ab:f})):new Ie(o.ma),B.Fa(o.L),B}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function _d(){}r=_d.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function Ta(){}Ta.prototype.g=function(o,B){return new ut(o,B)};function ut(o,B){ze.call(this),this.g=new cd(B),this.l=o,this.h=B&&B.messageUrlParams||null,o=B&&B.messageHeaders||null,B&&B.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=B&&B.initMessageHeaders||null,B&&B.messageContentType&&(o?o["X-WebChannel-Content-Type"]=B.messageContentType:o={"X-WebChannel-Content-Type":B.messageContentType}),B&&B.sa&&(o?o["X-WebChannel-Client-Profile"]=B.sa:o={"X-WebChannel-Client-Profile":B.sa}),this.g.U=o,(o=B&&B.Qb)&&!y(o)&&(this.g.u=o),this.A=B&&B.supportsCrossDomainXhr||!1,this.v=B&&B.sendRawJson||!1,(B=B&&B.httpSessionIdParam)&&!y(B)&&(this.g.G=B,o=this.h,o!==null&&B in o&&(o=this.h,B in o&&delete o[B])),this.j=new gr(this)}d(ut,ze),ut.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ut.prototype.close=function(){Hu(this.g)},ut.prototype.o=function(o){var B=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.v&&(f={},f.__data__=Ru(o),o=f);B.i.push(new CE(B.Ya++,o)),B.I==3&&Da(B)},ut.prototype.N=function(){this.g.l=null,delete this.j,Hu(this.g),delete this.g,ut.Z.N.call(this)};function yd(o){Nu.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var B=o.__sm__;if(B){e:{for(let f in B){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,B=B!==null&&o in B?B[o]:void 0),this.data=B}else this.data=o}d(yd,Nu);function wd(){Pu.call(this),this.status=1}d(wd,Pu);function gr(o){this.g=o}d(gr,_d),gr.prototype.ra=function(){Ze(this.g,"a")},gr.prototype.qa=function(o){Ze(this.g,new yd(o))},gr.prototype.pa=function(o){Ze(this.g,new wd)},gr.prototype.oa=function(){Ze(this.g,"b")},Ta.prototype.createWebChannel=Ta.prototype.g,ut.prototype.send=ut.prototype.o,ut.prototype.open=ut.prototype.m,ut.prototype.close=ut.prototype.close,_c=$t.createWebChannelTransport=function(){return new Ta},Ec=$t.getStatEventTarget=function(){return pa()},mc=$t.Event=xn,Oa=$t.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ca.NO_ERROR=0,Ca.TIMEOUT=8,Ca.HTTP_ERROR=6,Ws=$t.ErrorCode=Ca,Vf.COMPLETE="complete",gc=$t.EventType=Vf,Of.EventType=Rs,Rs.OPEN="a",Rs.CLOSE="b",Rs.ERROR="c",Rs.MESSAGE="d",ze.prototype.listen=ze.prototype.J,Dr=$t.WebChannel=Of,Q_=$t.FetchXmlHttpFactory=Ea,Ie.prototype.listenOnce=Ie.prototype.K,Ie.prototype.getLastError=Ie.prototype.Ha,Ie.prototype.getLastErrorCode=Ie.prototype.ya,Ie.prototype.getStatus=Ie.prototype.ca,Ie.prototype.getResponseJson=Ie.prototype.La,Ie.prototype.getResponseText=Ie.prototype.la,Ie.prototype.send=Ie.prototype.ea,Ie.prototype.setWithCredentials=Ie.prototype.Fa,Cc=$t.XhrIo=Ie}).apply(typeof Pa<"u"?Pa:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.1
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var x=class Gn{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Gn.CLASS_NL|Gn.DOT_NL;static PERL=Gn.CLASS_NL|Gn.ONE_LINE|Gn.PERL_X|Gn.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3},Ke={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Zs=128,Ac=new Int32Array(Zs),bc=new Int32Array(Zs),xa=65535;for(let r=0;r<Zs;r++)r>=97&&r<=122?Ac[r]=r-32:Ac[r]=r,r>=65&&r<=90?bc[r]=r+32:bc[r]=r;var L=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Zs)return Ac[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>xa?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>xa?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Zs)return bc[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>xa?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>xa?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},g=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},W_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",xp=new Uint8Array(256);for(let r=0;r<64;r++)xp[W_.charCodeAt(r)]=r;var Fp=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=xp[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},m=(r,e)=>{let t=Fp(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let u=0;u<n;u++)i+=t[a++],s[u*3]=i,i+=t[a++],s[u*3+1]=i,s[u*3+2]=e?1:t[a++];return s},$_=r=>{let e=Fp(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},Fa=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},tt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=$_("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new g(m("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Fa({C:()=>new g(m("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new g(m("AfgDgB",!0)),Cf:()=>new g(m("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new g(m("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new g(m("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new g(m("gg2B--B",!0)),L:()=>new g(m("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new g(m("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new g(m("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new g(m("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new g(m("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new g(m("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new g(m("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new g(m("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new g(m("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new g(m("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new g(m("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new g(m("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new g(m("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new g(m("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new g(m("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new g(m("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new g(m("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new g(m("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new g(m("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new g(m("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new g(m("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new g(m("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new g(m("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new g(m("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new g(m("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new g(m("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new g(m("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new g(m("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new g(m("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new g(m("ohIA",!0)),Zp:()=>new g(m("phIA",!0)),Zs:()=>new g(m("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new g(m("wBJIFbF",!0)),Alphabetic:()=>new g(m("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new g(m("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new g(m("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new g(m("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new g(m("7-8DE",!0)),Emoji_Modifier_Base:()=>new g(m("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new g(m("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new g(m("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new g(m("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new g(m("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new g(m("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new g(m("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new g(m("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new g(m("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new g(m("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Fa({Adlam:()=>new g(m("go6DrCFJFB",!0)),Ahom:()=>new g(m("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new g(m("ggxCmS",!0)),Arabic:()=>new g(m("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new g(m("xpBlBDxBDCks9BE",!0)),Avestan:()=>new g(m("g4iC1BEG",!0)),Balinese:()=>new g(m("g4GsCCxB",!0)),Bamum:()=>new g(m("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new g(m("w26CdDF",!0)),Batak:()=>new g(m("g+GzBJD",!0)),Bengali:()=>new g(m("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new g(m("g17CYDY",!0)),Bhaiksuki:()=>new g(m("ggnCICsBCNLc",!0)),Bopomofo:()=>new g(m("qXB6wLqBxDf",!0)),Brahmi:()=>new g(m("ggkCtCFjBKA",!0)),Braille:()=>new g(m("ggK-H",!0)),Buginese:()=>new g(m("gwGbDB",!0)),Buhid:()=>new g(m("g6FT",!0)),Canadian_Aboriginal:()=>new g(m("ggF-TxRlC7tgCP",!0)),Carian:()=>new g(m("g1gCwB",!0)),Caucasian_Albanian:()=>new g(m("wphCzBMA",!0)),Chakma:()=>new g(m("gokC0BCR",!0)),Cham:()=>new g(m("gwqB2BKNDJDD",!0)),Cherokee:()=>new g(m("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new g(m("w9jCb",!0)),Common:()=>new g(m("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new g(m("ifNxkKzDGG",!0)),Cuneiform:()=>new g(m("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new g(m("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new g(m("w8rCiD",!0)),Cyrillic:()=>new g(m("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new g(m("gghCvC",!0)),Devanagari:()=>new g(m("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new g(m("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new g(m("ggmC7B",!0)),Duployan:()=>new g(m("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new g(m("ggsC1iBL68D",!0)),Elbasan:()=>new g(m("gohCnB",!0)),Elymaic:()=>new g(m("g-jCW",!0)),Ethiopic:()=>new g(m("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new g(m("gqjClBEcJB",!0)),Georgian:()=>new g(m("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new g(m("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new g(m("w5gCa",!0)),Grantha:()=>new g(m("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new g(m("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new g(m("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new g(m("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new g(m("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new g(m("go4C5B",!0)),Han:()=>new g(m("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new g(m("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new g(m("gojCnBJJ",!0)),Hanunoo:()=>new g(m("g5FU",!0)),Hatran:()=>new g(m("gniCSCBGE",!0)),Hebrew:()=>new g(m("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new g(m("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new g(m("giiCVCI",!0)),Inherited:()=>new g(m("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new g(m("g7iCSGH",!0)),Inscriptional_Parthian:()=>new g(m("g6iCVDH",!0)),Javanese:()=>new g(m("gsqBtCDJFB",!0)),Kaithi:()=>new g(m("gkkCiCLA",!0)),Kannada:()=>new g(m("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new g(m("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new g(m("g4nCQCoBEc",!0)),Kayah_Li:()=>new g(m("goqBtBCA",!0)),Kharoshthi:()=>new g(m("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new g(m("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new g(m("g8F9CDJHJnPf",!0)),Khojki:()=>new g(m("gwkCRCuB",!0)),Khudawadi:()=>new g(m("w1kC6BGJ",!0)),Kirat_Rai:()=>new g(m("gq7C5B",!0)),Lao:()=>new g(m("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new g(m("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new g(m("ggH3BEOEC",!0)),Limbu:()=>new g(m("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new g(m("gwhC2JKVLH",!0)),Linear_B:()=>new g(m("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new g(m("wmpBvBx1eA",!0)),Lycian:()=>new g(m("g0gCc",!0)),Lydian:()=>new g(m("gpiCZGA",!0)),Mahajani:()=>new g(m("wqkCmB",!0)),Makasar:()=>new g(m("g3nCY",!0)),Malayalam:()=>new g(m("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new g(m("giCbDA",!0)),Manichaean:()=>new g(m("g2iCmBFL",!0)),Marchen:()=>new g(m("wjnCfDVCN",!0)),Masaram_Gondi:()=>new g(m("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new g(m("gy7C6C",!0)),Meetei_Mayek:()=>new g(m("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new g(m("gg6DkGDP",!0)),Meroitic_Cursive:()=>new g(m("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new g(m("gsiCf",!0)),Miao:()=>new g(m("g47CqCF4BIQ",!0)),Modi:()=>new g(m("gwlCkCMJ",!0)),Mongolian:()=>new g(m("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new g(m("gy6CeCJFB",!0)),Multani:()=>new g(m("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new g(m("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new g(m("gkiCeJI",!0)),Nag_Mundari:()=>new g(m("wm5DpB",!0)),Nandinagari:()=>new g(m("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new g(m("gsGrBFZHKEB",!0)),Newa:()=>new g(m("gglC7CCE",!0)),Nko:()=>new g(m("g+B6BDC",!0)),Nushu:()=>new g(m("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new g(m("go4DsBENDJFB",!0)),Ogham:()=>new g(m("g0Fc",!0)),Ol_Chiki:()=>new g(m("wiHvB",!0)),Ol_Onal:()=>new g(m("wu5DqBFA",!0)),Old_Hungarian:()=>new g(m("gkjCyBOyBIF",!0)),Old_Italic:()=>new g(m("g4gCjBKC",!0)),Old_North_Arabian:()=>new g(m("g0iCf",!0)),Old_Permic:()=>new g(m("w6gCqB",!0)),Old_Persian:()=>new g(m("g9gCjBFN",!0)),Old_Sogdian:()=>new g(m("g4jCnB",!0)),Old_South_Arabian:()=>new g(m("gziCf",!0)),Old_Turkic:()=>new g(m("ggjCoC",!0)),Old_Uyghur:()=>new g(m("w7jCZ",!0)),Oriya:()=>new g(m("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new g(m("wlhCjBFjB",!0)),Osmanya:()=>new g(m("gkhCdDJ",!0)),Pahawh_Hmong:()=>new g(m("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new g(m("gjiCf",!0)),Pau_Cin_Hau:()=>new g(m("g2mC4B",!0)),Phags_Pa:()=>new g(m("giqB3B",!0)),Phoenician:()=>new g(m("goiCbEA",!0)),Psalter_Pahlavi:()=>new g(m("g8iCRIDNG",!0)),Rejang:()=>new g(m("wpqBjBMA",!0)),Runic:()=>new g(m("g1FqCEK",!0)),Samaritan:()=>new g(m("ggCtBDO",!0)),Saurashtra:()=>new g(m("gkqBlCJL",!0)),Sharada:()=>new g(m("gskC-ChsCH",!0)),Shavian:()=>new g(m("wihCvB",!0)),Siddham:()=>new g(m("gslC1BDlB",!0)),Sidetic:()=>new g(m("gqiCZ",!0)),SignWriting:()=>new g(m("gg2DrUQECO",!0)),Sinhala:()=>new g(m("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new g(m("w5jCpB",!0)),Sora_Sompeng:()=>new g(m("wmkCYIJ",!0)),Soyombo:()=>new g(m("wymCyC",!0)),Sundanese:()=>new g(m("g8G-BhIH",!0)),Sunuwar:()=>new g(m("g+mChBPJ",!0)),Syloti_Nagri:()=>new g(m("ggqBsB",!0)),Syriac:()=>new g(m("g4BNC7BDCxIK",!0)),Tagalog:()=>new g(m("g4FVKA",!0)),Tagbanwa:()=>new g(m("g7FMCCCB",!0)),Tai_Le:()=>new g(m("wqGdDE",!0)),Tai_Tham:()=>new g(m("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new g(m("g0qBiCZE",!0)),Tai_Yo:()=>new g(m("g25DeCVJB",!0)),Takri:()=>new g(m("g0lC5BHJ",!0)),Tamil:()=>new g(m("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new g(m("wz6CuCCJ",!0)),Tangut:()=>new g(m("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new g(m("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new g(m("g8BxB",!0)),Thai:()=>new g(m("hwD5BGb",!0)),Tibetan:()=>new g(m("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new g(m("wpL3BIBPA",!0)),Tirhuta:()=>new g(m("gklCnCJJ",!0)),Todhri:()=>new g(m("guhCzB",!0)),Tolong_Siki:()=>new g(m("wtnCrBFJ",!0)),Toto:()=>new g(m("w04De",!0)),Tulu_Tigalari:()=>new g(m("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new g(m("g8gCdCA",!0)),Unknown:()=>new g(m("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new g(m("gopBrJ",!0)),Vithkuqi:()=>new g(m("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new g(m("g24D5BGA",!0)),Warang_Citi:()=>new g(m("glmCyCNA",!0)),Yezidi:()=>new g(m("g0jCpBCCDB",!0)),Yi:()=>new g(m("ggoBskBE2B",!0)),Zanabazar_Square:()=>new g(m("gwmCnC",!0))});static FOLD_CATEGORIES=new Fa({L:()=>new g(m("laA",!0)),LC:()=>new g(m("laA",!0)),Ll:()=>new g(m("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new g(m("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new g(m("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new g(m("5cgBgBlgHAB",!1)),Mn:()=>new g(m("5cgBgBlgHAB",!1)),Emoji:()=>new g(m("8mJA",!0)),Extended_Pictographic:()=>new g(m("8mJA",!0)),Lowercase:()=>new g(m("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new g(m("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new g(m("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Fa({Common:()=>new g(m("8cgBgB",!1)),Greek:()=>new g(m("1FwUwU",!1)),Inherited:()=>new g(m("5cgBgBlgHAB",!1))})},yc=null,j=class Ve{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Ve.RUNE_ERROR||e>=Ve.MIN_HIGH_SURROGATE&&e<=Ve.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),u=e.getHi(i);if(a<=t&&t<=u){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=Ve.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ve.is32(e,t)}static isPrint(e){return e<=Ve.MAX_LATIN1?e>=32&&e<Ve.MAX_ASCII||e>=161&&e!==173:Ve.is(tt.Print,e)}static simpleFold(e){if(tt.CASE_ORBIT.has(e))return tt.CASE_ORBIT.get(e);if(e<=Ve.MAX_ASCII){let t=L.toLowerCase(e);return t!==e?t:L.toUpperCase(e)}return e}static foldOrbits(){if(yc===null){let e=Array.from(tt.CASE_ORBIT.keys());for(let i=0;i<=Ve.MAX_ASCII;i++)tt.CASE_ORBIT.has(i)||e.push(i);let t=e.filter(i=>Ve.simpleFold(i)!==i).sort((i,a)=>i-a),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let a=Ve.simpleFold(t[i]);a!==t[i];a=Ve.simpleFold(a))s.push(a)}n[t.length]=s.length,yc={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return yc}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ve.MAX_ASCII&&t<=Ve.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Ve.simpleFold(e);n!==e;n=Ve.simpleFold(n))if(n===t)return!0;return!1}},ei=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},de=class extends ei{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Ys=class extends ei{constructor(r){super(r),this.name="RE2JSCompileException"}},it=class extends ei{constructor(r){super(r),this.name="RE2JSGroupException"}},Lp=class extends ei{constructor(r){super(r),this.name="RE2JSFlagsException"}},Ua=class extends ei{constructor(r){super(r),this.name="RE2JSInternalException"}},Pc=256,kp=new Uint8Array(Pc);for(let r=0;r<Pc;r++)kp[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var wc=null,Dc=null,V=class fe{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:fe.typeName(e)}static checkPattern(e){if(!fe.isString(e))throw new TypeError(`The pattern must be a string, not ${fe.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(fe.checkInput(e),!fe.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!fe.isString(e)&&!fe.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${fe.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;fe.checkLength(e.length);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let s=e[n];t[n]=typeof s=="number"?s:fe.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${fe.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>fe.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${fe.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!fe.isString(e))throw new TypeError(`${t} must be a string, not ${fe.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!fe.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${fe.typeName(e)}`)}static checkFlags(e){let t=Ke.MULTILINE|Ke.DOTALL|Ke.CASE_INSENSITIVE|Ke.DISABLE_UNICODE_GROUPS|Ke.LONGEST_MATCH|Ke.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new Lp("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return L.CODES[0]<=e&&e<=L.CODES[9]||L.CODES.a<=e&&e<=L.CODES.z||L.CODES.A<=e&&e<=L.CODES.Z}static unhex(e){return L.CODES[0]<=e&&e<=L.CODES[9]?e-L.CODES[0]:L.CODES.a<=e&&e<=L.CODES.f?e-L.CODES.a+10:L.CODES.A<=e&&e<=L.CODES.F?e-L.CODES.A+10:-1}static escapeRune(e){let t="";if(j.isPrint(e))fe.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case L.CODES['"']:t+='\\"';break;case L.CODES["\\"]:t+="\\\\";break;case L.CODES["	"]:t+="\\t";break;case L.CODES[`
`]:t+="\\n";break;case L.CODES["\r"]:t+="\\r";break;case L.CODES["\b"]:t+="\\b";break;case L.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>j.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Pc?kp[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=fe.EMPTY_BEGIN_TEXT|fe.EMPTY_BEGIN_LINE),e===10&&(n|=fe.EMPTY_BEGIN_LINE),t<0&&(n|=fe.EMPTY_END_TEXT|fe.EMPTY_END_LINE),t===10&&(n|=fe.EMPTY_END_LINE),fe.isWordRune(e)!==fe.isWordRune(t)?n|=fe.EMPTY_WORD_BOUNDARY:n|=fe.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return fe.checkString(e,"The text to quote"),fe.toText(e).split("").map(t=>fe.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>j.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return wc||(wc=new TextEncoder),wc.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===j.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===j.MIN_LOW_SURROGATE?(i=j.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){Dc||(Dc=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return Dc.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],u=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(u&63)<<6|c&63)-j.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(j.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(j.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],u=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|u&63)}}return t.join("")}}},Vp=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},Kn=class vc{static Encoding=Vp(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===vc.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===vc.Encoding.UTF_16}},rp=class extends Kn{constructor(r=null){super(),this.given=r,this.bytes=V.toBytes(r),this.bytes!==null&&V.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return Kn.Encoding.UTF_8}asCharSequence(){return V.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},Y_=class extends Kn{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return Kn.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return V.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},jn=class{static utf16(r){return V.checkStringInput(r),new Y_(V.toText(r))}static utf8(r){return V.checkInput(r),V.isByteArray(r)?new rp(r):new rp(V.stringToUtf8ByteArray(V.toText(r)))}},nt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},X_=class Ir extends nt{static RUNE_ERROR_STEP=j.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),V.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){let n=e.bytes;if(n.length===0)return t;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){let n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return nt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return Ir.RUNE_ERROR_STEP;if(e+n>this.end)return Ir.RUNE_ERROR_STEP;let u=this.bytes[e+1]&255;if(u<i||u>a)return Ir.RUNE_ERROR_STEP;if(s=s<<6|u&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return Ir.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Ir.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:j.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){let s=this.bytes[e]&255;n=s<128?s:j.RUNE_ERROR}return V.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,u=typeof e.indexOf=="function",c=n;for(;c<=a;){if(u){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},Z_=class extends nt{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){let t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return nt.EOF();let e=this.charSequence.charCodeAt(r);if(e<j.MIN_HIGH_SURROGATE||e>j.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=j.MIN_LOW_SURROGATE&&t<=j.MAX_LOW_SURROGATE?(e-j.MIN_HIGH_SURROGATE)*1024+(t-j.MIN_LOW_SURROGATE)+j.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return V.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},Ce=class{static fromUTF8(r,e=0,t=r.length,n=t){return new X_(V.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return V.checkStringInput(r),r=V.toText(r),t=t??r.length,new Z_(r,e,t,n??t)}},sp=class Mp{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return V.checkString(e,"The text to quote"),e=V.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===L.CODES["\\"]||s===L.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===L.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof Kn?this.resetMatcherInput(t):V.isByteArray(t)?this.resetMatcherInput(jn.utf8(t)):this.resetMatcherInput(jn.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=x.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof Kn||(V.isByteArray(e)?e=jn.utf8(e):e=jn.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(V.isString(e)){e=V.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new it(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(V.isString(e)){e=V.toText(e);let t=this.namedGroups[e];if(!Number.isFinite(t))throw new it(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(V.isString(e)){e=V.toText(e);let s=this.namedGroups[e];if(!Number.isFinite(s))throw new it(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new it("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new it(`Group index out of bounds: ${V.describe(e)}`);if(!this.hasMatch)throw new it("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new it("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,x.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,x.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new it(`start index out of bounds: ${V.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?Ce.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):Ce.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,x.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?V.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(V.checkString(e,"The replacement"),e=V.toText(e));let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===L.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new it("character to be escaped is missing");n=i,i++;continue}if(a===L.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new it("Illegal group reference: group index is missing");let u=e.codePointAt(i+1);if(L.CODES[0]<=u&&u<=L.CODES[9]){let c=u-L.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<L.CODES[0]||d>L.CODES[9]||c*10+d-L.CODES[0]>this.patternGroupCount)break;c=c*10+d-L.CODES[0]}if(c>this.patternGroupCount)throw new it(`n > number of groups: ${c}`);let h=this.group(c);h!==null&&(t+=h),i=l,n=i}else if(u===L.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==L.CODES["}"];)c++;if(c>=s)throw new it("named capture group is missing trailing '}'");let l=e.substring(i+2,c),h=this.group(l);h!==null&&(t+=h),i=c+1,n=i}else throw new it("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=u=>u>=48&&u<=57,n=this.patternGroupCount,s="",i=0,a=!1;for(;i<e.length;){let u=e.indexOf("$",i);if(u<0)break;s+=e.substring(i,u),i=u;let c=e.charCodeAt(i+1);if(c===L.CODES.$)s+="$",i+=2;else if(c===L.CODES["&"])s+=this.group(0),i+=2;else if(c===L.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===L.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let l=1,h=c-48,d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(l=2,h=h*10+d-48),h>=1&&h<=n){let _=this.group(h);_!==null&&(s+=_)}else s+=e.substring(i,i+1+l);i+=1+l}else if(c===L.CODES["<"]&&this.hasNamedGroups){let l=a?-1:e.indexOf(">",i+2);if(l<0)a=!0,s+="$<",i+=2;else{let h=e.substring(i+2,l);if(Object.hasOwn(this.namedGroups,h)){let d=this.group(h);d!==null&&(s+=d)}i=l+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){V.checkReplacement(e);let s="";this.reset();let i=typeof e=="function",a=i?"":V.toText(e),u=null;if(i){if(this.groupCount()>=Mp.MAX_REPLACER_ARGS)throw new it("Too many capture groups to safely invoke replacer function");u=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,u):this.appendReplacement(a,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},N=class Me{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Me.RUNE<=e&&e<=Me.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=V.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&x.FOLD_CASE)!==0?j.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&x.FOLD_CASE)!==0?j.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Me.ALT:return`alt -> ${this.out}, ${this.arg}`;case Me.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Me.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Me.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Me.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Me.FAIL:return"fail";case Me.NOP:return`nop -> ${this.out}`;case Me.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Me.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Me.RUNE:return this.runes===null?"rune <null>":["rune ",Me.escapeRunes(this.runes),(this.arg&x.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Me.RUNE1:return`rune1 ${Me.escapeRunes(this.runes)} -> ${this.out}`;case Me.RUNE_ANY:return`any -> ${this.out}`;case Me.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},ip=class Gp{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Gp.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},ey=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Up=class Sc{static MAX_LOOP_COPY=32;static fromRE2(e){let t=new Sc;return t.prog=e.prog,t.re2=e,t.q0=new ip(t.prog.numInst()),t.q1=new ip(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?V.emptyInts():V.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===V.EMPTY_ALL||(n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,u=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let h=a&&s!==null,d=this.q0,_=this.q1,A=e.step(c),C=A>>3,F=A&7,k=-1,q=0;A!==nt.EOF()&&(A=e.step(c+F),k=A>>3,q=A&7);let $=e.context(c);for(a&&(l?this.restoreLookbehinds(s,d,$):this.spawnLookbehinds(d,c,$));;){if(d.mainThreads===0){if((i&V.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==x.UNANCHORED&&c>u||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&k!==this.re2.prefixRune&&e.canCheckPrefix()){let De=e.index(this.re2,c);if(De<0)break;c+=De,A=e.step(c),C=A>>3,F=A&7,A=e.step(c+F),k=A>>3,q=A&7,$=e.context(c)}}c>=u&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===u||n===x.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,$)));let Q=c+F;if($=e.context(Q),this.step(d,_,c,Q,C,$,n,c===e.endPos()),F===0||this.ncap===0&&this.matched)break;c+=F,C=k,F=q,C!==-1&&(A=e.step(c+F),k=A>>3,q=A&7);let te=d;d=_,_=te}return d.clear(),_.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===V.EMPTY_ALL)return[];if((n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,u=this.q0,c=this.q1,l=e.step(i),h=l>>3,d=l&7,_=-1,A=0;l!==nt.EOF()&&(l=e.step(i+d),_=l>>3,A=l&7);let C=i===0?V.emptyOpContext(-1,h):e.context(i),F=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(u,i,C);!(u.mainThreads===0&&((s&V.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&i!==0));){(i===0||n===x.UNANCHORED)&&i>=a&&this.add(u,this.prog.start,i,this.matchcap,0,C);let k=i+d;C=e.context(k);for(let $=0;$<u.size;$++){let Q=u.densePcs[$],te=this.prog.inst[Q];if(te.op!==N.MATCH&&!N.isRuneOp(te.op))continue;let De=u.threadOf[$]*this.ncap,pe=!1;switch(te.op){case N.MATCH:if(n===x.ANCHOR_BOTH&&i!==e.endPos())break;F.add(te.arg);break;case N.RUNE:pe=te.matchRune(h);break;case N.RUNE1:pe=h===te.runes[0];break;case N.RUNE_ANY:pe=!0;break;case N.RUNE_ANY_NOT_NL:pe=h!==10;break;default:continue}pe&&this.add(c,te.out,k,u.denseCaps,De,C)}if(u.clear(),d===0)break;i+=d,h=_,d=A,h!==-1&&(l=e.step(i+d),_=l>>3,A=l&7);let q=u;u=c,c=q}return c.clear(),Array.from(F).sort((k,q)=>k-q)}step(e,t,n,s,i,a,u,c){let l=this.re2.longest;for(let h=0;h<e.size;h++){let d=e.densePcs[h],_=this.prog.inst[d];if(_.op!==N.MATCH&&!N.isRuneOp(_.op))continue;let A=e.threadOf[h]*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[A])continue;let C=!1;switch(_.op){case N.MATCH:if(u===x.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[A+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,A)),l||(e.size=0),this.matched=!0;break;case N.RUNE:C=_.matchRune(i);break;case N.RUNE1:C=i===_.runes[0];break;case N.RUNE_ANY:C=!0;break;case N.RUNE_ANY_NOT_NL:C=i!==10;break;default:continue}C&&this.add(t,_.out,s,e.denseCaps,A,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&N.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){let i=this.ncap;if(i>Sc.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let a=0;a<i;a++)e[t+a]=n[s+a]}add(e,t,n,s,i,a){let u=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let h=e.add(t),d=this.prog.inst[t];switch(d.op){case N.FAIL:t=0;break;case N.ALT:case N.ALT_MATCH:u[c++]=d.arg,u[c++]=0,t=d.out;break;case N.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case N.NOP:t=d.out;break;case N.CAPTURE:d.arg<this.ncap&&(u[c++]=-d.arg-1,u[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case N.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case N.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case N.MATCH:case N.RUNE:case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let _=e.threads*this.ncap;e.threadOf[h]=e.threads++,_+this.ncap>e.denseCaps.length&&e.growCaps(_+this.ncap),this.copyCaps(e.denseCaps,_,s,i)}t=0;break;default:throw new Ua("unhandled")}}if(c===0)return;c-=2;let l=u[c];l<0?(s[i-l-1]=u[c+1],t=0):t=l}}},ty=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},ap=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},op=(r,e,t,n)=>r.flag===t&&ap(r.nfaStates,e)&&ap(r.matchIDs,n),Ic=[],$s=-1,La=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&Oc.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Oc=class Ge{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===N.LB_WRITE||s===N.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case N.RUNE:case N.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&x.FOLD_CASE)!==0)for(let a=j.simpleFold(i.runes[0]);a!==i.runes[0];a=j.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case N.RUNE_ANY_NOT_NL:t(10,10);break;case N.EMPTY_WIDTH:(i.arg&(V.EMPTY_BEGIN_LINE|V.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(V.EMPTY_WORD_BOUNDARY|V.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(j.MAX_LATIN1+1);for(let s=0;s<=j.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=j.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let u=this.prog.getInst(a);switch(u.op){case N.ALT:case N.ALT_MATCH:s.push(u.out),s.push(u.arg);break;case N.NOP:case N.CAPTURE:s.push(u.out);break;case N.EMPTY_WIDTH:i|=u.arg,(u.arg&~t)===0&&s.push(u.out)}}return{pcs:Array.from(n).sort((a,u)=>a-u),needflags:i}}getState(e,t,n){let s=ty(e,t,n),i=this.stateCache.get(s);if(i instanceof La){if(op(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(op(i[c],e,t,n))return i[c]}let a=Ge.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let u=new La(e,t,n);return i===void 0?this.stateCache.set(s,u):i instanceof La?this.stateCache.set(s,[i,u]):i.push(u),this.stateCount++,u}static stateCost(e,t){let n=t.length===0?0:Ge.ARRAY_OVERHEAD+Ge.ELEMENT_SIZE*t.length;return Ge.STATE_OVERHEAD+Ge.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof La?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&Ge.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Ge.FLAG_MATCH),i|=s.needflags<<Ge.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=Ge.TABLE_OVERHEAD+Ge.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===x.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===x.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let $=i[t];if($!==null)return $}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>Ge.FLAG_NEED_SHIFT,u=e.flag&Ge.FLAG_EMPTY_MASK,c=u,l=0;n===10&&(c|=V.EMPTY_END_LINE,l|=V.EMPTY_BEGIN_LINE),n===$s&&(c|=V.EMPTY_END_LINE|V.EMPTY_END_TEXT);let h=(e.flag&Ge.FLAG_LAST_WORD)!==0,d=n!==$s&&V.isWordRune(n);c|=d===h?V.EMPTY_NO_WORD_BOUNDARY:V.EMPTY_WORD_BOUNDARY;let _=e.nfaStates;(c&~u&a)!==0&&(_=this.closure(_,c).pcs);let A=[],C=!1,F=Ic;for(let $=0;$<_.length;$++){let Q=this.prog.getInst(_[$]);Q.op===N.MATCH?(C||(C=!0,F=[]),F.push(Q.arg)):n!==$s&&N.isRuneOp(Q.op)&&Q.matchRune(n)&&A.push(Q.out)}F.length>1&&F.sort(($,Q)=>$-Q),s===x.UNANCHORED&&n!==$s&&A.push(this.prog.start);let k=l;C&&(k|=Ge.FLAG_MATCH),d&&(k|=Ge.FLAG_LAST_WORD);let q=this.makeState(A,k,F);return q===null?null:(i[t]=q,q)}start(e,t){let n=e.context(t),s;if((n&V.EMPTY_BEGIN_TEXT)!==0)s=V.EMPTY_BEGIN_TEXT|V.EMPTY_BEGIN_LINE;else if((n&V.EMPTY_BEGIN_LINE)!==0)s=V.EMPTY_BEGIN_LINE;else{let a=e.step(t),u=a>=0&&V.isWordRune(a>>3);s=(n&V.EMPTY_WORD_BOUNDARY)!==0!==u?Ge.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Ic),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Ic),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let u=this.step(e,t,n,s);if(u!==null)return u;if(a.resetPos>=0&&i-a.resetPos<Ge.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(u=this.step(c,t,n,s),u)}run(e,t,n,s,i){let a=e.endPos(),u=this.latin1Class,c=n===x.UNANCHORED,l={resetPos:-1},h=t;for(;h<a;){let d=e.step(h),_=d>>3,A=d&7;if(A===0)break;let C=_<=j.MAX_LATIN1?u[_]:this.runeClass(_),F=c&&s.next!==null?s.next[C]:null;if(F===null&&(F=this.stepOrReset(s,C,_,n,h,l),F===null))return null;if(s=F,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=A}return s=this.stepOrReset(s,this.numClasses,$s,n,h,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==x.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(u,c)=>{if(n!==x.ANCHOR_BOTH||c)for(let l=0;l<u.matchIDs.length;l++)i.add(u.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((u,c)=>u-c)}},ny=32,ry=500,Tc=256,sy=262144,iy=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Tc),this.jobArg=new Uint8Array(Tc),this.jobPos=new Int32Array(Tc),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+ny-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==N.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let u=new Int32Array(s);u.set(this.jobPos),this.jobPos=u}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],u=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let h=r.prog.getInst(a);switch(h.op){case N.FAIL:break;case N.ALT:if(u){u=!1,a=h.arg;continue}else{this.push(r,a,c,!0),a=h.out;continue}case N.ALT_MATCH:{let d=r.prog.getInst(h.out);if(N.isRuneOp(d.op)){this.push(r,h.arg,c,!1),a=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),a=h.out;continue}case N.RUNE:{let d=e.step(c);if(d===nt.EOF()||!h.matchRune(d>>3))break;c+=d&7,a=h.out;continue}case N.RUNE1:{let d=e.step(c);if(d===nt.EOF()||d>>3!==h.runes[0])break;c+=d&7,a=h.out;continue}case N.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===nt.EOF()||d>>3===10)break;c+=d&7,a=h.out;continue}case N.RUNE_ANY:{let d=e.step(c);if(d===nt.EOF())break;c+=d&7,a=h.out;continue}case N.CAPTURE:if(u){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,a,this.cap[h.arg],!0),this.cap[h.arg]=c),a=h.out;continue}case N.EMPTY_WIDTH:{let d=e.context(c);if((h.arg&~d)!==0)break;a=h.out;continue}case N.NOP:a=h.out;continue;case N.MATCH:{if(s===x.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case N.LB_WRITE:case N.LB_CHECK:throw new Ua("Backtracker cannot evaluate Lookbehind instructions");default:throw new Ua("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},ka=[],Va=class Hp{static shouldBacktrack(e){return e.numInst()<=ry}static maxBitStateLen(e){return Hp.shouldBacktrack(e)?Math.floor(sy/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===V.EMPTY_ALL||(s===x.ANCHOR_START||s===x.ANCHOR_BOTH)&&n!==0||(a&V.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let u=ka.length>0?ka.pop():new iy,c=t.endPos();u.reset(e.prog,c,i);let l=!1;if((a&V.EMPTY_BEGIN_TEXT)!==0||s!==x.UNANCHORED)u.ncap>0&&(u.cap[0]=n),u.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let A=t.index(e,n);if(A<0)break;n+=A}if(u.ncap>0&&(u.cap[0]=n),u.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let _=t.step(n);d=_===nt.EOF()?0:_&7}}if(!l)return ka.push(u),null;let h=i===0?[]:V.toArray(u.matchcap.subarray(0,i));return ka.push(u),h}},up=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},ay=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,u=0,c=[],l=[],h=!0,d=-1,_=A=>{let C=A?r:e,F=A?a:u,k=A?t:n;return d>0&&C[F]<=c[d]?!1:(c.push(C[F],C[F+1]),A?a+=2:u+=2,d+=2,l.push(k),!0)};for(;a<s||u<i;)if(u>=i?h=_(!0):a>=s||e[u]<r[a]?h=_(!1):h=_(!0),!h)return null;return{merged:c,next:l}},oy=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new N(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}},uy=r=>{let e=new oy(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==N.ALT&&n.op!==N.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==N.ALT&&a.op!==N.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==N.ALT&&a.op!==N.ALT_MATCH))continue;let u=e.inst[n[s]];if(u.op===N.ALT||u.op===N.ALT_MATCH)continue;let c="out",l="arg",h=!1;a.out===t?h=!0:a.arg===t&&(h=!0,c="arg",l="out"),h&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},cy=r=>{let e=new up(r.inst.length),t=new up(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=0,a=l=>(i+=4*(l+(l>>1)+1),i<=Rc.MAX_TABLE_BYTES),u=l=>{let h=r.inst[l];switch(h.op){case N.ALT:case N.ALT_MATCH:{let d=s[h.out],_=s[h.arg];if(d&&_)return!1;if(_){let k=h.out;h.out=h.arg,h.arg=k;let q=d;d=_,_=q}d&&(s[l]=!0,h.op=N.ALT_MATCH);let A=n[h.out]||[],C=n[h.arg]||[];if(!a(A.length+C.length))return!1;let F=ay(A,C,h.out,h.arg);if(!F)return!1;n[l]=new Int32Array(F.merged),h.next=new Uint32Array(F.next);break}case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:if(s[l]=s[h.out],!a(n[h.out]?n[h.out].length:0))return!1;n[l]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out);break;case N.MATCH:case N.FAIL:s[l]=h.op===N.MATCH;break;case N.RUNE:{if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!a(0))return!1;n[l]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&x.FOLD_CASE)!==0){let _=h.runes[0];d.push(_,_);for(let A=j.simpleFold(_);A!==_;A=j.simpleFold(A))d.push(A,A);if(d.sort((A,C)=>A-C),!a(d.length))return!1}else{if(!a(h.runes.length))return!1;for(let _=0;_<h.runes.length;_++)d.push(h.runes[_])}n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=N.RUNE;break}case N.RUNE1:{if(s[l]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&x.FOLD_CASE)!==0){let _=h.runes[0];d.push(_,_);for(let A=j.simpleFold(_);A!==_;A=j.simpleFold(A))d.push(A,A);d.sort((A,C)=>A-C)}else d.push(h.runes[0],h.runes[0]);if(!a(d.length))return!1;n[l]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=N.RUNE;break}case N.RUNE_ANY:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(2))return!1;n[l]=new Int32Array([0,j.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case N.RUNE_ANY_NOT_NL:if(s[l]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!a(4))return!1;n[l]=new Int32Array([0,9,11,j.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[l].length/2)+1).fill(h.out)}return!0},c=l=>{let h=[l],d=[0];for(;h.length>0;){let _=h.length-1,A=h[_],C=r.inst[A];if(d[_]===0){if(t.contains(A)){h.pop(),d.pop();continue}t.insert(A)}let F=0;switch(C.op){case N.ALT:case N.ALT_MATCH:F=2;break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:F=1}if(d[_]<F){h.push(d[_]===0?C.out:C.arg),d[_]++,d.push(0);continue}if(h.pop(),d.pop(),!u(A))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let l=0;l<r.inst.length;l++)n[l]&&(r.inst[l].runes=n[l]);return r},ly=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:case N.RUNE:break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:case N.MATCH:case N.FAIL:r.inst[t].next=null;break;case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}},Rc=class Nc{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=Nc.MAX_INST||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==N.EMPTY_WIDTH||(t.arg&V.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===N.ALT||e.inst[i].op===N.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],u=e.inst[a.out].op;switch(a.op){case N.ALT:case N.ALT_MATCH:if(u===N.MATCH||e.inst[a.arg].op===N.MATCH)return null;break;case N.EMPTY_WIDTH:if(u===N.MATCH){if((a.arg&V.EMPTY_END_TEXT)===V.EMPTY_END_TEXT)continue;return null}break;default:if(u===N.MATCH&&n)return null}}let s=uy(e);return s=cy(s),s!==null&&ly(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===N.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let u=new Int32Array(i).fill(-1),c=!1,l=t.step(n),h=l>>3,d=l&7,_=nt.EOF(),A=-1,C=0;l!==nt.EOF()&&(_=t.step(n+d),_!==nt.EOF()&&(A=_>>3,C=_&7));let F=t.context(n),k=a.start,q;for(;;){switch(q=a.inst[k],k=q.out,q.op){case N.MATCH:return s===x.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,u.length>0&&(u[0]=0,u[1]=n),i===0?[]:V.toArray(u));case N.RUNE:if(!q.matchRune(h))return null;break;case N.RUNE1:if(h!==q.runes[0])return null;break;case N.RUNE_ANY:break;case N.RUNE_ANY_NOT_NL:if(h===10)return null;break;case N.ALT:case N.ALT_MATCH:k=Nc.next(q,h);continue;case N.FAIL:return null;case N.NOP:continue;case N.EMPTY_WIDTH:if((q.arg&~F)!==0)return null;continue;case N.CAPTURE:q.arg<u.length&&(u[q.arg]=n);continue;default:throw new Ua("bad inst")}if(d===0)break;n+=d,F=A===-1?t.context(n):V.emptyOpContext(h,A),h=A,d=C,h!==-1&&(_=t.step(n+d),_!==nt.EOF()?(A=_>>3,C=_&7):(A=-1,C=0))}return c?i===0?[]:V.toArray(u):null}},D=class W{static Op=Vp(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=W.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===L.CODES["-"]?"\\":""}static fromRegexp(e){let t=new W(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=W.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=W.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case W.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case W.Op.EMPTY_MATCH:e+="(?:)";break;case W.Op.STAR:case W.Op.PLUS:case W.Op.QUEST:case W.Op.REPEAT:{let t=this.subs[0];switch(t.op>W.Op.CAPTURE||t.op===W.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case W.Op.STAR:e+="*";break;case W.Op.PLUS:e+="+";break;case W.Op.QUEST:e+="?";break;case W.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&x.NON_GREEDY)!==0&&(e+="?");break}case W.Op.CONCAT:for(let t of this.subs)t.op===W.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case W.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case W.Op.LITERAL:(this.flags&x.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=V.escapeRune(t);(this.flags&x.FOLD_CASE)!==0&&(e+=")");break;case W.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case W.Op.ANY_CHAR:e+="(?s:.)";break;case W.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case W.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case W.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==W.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case W.Op.BEGIN_TEXT:e+="\\A";break;case W.Op.END_TEXT:(this.flags&x.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case W.Op.BEGIN_LINE:e+="^";break;case W.Op.END_LINE:e+="$";break;case W.Op.WORD_BOUNDARY:e+="\\b";break;case W.Op.NO_WORD_BOUNDARY:e+="\\B";break;case W.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===j.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=W.quoteIfHyphen(n),e+=V.escapeRune(n),n!==s&&(e+="-",e+=W.quoteIfHyphen(s),e+=V.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=W.quoteIfHyphen(n),e+=V.escapeRune(n),n!==s&&(e+="-",e+=W.quoteIfHyphen(s),e+=V.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0,t=[this];for(;t.length>0;){let n=t.pop();if(n.op===W.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){let t=[this],n=[e],s=[-1];for(;t.length>0;){let i=t.length-1,a=t[i],u=n[i];if(s[i]<0){if(!W.sameNode(a,u))return!1;s[i]=0}let c=s[i];if(c<W.comparedSubs(a)){s[i]=c+1,t.push(a.subs[c]),n.push(u.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case W.Op.ALTERNATE:case W.Op.CONCAT:return e.subs.length;case W.Op.STAR:case W.Op.PLUS:case W.Op.QUEST:case W.Op.REPEAT:case W.Op.CAPTURE:case W.Op.PLB:case W.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof W)||e.op!==t.op)return!1;switch(e.op){case W.Op.END_TEXT:if((e.flags&x.WAS_DOLLAR)!==(t.flags&x.WAS_DOLLAR))return!1;break;case W.Op.LITERAL:case W.Op.CHAR_CLASS:if((e.flags&x.FOLD_CASE)!==(t.flags&x.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case W.Op.ALTERNATE:case W.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case W.Op.STAR:case W.Op.PLUS:case W.Op.QUEST:if((e.flags&x.NON_GREEDY)!==(t.flags&x.NON_GREEDY))return!1;break;case W.Op.REPEAT:if((e.flags&x.NON_GREEDY)!==(t.flags&x.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case W.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case W.Op.PLB:case W.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},xc=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},cp=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let C of r){let F=0;for(let k=0;k<C.length;k++){let q=F*e+C[k],$=t.get(q);$===void 0&&($=n.length,t.set(q,$),n.push(F),s.push(C[k]),i.push(i[F]+1),a.push(0)),F=$}a[F]=1}let u=n.length,c=new Int32Array(u-1);for(let C=1;C<u;C++)c[C-1]=C;c.sort((C,F)=>n[C]-n[F]||s[C]-s[F]);let l=new Int32Array(u+1);for(let C=1;C<u;C++)l[n[C]+1]++;for(let C=0;C<u;C++)l[C+1]+=l[C];let h=new Int32Array(u-1);for(let C=0;C<c.length;C++)h[C]=s[c[C]];this.childStart=l,this.childUnit=h,this.childNode=c;let d=new Int32Array(u);for(let C=0;C<u;C++)d[C]=C;d.sort((C,F)=>i[C]-i[F]);let _=new Int32Array(u),A=Uint8Array.from(a);for(let C=1;C<u;C++){let F=d[C],k=n[F];if(k!==0){let q=_[k],$=this.next(q,s[F]);for(;$<0&&q!==0;)q=_[q],$=this.next(q,s[F]);_[F]=$>=0?$:0}A[F]|=A[_[F]]}this.fail=_,this.match=A,this.maxLength=i.reduce((C,F)=>Math.max(C,F),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},By=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},re=class Tr{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Tr.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new cp(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new cp(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Tr.Type.NONE:return!0;case Tr.Type.EXACT:return this.occursFrom(e,t,n);case Tr.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Tr.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;let s=n.from[this.slot];if(s>=0&&t>=s){let a=n.at[this.slot];if(a<0||t<=a)return a>=0}let i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},hy=class Ar{static build(e){if(!e)return new re(re.Type.NONE);let t=xc.walk(e,Ar.WALKER),n=0,s=[t];for(;s.length>0;){let i=s.pop();if(i.type===re.Type.EXACT||i.allExact)i.slot=n++;else for(let a of i.subs)s.push(a)}return t.slots=n,t}static WALKER={leaf:e=>Ar.leaf(e),enter:e=>Ar.enter(e),child:(e,t,n)=>Ar.child(e,t,n),leave:(e,t)=>Ar.leave(e,t)};static leaf(e){if(e.op!==D.Op.LITERAL)return new re(re.Type.NONE);if(e.runes.length===0||(e.flags&x.FOLD_CASE)!==0)return new re(re.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(j.isUnsearchable(e.runes[s]))return new re(re.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new re(re.Type.EXACT);return n.str=t,n.bytes=V.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case D.Op.CAPTURE:case D.Op.PLUS:return{result:void 0,subs:null,sub:null};case D.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new re(re.Type.NONE)};case D.Op.CONCAT:return{result:void 0,pf:new re(re.Type.AND),subs:[]};case D.Op.ALTERNATE:return{result:void 0,pf:new re(re.Type.OR),subs:[]};default:return{result:new re(re.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===re.Type.AND){if(n.type===re.Type.NONE)return;if(n.type===re.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===re.Type.NONE){t.result=new re(re.Type.NONE);return}if(n.type===re.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===re.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===re.Type.AND){let l=[],h=0;for(let d of i)h+d.cost>re.MAX_SCANS||(l.push(d),h+=d.cost);return l.length===0?new re(re.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=h,n)}if(i.length===0)return new re(re.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,u=0,c=0;for(let l of i)l.type!==re.Type.EXACT?a=!1:c+=l.bytes.length,u+=l.cost;return a?c>re.MAX_AC_UNITS?new re(re.Type.NONE):(n.allExact=!0,n.cost=1,n):u>re.MAX_SCANS?new re(re.Type.NONE):(n.cost=u,n)}},gt=class{constructor(r=0,e=0){this.head=r,this.tail=e}},fy=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new N(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case N.ALT:case N.ALT_MATCH:e.push(n.out,n.arg);break;case N.MATCH:case N.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===N.NOP||e.op===N.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!N.isRuneOp(e.op)||e.runes.length!==1)return[e.op===N.MATCH,r];for(;N.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&x.FOLD_CASE)===0&&!j.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===N.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case N.EMPTY_WIDTH:r|=t.arg;break;case N.FAIL:return-1;case N.CAPTURE:case N.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new gt(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},le=class{constructor(r,e){this.sign=r,this.cls=e}},lp=[48,57],Bp=[9,10,12,13,32,32],hp=[48,57,65,90,95,95,97,122],fp=new Map([["\\d",new le(1,lp)],["\\D",new le(-1,lp)],["\\s",new le(1,Bp)],["\\S",new le(-1,Bp)],["\\w",new le(1,hp)],["\\W",new le(-1,hp)]]),dp=[48,57,65,90,97,122],pp=[65,90,97,122],Cp=[0,127],gp=[9,9,32,32],mp=[0,31,127,127],Ep=[48,57],_p=[33,126],yp=[97,122],wp=[32,126],Dp=[33,47,58,64,91,96,123,126],Ip=[9,13,32,32],Tp=[65,90],Ap=[48,57,65,90,95,95,97,122],bp=[48,57,65,70,97,102],vp=new Map([["[:alnum:]",new le(1,dp)],["[:^alnum:]",new le(-1,dp)],["[:alpha:]",new le(1,pp)],["[:^alpha:]",new le(-1,pp)],["[:ascii:]",new le(1,Cp)],["[:^ascii:]",new le(-1,Cp)],["[:blank:]",new le(1,gp)],["[:^blank:]",new le(-1,gp)],["[:cntrl:]",new le(1,mp)],["[:^cntrl:]",new le(-1,mp)],["[:digit:]",new le(1,Ep)],["[:^digit:]",new le(-1,Ep)],["[:graph:]",new le(1,_p)],["[:^graph:]",new le(-1,_p)],["[:lower:]",new le(1,yp)],["[:^lower:]",new le(-1,yp)],["[:print:]",new le(1,wp)],["[:^print:]",new le(-1,wp)],["[:punct:]",new le(1,Dp)],["[:^punct:]",new le(-1,Dp)],["[:space:]",new le(1,Ip)],["[:^space:]",new le(-1,Ip)],["[:upper:]",new le(1,Tp)],["[:^upper:]",new le(-1,Tp)],["[:word:]",new le(1,Ap)],["[:^word:]",new le(-1,Ap)],["[:xdigit:]",new le(1,bp)],["[:^xdigit:]",new le(-1,bp)]]),Sp=new WeakMap,gn=class Un{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,u)=>e[2*a]-e[2*u]||e[2*u+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=V.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Sp.get(e)??Math.max(Un.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Sp.set(e,this.cleanAt),e}static isClean(e,t){for(let n=2;n<t;n+=2)if(e[n]<=e[n-2]||e[n]<=e[n-1]+1)return!1;return!0}cleanClass(){if(this.len<4||Un.isClean(this.r,this.len))return this;Un.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&x.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Un.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=j.MIN_FOLD&&t>=j.MAX_FOLD)return this.appendRange(e,t);if(t<j.MIN_FOLD||e>j.MAX_FOLD)return this.appendRange(e,t);e<j.MIN_FOLD&&(this.appendRange(e,j.MIN_FOLD-1),e=j.MIN_FOLD),t>j.MAX_FOLD&&(this.appendRange(j.MAX_FOLD+1,t),t=j.MAX_FOLD),this.appendRange(e,t);let{runes:n,start:s,partners:i}=j.foldOrbits(),a=0,u=n.length;for(;a<u;){let c=a+u>>>1;n[c]<e?a=c+1:u=c}for(;a<n.length&&n[a]<=t;a++)for(let c=s[a];c<s[a+1];c++){let l=i[c];(l<e||l>t)&&this.appendRange(l,l)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=j.MAX_RUNE&&this.appendRange(t,j.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let u=s;u<=i;u+=a)t<=u-1&&this.appendRange(t,u-1),t=u+1}return t<=j.MAX_RUNE&&this.appendRange(t,j.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=j.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=j.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Un().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Un.charClassToString(this.r,this.len)}},dy=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=V.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},Ha=class z{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new g(new Uint32Array([0,j.MAX_RUNE,1]));static ASCII_TABLE=new g(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new g(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:z.ANY_TABLE,fold:z.ANY_TABLE,sign:1}:e==="Ascii"?{tab:z.ASCII_TABLE,fold:z.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:tt.CATEGORIES.get("Cn"),fold:tt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:tt.CATEGORIES.get("LC"),fold:tt.FOLD_CATEGORIES.get("LC"),sign:1}:tt.CATEGORIES.has(e)?{tab:tt.CATEGORIES.get(e),fold:tt.FOLD_CATEGORIES.get(e),sign:1}:tt.SCRIPTS.has(e)?{tab:tt.SCRIPTS.get(e),fold:tt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<j.MIN_FOLD||e>j.MAX_FOLD)return e;let t=e,n=e;for(e=j.simpleFold(e);e!==n;e=j.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===D.Op.EMPTY_MATCH)return null;if(e.op===D.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===D.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new D(D.Op.LITERAL);return n.flags=t,n.runes=V.stringToRunes(e),n}static parse(e,t){return new z(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=z.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=z.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new de(z.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&j.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==L.CODES._&&!V.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=L.CODES[0]&&e.peek()<=L.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===L.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===D.Op.LITERAL&&e.runes.length===1||e.op===D.Op.CHAR_CLASS||e.op===D.Op.ANY_CHAR_NOT_NL||e.op===D.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case D.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case D.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case D.Op.ANY_CHAR_NOT_NL:return t!==L.CODES[`
`];case D.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case D.Op.ANY_CHAR:break;case D.Op.ANY_CHAR_NOT_NL:z.matchRune(t,L.CODES[`
`])&&(e.op=D.Op.ANY_CHAR);break;case D.Op.CHAR_CLASS:{let n=new gn(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===D.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case D.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=D.Op.CHAR_CLASS,e.runes=new gn().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new de(z.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case L.CODES[1]:case L.CODES[2]:case L.CODES[3]:case L.CODES[4]:case L.CODES[5]:case L.CODES[6]:case L.CODES[7]:if(!e.more()||e.peek()<L.CODES[0]||e.peek()>L.CODES[7])break;case L.CODES[0]:{let s=n-L.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<L.CODES[0]||e.peek()>L.CODES[7]);i++)s=s*8+e.peek()-L.CODES[0],e.skip(1);return s}case L.CODES.x:{if(!e.more())break;if(n=e.pop(),n===L.CODES["{"]){let a=0,u=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===L.CODES["}"])break;let c=V.unhex(n);if(c<0||(u=u*16+c,u>j.MAX_RUNE))break e;a++}if(a===0)break e;return u}let s=V.unhex(n);if(!e.more())break;n=e.pop();let i=V.unhex(n);if(s<0||i<0)break;return s*16+i}case L.CODES.a:return L.CODES["\x07"];case L.CODES.f:return L.CODES["\f"];case L.CODES.n:return L.CODES[`
`];case L.CODES.r:return L.CODES["\r"];case L.CODES.t:return L.CODES["	"];case L.CODES.v:return L.CODES["\v"];default:if(n<=j.MAX_ASCII&&!V.isalnum(n))return n}throw new de(z.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new de(z.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?z.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;let t=[e];for(;t.length>0;){let n=t.pop();if(n.op===D.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new D(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>z.MAX_RUNES)throw new de(z.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>z.MAX_SIZE)throw new de(z.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===D.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(z.MAX_SIZE/this.repeats)?this.repeats=z.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(z.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);let t=this.size,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=!1;for(let u=0;u<i.length;u++)t.has(i[u])||(n.push(i[u]),a=!0);a||(n.pop(),t.set(s,z.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case D.Op.LITERAL:n=e.runes.length;break;case D.Op.PLB:case D.Op.NLB:n=4+t.get(e.subs[0]);break;case D.Op.CAPTURE:case D.Op.STAR:n=2+t.get(e.subs[0]);break;case D.Op.PLUS:case D.Op.QUEST:n=1+t.get(e.subs[0]);break;case D.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case D.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case D.Op.REPEAT:{let s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>z.MAX_HEIGHT)throw new de(z.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<z.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);let t=this.height,n=[e];for(;n.length>0;){let s=n[n.length-1],i=s.subs,a=1,u=!1;for(let c=0;c<i.length;c++){let l=t.get(i[c]);l===void 0?(n.push(i[c]),u=!0):a<1+l&&(a=1+l)}u||(n.pop(),t.set(s,a))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!D.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~x.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~x.FOLD_CASE}else if(e.op===D.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&j.simpleFold(e.runes[0])===e.runes[2]&&j.simpleFold(e.runes[2])===e.runes[0]||e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&j.simpleFold(e.runes[0])===e.runes[1]&&j.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|x.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|x.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==D.Op.LITERAL||i.op!==D.Op.LITERAL||(s.flags&x.FOLD_CASE)!==(i.flags&x.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(D.Op.LITERAL);return n.flags=t,(t&x.FOLD_CASE)!==0&&(e=z.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=z.MAX_GROUP_DEPTH)throw new de(z.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(D.Op.LEFT_PAREN)}repeat(e,t,n,s,i,a){let u=this.flags;if((u&x.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),u^=x.NON_GREEDY),a!==-1))throw new de(z.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new de(z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(D.isPseudoOp(l.op))throw new de(z.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=u,h.subs=[l],this.stack[c-1]=h,this.checkLimits(h),e===D.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new de(z.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){let n=[e],s=[t];for(;n.length>0;){let i=n.pop(),a=s.pop();if(i.op===D.Op.REPEAT){let u=i.max;if(u===0)continue;if(u<0&&(u=i.min),u>a)return!1;u>0&&(a=Math.trunc(a/u))}for(let u=0;u<i.subs.length;u++)n.push(i.subs[u]),s.push(a)}return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(D.Op.EMPTY_MATCH)):this.repush(this.collapse(e,D.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(D.Op.NO_MATCH)):this.repush(this.collapse(e,D.Op.ALTERNATE))}cleanAlt(e){e.op===D.Op.CHAR_CLASS&&((!(e.runes instanceof Int32Array)||!gn.isClean(e.runes,e.runes.length))&&(e.runes=new gn(Array.from(e.runes)).cleanClass().toArray()),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===j.MAX_RUNE?(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===L.CODES[`
`]-1&&e.runes[2]===L.CODES[`
`]+1&&e.runes[3]===j.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=this.hoist(e,t);return t===D.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){let n=t===D.Op.CONCAT&&this.size!==null,s=t===D.Op.CONCAT&&this.height!==null,i=0,a=0,u=0;for(let d of e)u+=d.op===t?d.subs.length:1;let c=new Array(u).fill(null),l=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d)-1)));for(let _=0;_<d.subs.length;_++)c[l++]=d.subs[_];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(a=Math.max(a,this.calcHeight(d))),c[l++]=d;let h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+a),h}alternation(e,t){if(e.subs=t,e.subs.length===1){let n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;let t=[],n=z.factorFrame(e,null);for(;;){let s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=z.MAX_HEIGHT)throw new de(z.ERR_NESTING_DEPTH);let l=this.hoist(s,D.Op.ALTERNATE);n=z.factorFrame(l.subs,l);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=z.factorRound4(n.array,i);let a=n.array.slice(0,i);if(t.length===0)return a;let u=this.alternation(n.alt,a);n=t.pop();let c=this.newRegexp(D.Op.CONCAT);c.subs=[n.prefix,u],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null,i=0,a=0;if(n<e.lensub){let c=t[n];if(c.op===D.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===D.Op.LITERAL&&(s=c.runes,i=c.runes.length,a=c.flags&x.FOLD_CASE),a===e.strflags){let l=0;for(;l<e.strlen&&l<i&&e.str[l]===s[l];)l++;if(l>0){e.strlen=l;continue}}}let u=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{let c=this.newRegexp(D.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let l=e.start;l<n;l++)t[l]=this.removeLeadingString(t[l],e.strlen),this.forgetLimits(t[l]);e.prefix=c,u=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=a,u!==null)return e.i++,u}return null}factorRound2(e){let t=e.array;for(;e.i<=e.lensub;e.i++){let n=e.i,s=null;if(n<e.lensub&&(s=z.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(z.isCharClass(e.first)||e.first.op===D.Op.REPEAT&&e.first.min===e.first.max&&z.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let a=e.start;a<n;a++){let u=a!==e.start;t[a]=this.removeLeadingRegexp(t[a],u),this.forgetLimits(t[a])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&z.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let a=n;for(let c=n+1;c<i;c++){let l=e[a],h=e[c];(l.op<h.op||l.op===h.op&&(l.runes!==null?l.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(a=c)}let u=e[n];e[n]=e[a],e[a]=u;for(let c=n+1;c<i;c++)z.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===D.Op.EMPTY_MATCH&&e[s+1].op===D.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===D.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs.shift()}return e}return e.op===D.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=D.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs.shift(),e.subs.length){case 0:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(D.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&x.LITERAL)!==0)return z.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new dy(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case L.CODES["("]:if((this.flags&x.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&x.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case L.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case L.CODES[")"]:this.parseRightParen(),s.skip(1);break;case L.CODES["^"]:(this.flags&x.ONE_LINE)!==0?this.op(D.Op.BEGIN_TEXT):this.op(D.Op.BEGIN_LINE),s.skip(1);break;case L.CODES.$:(this.flags&x.ONE_LINE)!==0?this.op(D.Op.END_TEXT).flags|=x.WAS_DOLLAR:this.op(D.Op.END_LINE),s.skip(1);break;case L.CODES["."]:(this.flags&x.DOT_NL)!==0?this.op(D.Op.ANY_CHAR):this.op(D.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case L.CODES["["]:this.parseClass(s);break;case L.CODES["*"]:case L.CODES["+"]:case L.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case L.CODES["*"]:a=D.Op.STAR;break;case L.CODES["+"]:a=D.Op.PLUS;break;case L.CODES["?"]:a=D.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case L.CODES["{"]:{let a=s.pos(),u=z.parseRepeat(s);if(u<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=u>>16,n=(u&j.MAX_BMP)<<16>>16,this.repeat(D.Op.REPEAT,t,n,i,s,e);break}case L.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&x.PERL_X)!==0&&s.more())switch(s.pop()){case L.CODES.A:this.op(D.Op.BEGIN_TEXT);break e;case L.CODES.b:this.op(D.Op.WORD_BOUNDARY);break e;case L.CODES.B:this.op(D.Op.NO_WORD_BOUNDARY);break e;case L.CODES.C:throw new de(z.ERR_INVALID_ESCAPE,"\\C");case L.CODES.Q:{let l=s.rest(),h=l.indexOf("\\E");h>=0?(l=l.substring(0,h),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let _=l.codePointAt(d);this.literal(_),d+=V.charCount(_)}break e}case L.CODES.z:this.op(D.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let u=this.newRegexp(D.Op.CHAR_CLASS);if(u.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new gn;if(this.parseUnicodeClass(s,l)){u.runes=l.toArray(),this.push(u);break e}}let c=new gn;if(this.parsePerlClassEscape(s,c)){u.runes=c.toArray(),this.push(u);break e}s.rewindTo(a),this.reuse(u),this.literal(z.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new de(z.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let u=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new de(z.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(u,c);if(e.skipString(l),e.skip(u+1),!z.isValidCaptureName(l))throw new de(z.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[l])throw new de(z.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,h.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let u=e.pop();switch(u){case L.CODES.i:s|=x.FOLD_CASE,a=!0;break;case L.CODES.m:s&=~x.ONE_LINE,a=!0;break;case L.CODES.s:s|=x.DOT_NL,a=!0;break;case L.CODES.U:s|=x.NON_GREEDY,a=!0;break;case L.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case L.CODES[":"]:case L.CODES[")"]:if(i<0){if(!a)break e;s=~s}u===L.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new de(z.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){let e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(D.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===D.Op.VERTICAL_BAR&&z.isCharClass(this.stack[e-1])&&z.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return z.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===D.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new de(z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==D.Op.LEFT_PAREN)throw new de(z.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(z.hasCapture(e))throw new de(z.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=D.Op.PLB:t.op=D.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=D.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&x.PERL_X)===0||!e.more()||e.pop()!==L.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=fp.has(s)?fp.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&x.FOLD_CASE)!==0),!0)}posixClassEnd(e){let t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){let n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){let n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;let i=this.wholeRegexp.substring(n,s+2);e.skipString(i);let a=vp.has(i)?vp.get(i):null;if(a===null)throw new de(z.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&x.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&x.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===L.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new de(z.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==L.CODES["{"])a=V.runeToString(i);else{let h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new de(z.ERR_INVALID_CHAR_RANGE,e.rest());a=h.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===L.CODES["^"]&&(s=0-s,a=a.substring(1));let u=z.unicodeTable(a);if(u===null)throw new de(z.ERR_INVALID_CHAR_RANGE,e.from(n));u.sign<0&&(s=0-s);let c=u.tab,l=u.fold;if((this.flags&x.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let h=new gn().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(D.Op.CHAR_CLASS);n.flags=this.flags;let s=new gn,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&x.CLASS_NL)===0&&s.appendRange(L.CODES[`
`],L.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==L.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&x.PERL_X)===0&&!a){let h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new de(z.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let u=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(u)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(u);let c=z.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=z.parseClassChar(e,t),l<c)throw new de(z.ERR_INVALID_CHAR_RANGE,e.from(u))}(this.flags&x.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},py=new Int32Array([0,L.CODES[`
`]-1,L.CODES[`
`]+1,j.MAX_RUNE]),Rp=new Int32Array([0,j.MAX_RUNE]),Ma=class{constructor(r=0,e=new gt,t=!1){this.i=r,this.out=e,this.nullable=t}},qp=class Xs{static FIXED_INSTS=2;static compileRegexp(e){let t=new Xs,n=t.compile(e);return t.prog.patch(n.out,t.newInst(N.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Xs;if(e.length===0)return t.prog.start=t.newInst(N.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),u=t.newInst(N.MATCH);t.prog.getInst(u.i).arg=i,t.prog.patch(a.out,u.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(N.ALT),u=t.prog.getInst(a.i);u.out=s,u.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new fy,this.maxInst=Ha.MAX_SIZE+Xs.FIXED_INSTS,this.newInst(N.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Ys(`${Ha.ERR_LARGE}: the program needs more than ${this.maxInst-Xs.FIXED_INSTS} instructions`);return this.prog.addInst(e),new Ma(this.prog.numInst()-1,new gt,!0)}nop(){let e=this.newInst(N.NOP);return e.out=new gt(e.i<<1,e.i<<1),e}fail(){return new Ma}cap(e){let t=this.newInst(N.CAPTURE);return t.out=new gt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Ma(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new gt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new gt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new gt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new gt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Ma(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(N.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new gt(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(N.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=x.FOLD_CASE,(e.length!==1||j.simpleFold(e[0])===e[0])&&(t&=~x.FOLD_CASE),s.arg=t,n.out=new gt(n.i<<1,n.i<<1),(t&x.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=N.RUNE1:e.length===2&&e[0]===0&&e[1]===j.MAX_RUNE?s.op=N.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===L.CODES[`
`]-1&&e[2]===L.CODES[`
`]+1&&e[3]===j.MAX_RUNE&&(s.op=N.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(N.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(Rp,0),a=this.star(i,!0),u=this.cat(a,e);this.prog.patch(u.out,s.i);let c=this.newInst(N.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(u.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new gt(c.i<<1,c.i<<1),c}compile(e){return xc.walk(e,this.walker)}leaf(e){switch(e.op){case D.Op.NO_MATCH:return this.fail();case D.Op.EMPTY_MATCH:return this.nop();case D.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case D.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case D.Op.ANY_CHAR_NOT_NL:return this.rune(py,0);case D.Op.ANY_CHAR:return this.rune(Rp,0);case D.Op.BEGIN_LINE:return this.empty(V.EMPTY_BEGIN_LINE);case D.Op.END_LINE:return this.empty(V.EMPTY_END_LINE);case D.Op.BEGIN_TEXT:return this.empty(V.EMPTY_BEGIN_TEXT);case D.Op.END_TEXT:return this.empty(V.EMPTY_END_TEXT);case D.Op.WORD_BOUNDARY:return this.empty(V.EMPTY_WORD_BOUNDARY);case D.Op.NO_WORD_BOUNDARY:return this.empty(V.EMPTY_NO_WORD_BOUNDARY);case D.Op.CONCAT:case D.Op.ALTERNATE:return this.nop();default:throw new Ys("regexp: unhandled case in compile")}}enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{result:void 0,sub:null};case D.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Ys("regexp: unhandled case in compile")}}child(e,t,n){e.op===D.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===D.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:return this.lookBehind(t.sub,e.lb);case D.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case D.Op.STAR:return this.star(t.sub,(e.flags&x.NON_GREEDY)!==0);case D.Op.PLUS:return this.plus(t.sub,(e.flags&x.NON_GREEDY)!==0);case D.Op.QUEST:return this.quest(t.sub,(e.flags&x.NON_GREEDY)!==0);case D.Op.CONCAT:case D.Op.ALTERNATE:return t.f;default:throw new Ys("regexp: unhandled case in compile")}}},jp=class Qe{static simplify(e){return e===null?null:xc.walk(e,Qe.WALKER)}static WALKER={leaf:e=>Qe.leaf(e),enter:e=>Qe.enter(e),child:(e,t,n,s)=>Qe.child(e,t,n,s),leave:(e,t)=>Qe.leave(e,t)};static leaf(e){if(e.op===D.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new D(D.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===j.MAX_RUNE)return new D(D.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===L.CODES[`
`]-1&&e.runes[2]===L.CODES[`
`]+1&&e.runes[3]===j.MAX_RUNE)return new D(D.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{result:void 0,subs:null,sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case D.Op.REPEAT:return e.min===0&&e.max===0?{result:new D(D.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===D.Op.CONCAT){if(n.op===D.Op.NO_MATCH){t.result=new D(D.Op.NO_MATCH);return}if(n.op===D.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===D.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===D.Op.NO_MATCH){t.changed=!0;return}if(n.op===D.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case D.Op.CONCAT:case D.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new D(e.op===D.Op.CONCAT?D.Op.EMPTY_MATCH:D.Op.NO_MATCH);if(n.length===1)return n[0];let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return Qe.simplify1(e.op,e.flags,t.sub,e);case D.Op.REPEAT:return Qe.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Qe.simplify1(D.Op.STAR,e.flags,t,null);if(e.min===1)return Qe.simplify1(D.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Qe.simplify1(D.Op.PLUS,e.flags,t,null)),Qe.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Qe.simplify1(D.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Qe.simplify1(D.Op.QUEST,e.flags,Qe.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Qe.concat(n):new D(D.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===D.Op.NO_MATCH)return new D(D.Op.NO_MATCH);if(i.op!==D.Op.EMPTY_MATCH){if(i.op===D.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new D(D.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new D(D.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===D.Op.EMPTY_MATCH)return n;if(n.op===D.Op.NO_MATCH)return e===D.Op.PLUS?n:new D(D.Op.EMPTY_MATCH);if(e===n.op&&(t&x.NON_GREEDY)===(n.flags&x.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&x.NON_GREEDY)===(t&x.NON_GREEDY)&&n===s.subs[0])return s;let i=new D(e);return i.flags=t,i.subs=[n],i}},Cy=class Hn{static initTest(e){let t=Hn.compile(e),n=new Hn(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Hn.compileImpl(e,x.PERL,!1)}static compilePOSIX(e){return Hn.compileImpl(e,x.POSIX,!0)}static compileImpl(e,t,n){let s=Ha.parse(e,t),i=s.maxCap(),a=s.namedGroups,u=hy.build(s);s=jp.simplify(s);let c=qp.compileRegexp(s),l=new Hn(e,c,i,n);l.prefilter=u.type===re.Type.NONE?null:u;let[h,d]=c.prefix();return l.prefixComplete=h,l.prefix=d,l.prefixUTF8=V.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Hn.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Rc.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Oc(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===x.ANCHOR_START||n===x.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,u=e.prefixLength(this);if(n===x.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+u}else if(n===x.ANCHOR_BOTH){if(e.endPos()!==u||e.index(this,0)!==0)return null;i=0,a=u}else if(n===x.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=u}else if(n===x.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,a=t+u}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new ey(this.prog):null}createPrefilterState(){return this.prefilter!==null?new By(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,a=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===x.UNANCHORED&&(t===0||a!==null)&&!this.prefilter.eval(e,t,a))return null;if(this.onepass!==null)return Rc.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=Va.maxBitStateLen(this.prog)?Va.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let u=this.dfa.match(e,t,n);if(u!==null)return u?[]:null;if(e.endPos()<=Va.maxBitStateLen(this.prog))return Va.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=Up.fromRE2(this)),a.init(s);let u=a.match(e,t,n,i)?a.submatches():null;return this.put(a),u}match(e){return this.executeEngine(Ce.fromUTF16(e),0,x.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof Kn||(V.isByteArray(e)?e=jn.utf8(e):e=jn.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}submatches(e,t,n,s,i,a,u=null){let c=e.isUTF16Encoding()?Ce.fromUTF16(e.asCharSequence(),0,n,s):Ce.fromUTF8(e.asBytes(),0,n,s),l=i===x.ANCHOR_BOTH?i:x.ANCHOR_POS;return this.executeEngine(c,t,l,2*a,u)}matchMachineInput(e,t,n,s,i,a=null,u=null){if(t>n)return[!1,null];let c=e.isUTF16Encoding()?Ce.fromUTF16(e.asCharSequence(),0,n):Ce.fromUTF8(e.asBytes(),0,n),l=this.executeEngine(c,t,s,2*i,a,u);return l===null?[!1,null]:[!0,l]}matchUTF8(e){return this.executeEngine(Ce.fromUTF8(e),0,x.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",u=Ce.fromUTF16(e),c=this.createLookbehindState(),l=this.createPrefilterState(),h=0;for(;i<=e.length;){let d=this.executeEngine(u,i,x.UNANCHORED,2,c,l);if(d===null||d.length===0)break;a+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(a+=t(e.substring(d[0],d[1])),h++),s=d[1];let _=u.step(i)&7;if(i+_>d[1]?i+=_:i+1>d[1]?i++:i=d[1],h>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,u=0,c=-1,l=this.createLookbehindState(),h=this.createPrefilterState();for(;u<t&&a<=i;){let d=this.executeEngine(e,a,x.UNANCHORED,this.prog.numCap,l,h);if(d===null||d.length===0)break;let _=!0;if(d[1]===a){d[0]===c&&(_=!1);let A=e.step(a);A<0?a=i+1:a+=A&7}else a=d[1];c=d[1],_&&(s.push(n(this.pad(d))),u++)}return s}findUTF8(e){let t=this.executeEngine(Ce.fromUTF8(e),0,x.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(Ce.fromUTF8(e),0,x.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(Ce.fromUTF16(e),0,x.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(Ce.fromUTF16(e),0,x.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(Ce.fromUTF8(e),0,x.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(Ce.fromUTF8(e),0,x.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(Ce.fromUTF16(e),0,x.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(Ce.fromUTF16(e),0,x.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(Ce.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(Ce.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(Ce.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(Ce.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(Ce.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(Ce.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(Ce.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(Ce.fromUTF16(e),t);return n.length===0?null:n}},ET=class qn{static UNANCHORED=x.UNANCHORED;static ANCHOR_START=x.ANCHOR_START;static ANCHOR_BOTH=x.ANCHOR_BOTH;constructor(e=qn.UNANCHORED,t=0,n=8388608){if(![qn.UNANCHORED,qn.ANCHOR_START,qn.ANCHOR_BOTH].includes(e))throw new Lp("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");if(V.checkFlags(t),typeof n!="number"||Number.isNaN(n)||n<0)throw new TypeError(`maxMem must be a number of bytes, not ${typeof n=="number"?n:V.typeName(n)}`);this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=x.PERL;(t&Ke.DISABLE_UNICODE_GROUPS)!==0&&(s&=~x.UNICODE_GROUPS),(t&Ke.LOOKBEHINDS)!==0&&(s|=x.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new Ys("Cannot add patterns after compile");V.checkPattern(e),e=V.toText(e);let t=e;(this.jsFlags&Ke.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&Ke.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&Ke.MULTILINE)!==0&&(t=`(?m)${t}`);let n=Ha.parse(t,this.re2Flags);return this.regexps.push(jp.simplify(n)),this.regexps.length-1}compile(){this.prog||(this.prog=qp.compileSet(this.regexps),this.dfa=new Oc(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1})}match(e){this.prog||this.compile();let t=V.isByteArray(e)?Ce.fromUTF8(e):Ce.fromUTF16(e),n=x.UNANCHORED;this.anchor===qn.ANCHOR_START?n=x.ANCHOR_START:this.anchor===qn.ANCHOR_BOTH&&(n=x.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=Up.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},Kp=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],gy=r=>{let e=[],t=0;for(let[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=j.MAX_RUNE&&e.push([t,j.MAX_RUNE]),e},Ga=r=>`\\x{${r.toString(16).toUpperCase()}}`,Jp=r=>r.map(([e,t])=>e===t?Ga(e):`${Ga(e)}-${Ga(t)}`).join(""),Np=Jp(Kp),my=Jp(gy(Kp)),Ey="[^\\n\\r\\x{2028}\\x{2029}]",_y="unsupported named backreference",Pp="unsupported class set syntax of the v flag",yy=class Yt{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Yt.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let a=t;a<e.length;a++){let u=e[a];if(u===":")return s;if(u==="-"&&i)i=!1;else if(u==="s")s=i;else if(u!=="i"&&u!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!V.isString(e))return e;e=V.toText(e);let a="",u=!1,c=e.length;c===0&&(a="(?:)",u=!0);let l=!1,h=0,d=[],_=!1,A=null,C=0;for(;C<c;){let k=e[C];if(k==="\\"){if(C+1<c)switch(k=e[C+1],k){case"\\":a+="\\\\",C+=2;continue;case"c":if(C+2<c){let Q=e[C+2].charCodeAt(0);if(Q>=65&&Q<=90||Q>=97&&Q<=122){let te=Q%32;a+="\\x",a+=(te>>4).toString(16).toUpperCase(),a+=(te&15).toString(16).toUpperCase(),C+=3,u=!0;continue}}a+="c",C+=2,u=!0;continue;case"u":if(C+2<c)if(e[C+2]==="{"){let Q=C+3,te=!1,De=!1;for(;Q<c;){let pe=e[Q];if(pe==="}"){De=!0;break}if(!Yt.isHexadecimal(pe))break;te=!0,Q++}if(De&&te){a+="\\x",C+=2,u=!0;continue}}else{let Q=Yt.unicodeEscapeAt(e,C);if(Q>=0){let te=Q>=55296&&Q<=56319?Yt.unicodeEscapeAt(e,C+6):-1;te>=56320&&te<=57343?(a+=Ga((Q-55296<<10)+(te-56320)+65536),C+=12):(a+="\\x{"+e.substring(C+2,C+6)+"}",C+=6),u=!0;continue}}a+="u",C+=2,u=!0;continue;case"x":{let Q=!1;if(C+2<c&&e[C+2]==="{"){let te=C+3,De=!1,pe=!1;for(;te<c;){let T=e[te];if(T==="}"){pe=!0;break}if(!Yt.isHexadecimal(T))break;De=!0,te++}pe&&De&&(Q=!0)}else C+3<c&&Yt.isHexadecimal(e[C+2])&&Yt.isHexadecimal(e[C+3])&&(Q=!0);Q?(a+="\\x",C+=2):(a+="x",C+=2,u=!0);continue}case"s":case"S":{l?(a+=k==="s"?Np:my,C+=2,e[C]==="-"&&!i&&(a+="\\-",C+=1)):(a+=(k==="s"?"[":"[^")+Np+"]",C+=2),u=!0;continue}case"k":if(!l&&A===null){let Q=e[C+2]==="<"?e.indexOf(">",C+3):-1;A=Q<0?"\\k":e.substring(C,Q+1)}a+="k",C+=2,u=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":a+="\\"+k,C+=2;continue;default:{if(k==="q"&&l&&i)throw new de(Pp,e.substring(h));let Q=e.codePointAt(C+1);if(Q>=48&&Q<=57||Q>=65&&Q<=90||Q>=97&&Q<=122){let te=V.charCount(Q);a+=e.substring(C+1,C+1+te),C+=te+1,u=!0}else{a+="\\";let te=V.charCount(Q);a+=e.substring(C+1,C+1+te),C+=te+1}continue}}}else if(k==="/"){a+="\\/",C+=1,u=!0;continue}else if(k==="."&&!l&&n&&!s){a+=Ey,C+=1,u=!0;continue}else{if(l&&i&&(k==="["||(k==="-"||k==="&")&&e[C+1]===k))throw new de(Pp,e.substring(h));if(l&&k==="-"&&e[C+1]==="\\"&&(e[C+2]==="s"||e[C+2]==="S")){a+="\\-",C+=1,u=!0;continue}else if(k==="["){if(!l&&e[C+1]==="]"){a+="[^\\x00-\\x{10FFFF}]",C+=2,u=!0;continue}if(!l&&e[C+1]==="^"&&e[C+2]==="]"){a+="[\\x00-\\x{10FFFF}]",C+=3,u=!0;continue}l||(h=C),l=!0}else if(k==="]")l=!1;else if(!l&&k==="("){if(d.push(s),e[C+1]==="?"){if(e[C+2]==="<"&&C+3<c&&!"=!>)".includes(e[C+3])){_=!0,a+="(?P<",C+=3,u=!0;continue}s=Yt.dotAllInGroup(e,C+2,s)}}else!l&&k===")"&&d.length>0&&(s=d.pop())}let q=e.codePointAt(C),$=V.charCount(q);a+=e.substring(C,C+$),C+=$}if(_&&A!==null)throw new de(_y,A);let F=u?a:e;return t.length>0?`(?${t})${F}`:F}},Op=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},qa=class Pt{static CASE_INSENSITIVE=Ke.CASE_INSENSITIVE;static DOTALL=Ke.DOTALL;static MULTILINE=Ke.MULTILINE;static DISABLE_UNICODE_GROUPS=Ke.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=Ke.LONGEST_MATCH;static LOOKBEHINDS=Ke.LOOKBEHINDS;static quote(e){return V.quoteMeta(e)}static quoteReplacement(e,t=!1){return sp.quoteReplacement(e,t)}static translateRegExp(e){return yy.translate(e)}static compile(e,t=0){V.checkPattern(e),V.checkFlags(t),e=V.toText(e);let n=e;(t&Pt.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Pt.DOTALL)!==0&&(n=`(?s)${n}`),(t&Pt.MULTILINE)!==0&&(n=`(?m)${n}`);let s=x.PERL;(t&Pt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~x.UNICODE_GROUPS),(t&Pt.LOOKBEHINDS)!==0&&(s|=x.LOOKBEHIND);let i=new Pt(e,t);return i.re2Input=Cy.compileImpl(n,s,(t&Pt.LONGEST_MATCH)!==0),i}static matches(e,t){return Pt.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Pt(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return V.isByteArray(e)&&(e=jn.utf8(e)),new sp(this,e)}test(e){return V.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=V.isByteArray(e)?Ce.fromUTF8(e):Ce.fromUTF16(e);return this.re2Input.executeEngine(t,0,x.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?Op(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:V.typeName(t)}`);let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield Op(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Es="13.5.0";function OC(r){Es=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xn=new pn("@firebase/firestore");function br(){return Xn.logLevel}function K(r,...e){if(Xn.logLevel<=ie.DEBUG){let t=e.map(Sh);Xn.debug(`Firestore (${Es}): ${r}`,...t)}}function tn(r,...e){if(Xn.logLevel<=ie.ERROR){let t=e.map(Sh);Xn.error(`Firestore (${Es}): ${r}`,...t)}}function yt(r,...e){if(Xn.logLevel<=ie.WARN){let t=e.map(Sh);Xn.warn(`Firestore (${Es}): ${r}`,...t)}}function Sh(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,xC(r,n,t)}function xC(r,e,t){let n=`FIRESTORE (${Es}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw tn(n),new Error(n)}function Y(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||xC(e,s,n)}function he(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wy(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gr=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=wy(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};function ae(r,e){return r<e?-1:r>e?1:0}function li(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return Fc(s)===Fc(i)?ae(s,i):Fc(s)?1:-1}return ae(r.length,e.length)}var Dy=55296,Iy=57343;function Fc(r){let e=r.charCodeAt(0);return e>=Dy&&e<=Iy}function Ur(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ae=class r{constructor(e,t){this.comparator=e,this.root=t||Lt.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Lt.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Lt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Pr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Pr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Pr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Pr(this.root,e,this.comparator,!0)}},Pr=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Lt=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Z(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Z(27949);return e+(this.isRed()?0:1)}};Lt.EMPTY=null,Lt.RED=!0,Lt.BLACK=!1;Lt.EMPTY=new class{constructor(){this.size=0}get key(){throw Z(57766)}get value(){throw Z(16141)}get color(){throw Z(16727)}get left(){throw Z(29726)}get right(){throw Z(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Lt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fe=class r{constructor(e){this.comparator=e,this.data=new Ae(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ya(this.data.getIterator())}getIteratorFrom(e){return new Ya(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Ya=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},J=class extends ct{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hr="__name__",Xa=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&Z(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&Z(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ae(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):li(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Wt.fromString(e.substring(4,e.length-2))}},Ee=class r extends Xa{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new J(G.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new r(t)}static emptyPath(){return new r([])}},Ty=/^[_a-zA-Z][_a-zA-Z0-9]*$/,_t=class vr extends Xa{construct(e,t,n){return new vr(e,t,n)}static isValidIdentifier(e){return Ty.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),vr.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Hr}static keyField(){return new vr([Hr])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new J(G.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let u=e[s];if(u==="\\"){if(s+1===e.length)throw new J(G.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new J(G.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else u==="`"?(a=!a,s++):u!=="."||a?(n+=u,s++):(i(),s++)}if(i(),a)throw new J(G.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new vr(t)}static emptyPath(){return new vr([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zn=class r{constructor(e){this.fields=e,e.sort(_t.comparator)}static empty(){return new r([])}unionWith(e){let t=new Fe(_t.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ur(this.fields,e.fields,(t,n)=>t.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zn(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function _s(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function FC(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function LC(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var X=class r{constructor(e){this.path=e}static fromPath(e){return new r(Ee.fromString(e))}static fromName(e){return new r(Ee.fromString(e).popFirst(5))}static empty(){return new r(Ee.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ee.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ee.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new Ee(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ay(r,e,t){if(!t)throw new J(G.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function kC(r,e,t,n){if(e===!0&&n===!0)throw new J(G.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function zp(r){if(!X.isDocumentKey(r))throw new J(G.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Ki(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Go(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":Z(12329,{type:typeof r})}function Ji(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new J(G.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Go(r);throw new J(G.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ve(r,e){let t={typeString:r};return e&&(t.value=e),t}function zi(r,e){if(!Ki(r))throw new J(G.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,a=e[n].optional;if(!(n in r)){if(a)continue;t=`JSON missing required field: '${n}'`;break}let u=r[n];if(s&&typeof u!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&u!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new J(G.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qp=-62135596800,Wp=1e6,Te=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*Wp);return new r(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new J(G.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new J(G.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new J(G.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Qp)throw new J(G.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(G.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Wp}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new J(G.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(zi(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Qp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Te._jsonSchemaVersion="firestore/timestamp/1.0",Te._jsonSchema={type:ve("string",Te._jsonSchemaVersion),seconds:ve("number"),nanoseconds:ve("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Za=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var we=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Za("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};we.EMPTY_BYTE_STRING=new we("");var by=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function nn(r){if(Y(!!r,39018),typeof r=="string"){let e=0,t=by.exec(r);if(Y(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:_e(r.seconds),nanos:_e(r.nanos)}}function _e(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function At(r){return typeof r=="string"?we.fromBase64String(r):we.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VC="server_timestamp",MC="__type__",GC="__previous_value__",UC="__local_write_time__";function Uo(r){return(r?.mapValue?.fields||{})[MC]?.stringValue===VC}function Qi(r){let e=r.mapValue.fields[GC];return Uo(e)?Qi(e):e}function qr(r){let e=nn(r.mapValue.fields[UC].timestampValue);return new Te(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc=class{constructor(e,t,n,s,i,a,u,c,l,h,d,_,A){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=u,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=_,this.grpcFlowControlWindow=A}},eo="(default)",Bi=class r{constructor(e,t){this.projectId=e,this.database=t||eo}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===eo}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};function HC(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new J(G.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Bi(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var be=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new r;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<r.m)return;if(t>r.p)return void(this.exponent=Number(r.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>r.C){let i=e[r.C]>=5,a=new Array(r.C).fill(0);for(let u=0;u<r.C;u++)a[u]=e[u+n];i&&(s+=this.F(a)),e=a,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(e)*r.N+this.log2(s))}log2(e){return r.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=r.q)<=0||(t+=this.K(i),BigInt(t)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(r.G[0],t);let n=r.G;e<0&&(e=-e,n=r.j);let s=r.H,i=32,a=!0;for(;e>0;)e>=s&&(a?(this.W(n[i],t),a=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let a=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(a&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(a>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let a=0;a<n.length;a++)n[a]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let a=i-1;a>=0;a--)for(let u=i-1;u>=0;u--){let c=e[a]*s[u];n[u+a+1]=n[u+a+1]+(c&r.te)&0xffffffffffffffffn,n[u+a]=n[u+a]+(c>>32n)&0xffffffffffffffffn}for(let a=11;a>=1;a--)n[a-1]=n[a-1]+(n[a]>>32n)&0xffffffffffffffffn,n[a]&=r.te}U(e){let t=e.length-1;e[0]&=r.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=r.te}k(e){let t=31-r.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&r._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&r.te,t[2]=e[2]>>32n,t[3]=e[2]&r.te,t[4]=e[3]>>32n,t[5]=e[3]&r.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let a=n+1-1;a>=1;a--)e[a]=e[a]>>i|e[a-1]<<s&r.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let a=1;a<n;a++)e[a]=0xffffffffffffffffn&(e[a]<<i&r.te|e[a+1]>>s);e[n]=e[n]<<i&r.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&r._e)!=0n;i--)e[i]&=r.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ue,Or,Kc,Qa,Wa,ri;be.C=59,be.p=646456993,be.m=-646457032,be.M=0xccccccccccccd00,be.oe=0x8000000000000000n,be.H=2147483648,be.te=0x00000000ffffffffn,be._e=0xffffffff00000000n,be.N=Math.log(10)/Math.log(2),be.B=1/Math.log(2),be.q=2147483647,be.S=0xffffffffn,be.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],be.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var ge=class r{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-be.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ke(r,Ue,"f",Or)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ke(r,Ue,"f",Or)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+ke(r,Ue,"m",Kc).call(r,this.u)+ke(r,Ue,"m",Kc).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return r.NaN;if(!isFinite(e))return e<0?r.le:r.Ee;if(e===0)return Math.sign(1/e)>0?r.he:r.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let n=t.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let a=be.re(s);s=a<63?s<<BigInt(a+1):0n,i=-a}return new r(e<0,ke(r,Ue,"m",ri).call(r,i-1023),s,0n)}static fromString(e){if(e==="NaN")return r.NaN;if(e==="-Infinity")return r.le;if(e==="Infinity"||e==="+Infinity")return r.Ee;let t=new Array(e.length).fill(0),n=0,s=0,i=0,a=!1;for(e[n]==="-"?(a=!0,n++):e[n]==="+"&&n++;ke(r,Ue,"m",Qa).call(r,e,n);)t[s++]=ke(r,Ue,"m",Wa).call(r,e,n++);if(e[n]==="."){let c=++n;for(;ke(r,Ue,"m",Qa).call(r,e,n);)t[s++]=ke(r,Ue,"m",Wa).call(r,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let l=1;e[n]==="-"?(l=-1,n++):e[n]==="+"&&n++;let h=n;for(;ke(r,Ue,"m",Qa).call(r,e,n);)if(c=10*c+ke(r,Ue,"m",Wa).call(r,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*l}if(s===0||n!==e.length)throw new Error("Invalid number "+e);let u=be.A(t.slice(0,s),i);return new r(a,u.exponent,u.u,u.l)}};Ue=ge,Kc=function(e){return e.toString(16).padStart(16,"0")},Qa=function(e,t){let n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},Wa=function(e,t){return e.codePointAt(t)-48},ri=function(e){return e+be.q},Or={value:Number(be.S)},ge.he=new ge(!1,0,0n,0n),ge.Te=new ge(!0,0,0n,0n),ge.NaN=new ge(!1,ke(ge,Ue,"f",Or),1n<<63n,0n),ge.le=new ge(!0,ke(ge,Ue,"f",Or),0n,0n),ge.Ee=new ge(!1,ke(ge,Ue,"f",Or),0n,0n),new ge(!0,ke(ge,Ue,"m",ri).call(ge,63),0n,0n),new ge(!1,ke(ge,Ue,"m",ri).call(ge,0),0n,0n),new ge(!0,ke(ge,Ue,"m",ri).call(ge,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vy=-1;function Ho(r){return r==null}function jr(r){return r===0&&1/r==-1/0}function Sy(r){return typeof r=="number"&&Number.isInteger(r)&&!jr(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function qC(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qo="__type__",jo="__vector__",er="value",Ry="server_timestamp",Rh="__min__",Wi="__max__",Ot="__regex__",Kr="pattern",Jr="options",tr="__oid__",Rn="__int__",rn="__decimal128__",Xt="__request_timestamp__",hi="seconds",fi="increment",zr="__binary__",Qr={nullValue:"NULL_VALUE"},ja={mapValue:{fields:{__type__:{stringValue:Wi}}}},a0={mapValue:{fields:{[qo]:{stringValue:jo},[er]:{arrayValue:{}}}}},o0={mapValue:{fields:{[Rh]:{nullValue:"NULL_VALUE"}}}},u0={mapValue:{fields:{[Wi]:{nullValue:"NULL_VALUE"}}}},c0={mapValue:{fields:{[tr]:{stringValue:""}}}},l0={mapValue:{fields:{[Xt]:{mapValue:{fields:{[hi]:{integerValue:0},[fi]:{integerValue:0}}}}}}},B0={mapValue:{fields:{[Ot]:{mapValue:{fields:{[Kr]:{stringValue:""},[Jr]:{stringValue:""}}}}}}},ue,mt;(mt=ue||(ue={})).Pe="regexValue",mt.Ie="bsonObjectIdValue",mt.Re="int32Value",mt.Ae="decimal128Value",mt.Ve="bsonTimestampValue",mt.de="bsonBinaryValue",mt.fe="minKeyValue",mt.me="maxKeyValue",mt.pe="maxValue",mt.ge="vectorValue",mt.ye="serverTimestampValue",mt.we="regularMapValue";var $p={[jo]:ue.ge,[Wi]:ue.pe,[Ry]:ue.ye},jC={[Ot]:ue.Pe,[tr]:ue.Ie,[Rn]:ue.Re,[rn]:ue.Ae,[Xt]:ue.Ve,[zr]:ue.de,[Rh]:ue.fe,[Wi]:ue.me},h0=new Set(Object.values(jC)),at={booleanValue:!0},qe={booleanValue:!1};function Pe(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return Z(28295,{value:r});switch(YC(r)){case ue.ye:return 6;case ue.pe:return 9007199254740991;case ue.ge:return 14;case ue.Pe:return 12;case ue.Ie:return 10;case ue.Re:case ue.Ae:return 3;case ue.Ve:return 5;case ue.de:return 8;case ue.fe:return 1;case ue.me:return 16;default:return 15}}function wt(r,e,t){if(r===e)return!0;let n=Pe(r);if(n!==Pe(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return qr(r).isEqual(qr(e));case 4:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let u=nn(i.timestampValue),c=nn(a.timestampValue);return u.seconds===c.seconds&&u.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,a){return QC(i,a)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,a){return _e(i.geoPointValue.latitude)===_e(a.geoPointValue.latitude)&&_e(i.geoPointValue.longitude)===_e(a.geoPointValue.longitude)})(r,e);case 3:return(function(i,a,u){if(Dt(i)&&Dt(a))return JC(i,a)===0;if("integerValue"in i&&"integerValue"in a||In(i)&&In(a))return pi(i)===pi(a);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=_e(i.doubleValue),l=_e(a.doubleValue);else{if(!u?.be)return!1;c=_e(i.integerValue??i.doubleValue),l=_e(a.integerValue??a.doubleValue)}return c===l?!!u?.Se||jr(c)===jr(l):!!(u===void 0||u.xe)&&isNaN(c)&&isNaN(l)})(r,e,t);case 13:return Ur(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>wt(s,i,t));case 14:case 15:return(function(i,a,u){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(Zn(c)!==Zn(l))return!1;for(let h in c)if(c.hasOwnProperty(h)&&(l[h]===void 0||!wt(c[h],l[h],u)))return!1;return!0})(r,e,t);case 5:return zC(r,e)===0;case 12:return WC(r,e)===0;case 10:return $C(r,e)===0;default:return Z(52216,{left:r})}}function di(r,e){return(r.values||[]).find(t=>wt(t,e))!==void 0}function ot(r,e){if(r===e)return 0;let t=Pe(r),n=Pe(e);if(t!==n)return ae(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ae(r.booleanValue,e.booleanValue);case 3:return Ci(r,e);case 4:return Xp(r.timestampValue,e.timestampValue);case 6:return Xp(qr(r),qr(e));case 7:return li(r.stringValue,e.stringValue);case 8:return QC(r,e);case 9:return(function(i,a){let u=i.split("/"),c=a.split("/");for(let l=0;l<u.length&&l<c.length;l++){let h=ae(u[l],c[l]);if(h!==0)return h}return ae(u.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,a){let u=ae(_e(i.latitude),_e(a.latitude));return u!==0?u:ae(_e(i.longitude),_e(a.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return Zp(r.arrayValue,e.arrayValue);case 14:return(function(i,a){let u=i.fields||{},c=a.fields||{},l=u[er]?.arrayValue,h=c[er]?.arrayValue,d=ae(l?.values?.length||0,h?.values?.length||0);return d!==0?d:Zp(l,h)})(r.mapValue,e.mapValue);case 15:return(function(i,a){if(i===ja.mapValue&&a===ja.mapValue)return 0;if(i===ja.mapValue)return 1;if(a===ja.mapValue)return-1;let u=i.fields||{},c=Object.keys(u),l=a.fields||{},h=Object.keys(l);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){let _=li(c[d],h[d]);if(_!==0)return _;let A=ot(u[c[d]],l[h[d]]);if(A!==0)return A}return ae(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return zC(r,e);case 12:return WC(r,e);case 10:return $C(r,e);default:throw Z(23264,{ve:t})}}function pi(r){let e;return e=In(r)?r.mapValue.fields[Rn].integerValue:r.integerValue||r.doubleValue,_e(e)}function KC(r){return r.mapValue.fields[rn].stringValue}function Ci(r,e){if(Dt(r)||Dt(e))return JC(r,e);let t=pi(r),n=pi(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ae(t,n)}function JC(r,e){let t=Yp(r),n=Yp(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function Yp(r){return Dt(r)?ge.fromString(KC(r)):ge.fromNumber(pi(r))}function Xp(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ae(r,e);let t=nn(r),n=nn(e),s=ae(t.seconds,n.seconds);return s!==0?s:ae(t.nanos,n.nanos)}function Zp(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=ot(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ae(t.length,n.length)}function zC(r,e){let t=r.mapValue.fields?.[Xt].mapValue?.fields?.[hi],n=e.mapValue.fields?.[Xt].mapValue?.fields?.[hi],s=r.mapValue.fields?.[Xt].mapValue?.fields?.[fi],i=e.mapValue.fields?.[Xt].mapValue?.fields?.[fi],a=Ci(t,n);return a!==0?a:Ci(s,i)}function eC(r){if("bytesValue"in r)return{subtype:0,bytes:At(r.bytesValue)};let e=r.mapValue?.fields,t=e?.[zr],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=At(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],a=s.slice(1);return{subtype:i,bytes:we.fromUint8Array(a)}}function QC(r,e){let t=eC(r),n=eC(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function WC(r,e){let t=r.mapValue.fields,n=t?.[Ot]?.mapValue?.fields?.[Kr]?.stringValue??"",s=t?.[Ot]?.mapValue?.fields?.[Jr]?.stringValue??"",i=e.mapValue.fields,a=i?.[Ot]?.mapValue?.fields?.[Kr]?.stringValue??"",u=i?.[Ot]?.mapValue?.fields?.[Jr]?.stringValue??"",c=li(n,a);return c!==0?c:ae(s,u)}function $C(r,e){return li(r.mapValue.fields?.[tr]?.stringValue??"",e.mapValue.fields?.[tr]?.stringValue??"")}function Wr(r){return Jc(r)}function Jc(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=nn(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return At(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return X.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=Jc(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${Jc(t.fields[a])}`;return s+"}"})(r.mapValue):Z(61005,{value:r})}function to(r){switch(Pe(r)){case 0:case 2:return 4;case 3:return Dt(r)?16:8;case 4:case 11:return 16;case 6:let e=Qi(r);return e?16+to(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?At(r.bytesValue).approximateByteSize():tC(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+to(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return tC(r.mapValue);default:throw Z(13486,{value:r})}}function tC(r){let e=0;return _s(r.fields,(t,n)=>{e+=t.length+to(n)}),e}function xt(r){return!!r&&"integerValue"in r}function Ft(r){return!!r&&"doubleValue"in r}function Dt(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Zn(e)===1&&e[rn]&&!!e[rn].stringValue}function In(r){if(!r.mapValue?.fields)return!1;let e=r.mapValue.fields;return Zn(e)===1&&e[Rn]?.integerValue!==void 0}function sn(r){return xt(r)||Ft(r)||!!r&&In(r)||!!r&&Dt(r)}function $r(r){return!!r&&"arrayValue"in r}function ht(r){return!!r&&"nullValue"in r}function je(r){return!(!Ft(r)||!isNaN(Number(r.doubleValue)))||!(!Dt(r)||KC(r)!=="NaN")}function xr(r){return!!r&&"mapValue"in r}function YC(r){if(!r.mapValue?.fields)return ue.we;let e=r.mapValue.fields,t=e[qo]?.stringValue;if(t&&$p[t])return $p[t];if(Zn(e)===1){let n=Object.keys(e);return jC[n[0]]??ue.we}return ue.we}function zc(r){return(r?.mapValue?.fields||{})[qo]?.stringValue===jo}function Qc(r){return(r?.mapValue?.fields||{})[er]?.arrayValue}function si(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return _s(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=si(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=si(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tt=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!xr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=si(t)}setAll(e){let t=_t.emptyPath(),n={},s=[];e.forEach((a,u)=>{if(!t.isImmediateParentOf(u)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=u.popLast()}a?n[u.lastSegment()]=si(a):s.push(u.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());xr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return wt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];xr(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){_s(t,(s,i)=>e[s]=i);for(let s of n)delete e[s]}clone(){return new r(si(this.value))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nh(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:jr(e)?"-0":e}}function Fr(r){return{integerValue:""+r}}function Ko(r,e,t){return Sy(e)?Fr(e):Nh(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class{constructor(){this._=void 0}};function Ny(r,e,t){return r instanceof gi?(function(s,i){let a={fields:{[MC]:{stringValue:VC},[UC]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Uo(i)&&(i=Qi(i)),i&&(a.fields[GC]=i),{mapValue:a}})(t,e):r instanceof Xr?XC(r,e):r instanceof Zr?ZC(r,e):r instanceof es?(function(s,i){let a=Oy(s,i),u=nC(a)+nC(s.De);return Dt(a)||Dt(s.De)?{mapValue:{fields:{[rn]:{stringValue:u.toString()}}}}:In(a)?Ft(s.De)?{doubleValue:u}:xt(s.De)?{integerValue:u.toString()}:{mapValue:{fields:{[Rn]:Fr(u)}}}:xt(a)&&(xt(s.De)||In(s.De))?Fr(u):Nh(s.serializer,u)})(r,e):r instanceof Ei?(function(s,i){return!sn(i)||je(s.De)?s.De:je(i)?i:Ci(s.De,i)<0?s.De:i})(r,e):r instanceof _i?(function(s,i){return!sn(i)||je(s.De)?s.De:je(i)?i:Ci(s.De,i)>0?s.De:i})(r,e):void 0}function Py(r,e,t){return r instanceof Xr?XC(r,e):r instanceof Zr?ZC(r,e):t}function Oy(r,e){return r instanceof es?sn(e)?e:{integerValue:0}:null}var gi=class extends Yr{},Xr=class extends Yr{constructor(e){super(),this.elements=e}};function XC(r,e){let t=eg(e);for(let n of r.elements)t.some(s=>wt(s,n))||t.push(n);return{arrayValue:{values:t}}}var Zr=class extends Yr{constructor(e){super(),this.elements=e}};function ZC(r,e){let t=eg(e);for(let n of r.elements)t=t.filter(s=>!wt(s,n));return{arrayValue:{values:t}}}var mi=class extends Yr{constructor(e,t){super(),this.serializer=e,this.De=t}},es=class extends mi{},Ei=class extends mi{},_i=class extends mi{};function nC(r){return xt(r)?_e(r.integerValue):Ft(r)?_e(r.doubleValue):In(r)?_e(r.mapValue.fields[Rn].integerValue):Dt(r)?parseFloat(r.mapValue.fields[rn].stringValue):0}function eg(r){return $r(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xy(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof Xr&&s instanceof Xr||n instanceof Zr&&s instanceof Zr?Ur(n.elements,s.elements,wt):n instanceof es&&s instanceof es||n instanceof Ei&&s instanceof Ei||n instanceof _i&&s instanceof _i?wt(n.De,s.De):n instanceof gi&&s instanceof gi})(r.transform,e.transform)}var Lr=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function $a(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var yi=class{};function tg(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new no(r.key,Lr.none()):new wi(r.key,r.data,Lr.none());{let t=r.data,n=Tt.empty(),s=new Fe(_t.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new ts(r.key,n,new zn(s.toArray()),Lr.none())}}function Fy(r,e,t){r instanceof wi?(function(s,i,a){let u=s.value.clone(),c=sC(s.fieldTransforms,i,a.transformResults);u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(r,e,t):r instanceof ts?(function(s,i,a){if(!$a(s.precondition,i))return void i.convertToUnknownDocument(a.version);let u=sC(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(ng(s)),c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ii(r,e,t,n){return r instanceof wi?(function(i,a,u,c){if(!$a(i.precondition,a))return u;let l=i.value.clone(),h=iC(i.fieldTransforms,c,a);return l.setAll(h),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof ts?(function(i,a,u,c){if(!$a(i.precondition,a))return u;let l=iC(i.fieldTransforms,c,a),h=a.data;return h.setAll(ng(i)),h.setAll(l),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),u===null?null:u.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,a,u){return $a(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):u})(r,e,t)}function rC(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Ur(n,s,(i,a)=>xy(i,a))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var wi=class extends yi{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},ts=class extends yi{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function ng(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function sC(r,e,t){let n=new Map;Y(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,u=e.data.field(i.field);n.set(i.field,Py(a,u,t[s]))}return n}function iC(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,Ny(i,a,e))}return n}var no=class extends yi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nr=class{constructor(e,t){this.position=e,this.inclusive=t}};function aC(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=X.comparator(X.fromName(a.referenceValue),t.key):n=ot(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function oC(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!wt(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ro=class{},Ne=class r extends ro{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new $c(e,t,n):t==="array-contains"?new Zc(e,n):t==="in"?new el(e,n):t==="not-in"?new tl(e,n):t==="array-contains-any"?new nl(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new Yc(e,n):new Xc(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ot(t,this.value)):t!==null&&Pe(this.value)===Pe(t)&&this.matchesComparison(ot(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},bt=class r extends ro{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new r(e,t)}matches(e){return rg(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function rg(r){return r.op==="and"}function sg(r){return Ly(r)&&rg(r)}function Ly(r){for(let e of r.filters)if(e instanceof bt)return!1;return!0}function Wc(r){if(r instanceof Ne)return r.field.canonicalString()+r.op.toString()+Wr(r.value);if(sg(r))return r.filters.map(e=>Wc(e)).join(",");{let e=r.filters.map(t=>Wc(t)).join(",");return`${r.op}(${e})`}}function ig(r,e){return r instanceof Ne?(function(n,s){return s instanceof Ne&&n.op===s.op&&n.field.isEqual(s.field)&&wt(n.value,s.value)})(r,e):r instanceof bt?(function(n,s){return s instanceof bt&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,a,u)=>i&&ig(a,s.filters[u]),!0):!1})(r,e):void Z(19439)}function ag(r){return r instanceof Ne?(function(t){return`${t.field.canonicalString()} ${t.op} ${Wr(t.value)}`})(r):r instanceof bt?(function(t){return t.op.toString()+" {"+t.getFilters().map(ag).join(" ,")+"}"})(r):"Filter"}var $c=class extends Ne{constructor(e,t,n){super(e,t,n),this.key=X.fromName(n.referenceValue)}matches(e){let t=X.comparator(e.key,this.key);return this.matchesComparison(t)}},Yc=class extends Ne{constructor(e,t){super(e,"in",t),this.keys=og("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Xc=class extends Ne{constructor(e,t){super(e,"not-in",t),this.keys=og("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function og(r,e){return(e.arrayValue?.values||[]).map(t=>X.fromName(t.referenceValue))}var Zc=class extends Ne{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return $r(t)&&di(t.arrayValue,this.value)}},el=class extends Ne{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&di(this.value.arrayValue,t)}},tl=class extends Ne{constructor(e,t){super(e,"not-in",t)}matches(e){if(di(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!di(this.value.arrayValue,t)}},nl=class extends Ne{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!$r(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>di(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function ky(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ne=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Te(0,0))}static max(){return new r(new Te(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vt=class r{constructor(e,t,n,s,i,a,u){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=u}static newInvalidDocument(e){return new r(e,0,ne.min(),ne.min(),ne.min(),Tt.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ne.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ne.min(),ne.min(),Tt.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ne.min(),ne.min(),Tt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Tt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Tt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Di=-1,so=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};so.UNKNOWN_ID=-1;function Vy(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(n===1e9?new Te(t+1,0):new Te(t,n));return new sr(s,X.empty(),e)}function My(r){return new sr(r.readTime,r.key,Di)}var sr=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ne.min(),X.empty(),Di)}static max(){return new r(ne.max(),X.empty(),Di)}};function Gy(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=X.comparator(r.documentKey,e.documentKey),t!==0?t:ae(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rl=class{constructor(e,t=null,n=[],s=[],i=null,a=null,u=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=u,this.Me=null}};function uC(r,e=null,t=[],n=[],s=null,i=null,a=null){return new rl(r,e,t,n,s,i,a)}function ug(r){let e=he(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>Wc(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Ho(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Wr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Wr(n)).join(",")),e.Me=t}return e.Me}function cg(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!ky(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!ig(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!oC(r.startAt,e.startAt)&&oC(r.endAt,e.endAt)}function Jn(r){return!!r.isCorePipeline}function lg(r){return!!r.path&&X.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class{constructor(e,t=null,n=[],s=[],i=null,a="F",u=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=u,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function Uy(r,e,t,n,s,i,a,u){return new ns(r,e,t,n,s,i,a,u)}function Jo(r){return new ns(r)}function cC(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function Hy(r){return X.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function Bg(r){return r.collectionGroup!==null}function kr(r){let e=he(r);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let u=new Fe(_t.comparator);return a.filters.forEach(c=>{c.getFlattenedFilters().forEach(l=>{l.isInequality()&&(u=u.add(l.field))})}),u})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new rr(i,n))}),t.has(_t.keyField().canonicalString())||e.Ne.push(new rr(_t.keyField(),n))}return e.Ne}function kt(r){let e=he(r);return e.Be||(e.Be=qy(e,kr(r))),e.Be}function qy(r,e){if(r.limitType==="F")return uC(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new rr(s.field,i)});let t=r.endAt?new nr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new nr(r.startAt.position,r.startAt.inclusive):null;return uC(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function io(r,e,t){return new ns(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function jy(r,e){return cg(kt(r),kt(e))&&r.limitType===e.limitType}function ai(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>ag(s)).join(", ")}]`),Ho(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Wr(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Wr(s)).join(",")),`Target(${n})`})(kt(r))}; limitType=${r.limitType})`}function zo(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):X.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of kr(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,u,c){let l=aC(a,u,c);return a.inclusive?l<=0:l<0})(n.startAt,kr(n),s)||n.endAt&&!(function(a,u,c){let l=aC(a,u,c);return a.inclusive?l>=0:l>0})(n.endAt,kr(n),s))})(r,e)}function Ph(r){return(e,t)=>{let n=!1;for(let s of kr(r)){let i=Ky(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function Ky(r,e,t){let n=r.field.isKeyField()?X.comparator(e.key,t.key):(function(i,a,u){let c=a.data.field(i),l=u.data.field(i);return c!==null&&l!==null?ot(c,l):Z(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return Z(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se,Be;function hg(r){if(r===void 0)return tn("GRPC error has no .code"),G.UNKNOWN;switch(r){case Se.OK:return G.OK;case Se.CANCELLED:return G.CANCELLED;case Se.UNKNOWN:return G.UNKNOWN;case Se.DEADLINE_EXCEEDED:return G.DEADLINE_EXCEEDED;case Se.RESOURCE_EXHAUSTED:return G.RESOURCE_EXHAUSTED;case Se.INTERNAL:return G.INTERNAL;case Se.UNAVAILABLE:return G.UNAVAILABLE;case Se.UNAUTHENTICATED:return G.UNAUTHENTICATED;case Se.INVALID_ARGUMENT:return G.INVALID_ARGUMENT;case Se.NOT_FOUND:return G.NOT_FOUND;case Se.ALREADY_EXISTS:return G.ALREADY_EXISTS;case Se.PERMISSION_DENIED:return G.PERMISSION_DENIED;case Se.FAILED_PRECONDITION:return G.FAILED_PRECONDITION;case Se.ABORTED:return G.ABORTED;case Se.OUT_OF_RANGE:return G.OUT_OF_RANGE;case Se.UNIMPLEMENTED:return G.UNIMPLEMENTED;case Se.DATA_LOSS:return G.DATA_LOSS;default:return Z(39323,{code:r})}}(Be=Se||(Se={}))[Be.OK=0]="OK",Be[Be.CANCELLED=1]="CANCELLED",Be[Be.UNKNOWN=2]="UNKNOWN",Be[Be.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Be[Be.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Be[Be.NOT_FOUND=5]="NOT_FOUND",Be[Be.ALREADY_EXISTS=6]="ALREADY_EXISTS",Be[Be.PERMISSION_DENIED=7]="PERMISSION_DENIED",Be[Be.UNAUTHENTICATED=16]="UNAUTHENTICATED",Be[Be.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Be[Be.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Be[Be.ABORTED=10]="ABORTED",Be[Be.OUT_OF_RANGE=11]="OUT_OF_RANGE",Be[Be.UNIMPLEMENTED=12]="UNIMPLEMENTED",Be[Be.INTERNAL=13]="INTERNAL",Be[Be.UNAVAILABLE=14]="UNAVAILABLE",Be[Be.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var an=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){_s(this.inner,(t,n)=>{for(let[s,i]of n)e(s,i)})}isEmpty(){return LC(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jy=new Ae(X.comparator);function ft(){return Jy}var fg=new Ae(X.comparator);function Sr(...r){let e=fg;for(let t of r)e=e.insert(t.key,t);return e}function zy(r){let e=fg;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function mn(){return oi()}function dg(){return oi()}function oi(){return new an(r=>r.toString(),(r,e)=>r.isEqual(e))}var f0=new Ae(X.comparator),Qy=new Fe(X.comparator);function ce(...r){let e=Qy;for(let t of r)e=e.add(t);return e}var Wy=new Fe(ae);function $y(){return Wy}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yy=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xy(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zy=new Wt([4294967295,4294967295],0);function lC(r){let e=Xy().encode(r),t=new pc;return t.update(e),new Uint8Array(t.digest())}function BC(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Wt([t,n],0),new Wt([s,i],0)]}var il=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Qn(`Invalid padding: ${t}`);if(n<0)throw new Qn(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Qn(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Qn(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Wt.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Wt.fromNumber(n)));return s.compare(Zy)===1&&(s=new Wt([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=lC(e),[n,s]=BC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);if(!this.Qe(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach(u=>a.insert(u)),a}insert(e){if(this.$e===0)return;let t=lC(e),[n,s]=BC(t);for(let i=0;i<this.hashCount;i++){let a=this.ke(n,s,i);this.qe(a)}}qe(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},Qn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Ti.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ne.min(),s,new Ae(ae),ft(),ft(),ce())}},Ti=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,ce(),ce(),ce())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vr=class{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}},ao=class{constructor(e,t){this.targetId=e,this.Ge=t}},oo=class{constructor(e,t,n=we.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},uo=class{constructor(e){this.targetId=e,this.je=0,this.ze=hC(),this.He=we.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=ce(),t=ce(),n=ce();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:Z(38017,{changeType:i})}}),new Ti(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=hC()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Y(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},ti="WatchChangeAggregator",al=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=ft(),this.Et=Ka(),this.ht=ft(),this.Tt=Ka(),this.Pt=new Ae(ae)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:Z(56790,{state:e.state})}else K(ti,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return Jn(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:lg(e)}yt(e){let t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(n===0){let a=new X(Jn(i)?Ee.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,a,vt.newNoDocument(a,ne.min()))}else Y(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.bt(t);if(a!==n){let u=this.St(e),c=u?this.xt(u,e,a):1;if(c!==0){this.ft(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}Yy?.o((function(h,d,_,A,C){let F={localCacheCount:h,existenceFilterCount:d.count,databaseId:_.database,projectId:_.projectId},k=d.unchangedNames;return k&&(F.bloomFilter={applied:C===0,hashCount:k?.hashCount??0,bitmapLength:k?.bits?.bitmap?.length??0,padding:k?.bits?.padding??0,mightContain:q=>A?.mightContain(q)??!1}),F})(a,e.Ge,this.ut.vt(),u,c))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,u;try{a=At(n).toUint8Array()}catch(c){if(c instanceof Za)return yt("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{u=new il(a,s,i)}catch(c){return yt(c instanceof Qn?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return u.$e===0?null:u}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){let n=this.ut.getRemoteKeysForTarget(t),s=0;return n.forEach(i=>{let a=this.ut.vt(),u=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(u)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,a)=>{let u=this.wt(a);if(u){if(i.current&&this.gt(u.target)){let c=Jn(u.target)?Ee.fromString(u.target.getPipelineDocuments()[0]):u.target.path,l=new X(c);this.Ft(l).has(a)||this.Ot(a,l)||this.At(a,l,vt.newNoDocument(l,e))}i.Xe&&(t.set(a,i.tt()),i.nt())}});let n=ce();this.Tt.forEach((i,a)=>{let u=!0;a.forEachWhile(c=>{let l=this.wt(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(u=!1,!1)}),u&&(n=n.add(i))}),this.lt.forEach((i,a)=>a.setReadTime(e)),this.ht.forEach((i,a)=>a.setReadTime(e));let s=new Ii(e,t,this.Pt,this.lt,this.ht,n);return this.lt=ft(),this.Et=Ka(),this.ht=ft(),this.Tt=Ka(),this.Pt=new Ae(ae),s}Rt(e,t){let n=this.ct.get(e);if(!n||!this.dt(e))return void K(ti,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),Jn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(Jn(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):K(ti,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(K(ti,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new uo(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Fe(ae),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Fe(ae),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||K(ti,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new uo(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Ka(){return new Ae(X.comparator)}function hC(){return new Ae(X.comparator)}var ew={asc:"ASCENDING",desc:"DESCENDING"},tw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},nw={and:"AND",or:"OR"},ol=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function ul(r,e){return r.useProto3Json||Ho(e)?e:{value:e}}function ui(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Oh(r){let e=nn(r);return new Te(e.seconds,e.nanos)}function cl(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Lc(r,e){return ui(r,e.toTimestamp())}function Mr(r){return Y(!!r,49232),ne.fromTimestamp(Oh(r))}function xh(r,e){return ll(r,e).canonicalString()}function ll(r,e){let t=(function(s){return new Ee(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function pg(r){let e=Ee.fromString(r);return Y(_g(e),10190,{key:e.toString()}),e}function rw(r,e){return xh(r.databaseId,e.path)}function kc(r,e){let t=pg(e);if(t.get(1)!==r.databaseId.projectId)throw new J(G.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new J(G.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new X(gg(t))}function Cg(r,e){return xh(r.databaseId,e)}function sw(r){let e=pg(r);return e.length===4?Ee.emptyPath():gg(e)}function fC(r){return new Ee(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function gg(r){return Y(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function iw(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:Z(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,h){return l.useProto3Json?(Y(h===void 0||typeof h=="string",58123),we.fromBase64String(h||"")):(Y(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),we.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,u=a&&(function(l){let h=l.code===void 0?G.UNKNOWN:hg(l.code);return new J(h,l.message||"")})(a);t=new oo(n,s,i,u||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=kc(r,n.document.name),i=Mr(n.document.updateTime),a=n.document.createTime?Mr(n.document.createTime):ne.min(),u=new Tt({mapValue:{fields:n.document.fields}}),c=vt.newFoundDocument(s,i,a,u),l=n.targetIds||[],h=n.removedTargetIds||[];t=new Vr(l,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=kc(r,n.document),i=n.readTime?Mr(n.readTime):ne.min(),a=vt.newNoDocument(s,i),u=n.removedTargetIds||[];t=new Vr([],u,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=kc(r,n.document),i=n.removedTargetIds||[];t=new Vr([],i,s,null)}else{if(!("filter"in e))return Z(11601,{Bt:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new sl(s,i),u=n.targetId;t=new ao(u,a)}}return t}function aw(r,e){return{documents:[Cg(r,e.path)]}}function ow(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=Cg(r,s);let i=(function(l){if(l.length!==0)return Eg(bt.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map(h=>(function(_){return{field:Rr(_.field),direction:Bw(_.dir)}})(h))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let u=ul(r,e.limit);return u!==null&&(t.structuredQuery.limit=u),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function uw(r){let e=sw(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){Y(n===1,65062);let h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){let _=mg(d);return _ instanceof bt&&sg(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map(_=>(function(C){return new rr(Nr(C.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(C.direction))})(_))})(t.orderBy));let u=null;t.limit&&(u=(function(d){let _;return _=typeof d=="object"?d.value:d,Ho(_)?null:_})(t.limit));let c=null;t.startAt&&(c=(function(d){let _=!!d.before,A=d.values||[];return new nr(A,_)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let _=!d.before,A=d.values||[];return new nr(A,_)})(t.endAt)),Uy(e,s,a,i,u,"F",c,l)}function cw(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function lw(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function mg(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Nr(t.unaryFilter.field);return Ne.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Nr(t.unaryFilter.field);return Ne.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Nr(t.unaryFilter.field);return Ne.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Nr(t.unaryFilter.field);return Ne.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Z(61313);default:return Z(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Ne.create(Nr(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Z(58110);default:return Z(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return bt.create(t.compositeFilter.filters.map(n=>mg(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z(1026)}})(t.compositeFilter.op))})(r):Z(30097,{filter:r})}function Bw(r){return ew[r]}function hw(r){return tw[r]}function fw(r){return nw[r]}function Rr(r){return{fieldPath:r.canonicalString()}}function Nr(r){return _t.fromServerFormat(r.fieldPath)}function Eg(r){return r instanceof Ne?(function(t){if(t.op==="=="){if(je(t.value))return{unaryFilter:{field:Rr(t.field),op:"IS_NAN"}};if(ht(t.value))return{unaryFilter:{field:Rr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(je(t.value))return{unaryFilter:{field:Rr(t.field),op:"IS_NOT_NAN"}};if(ht(t.value))return{unaryFilter:{field:Rr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Rr(t.field),op:hw(t.op),value:t.value}}})(r):r instanceof bt?(function(t){let n=t.getFilters().map(s=>Eg(s));return n.length===1?n[0]:{compositeFilter:{op:fw(t.op),filters:n}}})(r):Z(54877,{filter:r})}function _g(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function yg(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Ai(r,e){let t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function co(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wg(r){return new ol(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ss=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class r{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new J(G.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new r(we.fromBase64String(e),t)}catch(n){throw new J(G.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new r(we.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(zi(e,r._jsonSchema)){let t=e.subtype??0;return r.fromBase64String(e.bytes,t)}}};Vt._jsonSchemaVersion="firestore/bytes/1.0",Vt._jsonSchema={type:ve("string",Vt._jsonSchemaVersion),bytes:ve("string"),subtype:{...ve("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var is=class{constructor(e){this.stringValue=e,this.value=ge.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new J(G.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new _t(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function Dg(){return new as(Hr)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bi=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new J(G.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new J(G.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(zi(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};Zt._jsonSchemaVersion="firestore/geoPoint/1.0",Zt._jsonSchema={type:ve("string",Zt._jsonSchemaVersion),latitude:ve("number"),longitude:ve("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var os=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};ir.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ar=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};ar.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var He=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};He.UNAUTHENTICATED=new He(null),He.GOOGLE_CREDENTIALS=new He("google-credentials-uid"),He.FIRST_PARTY=new He("first-party-uid"),He.MOCK_USER=new He("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _n=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Bo=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(He.UNAUTHENTICATED))}shutdown(){}},Bl=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},ho=class{constructor(e){this.Qt=e,this.currentUser=He.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Y(this.Kt===void 0,42304);let n=this.qt,s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve(),i=new _n;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new _n,e.enqueueRetryable(()=>s(this.currentUser))};let a=()=>{let c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},u=c=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),a())};this.Qt.onInit(c=>u(c)),setTimeout(()=>{if(!this.auth){let c=this.Qt.getImmediate({optional:!0});c?u(c):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new _n)}},0),a()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Y(typeof n.accessToken=="string",31837,{Gt:n}),new lo(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return Y(e===null||typeof e=="string",2055,{jt:e}),new He(e)}},hl=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=He.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},fl=class{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new hl(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(He.FIRST_PARTY))}shutdown(){}invalidateToken(){}},fo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},po=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,Qt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Y(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return K("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let a=i.token!==this.en;return this.en=i.token,K("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};let s=i=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new fo(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Y(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new fo(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function Ig(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dl=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dC="ConnectivityMonitor",Co=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){K(dC,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){K(dC,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=null;function pl(){return Ja===null?Ja=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ja++,"0x"+Ja.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vc="RestConnection",dw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Cl=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===eo?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){let a=pl(),u=this.An(e,t.toUriEncodedString());K(Vc,`Sending RPC '${e}' ${a}:`,u,n);let c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);let{host:l}=new URL(u),h=yr(l);return this.dn(e,u,c,n,h).then(d=>(K(Vc,`Received RPC '${e}' ${a}: `,d),d),d=>{throw yt(Vc,`RPC '${e}' ${a} failed with error: `,d,"url: ",u,"request:",n),d})}fn(e,t,n,s,i,a){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Es})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let n=dw[e],s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gl=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var We="WebChannelConnection",ni=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})},go=class r extends Cl{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!r.Bn){let e=Ec();ni(e,mc.STAT_EVENT,t=>{t.stat===Oa.PROXY?K(We,"STAT_EVENT: detected buffering proxy"):t.stat===Oa.NOPROXY&&K(We,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(e,t,n,s,i){let a=pl();return new Promise((u,c)=>{let l=new Cc;l.setWithCredentials(!0),l.listenOnce(gc.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Ws.NO_ERROR:let d=l.getResponseJson();K(We,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),u(d);break;case Ws.TIMEOUT:K(We,`RPC '${e}' ${a} timed out`),c(new J(G.DEADLINE_EXCEEDED,"Request time out"));break;case Ws.HTTP_ERROR:let _=l.getStatus();if(K(We,`RPC '${e}' ${a} failed with status:`,_,"response text:",l.getResponseText()),_>0){let A=l.getResponseJson();Array.isArray(A)&&(A=A[0]);let C=A?.error;if(C&&C.status&&C.message){let F=(function(q){let $=q.toLowerCase().replace(/_/g,"-");return Object.values(G).indexOf($)>=0?$:G.UNKNOWN})(C.status);c(new J(F,C.message))}else c(new J(G.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new J(G.UNAVAILABLE,"Connection failed."));break;default:Z(9055,{Ln:e,streamId:a,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{K(We,`RPC '${e}' ${a} completed.`)}});let h=JSON.stringify(s);K(We,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",h,n,15)})}kn(e,t,n){let s=pl(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(u.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Vn(u.initMessageHeaders,t,n),u.encodeInitMessageHeaders=!0;let l=i.join("");K(We,`Creating RPC '${e}' stream ${s}: ${l}`,u);let h=a.createWebChannel(l,u);this.Qn(h);let d=!1,_=!1,A=new gl({mn:C=>{_?K(We,`Not sending because RPC '${e}' stream ${s} is closed:`,C):(d||(K(We,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),K(We,`RPC '${e}' stream ${s} sending:`,C),h.send(C))},pn:()=>h.close()});return ni(h,Dr.EventType.OPEN,()=>{_||(K(We,`RPC '${e}' stream ${s} transport opened.`),A.Dn())}),ni(h,Dr.EventType.CLOSE,()=>{_||(_=!0,K(We,`RPC '${e}' stream ${s} transport closed`),A.Fn(),this.qn(h))}),ni(h,Dr.EventType.ERROR,C=>{_||(_=!0,yt(We,`RPC '${e}' stream ${s} transport errored. Name:`,C.name,"Message:",C.message),A.Fn(new J(G.UNAVAILABLE,"The operation could not be completed")))}),ni(h,Dr.EventType.MESSAGE,C=>{if(!_){let F=C.data[0];Y(!!F,16349);let k=F,q=k?.error||k[0]?.error;if(q){K(We,`RPC '${e}' stream ${s} received error:`,q);let $=q.status,Q=(function(pe){let T=Se[pe];if(T!==void 0)return hg(T)})($),te=q.message;$==="NOT_FOUND"&&te.includes("database")&&te.includes("does not exist")&&te.includes(this.databaseId.database)&&yt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Q===void 0&&(Q=G.INTERNAL,te="Unknown error status: "+$+" with message "+q.message),_=!0,A.Fn(new J(Q,te)),h.close()}else K(We,`RPC '${e}' stream ${s} received:`,F),A.On(F)}}),r.Nn(),setTimeout(()=>{A.Cn()},0),A}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return _c()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pw(r){return new go(r)}go.Bn=!1;var mo=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&K("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pC="PersistentStream",ml=class{constructor(e,t,n,s,i,a,u,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=u,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new mo(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===G.RESOURCE_EXHAUSTED?(tn(t.toString()),tn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===G.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{let s=new J(G.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){let n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return K(pC,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(K(pC,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},El=class extends ml{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=iw(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ne.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?ne.min():a.readTime?Mr(a.readTime):ne.min()})(e);return this.listener.yr(t,n)}wr(e){let t={};t.database=fC(this.serializer),t.addTarget=(function(i,a){let u,c=a.target;if(u=Jn(c)?{pipelineQuery:lw(i,c)}:lg(c)?{documents:aw(i,c)}:{query:ow(i,c).$t},u.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){u.resumeToken=cl(i,a.resumeToken);let l=ul(i,a.expectedCount);l!==null&&(u.expectedCount=l)}else if(a.snapshotVersion.compareTo(ne.min())>0){u.readTime=ui(i,a.snapshotVersion.toTimestamp());let l=ul(i,a.expectedCount);l!==null&&(u.expectedCount=l)}return u})(this.serializer,e);let n=cw(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){let t={};t.database=fC(this.serializer),t.removeTarget=e,this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _l=class{},yl=class extends _l{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new J(G.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Rn(e,ll(t,n),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===G.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new J(G.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.fn(e,ll(t,n),s,a,u,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===G.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new J(G.UNKNOWN,a.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function Cw(r,e,t,n){return new yl(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gw="ComponentProvider",CC=new Map;function mw(r,e,t,n,s){return new jc(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,Ig(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gC={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Tg=41943040,Et=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};Et.DEFAULT_COLLECTION_PERCENTILE=10,Et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Et.DEFAULT=new Et(Tg,Et.DEFAULT_COLLECTION_PERCENTILE,Et.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Et.DISABLED=new Et(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var us=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};us.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ew="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",wl=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qo(r){if(r.code!==G.FAILED_PRECONDITION||r.message!==Ew)throw r;K("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let s=0,i=0,a=!1;e.forEach(u=>{++s,u.next(()=>{++i,a&&i===s&&t()},c=>n(c))}),a=!0,i===s&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(s=>s?r.resolve(s):n());return t}static forEach(e,t){let n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new r((n,s)=>{let i=e.length,a=new Array(i),u=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next(h=>{a[l]=h,++u,u===i&&n(a)},h=>s(h))}})}static doWhile(e,t){return new r((n,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _w(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ys(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mC="LruGarbageCollector",yw=1048576;function EC([r,e],[t,n]){let s=ae(r,t);return s===0?ae(e,n):s}var Dl=class{constructor(e){this.ui=e,this.buffer=new Fe(EC),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();EC(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},Il=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){K(mC,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ys(t)?K(mC,"Ignoring IndexedDB error during garbage collection: ",t):await Qo(t)}await this.Ti(3e5)})}},Tl=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return M.resolve(us.Lr);let n=new Dl(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(K("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(gC)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(K("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),gC):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,a,u,c,l,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(K("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,u=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(l=Date.now(),br()<=ie.DEBUG&&K("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${s} in `+(u-a)+`ms
	Removed ${i} targets in `+(c-u)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-h}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function ww(r,e){return new Tl(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ag="firestore.googleapis.com",_C=!0,Eo=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(G.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Ag,this.ssl=_C}else this.host=e.host,this.ssl=e.ssl??_C;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Tg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<yw)throw new J(G.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(kC("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ig(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new J(G.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let u of i)if(n[u]!==s[u])return!1;return!0})(this._customHeaders,e._customHeaders)}},Fh=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Eo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(G.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(G.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Eo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Bo;switch(n.type){case"firstParty":return new fl(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new J(G.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=CC.get(t);n&&(K(gw,"Removing Datastore"),CC.delete(t),n.terminate())})(this),Promise.resolve()}};function bg(r,e,t,n={}){r=Ji(r,Fh);let s=yr(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},u=`${e}:${t}`;s&&Zu(`https://${u}`),i.host!==Ag&&i.host!==u&&yt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...i,host:u,ssl:s,emulatorOptions:n};if(!Kt(c,a)&&(r._setSettings(c),n.mockUserToken)){let l,h;if(typeof n.mockUserToken=="string")l=n.mockUserToken,h=He.MOCK_USER;else{l=Nd(n.mockUserToken,r._app?.options.projectId);let d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new J(G.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new He(d)}r._authCredentials=new Bl(new lo(l,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vi=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},Ye=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new cs(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(zi(t,r._jsonSchema))return new r(e,n||null,new X(Ee.fromString(t.referencePath)))}};Ye._jsonSchemaVersion="firestore/documentReference/1.0",Ye._jsonSchema={type:ve("string",Ye._jsonSchemaVersion),referencePath:ve("string")};var cs=class r extends vi{constructor(e,t,n){super(e,t,Jo(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ye(this.firestore,null,new X(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Lh(r,e,...t){if(r=pt(r),arguments.length===1&&(e=Gr.newId()),Ay("doc","path",e),r instanceof Fh){let n=Ee.fromString(e,...t);return zp(n),new Ye(r,null,new X(n))}{if(!(r instanceof Ye||r instanceof cs))throw new J(G.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Ee.fromString(e,...t));return zp(n),new Ye(r.firestore,r instanceof cs?r.converter:null,new X(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ls=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt=class r{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(zi(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new r(e.vectorValues);throw new J(G.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};dt._jsonSchemaVersion="firestore/vectorValue/1.0",dt._jsonSchema={type:ve("string",dt._jsonSchemaVersion),vectorValues:ve("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dw(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z(40011,{dataSource:r})}}function Si(r,e,t){if(Sg(r=pt(r)))return Tw("Unsupported field value:",e,r),Iw(r,e);if(r instanceof bi)return(function(s,i){if(!Dw(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],u=0;for(let c of s){let l=Si(c,i.childContextForArray(u));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),u++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=pt(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Ko(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let u=Te.fromDate(s);return{timestampValue:ui(i.serializer,u)}}if(s instanceof Te){let u=new Te(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ui(i.serializer,u)}}if(vg(s)){let u=Te.fromInstant(s),c=new Te(u.seconds,1e3*Math.floor(u.nanoseconds/1e3));return{timestampValue:ui(i.serializer,c)}}if(s instanceof Zt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Vt)return s.subtype===0?{bytesValue:cl(i.serializer,s._byteString)}:(function(c,l){let h=l.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=l.subtype,d.set(h,1),{mapValue:{fields:{[zr]:{bytesValue:cl(c,we.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof Ye){let u=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(u))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${u.projectId}/${u.database}`);return{referenceValue:xh(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof dt)return(function(c,l){let h=c instanceof dt?c.toArray():c;return{mapValue:{fields:{[qo]:{stringValue:jo},[er]:{arrayValue:{values:h.map(_=>{if(typeof _!="number")throw l.createError("VectorValues must only contain numeric values.");return Nh(l.serializer,_)})}}}}}})(s,i);if(s instanceof ls)return(function(c){return{mapValue:{fields:{[Ot]:{mapValue:{fields:{[Kr]:{stringValue:c.pattern},[Jr]:{stringValue:c.options}}}}}}}})(s);if(s instanceof rs)return(function(c){return{mapValue:{fields:{[tr]:{stringValue:c.value}}}}})(s);if(s instanceof os)return(function(c){return{mapValue:{fields:{[Rn]:Fr(c.value)}}}})(s);if(s instanceof is)return(function(c){return{mapValue:{fields:{[rn]:{stringValue:c.stringValue}}}}})(s);if(s instanceof ss)return(function(c){return{mapValue:{fields:{[Xt]:{mapValue:{fields:{[hi]:Fr(c.seconds),[fi]:Fr(c.increment)}}}}}}})(s);if(s instanceof ar)return(function(){return{mapValue:{fields:{[Rh]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof ir)return(function(){return{mapValue:{fields:{[Wi]:{nullValue:"NULL_VALUE"}}}}})();if(yg(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Go(s)}`)})(r,e)}function Iw(r,e){let t={};return LC(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):_s(r,(n,s)=>{let i=Si(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function vg(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function Sg(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Te||r instanceof Zt||r instanceof Vt||r instanceof Ye||r instanceof bi||r instanceof dt||r instanceof ar||r instanceof ir||r instanceof os||r instanceof is||r instanceof ls||r instanceof rs||r instanceof ss||vg(r)||yg(r))}function Tw(r,e,t){if(!Sg(t)||!Ki(t)){let n=Go(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function Wo(r,e,t){if((e=pt(e))instanceof as)return e._internalPath;if(typeof e=="string")return Rg(r,e);throw Al("Field path arguments must be of type string or ",r,!1,void 0,t)}var Aw=new RegExp("[~\\*/\\[\\]]");function Rg(r,e,t){if(e.search(Aw)>=0)throw Al(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new as(...e.split("."))._internalPath}catch{throw Al(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Al(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,u=`Function ${e}() called with invalid data`;t&&(u+=" (via `toFirestore()`)"),u+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new J(G.INVALID_ARGUMENT,u+r+c)}function bw(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xe=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=Tt.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],u;i.nestedOptions&&Ki(a)?u={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(u=Si(a,t)??void 0),u&&n.set(_t.fromServerFormat(i.serverName),u)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(FC(n,(a,u)=>[_t.fromServerFormat(u),a!==void 0?Si(a,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vw(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Ki(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function Ng(r){return new dt(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U(r){let e;return r instanceof Mt?r:(e=Ki(r)?Nw(r):r instanceof Array?Pw(r):Pg(r,void 0),e)}function Mc(r){if(r instanceof Mt)return r;if(r instanceof dt)return Ri(r);if(Array.isArray(r))return Ri(Ng(r));throw new Error("Unsupported value: "+typeof r)}function $o(r){return qC(r)?Sw(r):U(r)}var Mt=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new O("add",[this,U(e)],"add")}asBoolean(){if(this instanceof Tn)return this;if(this instanceof Bs)return new yo(this);if(this instanceof or)return new Sl(this);if(this instanceof O)return new _o(this);throw new J("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new O("subtract",[this,U(e)],"subtract")}multiply(e){return new O("multiply",[this,U(e)],"multiply")}divide(e){return new O("divide",[this,U(e)],"divide")}mod(e){return new O("mod",[this,U(e)],"mod")}equal(e){return new O("equal",[this,U(e)],"equal").asBoolean()}notEqual(e){return new O("not_equal",[this,U(e)],"notEqual").asBoolean()}lessThan(e){return new O("less_than",[this,U(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new O("less_than_or_equal",[this,U(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new O("greater_than",[this,U(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new O("greater_than_or_equal",[this,U(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map(s=>U(s));return new O("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new O("array_contains",[this,U(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new Wn(e.map(U),"arrayContainsAll"):e;return new O("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new Wn(e.map(U),"arrayContainsAny"):e;return new O("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new O("array_reverse",[this])}arrayLength(){return new O("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new Wn(e.map(U),"equalAny"):e;return new O("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new Wn(e.map(U),"notEqualAny"):e;return new O("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new O("exists",[this],"exists").asBoolean()}charLength(){return new O("char_length",[this],"charLength")}like(e){return new O("like",[this,U(e)],"like").asBoolean()}regexContains(e){return new O("regex_contains",[this,U(e)],"regexContains").asBoolean()}regexFind(e){return new O("regex_find",[this,U(e)],"regexFind")}regexFindAll(e){return new O("regex_find_all",[this,U(e)],"regexFindAll")}regexMatch(e){return new O("regex_match",[this,U(e)],"regexMatch").asBoolean()}stringContains(e){return new O("string_contains",[this,U(e)],"stringContains").asBoolean()}startsWith(e){return new O("starts_with",[this,U(e)],"startsWith").asBoolean()}endsWith(e){return new O("ends_with",[this,U(e)],"endsWith").asBoolean()}toLower(){return new O("to_lower",[this],"toLower")}toUpper(){return new O("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(U(e)),new O("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(U(e)),new O("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(U(e)),new O("rtrim",t,"rtrim")}type(){return new O("type",[this])}isType(e){return new O("is_type",[this,Ri(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(U);return new O("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new O("string_index_of",[this,U(e)],"stringIndexOf")}stringRepeat(e){return new O("string_repeat",[this,U(e)],"stringRepeat")}stringReplaceAll(e,t){return new O("string_replace_all",[this,U(e),U(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new O("string_replace_one",[this,U(e),U(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(U);return new O("concat",[this,...n],"concat")}reverse(){return new O("reverse",[this],"reverse")}arrayFilter(e,t){return new O("array_filter",[this,U(e),t],"arrayFilter")}arrayTransform(e,t){return new O("array_transform",[this,U(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new O("array_transform",[this,U(e),U(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,U(e)];return t!==void 0&&n.push(U(t)),new O("array_slice",n,"arraySlice")}arrayFirst(){return new O("array_first",[this],"arrayFirst")}arrayFirstN(e){return new O("array_first_n",[this,U(e)],"arrayFirstN")}arrayLast(){return new O("array_last",[this],"arrayLast")}arrayLastN(e){return new O("array_last_n",[this,U(e)],"arrayLastN")}arrayMaximum(){return new O("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new O("maximum_n",[this,U(e)],"arrayMaximumN")}arrayMinimum(){return new O("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new O("minimum_n",[this,U(e)],"arrayMinimumN")}arrayIndexOf(e){return new O("array_index_of",[this,U(e),U("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new O("array_index_of",[this,U(e),U("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new O("array_index_of_all",[this,U(e)],"arrayIndexOfAll")}byteLength(){return new O("byte_length",[this],"byteLength")}ceil(){return new O("ceil",[this])}floor(){return new O("floor",[this])}abs(){return new O("abs",[this])}exp(){return new O("exp",[this])}mapGet(e){return new O("map_get",[this,Ri(e)],"mapGet")}mapSet(e,t,...n){let s=[this,U(e),U(t),...n.map(U)];return new O("map_set",s,"mapSet")}mapKeys(){return new O("map_keys",[this],"mapKeys")}mapValues(){return new O("map_values",[this],"mapValues")}mapEntries(){return new O("map_entries",[this],"mapEntries")}getField(e){return new O("get_field",[this,U(e)],"get_field")}count(){return Bt._create("count",[this],"count")}sum(){return Bt._create("sum",[this],"sum")}average(){return Bt._create("average",[this],"average")}minimum(){return Bt._create("minimum",[this],"minimum")}maximum(){return Bt._create("maximum",[this],"maximum")}first(){return Bt._create("first",[this],"first")}last(){return Bt._create("last",[this],"last")}arrayAgg(){return Bt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return Bt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return Bt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new O("maximum",[this,...n.map(U)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new O("minimum",[this,...n.map(U)],"minimum")}vectorLength(){return new O("vector_length",[this],"vectorLength")}cosineDistance(e){return new O("cosine_distance",[this,Mc(e)],"cosineDistance")}dotProduct(e){return new O("dot_product",[this,Mc(e)],"dotProduct")}euclideanDistance(e){return new O("euclidean_distance",[this,Mc(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new O("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new O("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new O("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new O("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new O("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new O("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new O("timestamp_add",[this,U(e),U(t)],"timestampAdd")}timestampSubtract(e,t){return new O("timestamp_subtract",[this,U(e),U(t)],"timestampSubtract")}timestampDiff(e,t){return new O("timestamp_diff",[this,$o(e),U(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,U(e)];return t&&n.push(U(t)),new O("timestamp_extract",n,"timestampExtract")}documentId(){return new O("document_id",[this],"documentId")}parent(){return new O("parent",[this],"parent")}substring(e,t){let n=U(e);return new O("substring",t===void 0?[this,n]:[this,n,U(t)],"substring")}arrayGet(e){return new O("array_get",[this,U(e)],"arrayGet")}isError(){return new O("is_error",[this],"isError").asBoolean()}ifError(e){let t=new O("if_error",[this,U(e)],"ifError");return e instanceof Tn?t.asBoolean():t}isAbsent(){return new O("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new O("map_remove",[this,U(e)],"mapRemove")}mapMerge(e,...t){let n=U(e),s=t.map(U);return new O("map_merge",[this,n,...s],"mapMerge")}pow(e){return new O("pow",[this,U(e)])}trunc(e){return e===void 0?new O("trunc",[this]):new O("trunc",[this,U(e)],"trunc")}round(e){return e===void 0?new O("round",[this]):new O("round",[this,U(e)],"round")}collectionId(){return new O("collection_id",[this])}length(){return new O("length",[this])}ln(){return new O("ln",[this])}sqrt(){return new O("sqrt",[this])}stringReverse(){return new O("string_reverse",[this])}ifAbsent(e){return new O("if_absent",[this,U(e)],"ifAbsent")}ifNull(e){return new O("if_null",[this,U(e)],"ifNull")}coalesce(e,...t){return new O("coalesce",[this,U(e),...t.map(U)],"coalesce")}join(e){return new O("join",[this,U(e)],"join")}log10(){return new O("log10",[this])}arraySum(){return new O("sum",[this])}split(e){return new O("split",[this,U(e)])}timestampTruncate(e,t){let n=[this,U(e)];return t&&n.push(U(t)),new O("timestamp_trunc",n)}ascending(){return Ow(this)}descending(){return xw(this)}as(e){return new vl(this,e,"as")}},Bt=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new bl(this,e,"as")}over(e){return new Nl(this.name,this.params,new Rl(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},bl=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},vl=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},Wn=class extends Mt{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},or=class extends Mt{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new O("geo_distance",[this,U(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function Sw(r){return Rw(r,"field")}function Rw(r,e){return new or(typeof r=="string"?Hr===r?Dg()._internalPath:Wo("field",r):r._internalPath,e)}var Bs=class r extends Mt{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return Y(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,vw(this._protoValue)||(this._protoValue=Si(this.value,e))}};function Ri(r,e){return Pg(r,"constant")}function Pg(r,e){let t=new Bs(r,e);return typeof r=="boolean"?new yo(t):t}var O=class extends Mt{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new Xe({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},Tn=class r extends Mt{get _methodName(){return this._expr._methodName}countIf(){return Bt._create("count_if",[this],"countIf")}not(){return new O("not",[this],"not").asBoolean()}conditional(e,t){return new O("conditional",[this,e,t],"conditional")}ifError(e){let t=U(e),n=new O("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},_o=class extends Tn{constructor(e){super(),this._expr=e,this.expressionType="Function"}},yo=class extends Tn{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},Sl=class extends Tn{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function Nw(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Ri(n)),t.push(U(s))}return new O("map",t,"map")}function Pw(r){return(function(t,n){return new O("array",t.map(s=>U(s)),n)})(r,"array")}function Ow(r){return new wo($o(r),"ascending","ascending")}function xw(r){return new wo($o(r),"descending","descending")}var wo=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:co(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function Gc(r){return r instanceof Mt}var Rl=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map($o),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(Gc(t.preceding)&&t.preceding._readUserData(e),Gc(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(n.unit=co(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return Ko(e,t);if(qC(t))return co(t);if(Gc(t))return t._toProto(e);throw new J("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},Nl=class{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new Pl(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},Pl=class{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},Do=class extends rt{get _name(){return"add_fields"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.fields)]}}_readUserData(e){super._readUserData(e),An(this.fields,e)}};var Io=class extends rt{get _name(){return"aggregate"}get _optionsUtil(){return new Xe({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.accumulators),Ai(e,this.groups)]}}_readUserData(e){super._readUserData(e),An(this.groups,e),An(this.accumulators,e)}},To=class extends rt{get _name(){return"distinct"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.groups)]}}_readUserData(e){super._readUserData(e),An(this.groups,e)}},hs=class extends rt{get _name(){return"collection"}get _optionsUtil(){return new Xe({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=Fw(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},fs=class extends rt{get _name(){return"collection_group"}get _optionsUtil(){return new Xe({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Ni=class extends rt{get _name(){return"database"}get _optionsUtil(){return new Xe({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Pi=class extends rt{get _name(){return"documents"}get _optionsUtil(){return new Xe({})}constructor(e,t){if(super(t),!e||e.length===0)throw new J(G.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new J(G.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Oi=class extends rt{get _name(){return"where"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),An(this.condition,e)}};var ur=class extends rt{get _name(){return"limit"}get _optionsUtil(){return new Xe({})}constructor(e,t){Y(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Ko(e,this.limit)]}}},Ao=class extends rt{get _name(){return"offset"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Ko(e,this.offset)]}}},Ol=class extends rt{get _name(){return"select"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Ai(e,this.selections)]}}_readUserData(e){super._readUserData(e),An(this.selections,e)}},xi=class extends rt{get _name(){return"sort"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),An(this.orderings,e)}};var xl=class r extends rt{get _name(){return"replace_with"}get _optionsUtil(){return new Xe({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),co(r.Si)]}}_readUserData(e){super._readUserData(e),An(this.map,e)}};xl.Si="full_replace";function Fw(r){let e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function An(r,e){return bw(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var $e=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return Yo(this)}getPipelineCollectionGroup(){return kh(this)}getPipelineCollectionId(){return Lw(this)}getPipelineDocuments(){return Fl(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==To.name&&s._name!==Io.name||(n="keyless"),s._name===Ol.name&&n==="exact"&&(n="augmented"),s._name===Do.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return yn(this)}};function yn(r){let e=r.stages[0];return e instanceof hs||e instanceof fs||e instanceof Ni||e instanceof Pi?e._name:"unknown"}function Yo(r){if(yn(r)==="collection")return r.stages[0].gi}function kh(r){if(yn(r)==="collection_group")return r.stages[0].collectionId}function Lw(r){switch(yn(r)){case"collection":return Ee.fromString(Yo(r)).lastSegment();case"collection_group":return kh(r);default:return}}function Fl(r){if(yn(r)==="documents")return r.stages[0].yi}var b=class r{constructor(e,t){this.type=e,this.value=t}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Qr)}static newValue(e){return ht(e)?new r("NULL",Qr):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):xt(e)?new r("INT",e):Ft(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):$r(e)?new r("ARRAY",e):zc(e)?new r("VECTOR",e):xr(e)?new r("MAP",e):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function ci(r){if(!r.Li())return r.value}function Og(r){return r instanceof Tn?r._expr:r}function ee(r){if((r=Og(r))instanceof or)return new Ll(r);if(r instanceof Bs)return new kl(r);if(r instanceof Wn)return new Vl(r);if(r instanceof O){if(r.name==="add")return new Ml(r);if(r.name==="subtract")return new Gl(r);if(r.name==="multiply")return new Ul(r);if(r.name==="divide")return new Hl(r);if(r.name==="mod")return new ql(r);if(r.name==="and")return new jl(r);if(r.name==="equal")return new rB(r);if(r.name==="not_equal")return new sB(r);if(r.name==="less_than")return new iB(r);if(r.name==="less_than_or_equal")return new aB(r);if(r.name==="greater_than")return new oB(r);if(r.name==="greater_than_or_equal")return new uB(r);if(r.name==="array_concat")return new cB(r);if(r.name==="array_reverse")return new lB(r);if(r.name==="array_contains")return new BB(r);if(r.name==="array_contains_all")return new hB(r);if(r.name==="array_contains_any")return new fB(r);if(r.name==="array_length")return new dB(r);if(r.name==="array_element")return new pB(r);if(r.name==="equal_any")return new bo(r);if(r.name==="not_equal_any")return new zl(r);if(r.name==="is_nan")return new Ql(r);if(r.name==="is_not_nan")return new Wl(r);if(r.name==="is_null")return new $l(r);if(r.name==="is_not_null")return new Yl(r);if(r.name==="is_error")return new Xl(r);if(r.name==="exists")return new Zl(r);if(r.name==="not")return new ds(r);if(r.name==="or")return new Kl(r);if(r.name==="xor")return new Jl(r);if(r.name==="conditional")return new eB(r);if(r.name==="maximum")return new tB(r);if(r.name==="minimum")return new nB(r);if(r.name==="reverse")return new CB(r);if(r.name==="replace_first")return new gB(r);if(r.name==="replace_all")return new mB(r);if(r.name==="char_length")return new EB(r);if(r.name==="byte_length")return new _B(r);if(r.name==="like")return new yB(r);if(r.name==="regex_contains")return new wB(r);if(r.name==="regex_match")return new DB(r);if(r.name==="string_contains")return new IB(r);if(r.name==="starts_with")return new TB(r);if(r.name==="ends_with")return new AB(r);if(r.name==="to_lower")return new bB(r);if(r.name==="to_upper")return new vB(r);if(r.name==="trim")return new SB(r);if(r.name==="string_concat")return new RB(r);if(r.name==="map_get")return new NB(r);if(r.name==="cosine_distance")return new PB(r);if(r.name==="dot_product")return new OB(r);if(r.name==="euclidean_distance")return new xB(r);if(r.name==="vector_length")return new FB(r);if(r.name==="unix_micros_to_timestamp")return new LB(r);if(r.name==="timestamp_to_unix_micros")return new MB(r);if(r.name==="unix_millis_to_timestamp")return new kB(r);if(r.name==="timestamp_to_unix_millis")return new GB(r);if(r.name==="unix_seconds_to_timestamp")return new VB(r);if(r.name==="timestamp_to_unix_seconds")return new UB(r);if(r.name==="timestamp_add")return new HB(r);if(r.name==="timestamp_subtract")return new qB(r)}throw new Error(`Unknown Expr : ${r}`)}var Ll=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Hr)return b.newValue({referenceValue:rw(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return b.newValue({timestampValue:Lc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return b.newValue({timestampValue:Lc(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?Uo(n)?b.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Lc(i.serializer,ne.fromTimestamp(qr(a)))};if(i.serverTimestampBehavior==="previous"){let u=Qi(a);if(u)return u}return{nullValue:"NULL_VALUE"}})(e,n)):b.newValue(n):b.Ni()}},kl=class{constructor(e){this.expr=e}evaluate(e,t){return b.newValue(this.expr._getValue())}},Vl=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.fi.map(s=>ee(s).evaluate(e,t));return n.some(s=>s.Li())?b.Mi():b.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function Je(r){return Ft(r)?Number(r.doubleValue):Number(r.integerValue)}function Gt(r){return BigInt(r.integerValue)}var kw=BigInt("0x7fffffffffffffff"),Vw=-BigInt("0x8000000000000000"),cr=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length>=2,24778);let n=ee(this.expr.params[0]).evaluate(e,t),s=ee(this.expr.params[1]).evaluate(e,t),i=this.Ui(n,s);for(let a of this.expr.params.slice(2)){let u=ee(a).evaluate(e,t);i=this.Ui(i,u)}return i}Ui(e,t){if(e.Li()||t.Li())return b.Mi();if(e.$i()||t.$i())return b.Bi();let n=e.value,s=t.value;if(!Ft(n)&&!xt(n)||!Ft(s)&&!xt(s))return b.Mi();if(Ft(n)||Ft(s)){let i=this.ki(n,s);return i?b.newValue(i):b.Mi()}if(xt(n)&&xt(s)){let i=this.Qi(n,s);return i===void 0?b.Mi():typeof i=="number"?b.newValue({doubleValue:i}):i<Vw||i>kw?b.Mi():b.newValue({integerValue:`${i}`})}return b.Mi()}};function on(r,e){return Pe(r)!==Pe(e)?"TYPE_MISMATCH":je(r)||je(e)?"NOT_EQ":ht(r)&&ht(e)?"EQ":ht(r)||ht(e)?"NULL":$r(r)&&$r(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let u=n.values[a],c=s.values[a];switch(on(u,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Z(44609,{qi:u,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):zc(r)&&zc(e)||xr(r)&&xr(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(Zn(i)!==Zn(a))return"NOT_EQ";let u=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(on(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":u=!0}}return u?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return wt(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}var Ml=class extends cr{Qi(e,t){return Gt(e)+Gt(t)}ki(e,t){return{doubleValue:Je(e)+Je(t)}}},Gl=class extends cr{constructor(e){super(e),this.expr=e}Qi(e,t){return Gt(e)-Gt(t)}ki(e,t){return{doubleValue:Je(e)-Je(t)}}},Ul=class extends cr{constructor(e){super(e),this.expr=e}Qi(e,t){return Gt(e)*Gt(t)}ki(e,t){return{doubleValue:Je(e)*Je(t)}}},Hl=class extends cr{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Gt(t);if(n!==BigInt(0))return Gt(e)/n}ki(e,t){let n=Je(t);return n===0?{doubleValue:jr(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Je(e)/n}}},ql=class extends cr{constructor(e){super(e),this.expr=e}Qi(e,t){let n=Gt(t);if(n!==BigInt(0))return Gt(e)%n}ki(e,t){let n=Je(t);if(n!==0)return{doubleValue:Je(e)%n}}},jl=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ee(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return b.newValue(qe);break;case"NULL":s=!0;break;default:n=!0}}return n?b.Mi():s?b.Bi():b.newValue(at)}},ds=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,9634);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return b.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return b.Bi();default:return b.Mi()}}},Kl=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ee(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return b.newValue(at);break;case"NULL":s=!0;break;default:n=!0}}return n?b.Mi():s?b.Bi():b.newValue(qe)}},Jl=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ee(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return b.Mi()}}return s?b.Bi():b.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},bo=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,55094);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();for(let a of i.value?.arrayValue?.values??[])switch(ht(s.value)&&ht(a)?"EQ":on(s.value,a)){case"EQ":return b.newValue(at);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44608,{value:s.value,candidate:a})}return n?b.Bi():b.newValue(qe)}},zl=class{constructor(e){this.expr=e}evaluate(e,t){return new ds(new O("not",[new O("equal_any",this.expr.params)])).evaluate(e,t)}},Ql=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,23322);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return b.newValue(qe);case"DOUBLE":return b.newValue({booleanValue:isNaN(Je(n.value))});case"NULL":return b.Bi();default:return b.Mi()}}},Wl=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,50406),new ds(new O("not",[new O("is_nan",this.expr.params)])).evaluate(e,t)}},$l=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,23123),ee(this.expr.params[0]).evaluate(e,t).type){case"NULL":return b.newValue(at);case"UNSET":case"ERROR":return b.Mi();default:return b.newValue(qe)}}},Yl=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,23167),new ds(new O("not",[new O("is_null",this.expr.params)])).evaluate(e,t)}},Xl=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,5228),ee(this.expr.params[0]).evaluate(e,t).type==="ERROR"?b.newValue(at):b.newValue(qe)}},Zl=class{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,6877),ee(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return b.Mi();case"UNSET":return b.newValue(qe);default:return b.newValue(at)}}},eB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,11706);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ee(this.expr.params[1]).evaluate(e,t):ee(this.expr.params[2]).evaluate(e,t);case"NULL":return ee(this.expr.params[2]).evaluate(e,t);default:return b.Mi()}}},tB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ee(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||ot(i.value,s.value)>0?i:s}return s===void 0?b.Bi():s}},nB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(i=>ee(i).evaluate(e,t)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||ot(i.value,s.value)<0?i:s}return s===void 0?b.Bi():s}},bn=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return b.Mi()}let s=ee(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return b.Mi()}return this.Wi(n,s)}},rB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return b.newValue(at);if(e.$i()||t.$i()||je(e.value)||je(t.value)||Pe(e.value)!==Pe(t.value))return b.newValue(qe);switch(on(e.value,t.value)){case"EQ":return b.newValue(at);case"NOT_EQ":return b.newValue(qe);case"NULL":return b.Bi();default:Z(44615,{left:e,right:t})}}},sB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){switch(on(e.value,t.value)){case"EQ":return b.newValue(qe);case"NOT_EQ":case"TYPE_MISMATCH":return b.newValue(at);case"NULL":return b.Bi();default:Z(44614,{left:e,right:t})}}},iB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){return Pe(e.value)!==Pe(t.value)||je(e.value)||je(t.value)?b.newValue(qe):b.newValue({booleanValue:ot(e.value,t.value)<0})}},aB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){return Pe(e.value)!==Pe(t.value)||je(e.value)||je(t.value)?b.newValue(qe):on(e.value,t.value)==="EQ"?b.newValue(at):b.newValue({booleanValue:ot(e.value,t.value)<0})}},oB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){return Pe(e.value)!==Pe(t.value)||je(e.value)||je(t.value)?b.newValue(qe):b.newValue({booleanValue:ot(e.value,t.value)>0})}},uB=class extends bn{constructor(e){super(e),this.expr=e}Wi(e,t){return Pe(e.value)!==Pe(t.value)||je(e.value)||je(t.value)?b.newValue(qe):on(e.value,t.value)==="EQ"?b.newValue(at):b.newValue({booleanValue:ot(e.value,t.value)>0})}},cB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},lB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,216);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return b.newValue({arrayValue:{values:[...s].reverse()}})}default:return b.Mi()}}},BB=class{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===2,52884),new bo(new O("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},hB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,1392);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=i.value?.arrayValue?.values??[],u=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let h of u){switch(ht(c)&&ht(h)?"EQ":on(c,h)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44613,{value:h,search:c})}if(l)break}if(!l)return b.newValue(qe)}return b.newValue(at)}},fB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,2680);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=i.value?.arrayValue?.values??[],u=s.value?.arrayValue?.values??[];for(let c of u)for(let l of a)switch(ht(c)&&ht(l)?"EQ":on(c,l)){case"EQ":return b.newValue(at);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(60403,{value:c,search:l})}return n?b.Bi():b.newValue(qe)}},dB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,38605);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"ARRAY":return b.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return b.Mi()}}},pB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},CB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1508);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=we.fromBase64String(s).toUint8Array();return i.reverse(),b.newValue({bytesValue:we.fromUint8Array(i).toBase64()})}return b.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,u=>u.segment).reverse();return b.newValue({stringValue:a.join("")})}default:return b.Mi()}}},gB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},mB=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},EB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,19400);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.Bi();case"STRING":{let s=(function(a){let u=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let h=a.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(u+=1,c++):u+=1}else u+=1;else u+=1;else{if(!(l<=1114111))return;u+=1,c++}}return u})(n.value.stringValue);return s===void 0?b.Mi():b.newValue({integerValue:s})}default:return b.Mi()}}},_B=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,8486);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?b.newValue({integerValue:we.fromBase64String(s).toUint8Array().length}):b.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let u=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let h=a.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;u+=4,c++}}else if(l<=127)u+=1;else if(l<=2047)u+=2;else if(l<=65535)u+=3;else{if(!(l<=1114111))return;u+=4,c++}}return u})(n.value?.stringValue);return s===void 0?b.Mi():b.newValue({integerValue:s})}case"NULL":return b.Bi();default:return b.Mi()}}},vn=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return b.Mi()}return n?b.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},yB=class extends vn{Gi(e,t){try{let n=(function(a){let u="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":u+=".";break;case"%":u+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":u+="\\"+l;break;default:u+=l}}return"^"+u+"$"})(t),s=qa.compile(n);return b.newValue({booleanValue:s.matches(e)})}catch(n){return yt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),b.Mi()}}},wB=class extends vn{Gi(e,t){try{let n=qa.compile(t);return b.newValue({booleanValue:n.test(e)})}catch{return yt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),b.Mi()}}},DB=class extends vn{Gi(e,t){try{return b.newValue({booleanValue:qa.compile(t).matches(e)})}catch{return yt(`Invalid regex pattern found in regex_match: ${t}, returning error`),b.Mi()}}},IB=class extends vn{Gi(e,t){return b.newValue({booleanValue:e.includes(t)})}},TB=class extends vn{Gi(e,t){return b.newValue({booleanValue:e.startsWith(t)})}},AB=class extends vn{Gi(e,t){return b.newValue({booleanValue:e.endsWith(t)})}},bB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,29079);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return b.Bi();default:return b.Mi()}}},vB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,60487);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return b.Bi();default:return b.Mi()}}},SB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,28544);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return b.Bi();default:return b.Mi()}}},RB=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map(a=>ee(a).evaluate(e,t)),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return b.Mi()}return i?b.Bi():b.newValue({stringValue:s})}},NB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,4483);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return b.Ni();case"MAP":break;default:return b.Mi()}let s=ee(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return b.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?b.Ni():b.newValue(i)}},Fi=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let a=Qc(s.value),u=Qc(i.value);if(a===void 0||u===void 0||a.values?.length!==u.values?.length)return b.Mi();let c=this.ji(a,u);return c===void 0||isNaN(c)?b.Mi():b.newValue({doubleValue:c})}},PB=class extends Fi{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,u=0;for(let l=0;l<n.length;l++){if(!sn(n[l])||!sn(s[l]))return;let h=Je(n[l]),d=Je(s[l]);i+=h*d,a+=h*h,u+=d*d}let c=Math.sqrt(a)*Math.sqrt(u);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},OB=class extends Fi{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!sn(n[a])||!sn(s[a]))return;i+=Je(n[a])*Je(s[a])}return i}},xB=class extends Fi{ji(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!sn(n[a])||!sn(s[a]))return;let u=Je(n[a]),c=Je(s[a]);i+=Math.pow(u-c,2)}return Math.sqrt(i)}},FB=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,39044);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Qc(n.value);return b.newValue({integerValue:s?.values?.length??0})}case"NULL":return b.Bi();default:return b.Mi()}}},Li=BigInt(-62135596800),ki=BigInt(253402300799),vo=BigInt(1e3),wn=BigInt(1e6),Mw=Li*vo,Gw=ki*vo+BigInt(999),Uw=Li*wn,Hw=ki*wn+BigInt(999999);function Vh(r){return r>=Uw&&r<=Hw}function xg(r){return r>=Li&&r<=ki}function Vi(r,e){let t=BigInt(r);return!(t<Li||t>ki)&&!(e<0||e>=1e9)&&(t!==Li||e===0)&&!(t===ki&&e>999999999)}function Fg(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function Mh(r){return BigInt(r.seconds)*wn+BigInt(Math.trunc(r.nanoseconds/1e3))}var Mi=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return b.Bi();default:return b.Mi()}}},LB=class extends Mi{toTimestamp(e){if(!Vh(e))return b.Mi();let t=Number(e/wn),n=Number(e%wn*BigInt(1e3)),s=Fg(t,n);return t=s.seconds,n=s.nanos,Vi(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}},kB=class extends Mi{toTimestamp(e){if(!(function(a){return a>=Mw&&a<=Gw})(e))return b.Mi();let t=Number(e/vo),n=Number(e%vo*BigInt(1e6)),s=Fg(t,n);return t=s.seconds,n=s.nanos,Vi(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.Mi()}},VB=class extends Mi{toTimestamp(e){if(!xg(e))return b.Mi();let t=Number(e);return b.newValue({timestampValue:{seconds:t,nanos:0}})}},Gi=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ee(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return b.Bi();default:return b.Mi()}let s=Oh(n.value.timestampValue);return Vi(s.seconds,s.nanoseconds)?this.zi(s):b.Mi()}},MB=class extends Gi{zi(e){let t=Mh(e);return Vh(t)?b.newValue({integerValue:`${t.toString()}`}):b.Mi()}},GB=class extends Gi{zi(e){let t=Mh(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?b.newValue({integerValue:n.toString()}):b.newValue({integerValue:(n-BigInt(1)).toString()})}},UB=class extends Gi{zi(e){let t=BigInt(e.seconds);return xg(t)?b.newValue({integerValue:t.toString()}):b.Mi()}},So=class{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ee(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return b.Mi()}let i=ee(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function($){switch($){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return b.Mi();break;case"NULL":n=!0;break;default:return b.Mi()}let u=ee(this.expr.params[2]).evaluate(e,t);switch(u.type){case"INT":break;case"NULL":n=!0;break;default:return b.Mi()}if(n)return b.Bi();let c=BigInt(u.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return b.Mi()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Hi(a)))return b.Mi()}catch(q){return yt(`Error during timestamp arithmetic: ${q}`),b.Mi()}let h=Oh(s.value.timestampValue);if(!Vi(h.seconds,h.nanoseconds))return b.Mi();let d=Mh(h),_=this.Ji(d,l);if(!Vh(_))return b.Mi();let A=Number(_/wn),C=_%wn,F=Number((C<0?C+wn:C)*BigInt(1e3)),k=C<0?A-1:A;return Vi(k,F)?b.newValue({timestampValue:{seconds:k,nanos:F}}):b.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},HB=class extends So{Ji(e,t){return e+t}},qB=class extends So{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ui(r){if((r=Og(r))instanceof or)return`fld(${r.fieldName})`;if(r instanceof Bs)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof Ye?`ref(${t.path})`:t instanceof dt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof O)return`fn(${r.name},[${r.params.map(Ui).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Ui).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function qw(r){if(r instanceof Do)return`${r._name}(${za(r.fields)})`;if(r instanceof Io){let e=`${r._name}(${za(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${za(r.groups)})`),e}if(r instanceof To)return`${r._name}(${za(r.groups)})`;if(r instanceof hs)return`${r._name}(${r.gi})`;if(r instanceof fs)return`${r._name}(${r.collectionId})`;if(r instanceof Ni)return`${r._name}()`;if(r instanceof Pi)return`${r._name}(${r.yi.sort()})`;if(r instanceof Oi)return`${r._name}(${Ui(r.condition)})`;if(r instanceof ur)return`${r._name}(${r.limit})`;if(r instanceof xi)return`${r._name}(${(function(t){return t.map(n=>`${Ui(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function za(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${Ui(t)}`).join(",")}`}function en(r){return r.stages.map(e=>qw(e)).join("|")}function Lg(r,e){return en(r)===en(e)}function xe(r){return r instanceof $e}function yC(r){return xe(r)?en(r):ai(r)}function kg(r){return xe(r)?en(r):(function(t){return`${ug(kt(t))}|lt:${t.limitType}`})(r)}function Xo(r,e){return r instanceof $e&&e instanceof $e?Lg(r,e):!(r instanceof $e&&!(e instanceof $e)||!(r instanceof $e)&&e instanceof $e)&&jy(r,e)}function Vg(r){return Jn(r)?en(r):ug(r)}function Mg(r,e){return r instanceof $e&&e instanceof $e?Lg(r,e):!(r instanceof $e&&!(e instanceof $e)||!(r instanceof $e)&&e instanceof $e)&&cg(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jB=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&Fy(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=ii(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=ii(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=dg();return this.mutations.forEach(s=>{let i=e.get(s.key),a=i.overlayedDocument,u=this.applyToLocalView(a,i.mutatedFields);u=t.has(s.key)?null:u;let c=tg(a,u);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(ne.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ce())}isEqual(e){return this.batchId===e.batchId&&Ur(this.mutations,e.mutations,(t,n)=>rC(t,n))&&Ur(this.baseMutations,e.baseMutations,(t,n)=>rC(t,n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gg="";function jw(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=wC(e)),e=Kw(r.get(t),e);return wC(e)}function Kw(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case Gg:t+="";break;default:t+=i}}return t}function wC(r){return r+Gg+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jw="remoteDocuments",Ug="owner";var Hg="mutationQueues";var qg="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jg="documentMutations",zw="remoteDocumentsV14";var Kg="remoteDocumentGlobal";var Jg="targets";var zg="targetDocuments";var Qg="targetGlobal",Wg="collectionParents";var $g="clientMetadata";var Yg="bundles";var Xg="namedQueries";var Qw="indexConfiguration";var Ww="indexState";var $w="indexEntries";var Zg="documentOverlays";var Yw="globals";var Xw=[Hg,qg,jg,Jw,Jg,Ug,Qg,zg,$g,Kg,Wg,Yg,Xg],p0=[...Xw,Zg],Zw=[Hg,qg,jg,zw,Jg,Ug,Qg,zg,$g,Kg,Wg,Yg,Xg,Zg],eD=Zw,tD=[...eD,Qw,Ww,$w];var C0=[...tD,Yw];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var KB=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ps=class r{constructor(e,t,n,s,i=ne.min(),a=ne.min(),u=we.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=u,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JB=class{constructor(e){this.es=e}};function nD(r){let e=uw({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?io(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ro=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(_e(e.integerValue));else if("doubleValue"in e){let n=_e(e.doubleValue);this.ds(n,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(At(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let n=YC(e);if(n===ue.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(n===ue.ge)this.Ss(e.mapValue,t);else if(n===ue.me)this.As(t,999);else if(n===ue.fe)this.As(t,7);else if(n===ue.de){let s=e.mapValue?.fields,i=s?.[zr],a=i?.bytesValue,u=At(a).toUint8Array();if(u[0]===0){let c=u.slice(1);this.As(t,30),t.ys(we.fromUint8Array(c)),this.gs(t)}else this.xs(e.mapValue,t)}else if(n===ue.Pe)this.vs(e.mapValue,t);else if(n===ue.Ve)this.Ds(e.mapValue,t);else if(n===ue.Ie)this.Cs(e.mapValue,t);else if(n===ue.Re)this.Fs(e.mapValue,t);else if(n===ue.Ae){let s=parseFloat(e.mapValue.fields[rn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):Z(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),jr(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(_e(e.fields[Rn].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=nn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let n=e.fields||{};this.As(t,55);for(let s of Object.keys(n))this.ps(s,t),this.Is(n[s],t)}Ss(e,t){let n=e.fields||{};this.As(t,53);let s=er,i=n[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(_e(i)),this.ps(s,t),this.Is(n[s],t)}Ms(e,t){let n=e.values||[];this.As(t,50);for(let s of n)this.Is(s,t)}ws(e,t){this.As(t,37);let n=e.split("/").filter(s=>s.length>0);X.fromSegments(n.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let n=e.fields||{};n&&this.Os(n[Xt].mapValue,t)}Cs(e,t){this.As(t,43);let n=e.fields||{},s=n[tr]?.stringValue||"";t.ys(At(s))}xs(e,t){this.As(t,31);let n=e.fields||{},s=n[zr]?.bytesValue||"";t.ys(At(s)),this.gs(t)}vs(e,t){this.As(t,47);let n=e.fields||{},s=n[Ot]?.mapValue?.fields||{};s&&(t.Ls(s[Kr]?.stringValue||""),t.Ls(s[Jr]?.stringValue||"")),this.gs(t)}};Ro.$s=new Ro;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zB=class{constructor(){this.f_=new QB}addToCollectionParentIndex(e,t){return this.f_.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(sr.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(sr.min())}updateCollectionGroup(e,t,n){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}},QB=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Fe(Ee.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Fe(Ee.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var g0=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lr=class r{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function em(r,e){let t=e;for(let n of r.stages)t=sD({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Zo(r,e){return em(r,[e]).length>0}function rD(r,e){return xe(r)?Zo(r,e):zo(r,e)}function sD(r,e,t){if(e instanceof hs)return(function(s,i,a){return a.filter(u=>u.isFoundDocument()&&`/${u.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Oi)return(function(s,i,a){return a.filter(u=>{let c=ci(ee(i.condition).evaluate(s,u));return c!==void 0&&wt(c,at)})})(r,e,t);if(e instanceof fs)return(function(s,i,a){return a.filter(u=>u.isFoundDocument()&&u.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Ni)return(function(s,i,a){return a.filter(u=>u.isFoundDocument())})(0,0,t);if(e instanceof Pi)return(function(s,i,a){return a.filter(u=>u.isFoundDocument()&&i.wi.has(u.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof ur)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof xi)return(function(s,i,a){let u=i.orderings.map(c=>({no:ee(c.expr),direction:c.direction}));return[...a].sort((c,l)=>{for(let{no:h,direction:d}of u){let _=ci(h.evaluate(s,c)),A=ci(h.evaluate(s,l)),C=ot(_??Qr,A??Qr);if(C!==0)return d==="ascending"?C:-C}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function WB(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof xi)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=ci(ee(s.expr).evaluate({serializer:r.serializer},t)),a=ci(ee(s.expr).evaluate({serializer:r.serializer},n)),u=ot(i||Qr,a||Qr);if(u!==0)return s.direction==="ascending"?u:-u}return 0}}function Uc(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof ur)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $B=class{constructor(){this.changes=new an(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,vt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?M.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YB=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XB=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&ii(n.mutation,s,zn.empty(),Te.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ce()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ce()){let s=mn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let a=Sr();return i.forEach((u,c)=>{a=a.insert(u,c.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let n=mn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ce()))}populateOverlays(e,t,n){let s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,u)=>{t.set(a,u)})})}computeViews(e,t,n,s){let i=ft(),a=oi(),u=(function(){return oi()})();return t.forEach((c,l)=>{let h=n.get(l.key);s.has(l.key)&&(h===void 0||h.mutation instanceof ts)?i=i.insert(l.key,l):h!==void 0?(a.set(l.key,h.mutation.getFieldMask()),ii(h.mutation,l,h.mutation.getFieldMask(),Te.now())):a.set(l.key,zn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((l,h)=>a.set(l,h)),t.forEach((l,h)=>u.set(l,new YB(h,a.get(l)??null))),u))}recalculateAndSaveOverlays(e,t){let n=oi(),s=new Ae((a,u)=>a-u),i=ce();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let u of a)u.keys().forEach(c=>{let l=t.get(c);if(l===null)return;let h=n.get(c)||zn.empty();h=u.applyToLocalView(l,h),n.set(c,h);let d=(s.get(u.batchId)||ce()).add(c);s=s.insert(u.batchId,d)})}).next(()=>{let a=[],u=s.getReverseIterator();for(;u.hasNext();){let c=u.getNext(),l=c.key,h=c.value,d=dg();h.forEach(_=>{if(!i.has(_)){let A=tg(t.get(_),n.get(_));A!==null&&d.set(_,A),i=i.add(_)}}),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return M.waitFor(a)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return xe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):Hy(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Bg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):M.resolve(mn()),u=Di,c=i;return a.next(l=>M.forEach(l,(h,d)=>(u<d.largestBatchId&&(u=d.largestBatchId),i.get(h)?M.resolve():this.remoteDocumentCache.getEntry(e,h).next(_=>{c=c.insert(h,_)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,c,l,ce())).next(h=>({batchId:u,changes:zy(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new X(t)).next(n=>{let s=Sr();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Sr();return this.indexManager.getCollectionParents(e,i).next(u=>M.forEach(u,c=>{let l=(function(d,_){return new ns(_,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next(h=>{h.forEach((d,_)=>{a=a.insert(d,_)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(a=>this.retrieveMatchingLocalDocuments(i,a,u=>zo(t,u)))}getDocumentsMatchingPipeline(e,t,n,s){if(yn(t)==="collection_group"){let i=kh(t),a=Sr();return this.indexManager.getCollectionParents(e,i).next(u=>M.forEach(u,c=>{let l=(function(d,_){let A=d.stages.map(C=>C instanceof fs?new hs(_.canonicalString(),{}):C);return new $e(d.serializer,A)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next(h=>{h.forEach((d,_)=>{a=a.insert(d,_)})})}).next(()=>a))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(a=>{switch(i=a,yn(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let u=ce();for(let c of Fl(t))u=u.add(X.fromPath(c));return this.remoteDocumentCache.getEntries(e,u);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new J("invalid-argument",`Invalid pipeline source to execute offline: ${en(t)}`)}}).next(a=>this.retrieveMatchingLocalDocuments(i,a,u=>Zo(t,u)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,a)=>{let u=a.getKey();t.get(u)===null&&(t=t.insert(u,vt.newInvalidDocument(u)))});let s=Sr();return t.forEach((i,a)=>{let u=e.get(i);u!==void 0&&ii(u.mutation,a,zn.empty(),Te.now()),n(a)&&(s=s.insert(i,a))}),s}getOverlaysForPipeline(e,t,n){switch(yn(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,Ee.fromString(Yo(t)),n);case"collection_group":throw new J("invalid-argument",`Unexpected collection group pipeline: ${en(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,Fl(t).map(s=>X.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new J("invalid-argument",`Failed to get overlays for pipeline: ${en(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ZB=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return M.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Mr(s.createTime)}})(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:nD(s.bundledQuery),readTime:Mr(s.readTime)}})(t)),M.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eh=class{constructor(){this.overlays=new Ae(X.comparator),this.ho=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){let n=mn();return M.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){let n=mn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),M.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),M.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),M.resolve()}getOverlaysForCollection(e,t,n){let s=mn(),i=t.length+1,a=new X(t.child("")),u=this.overlays.getIteratorFrom(a);for(;u.hasNext();){let c=u.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return M.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new Ae((l,h)=>l-h),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let h=i.get(l.largestBatchId);h===null&&(h=mn(),i=i.insert(l.largestBatchId,h)),h.set(l.getKey(),l)}}let u=mn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((l,h)=>u.set(l,h)),!(u.size()>=s)););return M.resolve(u)}hs(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new KB(t,n));let i=this.ho.get(t);i===void 0&&(i=ce(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var th=class{constructor(){this.sessionToken=we.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class{constructor(){this.To=new Fe(Re.Po),this.Io=new Fe(Re.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let n=new Re(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new Re(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){let t=new X(new Ee([])),n=new Re(t,e),s=new Re(t,e+1),i=[];return this.Io.forEachInRange([n,s],a=>{this.Vo(a),i.push(a.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new X(new Ee([])),n=new Re(t,e),s=new Re(t,e+1),i=ce();return this.Io.forEachInRange([n,s],a=>{i=i.add(a.key)}),i}containsKey(e){let t=new Re(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},Re=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return X.comparator(e.key,t.key)||ae(e.wo,t.wo)}static Ro(e,t){return ae(e.wo,t.wo)||X.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nh=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Fe(Re.Po)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new jB(i,t,n,s);this.mutationQueue.push(a);for(let u of s)this.bo=this.bo.add(new Re(u.key,i)),this.indexManager.addToCollectionParentIndex(e,u.key.path.popLast());return M.resolve(a)}lookupMutationBatch(e,t){return M.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.xo(n),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?vy:this.ss-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new Re(t,0),s=new Re(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],a=>{let u=this.So(a.wo);i.push(u)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Fe(ae);return t.forEach(s=>{let i=new Re(s,0),a=new Re(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,a],u=>{n=n.add(u.wo)})}),M.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;X.isDocumentKey(i)||(i=i.child(""));let a=new Re(new X(i),0),u=new Fe(ae);return this.bo.forEachWhile(c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(u=u.add(c.wo)),!0)},a),M.resolve(this.vo(u))}vo(e){let t=[];return e.forEach(n=>{let s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Y(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return M.forEach(t.mutations,s=>{let i=new Re(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){let n=new Re(t,0),s=this.bo.firstAfterOrEqual(n);return M.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rh=class{constructor(e){this.Co=e,this.docs=(function(){return new Ae(X.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return M.resolve(n?n.document.mutableCopy():vt.newInvalidDocument(t))}getEntries(e,t){let n=ft();return t.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():vt.newInvalidDocument(s))}),M.resolve(n)}getAllEntries(e){let t=ft();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),M.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;xe(t)?(i=Ee.fromString(Yo(t)),a=h=>Zo(t,h)):(i=t.path,a=h=>zo(t,h));let u=ft(),c=new X(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:d}}=l.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||Gy(My(d),n)<=0||(s.has(d.key)||a(d))&&(u=u.insert(d.key,d.mutableCopy()))}return M.resolve(u)}getAllFromCollectionGroup(e,t,n,s){Z(9500)}Fo(e,t){return M.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new sh(this)}getSize(e){return M.resolve(this.size)}},sh=class extends $B{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),M.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ih=class{constructor(e){this.persistence=e,this.Oo=new an(t=>Vg(t),Mg),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.Mo=0,this.No=new Hi,this.targetCount=0,this.Bo=lr.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),M.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new lr(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.J_(t),M.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.Oo.forEach((a,u)=>{u.sequenceNumber<=t&&n.get(u.targetId)===null&&(this.Oo.delete(a),i.push(this.removeMatchingKeysForTargetId(e,u.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){let n=this.Oo.get(t)||null;return M.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),M.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),M.resolve()}getMatchingKeysForTargetId(e,t){let n=this.No.yo(t);return M.resolve(n)}containsKey(e,t){return M.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var No=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new us(0),this.Uo=!1,this.Uo=!0,this.ko=new th,this.referenceDelegate=e(this),this.Qo=new ih(this),this.indexManager=new zB,this.remoteDocumentCache=(function(s){return new rh(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new JB(t),this.Ko=new ZB(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new eh,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new nh(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){K("MemoryPersistence","Starting transaction:",e);let s=new ah(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return M.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}},ah=class extends wl{constructor(e){super(),this.currentSequenceNumber=e}},oh=class r{constructor(e){this.persistence=e,this.zo=new Hi,this.Ho=null}static Jo(e){return new r(e)}get Yo(){if(this.Ho)return this.Ho;throw Z(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),M.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),M.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.Yo,n=>{let s=X.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,ne.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return M.or([()=>M.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},Po=class r{constructor(e,t){this.persistence=e,this.Xo=new an(n=>jw(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=ww(this,t)}static Jo(e,t){return new r(e,t)}Wo(){}Go(e){return M.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return M.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?M.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,a=>this.eo(e,a,t).next(u=>{u||(n++,i.removeEntry(a,ne.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),M.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),M.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=to(e.data.value)),t}eo(e,t,n){return M.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return M.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uh=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=ce(),s=ce();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iD(r,e){return X.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ch=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lh=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Ld()?8:_w(lt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.za(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(a=>{i.result=a})}).next(()=>{if(i.result)return;let a=new ch;return this.Ja(e,t,a).next(u=>{if(i.result=u,this.Ka)return this.Ya(e,t,a,u.size)})}).next(()=>i.result)}Ya(e,t,n,s){return xe(t)?M.resolve():n.documentReadCount<this.Wa?(br()<=ie.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",ai(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),M.resolve()):(br()<=ie.DEBUG&&K("QueryEngine","Query:",ai(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(br()<=ie.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",ai(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,kt(t))):M.resolve())}za(e,t){if(xe(t))return M.resolve(null);let n=t;if(cC(n))return M.resolve(null);let s=kt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=io(n,null,"F"),s=kt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(a=>{let u=ce(...a);return this.ja.getDocuments(e,u).next(c=>this.indexManager.getMinOffset(e,s).next(l=>{let h=this.Za(n,c);return this.Xa(n,h,u,l.readTime)?this.za(e,io(n,null,"F")):this.eu(e,h,n,l)}))})))}Ha(e,t,n,s){return(xe(t)?(function(a){for(let u of a.stages){if(u instanceof ur||u instanceof Ao)return!1;if(u instanceof Oi){if(u.condition instanceof _o&&u.condition._expr.name==="exists"&&u.condition._expr.params[0]instanceof or&&u.condition._expr.params[0].fieldName===Hr)continue;return!1}}return!0})(t):cC(t))||s.isEqual(ne.min())?M.resolve(null):this.ja.getDocuments(e,n).next(i=>{let a=this.Za(t,i);return this.Xa(t,a,n,s)?M.resolve(null):(br()<=ie.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),yC(t)),this.eu(e,a,t,Vy(s,Di)).next(u=>u))})}Za(e,t){let n,s;return xe(e)?(n=new Fe(iD),s=i=>Zo(e,i)):(n=new Fe(Ph(e)),s=i=>zo(e,i)),t.forEach((i,a)=>{s(a)&&(n=n.add(a))}),n}Xa(e,t,n,s){if(xe(e))return(function(u){return u.stages.some(c=>c instanceof ur||c instanceof Ao)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return br()<=ie.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",yC(t)),this.ja.getDocumentsMatchingQuery(e,t,sr.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gh="LocalStore",aD=3e8,Bh=class{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new Ae(ae),this.ru=new an(i=>Vg(i),Mg),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new XB(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function oD(r,e,t,n){return new Bh(r,e,t,n)}async function tm(r,e){let t=he(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{let a=[],u=[],c=ce();for(let l of s){a.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}for(let l of i){u.push(l.batchId);for(let h of l.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(l=>({ou:l,removedBatchIds:a,addedBatchIds:u}))})})}function nm(r){let e=he(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function uD(r,e){let t=he(r),n=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let a=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let u=[];e.targetChanges.forEach((h,d)=>{let _=s.get(d);if(!_)return;u.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let A=_.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?A=A.withResumeToken(we.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):h.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(h.resumeToken,n)),s=s.insert(d,A),(function(F,k,q){return F.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=aD?!0:q.addedDocuments.size+q.modifiedDocuments.size+q.removedDocuments.size>0})(_,A,h)&&u.push(t.Qo.updateTargetData(i,A))});let c=ft(),l=ce();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&u.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),u.push(cD(i,a,e.documentUpdates).next(h=>{c=h.au,l=h.uu})),!n.isEqual(ne.min())){let h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));u.push(h)}return M.waitFor(u).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,l)).next(()=>c)}).then(i=>(t.nu=s,i))}function cD(r,e,t){let n=ce(),s=ce();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let a=ft();return t.forEach((u,c)=>{let l=i.get(u);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(u)),c.isNoDocument()&&c.version.isEqual(ne.min())?(e.removeEntry(u,c.readTime),a=a.insert(u,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(u,c)):K(Gh,"Ignoring outdated watch update for ",u,". Current version:",l.version," Watch version:",c.version)}),{au:a,uu:s}})}function lD(r,e){let t=he(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,M.resolve(s)):t.Qo.allocateTargetId(n).next(a=>(s=new ps(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function hh(r,e,t){let n=he(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,a=>n.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!ys(a))throw a;K(Gh,`Failed to update sequence numbers for target ${e}: ${a}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function DC(r,e,t){let n=he(r),s=ne.min(),i=ce();return n.persistence.runTransaction("Execute query","readwrite",a=>(function(c,l,h){let d=he(c),_=d.ru.get(h);return _!==void 0?M.resolve(d.nu.get(_)):d.Qo.getTargetData(l,h)})(n,a,xe(e)?e:kt(e)).next(u=>{if(u)return s=u.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(a,u.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(a,e,t?s:ne.min(),t?i:ce())).next(u=>(BD(n,u),{documents:u,cu:i})))}function BD(r,e){e.forEach((t,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||ne.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fh=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(tn(t),this.Au=!1):K("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var un="RemoteStore",dh=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new lr(1e3),this.xu=new lr(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(a=>{n.enqueueAndForget(async()=>{Yi(this)&&(K(un,"Restarting streams for network reachability change."),await(async function(c){let l=he(c);l.vu.add(4),await $i(l),l.Fu.set("Unknown"),l.vu.delete(4),await eu(l)})(this))})}),this.Fu=new fh(n,s)}};async function eu(r){if(Yi(r))for(let e of r.Du)await e(!0)}async function $i(r){for(let e of r.Du)await e(!1)}function ph(r,e){return r.wu.get(e)||void 0}function rm(r,e){let t=he(r),n=ph(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;let s=(function(u,c){let l=ph(u,c);l!==void 0&&u.bu.delete(l);let h=(function(_,A){return A%2!=0?_.xu.next():_.Su.next()})(u,c);return u.wu.set(c,h),u.bu.set(h,c),h})(t,e.targetId);K(un,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new ps(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),jh(t)?qh(t):ws(t).cr()&&Hh(t,i)}function Uh(r,e){let t=he(r),n=ws(t),s=ph(t,e);K(un,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&sm(t,s),t.yu.size===0&&(n.cr()?n.hr():Yi(t)&&t.Fu.set("Unknown"))}function Hh(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){let t=r.bu.get(e.targetId);if(t===void 0)return void K(un,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}ws(r).wr(e)}function sm(r,e){r.Ou.st(e),ws(r).br(e)}function qh(r){r.Ou=new al({getRemoteKeysForTarget:e=>{let t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):ce()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),ws(r).start(),r.Fu.Vu()}function jh(r){return Yi(r)&&!ws(r).ur()&&r.yu.size>0}function Yi(r){return he(r).vu.size===0}function im(r){r.Ou=void 0}async function hD(r){r.Fu.set("Online")}async function fD(r){r.yu.forEach((e,t)=>{Hh(r,e)})}async function dD(r,e){im(r),jh(r)?(r.Fu.mu(e),qh(r)):r.Fu.set("Unknown")}async function pD(r,e,t){if(r.Fu.set("Online"),e instanceof oo&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let u of i.targetIds){if(s.yu.has(u)){let c=s.bu.get(u);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.wu.delete(c),s.bu.delete(u)),s.yu.delete(u)}s.Ou.removeTarget(u)}})(r,e)}catch(n){K(un,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await IC(r,n)}else if(e instanceof Vr?r.Ou.It(e):e instanceof ao?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(ne.min()))try{let n=await nm(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let u=i.Ou.Ct(a);u.targetChanges.forEach((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(l.resumeToken,a))}}),u.targetMismatches.forEach((l,h)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(we.EMPTY_BYTE_STRING,d.snapshotVersion)),sm(i,l);let _=new ps(d.target,l,h,d.sequenceNumber);Hh(i,_)});let c=(function(h,d){let _=new Map;d.targetChanges.forEach((C,F)=>{let k=h.bu.get(F);k!==void 0&&_.set(k,C)});let A=new Ae(ae);return d.targetMismatches.forEach((C,F)=>{let k=h.bu.get(C);k!==void 0&&(A=A.insert(k,F))}),new Ii(d.snapshotVersion,_,A,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,u);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){K(un,"Failed to raise snapshot:",n),await IC(r,n)}}async function IC(r,e,t){if(!ys(e))throw e;r.vu.add(1),await $i(r),r.Fu.set("Offline"),t||(t=()=>nm(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{K(un,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await eu(r)})}async function TC(r,e){let t=he(r);t.asyncQueue.verifyOperationInProgress(),K(un,"RemoteStore received new credentials");let n=Yi(t);t.vu.add(3),await $i(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await eu(t)}async function CD(r,e){let t=he(r);e?(t.vu.delete(2),await eu(t)):e||(t.vu.add(2),await $i(t),t.Fu.set("Unknown"))}function ws(r){return r.Mu||(r.Mu=(function(t,n,s){let i=he(t);return i.Mr(),new El(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:hD.bind(null,r),wn:fD.bind(null,r),Sn:dD.bind(null,r),yr:pD.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),jh(r)?qh(r):r.Fu.set("Unknown")):(await r.Mu.stop(),im(r))})),r.Mu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ch=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):tn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gh=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new _n,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,u=new r(e,t,a,s,i);return u.start(n),u}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(G.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function am(r,e){if(tn("AsyncQueue",`${e}: ${r}`),ys(r))return new J(G.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oo=class{constructor(){this.activeTargetIds=$y()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var mh=class{constructor(){this.Qc=new Oo,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Oo,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hc(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qi=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||X.comparator(t.key,n.key):(t,n)=>X.comparator(t.key,n.key),this.keyedMap=Sr(),this.sortedSet=new Ae(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xo=class{constructor(){this.Kc=new Ae(X.comparator)}track(e){let t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):Z(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}},Cs=class r{constructor(e,t,n,s,i,a,u,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=u,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach(u=>{a.push({type:0,doc:u})}),new r(e,t,qi.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Xo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eh=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},_h=class{constructor(){this.queries=AC(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){let s=he(t),i=s.queries;s.queries=AC(),i.forEach((a,u)=>{for(let c of u.zc)c.onError(n)})})(this,new J(G.ABORTED,"Firestore shutting down"))}};function AC(){return new an(r=>kg(r),Xo)}async function gD(r,e){let t=he(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new Eh,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let u=am(a,`Initialization of query '${xe(e.query)?en(e.query):ai(e.query)}' failed`);return void e.onError(u)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&Kh(t)}async function mD(r,e){let t=he(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.zc.indexOf(e);a>=0&&(i.zc.splice(a,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function ED(r,e){let t=he(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let u of a.zc)u.Xc(s)&&(n=!0);a.jc=s}}n&&Kh(t)}function _D(r,e,t){let n=he(r),s=n.queries.get(e);if(s)for(let i of s.zc)i.onError(t);n.queries.delete(e)}function Kh(r){r.Yc.forEach(e=>{e.next()})}var yh;(function(r){r.Default="default",r.Cache="cache"})(yh||(yh={}));var wh=class{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Cs(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Cs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==yh.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fo=class{constructor(e){this.key=e}},Lo=class{constructor(e){this.key=e}},Dh=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ce(),this.mutatedKeys=ce(),this.Rl=xe(e)?WB(e):Ph(e),this.Al=new qi(this.Rl)}get Vl(){return this.Tl}dl(e,t){let n=t?t.fl:new xo,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,a=s,u=!1,[c,l]=this.ml(this.query,s);e.inorderTraversal((d,_)=>{let A=s.get(d),C=rD(this.query,_)?_:null,F=!!A&&this.mutatedKeys.has(A.key),k=!!C&&(C.hasLocalMutations||this.mutatedKeys.has(C.key)&&C.hasCommittedMutations),q=!1;A&&C?A.data.isEqual(C.data)?F!==k&&(n.track({type:3,doc:C}),q=!0):this.pl(A,C)||(n.track({type:2,doc:C}),q=!0,(c&&this.Rl(C,c)>0||l&&this.Rl(C,l)<0)&&(u=!0)):!A&&C?(n.track({type:0,doc:C}),q=!0):A&&!C&&(n.track({type:1,doc:A}),q=!0,(c||l)&&(u=!0)),q&&(C?(a=a.add(C),i=k?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))});let h=this.gl(this.query);if(h)if(xe(this.query)){let d=[];a.forEach(C=>d.push(C));let _=em(this.query,d),A=new qi(WB(this.query));for(let C of _)A=A.add(C);a.forEach(C=>{A.has(C.key)||(i=i.delete(C.key),n.track({type:1,doc:C}))}),a=A}else{let d=this.yl(this.query);for(;a.size>h;){let _=d==="F"?a.last():a.first();a=a.delete(_.key),i=i.delete(_.key),n.track({type:1,doc:_})}}return{Al:a,fl:n,Xa:u,mutatedKeys:i}}gl(e){return xe(e)?Uc(e)?.limit:e.limit||void 0}yl(e){if(xe(e)){let t=Uc(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(xe(e)){let n=Uc(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let a=e.fl.Gc();a.sort((h,d)=>(function(A,C){let F=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z(20277,{Bt:k})}};return F(A)-F(C)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;let u=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,l=c!==this.Pl;return this.Pl=c,a.length!==0||l?{snapshot:new Cs(this.query,e.Al,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:u}:{Sl:u}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new xo,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=ce(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Lo(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new Fo(n))}),t}vl(e){this.Tl=e.cu,this.Il=ce();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Cs.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},Jh="SyncEngine",Ih=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Th=class{constructor(e){this.key=e,this.Cl=!1}},Ah=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Fl={},this.Ol=new an(u=>kg(u),Xo),this.Ml=new Map,this.Nl=new Set,this.Bl=new Ae(X.comparator),this.Ll=new Map,this.$l=new Hi,this.Ul={},this.kl=new Map,this.Ql=lr.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function yD(r,e,t=!0){let n=Bm(r),s,i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await om(n,e,t,!0),s}async function wD(r,e){let t=Bm(r);await om(t,e,!0,!1)}async function om(r,e,t,n){let s=await lD(r.localStore,xe(e)?e:kt(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),u;return n&&(u=await DD(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&rm(r.remoteStore,s),u}async function DD(r,e,t,n,s){r.Kl=(d,_,A)=>(async function(F,k,q,$){let Q=k.view.dl(q);Q.Xa&&(Q=await DC(F.localStore,k.query,!1).then(({documents:T})=>k.view.dl(T,Q)));let te=$&&$.targetChanges.get(k.targetId),De=$&&$.targetMismatches.get(k.targetId)!=null,pe=k.view.applyChanges(Q,F.isPrimaryClient,te,De);return vC(F,k.targetId,pe.Sl),pe.snapshot})(r,d,_,A);let i=await DC(r.localStore,e,!0),a=new Dh(e,i.cu),u=a.dl(i.documents),c=Ti.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(u,r.isPrimaryClient,c);vC(r,t,l.Sl);let h=new Ih(e,t,a);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),l.snapshot}async function ID(r,e,t){let n=he(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(a=>!Xo(a,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await hh(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&Uh(n.remoteStore,s.targetId),bh(n,s.targetId)}).catch(Qo)):(bh(n,s.targetId),await hh(n.localStore,s.targetId,!0))}async function TD(r,e){let t=he(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Uh(t.remoteStore,n.targetId))}async function um(r,e){let t=he(r);try{let n=await uD(t.localStore,e);e.targetChanges.forEach((s,i)=>{let a=t.Ll.get(i);a&&(Y(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Cl=!0:s.modifiedDocuments.size>0?Y(a.Cl,14607):s.removedDocuments.size>0&&(Y(a.Cl,42227),a.Cl=!1))}),await lm(t,n,e)}catch(n){await Qo(n)}}function bC(r,e,t){let n=he(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Ol.forEach((i,a)=>{let u=a.view.Zc(e);u.snapshot&&s.push(u.snapshot)}),(function(a,u){let c=he(a);c.onlineState=u;let l=!1;c.queries.forEach((h,d)=>{for(let _ of d.zc)_.Zc(u)&&(l=!0)}),l&&Kh(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function AD(r,e,t){let n=he(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ll.get(e),i=s&&s.key;if(i){let a=new Ae(X.comparator);a=a.insert(i,vt.newNoDocument(i,ne.min()));let u=ce().add(i),c=new Ii(ne.min(),new Map,new Ae(ae),a,ft(),u);await um(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),zh(n)}else await hh(n.localStore,e,!1).then(()=>bh(n,e,t)).catch(Qo)}function bh(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||cm(r,n)})}function cm(r,e){r.Nl.delete(e.path.canonicalString());let t=r.Bl.get(e);t!==null&&(Uh(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),zh(r))}function vC(r,e,t){for(let n of t)n instanceof Fo?(r.$l.addReference(n.key,e),bD(r,n)):n instanceof Lo?(K(Jh,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||cm(r,n.key)):Z(19791,{Gl:n})}function bD(r,e){let t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(K(Jh,"New document in limbo: "+t),r.Nl.add(n),zh(r))}function zh(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let e=r.Nl.values().next().value;r.Nl.delete(e);let t=new X(Ee.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Th(t)),r.Bl=r.Bl.insert(t,n),rm(r.remoteStore,new ps(kt(Jo(t.path)),n,"TargetPurposeLimboResolution",us.Lr))}}async function lm(r,e,t){let n=he(r),s=[],i=[],a=[];n.Ol.isEmpty()||(n.Ol.forEach((u,c)=>{a.push(n.Kl(c,e,t).then(l=>{if((l||t)&&n.isPrimaryClient){let h=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(l){s.push(l);let h=uh.Qa(c.targetId,l);i.push(h)}}))}),await Promise.all(a),n.Fl.yr(s),await(async function(c,l){let h=he(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>M.forEach(l,_=>M.forEach(_.Ua,A=>h.persistence.referenceDelegate.addReference(d,_.targetId,A)).next(()=>M.forEach(_.ka,A=>h.persistence.referenceDelegate.removeReference(d,_.targetId,A)))))}catch(d){if(!ys(d))throw d;K(Gh,"Failed to update sequence numbers: "+d)}for(let d of l){let _=d.targetId;if(!d.fromCache){let A=h.nu.get(_),C=A.snapshotVersion,F=A.withLastLimboFreeSnapshotVersion(C);h.nu=h.nu.insert(_,F)}}})(n.localStore,i))}async function vD(r,e){let t=he(r);if(!t.currentUser.isEqual(e)){K(Jh,"User change. New user:",e.toKey());let n=await tm(t.localStore,e);t.currentUser=e,(function(i,a){i.kl.forEach(u=>{u.forEach(c=>{c.reject(new J(G.CANCELLED,a))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await lm(t,n.ou)}}function SD(r,e){let t=he(r),n=t.Ll.get(e);if(n&&n.Cl)return ce().add(n.key);{let s=ce(),i=t.Ml.get(e);if(!i)return s;for(let a of i??[]){let u=t.Ol.get(a);s=s.unionWith(u.view.Vl)}return s}}function Bm(r){let e=he(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=um.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=SD.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=AD.bind(null,e),e.Fl.yr=ED.bind(null,e.eventManager),e.Fl.Wl=_D.bind(null,e.eventManager),e}var Br=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=wg(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return oD(this.persistence,new lh,e.initialUser,this.serializer)}Hl(e){return new No(oh.Jo,this.serializer)}zl(e){return new mh}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Br.provider={build:()=>new Br};var ko=class extends Br{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Y(this.persistence.referenceDelegate instanceof Po,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new Il(n,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Et.withCacheSize(this.cacheSizeBytes):Et.DEFAULT;return new No(n=>Po.Jo(n,t),this.serializer)}};var gs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>bC(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=vD.bind(null,this.syncEngine),await CD(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new _h})()}createDatastore(e){let t=wg(e.databaseInfo.databaseId),n=pw(e.databaseInfo);return Cw(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,u){return new dh(n,s,i,a,u)})(this.localStore,this.datastore,e.asyncQueue,t=>bC(this.syncEngine,t,0),(function(){return Co.En()?new Co:new dl})())}createSyncEngine(e,t){return(function(s,i,a,u,c,l,h){let d=new Ah(s,i,a,u,c,l);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=he(t);K(un,"RemoteStore shutting down."),n.vu.add(5),await $i(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};gs.provider={build:()=>new gs};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sn="FirestoreClient",vh=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=He.UNAUTHENTICATED,this.clientId=Gr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async a=>{K(Sn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(n,a=>(K(Sn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new _n;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=am(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function qc(r,e){r.asyncQueue.verifyOperationInProgress(),K(Sn,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await tm(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function SC(r,e){r.asyncQueue.verifyOperationInProgress();let t=await RD(r);K(Sn,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>TC(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>TC(e.remoteStore,s)),r._onlineComponents=e}async function RD(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){K(Sn,"Using user provided OfflineComponentProvider");try{await qc(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===G.FAILED_PRECONDITION||s.code===G.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;yt("Error using user provided cache. Falling back to memory cache: "+t),await qc(r,new Br)}}else K(Sn,"Using default OfflineComponentProvider"),await qc(r,new ko(void 0));return r._offlineComponents}async function ND(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(K(Sn,"Using user provided OnlineComponentProvider"),await SC(r,r._uninitializedComponentsProvider._online)):(K(Sn,"Using default OnlineComponentProvider"),await SC(r,new gs))),r._onlineComponents}async function RC(r){let e=await ND(r),t=e.eventManager;return t.onListen=yD.bind(null,e.syncEngine),t.onUnlisten=ID.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=wD.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=TD.bind(null,e.syncEngine),t}function hm(r,e,t,n){let s=new Ch(n),i=new wh(e,s,t);return r.asyncQueue.enqueueAndForget(async()=>gD(await RC(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>mD(await RC(r),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qh=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ye(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new PD(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(Wo("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},PD=class extends Qh{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class{convertValue(e,t="none"){switch(Pe(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(In(e))return this.convertToInt32Value(e.mapValue);if(Dt(e))return this.convertToDecimal128Value(e.mapValue)}return _e(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(At(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return ir.instance();case 1:return ar.instance();default:throw Z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return _s(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){let t=e.fields?.[er].arrayValue?.values?.map(n=>_e(n.doubleValue));return new dt(t)}convertToBsonObjectId(e){let t=e.fields?.[tr]?.stringValue??"";return new rs(t)}convertToBytesWithSubtype(e){let t=e.fields?.[zr],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=At(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],a=s.slice(1);return new Vt(we.fromUint8Array(a),i)}convertToBsonTimestamp(e){let t=e.fields?.[Xt],n=Number(t?.mapValue?.fields?.[hi]?.integerValue),s=Number(t?.mapValue?.fields?.[fi]?.integerValue);return new ss(n,s)}convertToRegexValue(e){let t=e.fields?.[Ot]?.mapValue?.fields?.[Kr]?.stringValue??"",n=e.fields?.[Ot]?.mapValue?.fields?.[Jr]?.stringValue??"";return new ls(t,n)}convertToInt32Value(e){let t=Number(e.fields?.[Rn]?.integerValue);return new os(t)}convertToDecimal128Value(e){let t=e.fields?.[rn]?.stringValue??"";return new is(t)}convertGeoPoint(e){return new Zt(_e(e.latitude),_e(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Qi(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(qr(e));default:return null}}convertTimestamp(e){let t=nn(e);return new Te(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=Ee.fromString(e);Y(_g(n),9688,{name:e});let s=new Bi(n.get(1),n.get(3)),i=new X(n.popFirst(5));return s.isEqual(t)||tn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NC="AsyncQueue",Mo=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new mo(this,"async_queue_retry"),this.TE=()=>{let n=Hc();n&&K(NC,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;let t=Hc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Hc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new _n;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!ys(e))throw e;K(NC,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,tn("INTERNAL UNHANDLED ERROR: ",PC(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=gh.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&Z(47125,{dE:PC(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function PC(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ms=class extends Fh{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new Mo,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Mo(e),this._firestoreClient=void 0,await e}}};function Wh(r,e){let t=typeof r=="object"?r:Qs(),n=typeof r=="string"?r:e||eo,s=zs(t,"firestore").getImmediate({identifier:n});if(!s._initialized){let i=Rd("firestore");i&&bg(s,...i)}return s}function fm(r){if(r._terminated)throw new J(G.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||OD(r),r._firestoreClient}function OD(r){let e=r._freezeSettings(),t=mw(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new vh(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class extends Vo{constructor(e){super(),this.firestore=e}convertBytes(e){return new Vt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ye(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var En=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Dn=class r extends Qh{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new $n(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Wo("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(G.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Dn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Dn._jsonSchema={type:ve("string",Dn._jsonSchemaVersion),bundleSource:ve("string","DocumentSnapshot"),bundleName:ve("string"),bundle:ve("string")};var $n=class extends Dn{data(e={}){return super.data(e)}},Yn=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new En(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new $n(this._firestore,this._userDataWriter,n.key,n,new En(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new J(G.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(u=>{xe(s._snapshot.query)?WB(s._snapshot.query):Ph(s.query._query);let c=new $n(s._firestore,s._userDataWriter,u.doc.key,u.doc,new En(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter);return u.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(u=>i||u.type!==3).map(u=>{let c=new $n(s._firestore,s._userDataWriter,u.doc.key,u.doc,new En(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,h=-1;return u.type!==0&&(l=a.indexOf(u.doc.key),a=a.delete(u.doc.key)),u.type!==1&&(a=a.add(u.doc),h=a.indexOf(u.doc.key)),{type:xD(u.type),doc:c,oldIndex:l,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(G.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Gr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function xD(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yn._jsonSchemaVersion="firestore/querySnapshot/1.0",Yn._jsonSchema={type:ve("string",Yn._jsonSchemaVersion),bundleSource:ve("string","QuerySnapshot"),bundleName:ve("string"),bundle:ve("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FD(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new J(G.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dm(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gm(r,...e){r=pt(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||dm(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(dm(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,u;if(r instanceof Ye)a=Ji(r.firestore,ms),u=Jo(r._key.path),i={next:l=>{e[n]&&e[n](LD(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=Ji(r,vi);a=Ji(l.firestore,ms),u=l._query;let h=new ji(a);i={next:d=>{e[n]&&e[n](new Yn(a,h,l,d))},error:e[n+1],complete:e[n+2]},FD(r._query)}let c=fm(a);return hm(c,u,s,i)}function LD(r,e,t){let n=t.docs.get(e._key),s=new ji(r);return new Dn(r,s,e._key,n,new En(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pm="@firebase/firestore",Cm="4.21.0";(function(e,t=!0){OC(wr),Cn(new Ct("firestore",(n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),u=new ms(new ho(n.getProvider("auth-internal")),new po(a,n.getProvider("app-check-internal")),HC(a,s),a);return i={useFetchStreams:t,...i},u._setSettings(i),u},"PUBLIC").setMultipleInstances(!0)),It(pm,Cm,e),It(pm,Cm,"esm2020")})();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Om=Pm,xm=new jt("auth","Firebase",Pm());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iu=new pn("@firebase/auth");function Zi(r,...e){iu.logLevel<=ie.WARN&&iu.warn(`Auth (${wr}): ${r}`,...e)}function ru(r,...e){iu.logLevel<=ie.ERROR&&iu.error(`Auth (${wr}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(r,...e){throw gf(r,...e)}function Cf(r,...e){return gf(r,...e)}function au(r,e,t){let n={...Om(),[e]:t};return new jt("auth","Firebase",n).create(e,{appName:r.name})}function su(r){return au(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function gf(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return xm.create(r,...e)}function oe(r,e,...t){if(!r)throw gf(e,...t)}function Ut(r){let e="INTERNAL ASSERTION FAILED: "+r;throw ru(e),new Error(e)}function ou(r,e){r||Ut(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kD(){return mm()==="http:"||mm()==="https:"}function mm(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VD(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(kD()||xd()||"connection"in navigator)?navigator.onLine:!0}function MD(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ef=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,ou(t>e,"Short delay should be less than long delay!"),this.isMobile=Pd()||Fd()}get(){return VD()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GD(r,e){ou(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uu=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ut("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ut("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ut("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var UD={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HD=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],qD=new ef(3e4,6e4),Fm=new WeakMap;function jD(r){return r instanceof ct?Fm.get(r):void 0}function Ht(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function qt(r,e,t,n,s={}){return Lm(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let u=va({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return Od()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&yr(r.emulatorConfig.host)&&(l.credentials="include"),uu.fetch()(await km(r,r.config.apiHost,t,u),l)})}async function Lm(r,e,t){r._canInitEmulator=!1;let n={...UD,...e};try{let s=new tf(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw tu(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let u=i.ok?a.errorMessage:a.error.message,[c,l]=u.split(" : "),h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=tu(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")h=tu(r,"email-already-in-use",a);else if(c==="USER_DISABLED")h=tu(r,"user-disabled",a);else{let d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=l?au(r,d,l):Cf(r,d)}throw i.ok||Fm.set(h,i.status),h}}catch(s){if(s instanceof ct)throw s;Is(r,"network-request-failed",{message:String(s)})}}async function yu(r,e,t,n,s={}){let i=await qt(r,e,t,n,s);return"mfaPendingCredential"in i&&Is(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function km(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?GD(r.config,s):`${r.config.apiScheme}://${s}`;return HD.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function KD(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var tf=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Cf(this.auth,"network-request-failed")),qD.get())})}};function tu(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Cf(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Em(r){return r!==void 0&&r.enterprise!==void 0}var nf=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return KD(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JD(r,e){return qt(r,"GET","/v2/recaptchaConfig",Ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zD(r,e){return qt(r,"POST","/v1/accounts:delete",e)}async function cu(r,e){return qt(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ea(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vm(r,e=!1){let t=pt(r),n=await t.getIdToken(e),s=Mm(n);oe(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:ea($h(s.auth_time)),issuedAtTime:ea($h(s.iat)),expirationTime:ea($h(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function $h(r){return Number(r)*1e3}function Mm(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return ru("JWT malformed, contained fewer than 3 sections"),null;try{let s=ba(t);return s?JSON.parse(s):(ru("Failed to decode base64 JWT payload"),null)}catch(s){return ru("Caught error parsing JWT payload as JSON",s?.toString()),null}}function _m(r){let e=Mm(r);return oe(e,"internal-error"),oe(typeof e.exp<"u","internal-error"),oe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rf(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw mf(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function mf(r){return r instanceof ct?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sf=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(mf(e))return!1;let t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;let n=jD(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ra=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ea(this.lastLoginAt),this.creationTime=ea(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lu(r){let e=r.auth,t=await r.getIdToken(),n=await rf(r,cu(e,{idToken:t}));oe(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?Gm(s.providerUserInfo):[],a=QD(r.providerData,i),u=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=u?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new ra(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,h)}async function Ef(r){let e=pt(r);await lu(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function QD(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function Gm(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WD(r,e){let t=await Lm(r,{},async()=>{let n=va({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await km(r,s,"/v1/token",`key=${i}`),u=await r._getAdditionalHeaders();u["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:u,body:n};return r.emulatorConfig&&yr(r.emulatorConfig.host)&&(c.credentials="include"),uu.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function $D(r,e){return qt(r,"POST","/v2/accounts:revokeToken",Ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ta=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){oe(e.idToken,"internal-error"),oe(typeof e.idToken<"u","internal-error"),oe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):_m(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){oe(e.length!==0,"internal-error");let t=_m(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(oe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await WD(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(oe(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(oe(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(oe(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return Ut("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nn(r,e){oe(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}var Pn=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new sf(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new ra(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await rf(this,this.stsTokenManager.getToken(this.auth,e));if(oe(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){Zi(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return Vm(this,e)}reload(){return Ef(this)}_assign(e){this!==e&&(oe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){oe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await lu(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Qt(this.auth.app))return Promise.reject(su(this.auth));let e=await this.getIdToken();return await rf(this,zD(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,u=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:_,isAnonymous:A,providerData:C,stsTokenManager:F}=t;oe(d&&F,e,"internal-error");let k=ta.fromJSON(this.name,F);oe(typeof d=="string",e,"internal-error"),Nn(n,e.name),Nn(s,e.name),oe(typeof _=="boolean",e,"internal-error"),oe(typeof A=="boolean",e,"internal-error"),Nn(i,e.name),Nn(a,e.name),Nn(u,e.name),Nn(c,e.name),Nn(l,e.name),Nn(h,e.name);let q=new r({uid:d,auth:e,email:s,emailVerified:_,displayName:n,isAnonymous:A,photoURL:a,phoneNumber:i,tenantId:u,stsTokenManager:k,createdAt:l,lastLoginAt:h});return C&&Array.isArray(C)&&(q.providerData=C.map($=>({...$}))),c&&(q._redirectEventId=c),q}static async _fromIdTokenResponse(e,t,n=!1){let s=new ta;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await lu(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];oe(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?Gm(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,u=new ta;u.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:u,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new ra(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ym=new Map;function hr(r){ou(r instanceof Function,"Expected a class definition");let e=ym.get(r);return e?(ou(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,ym.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bu=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Bu.type="NONE";var af=Bu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yh(r,e,t){return`firebase:${r}:${e}:${t}`}var na=class r{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:a}=this.auth;this.fullUserKey=Yh(this.userKey,i.apiKey,a),this.fullPersistenceKey=Yh("persistence",i.apiKey,a),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Pn._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await cu(this.auth,{idToken:e}).catch(()=>{});return t?Pn._fromGetAccountInfoResponse(this.auth,t,e):null}return Pn._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(hr(af),e,n);let s=Yh(n,e.config.apiKey,e.name),i=null,a=null,u=new Set;for(let C of t){let F=null;try{F=await C._get(s)}catch{u.add(C);continue}if(F)try{let k;if(typeof F=="string"){let q=await cu(e,{idToken:F}).catch(()=>{});if(!q)break;k=await Pn._fromGetAccountInfoResponse(e,q,F)}else k=Pn._fromJSON(e,F);i=k,a=C;break}catch{}}let c=new Set,l=(await Promise.all(t.map(async C=>{try{if(C._probeAvailability){let{available:F,timedOut:k}=await C._probeAvailability();if(F)return C;k&&(u.add(C),c.add(C));return}if(await C._isAvailable())return C}catch{return}}))).filter(C=>C),h=l[0]||hr(af),d=null;a&&i&&(a!==h&&(d=i),h=a);let _=c.has(h)?i:null,A=l.filter(C=>C._shouldAllowMigration);return!h._shouldAllowMigration||!A.length&&!c.has(h)?new r(h,e,n,_):(c.has(h)||(h=A[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async C=>{if(C!==h&&!u.has(C))try{await C._remove(s)}catch{}})),new r(h,e,n,_))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wm(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(eI(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(YD(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(nI(e))return"Blackberry";if(rI(e))return"Webos";if(XD(e))return"Safari";if((e.includes("chrome/")||ZD(e))&&!e.includes("edge/"))return"Chrome";if(tI(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function YD(r=lt()){return/firefox\//i.test(r)}function XD(r=lt()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ZD(r=lt()){return/crios\//i.test(r)}function eI(r=lt()){return/iemobile/i.test(r)}function tI(r=lt()){return/android/i.test(r)}function nI(r=lt()){return/blackberry/i.test(r)}function rI(r=lt()){return/webos/i.test(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Um(r,e=[]){let t;switch(r){case"Browser":t=wm(lt());break;case"Worker":t=`${wm(lt())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${wr}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var of=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,u)=>{try{let c=e(i);a(c)}catch(c){u(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sI(r,e={}){return qt(r,"GET","/v2/passwordPolicy",Ht(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI=6,uf=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??iI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cf=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new hu(this),this.idTokenSubscription=new hu(this),this.beforeStateQueue=new of(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=xm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=hr(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await na.create(this,e)}catch(n){Zi(`Failed to initialize persistence: ${n}`),this.persistenceManager=await na.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){Zi(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&oe(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await cu(this,{idToken:e}),n=await Pn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Qt(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(u=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(u,u))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=this.redirectUser?._redirectEventId,u=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===u)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return oe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await lu(e)}catch(i){if(mf(i))return this.directlySetCurrentUser(null)}let n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=MD()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Qt(this.app))return Promise.reject(su(this));let t=e?pt(e):null;return t&&oe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&oe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Qt(this.app)?Promise.reject(su(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Qt(this.app)?Promise.reject(su(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(hr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await sI(this),t=new uf(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new jt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await $D(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&hr(e)||this._popupRedirectResolver;oe(t,this,"argument-error"),this.redirectPersistenceManager=await na.create(this,[hr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){let s=n?.message||String(n),i=au(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let n=t.storedUser??null;n&&oe(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,u=this._isInitialized?Promise.resolve():this._initializationPromise;if(oe(u,this,"internal-error"),u.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let a=i?.message||String(i),u=au(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw u.customData={originalError:i},u}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return oe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Um(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Qt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Zi(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Hm(r){return pt(r)}var hu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Vd(t=>this.observer=t)}get next(){return oe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qm={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function aI(r){return qm.loadJS(r)}function oI(){return qm.recaptchaEnterpriseScript}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lf=class{constructor(){this.enterprise=new Bf}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Bf=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uI="recaptcha-enterprise",jm="NO_RECAPTCHA",Dm="onFirebaseAuthREInstanceReady",fu=class r{constructor(e){this.type=uI,this.auth=Hm(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,u)=>{JD(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)u(new Error("recaptcha Enterprise site key undefined"));else{let l=new nf(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{u(c)})})}function s(i,a,u){let c=window.grecaptcha;Em(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(jm)})}):u(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new lf().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async u=>{if(!t&&Em(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(u,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=oI();c.length!==0&&(c+=u+`&onload=${Dm}`),r.scriptInjectionDeferred=new mr,window[Dm]=()=>{r.scriptInjectionDeferred?.resolve()},aI(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(u,i,a)}).catch(l=>{a(l)})}}).catch(u=>{a(u)})})}};fu.scriptInjectionDeferred=null;async function Xi(r,e,t,n=!1,s=!1){let i=new fu(r),a;if(s)a=jm;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let u={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in u){let c=u.phoneEnrollmentInfo.phoneNumber,l=u.phoneEnrollmentInfo.recaptchaToken;Object.assign(u,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in u){let c=u.phoneSignInInfo.recaptchaToken;Object.assign(u,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return u}return n?Object.assign(u,{captchaResp:a}):Object.assign(u,{captchaResponse:a}),Object.assign(u,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(u,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),u}async function Im(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Xi(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Xi(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Xi(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let u=await Xi(r,e,t,!1,!0);return n(r,u)}return Promise.reject(a)})}else{let i=await Xi(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _f(r,e){let t=zs(r,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Kt(i,e??{}))return s;Is(s,"already-initialized")}return t.initialize({options:e})}function cI(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(hr);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sa=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ut("not implemented")}_getIdTokenResponse(e){return Ut("not implemented")}_linkToIdToken(e,t){return Ut("not implemented")}_getReauthenticationResolver(e){return Ut("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lI(r,e){return qt(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BI(r,e){return yu(r,"POST","/v1/accounts:signInWithPassword",Ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hI(r,e){return yu(r,"POST","/v1/accounts:signInWithEmailLink",Ht(r,e))}async function fI(r,e){return yu(r,"POST","/v1/accounts:signInWithEmailLink",Ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ia=class r extends sa{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Im(e,t,"signInWithPassword",BI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return hI(e,{email:this._email,oobCode:this._password});default:Is(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Im(e,n,"signUpPassword",lI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return fI(e,{idToken:t,email:this._email,oobCode:this._password});default:Is(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xh(r,e){return yu(r,"POST","/v1/accounts:signInWithIdp",Ht(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dI="http://localhost",fr=class r extends sa{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Is("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Xh(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,Xh(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Xh(e,t)}buildRequest(){let e={requestUri:dI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=va(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pI(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function CI(r){let e=Er(_r(r)).link,t=e?Er(_r(e)).deep_link_id:null,n=Er(_r(r)).deep_link_id;return(n?Er(_r(n)).link:null)||n||t||e||r}var du=class r{constructor(e){let t=Er(_r(e)),n=t.apiKey??null,s=t.oobCode??null,i=pI(t.mode??null);oe(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=CI(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ts=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return ia._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=du.parseLink(t);return oe(n,"argument-error"),ia._fromEmailAndCode(e,n.code,n.tenantId)}};Ts.PROVIDER_ID="password";Ts.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ts.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hf=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var As=class extends hf{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aa=class r extends As{constructor(){super("facebook.com")}static credential(e){return fr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};aa.FACEBOOK_SIGN_IN_METHOD="facebook.com";aa.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bs=class r extends As{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return fr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};bs.GOOGLE_SIGN_IN_METHOD="google.com";bs.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oa=class r extends As{constructor(){super("github.com")}static credential(e){return fr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};oa.GITHUB_SIGN_IN_METHOD="github.com";oa.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ua=class r extends As{constructor(){super("twitter.com")}static credential(e,t){return fr._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};ua.TWITTER_SIGN_IN_METHOD="twitter.com";ua.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gI(r,e){return qt(r,"POST","/v2/accounts/mfaEnrollment:start",Ht(r,e))}function mI(r,e){return qt(r,"POST","/v2/accounts/mfaEnrollment:finalize",Ht(r,e))}var Tm="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EI(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pu=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let u=Array.from(a).map(async l=>l(t.origin,i)),c=await EI(u);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};pu.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _I(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ff=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((u,c)=>{let l=_I("",20);s.port1.start();let h=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let _=d;if(_.data.eventId===l)switch(_.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),u(_.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Am(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Km(){return typeof Am().WorkerGlobalScope<"u"&&typeof Am().importScripts=="function"}async function yI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function wI(){return navigator?.serviceWorker?.controller||null}function DI(){return Km()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jm="firebaseLocalStorageDb",II=1,vs="firebaseLocalStorage",Cu="fbase_key",bm="firebase:auth:idb",TI=800,AI=3,vm=800,ca=2500,Ds="DB_TIMEOUT",dr=class{constructor(e){this.request=e}toPromise(e=ca){return new Promise((t,n)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Ds))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}};function wu(r,e){return r.transaction([vs],e?"readwrite":"readonly").objectStore(vs)}function bI(){let r=indexedDB.deleteDatabase(Jm);return new dr(r).toPromise()}function zm(){let r=indexedDB.open(Jm,II);return new Promise((e,t)=>{let n=!1,s=setTimeout(()=>{n||(n=!0,t(new Error(Ds)))},ca);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{let i=r.result;try{i.createObjectStore(vs,{keyPath:Cu})}catch(a){n||(n=!0,clearTimeout(s),t(a))}}),r.addEventListener("success",async()=>{let i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(vs))n=!0,e(i);else{i.close();try{await bI();let a=await zm();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function vI(r,e,t,n=ca){let s=wu(r,!0).put({[Cu]:e,value:t});return new dr(s).toPromise(n)}async function SI(r,e){let t=wu(r,!1).get(e),n=await new dr(t).toPromise();return n===void 0?null:n.value}function RI(r,e,t=ca){let n=wu(r,!0).delete(e);return new dr(n).toPromise(t)}function NI(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Sm(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Zh(r,e,t,n=ca){let s=r.transaction([vs],"readwrite"),i=s.objectStore(vs);return new Promise((a,u)=>{let c=!1,l=!1,h={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}u(new Error(Ds))}},n),_=C=>{c||(c=!0,clearTimeout(d),a(C))},A=C=>{c||(c=!0,clearTimeout(d),u(C))};try{s.addEventListener("complete",()=>{l&&_(h)}),s.addEventListener("error",()=>A(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>A(NI(s)));let C=i.get(e);C.addEventListener("error",()=>A(C.error)),C.addEventListener("success",()=>{if(!c)try{let F=C.result,k=F?.value??null,{request:q,changed:$}=t(i,F);if(!q){h={changed:!1,skipped:!0,existingValue:k},l=!0;return}h={changed:$,skipped:!1,existingValue:k},q.addEventListener("error",()=>A(q.error)),q.addEventListener("success",()=>{l=!0})}catch(F){try{s.abort()}catch{}A(F)}})}catch(C){A(C)}})}var gu=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=zm();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{let a=this._openDb();return i=this.dbPromise,s=await a,t()?await e(s):void 0}catch(a){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===Ds||!t()||n++>AI)throw a}}}async initializeServiceWorkerMessaging(){return Km()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=pu._getInstance(DI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await yI(),!this.activeServiceWorker)return;this.sender=new ff(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||wI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await vI(e,Tm,"1",vm),await RI(e,Tm,vm)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ds}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Zh(i,e,(a,u)=>({changed:Sm(u,t),request:a.put({[Cu]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>Zh(a,e,(u,c)=>{let l=c?.value??null;return n(l)?{changed:Sm(c,t),request:u.put({[Cu]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(n=>SI(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ds&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let n=await this._withRetries(s=>Zh(s,e,(i,a)=>({changed:a!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let a=wu(i,!1).getAll();return new dr(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let n=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:a}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(a)&&(this.notifyListeners(i,a),n.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&Zi(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(bm);return e.onmessage=t=>{let n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(bm);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},TI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};gu.type="LOCAL";var yf=gu;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PI(r,e){return qt(r,"POST","/v2/accounts/mfaSignIn:finalize",Ht(r,e))}var df=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Ut("unexpected MultiFactorSessionType")}}},mu=class{static assertionForEnrollment(e,t){return Eu._fromSecret(e,t)}static assertionForSignIn(e,t){return Eu._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;oe(typeof t.user?.auth<"u","internal-error");let n=await gI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return _u._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};mu.FACTOR_ID="totp";var Eu=class r extends df{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return oe(typeof this.secret<"u",e,"argument-error"),mI(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){oe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return PI(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},_u=class r{constructor(e,t,n,s,i,a,u){this.sessionInfo=a,this.auth=u,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(nu(e)||nu(t))&&(n=!0),n&&(nu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),nu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function nu(r){return typeof r>"u"||r?.length===0}var Rm="@firebase/auth",Nm="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pf=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){oe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Qm(r){Cn(new Ct("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:u}=n.options;oe(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:u,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Um(r)},l=new cf(n,s,i,c);return cI(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Cn(new Ct("auth-internal",e=>{let t=Hm(e.getProvider("auth").getImmediate());return(n=>new pf(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),It(Rm,Nm,OI(r)),It(Rm,Nm,"esm2020")}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qm("WebExtension");var la={projectId:"claverokey",appId:"1:651307928481:web:b08863f9c7747448bb59e0",apiKey:"AIzaSyCErqFDUU6MRhonWRSwaDd633iro7N-GPU",driveClient:"651307928481-v0it0q9pmmckiprnpq35jgcpnmflukvh.apps.googleusercontent.com"};var Wm=la.projectId,Jb=la.driveClient,qI,$m=()=>qI||=_f(dc({projectId:Wm,appId:la.appId,apiKey:la.apiKey,authDomain:Wm+".firebaseapp.com"}),{persistence:yf});async function Ym(){return await $m().authStateReady(),$m().currentUser}function Xm(r,e,t){let n=!1;return gm(Lh(r,"vaults",e),{includeMetadataChanges:!0},s=>{if(s.metadata.fromCache||s.metadata.hasPendingWrites){n&&t({error:"offline"}),n=!1;return}if(n=!0,!s.exists())return t({missing:!0});let i=s.get("rev"),a=s.get("iv")?.toBase64?.();if(!Number.isSafeInteger(i)||i<1||!a)return t({error:"format",fatal:!0});t({rev:i,iv:a})},s=>t({error:["permission-denied","unauthenticated"].includes(s.code)?"auth":s.code==="resource-exhausted"?"quota":"offline",fatal:!0}))}self.onmessage=async({data:{uid:r}})=>{try{let e=await Ym();if(!e?.emailVerified||e.uid!==r){postMessage({error:"auth",fatal:!0});return}Xm(Wh(Qs()),r,t=>postMessage(t))}catch{postMessage({error:"offline",fatal:!0})}};
