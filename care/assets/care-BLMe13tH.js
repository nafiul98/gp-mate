(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var a;{let e=a||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var ee=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},n=e=>{var t,n;return e!=null&&e.androidBridge?`android`:(n=(t=e==null?void 0:e.webkit)==null?void 0:t.messageHandlers)!=null&&n.bridge?`ios`:`web`},r=e=>{let t=e.CapacitorCustomPlatform||null,r=e.Capacitor||{},i=r.Plugins=r.Plugins||{},o=()=>t===null?n(e):t.name,s=()=>o()!==`web`,c=e=>{let t=d.get(e);return!!(t!=null&&t.platforms.has(o())||l(e))},l=e=>{var t;return(t=r.PluginHeaders)==null?void 0:t.find(t=>t.name===e)},u=t=>e.console.error(t),d=new Map;return r.convertFileSrc||=e=>e,r.getPlatform=o,r.handleError=u,r.isNativePlatform=s,r.isPluginAvailable=c,r.registerPlugin=(e,n={})=>{let s=d.get(e);if(s)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),s.proxy;let c=o(),u=l(e),f,p=async()=>(!f&&c in n?f=f=typeof n[c]==`function`?await n[c]():n[c]:t!==null&&!f&&`web`in n&&(f=f=typeof n.web==`function`?await n.web():n.web),f),m=(t,n)=>{var i,o;if(u){let a=u==null?void 0:u.methods.find(e=>n===e.name);if(a)return a.rtype===`promise`?t=>r.nativePromise(e,n.toString(),t):(t,i)=>r.nativeCallback(e,n.toString(),t,i);if(t)return(i=t[n])==null?void 0:i.bind(t)}else if(t)return(o=t[n])==null?void 0:o.bind(t);else throw new ee(`"${e}" plugin is not implemented on ${c}`,a.Unimplemented)},h=t=>{let n,r=(...r)=>{let i=p().then(i=>{let o=m(i,t);if(o){let e=o(...r);return n=e==null?void 0:e.remove,e}throw new ee(`"${e}.${t}()" is not implemented on ${c}`,a.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},g=h(`addListener`),_=h(`removeListener`),v=(e,t)=>{let n=g({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await _({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},y=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?v:g;case`removeListener`:return _;default:return h(t)}}});return i[e]=y,d.set(e,{name:e,proxy:y,platforms:new Set([...Object.keys(n),...u?[c]:[]])}),y},r.Exception=ee,r.DEBUG=!!r.DEBUG,r.isLoggingEnabled=!!r.isLoggingEnabled,r},i=(e=>e.Capacitor=r(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),e=i.registerPlugin,o=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){var t;return!!((t=this.listeners[e])!=null&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new i.Exception(e,a.Unimplemented)}unavailable(e=`not available`){return new i.Exception(e,a.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},s=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),c=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),l=class extends o{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=c(n).trim(),r=c(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=s(e.key),n=s(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};e(`CapacitorCookies`,{web:()=>new l});var u=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),d=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},f=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,p=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=d(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},m=class extends o{async request(e){let t=p(e,e.webFetchExtra),n=f(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await u(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};e(`CapacitorHttp`,{web:()=>new m});var h;{let e=h||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var g;{let e=g||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var _=class extends o{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};e(`SystemBars`,{web:()=>new _});var v=Object.fromEntries(Object.entries(Object.assign({"/node_modules/lucide-static/icons/activity.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-activity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-left.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-right.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-arrow-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>
`,"/node_modules/lucide-static/icons/baby.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-baby"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
  <path d="M15 12h.01" />
  <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
  <path d="M9 12h.01" />
</svg>
`,"/node_modules/lucide-static/icons/bandage.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-bandage"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 10.01h.01" />
  <path d="M10 14.01h.01" />
  <path d="M14 10.01h.01" />
  <path d="M14 14.01h.01" />
  <path d="M18 6v12" />
  <path d="M6 6v12" />
  <rect x="2" y="6" width="20" height="12" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/bone.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-bone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
</svg>
`,"/node_modules/lucide-static/icons/bookmark.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-bookmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
</svg>
`,"/node_modules/lucide-static/icons/brain.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-brain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 18V5" />
  <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
  <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
  <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
  <path d="M18 18a4 4 0 0 0 2-7.465" />
  <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
  <path d="M6 18a4 4 0 0 1-2-7.465" />
  <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
</svg>
`,"/node_modules/lucide-static/icons/calculator.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-calculator"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="20" x="4" y="2" rx="2" />
  <line x1="8" x2="16" y1="6" y2="6" />
  <line x1="16" x2="16" y1="14" y2="18" />
  <path d="M16 10h.01" />
  <path d="M12 10h.01" />
  <path d="M8 10h.01" />
  <path d="M12 14h.01" />
  <path d="M8 14h.01" />
  <path d="M12 18h.01" />
  <path d="M8 18h.01" />
</svg>
`,"/node_modules/lucide-static/icons/calendar-clock.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-calendar-clock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 2v3" />
  <path d="M17 15.5v1.7l1 .625" />
  <path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935" />
  <path d="M3 9h9.873" />
  <path d="M8 2v3" />
  <circle cx="17" cy="17" r="5" />
</svg>
`,"/node_modules/lucide-static/icons/camera.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/check.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-right.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,"/node_modules/lucide-static/icons/clipboard-list.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-clipboard-list"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  <path d="M12 11h4" />
  <path d="M12 16h4" />
  <path d="M8 11h.01" />
  <path d="M8 16h.01" />
</svg>
`,"/node_modules/lucide-static/icons/copy.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,"/node_modules/lucide-static/icons/crown.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-crown"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
  <path d="M5 21h14" />
</svg>
`,"/node_modules/lucide-static/icons/download.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,"/node_modules/lucide-static/icons/droplet.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-droplet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />
</svg>
`,"/node_modules/lucide-static/icons/ear.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-ear"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
  <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
</svg>
`,"/node_modules/lucide-static/icons/eye-off.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,"/node_modules/lucide-static/icons/eye.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/file-pen-line.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-file-pen-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" />
  <path d="M14.487 7.858A1 1 0 0 1 14 7V2" />
  <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />
  <path d="M8 18h1" />
</svg>
`,"/node_modules/lucide-static/icons/file-text.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,"/node_modules/lucide-static/icons/files.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-files"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />
</svg>
`,"/node_modules/lucide-static/icons/flask-conical.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-flask-conical"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
  <path d="M6.453 15h11.094" />
  <path d="M8.5 2h7" />
</svg>
`,"/node_modules/lucide-static/icons/folder.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-folder"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>
`,"/node_modules/lucide-static/icons/hand-coins.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-hand-coins"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
  <path d="m2 16 6 6" />
  <circle cx="16" cy="9" r="2.9" />
  <circle cx="6" cy="5" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/hand.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-hand"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
  <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
  <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
</svg>
`,"/node_modules/lucide-static/icons/heart-pulse.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-heart-pulse"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
  <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
</svg>
`,"/node_modules/lucide-static/icons/house.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,"/node_modules/lucide-static/icons/image.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-image"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>
`,"/node_modules/lucide-static/icons/landmark.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-landmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 18v-7" />
  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
  <path d="M14 18v-7" />
  <path d="M18 18v-7" />
  <path d="M3 22h18" />
  <path d="M6 18v-7" />
</svg>
`,"/node_modules/lucide-static/icons/layout-dashboard.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-layout-dashboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="9" x="3" y="3" rx="1" />
  <rect width="7" height="5" x="14" y="3" rx="1" />
  <rect width="7" height="9" x="14" y="12" rx="1" />
  <rect width="7" height="5" x="3" y="16" rx="1" />
</svg>
`,"/node_modules/lucide-static/icons/library.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-library"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 6 4 14" />
  <path d="M12 6v14" />
  <path d="M8 8v12" />
  <path d="M4 4v16" />
</svg>
`,"/node_modules/lucide-static/icons/lightbulb.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-lightbulb"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>
`,"/node_modules/lucide-static/icons/list-checks.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-list-checks"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 5h8" />
  <path d="M13 12h8" />
  <path d="M13 19h8" />
  <path d="m3 17 2 2 4-4" />
  <path d="m3 7 2 2 4-4" />
</svg>
`,"/node_modules/lucide-static/icons/lock.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,"/node_modules/lucide-static/icons/log-out.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-log-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 17 5-5-5-5" />
  <path d="M21 12H9" />
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
</svg>
`,"/node_modules/lucide-static/icons/message-circle.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>
`,"/node_modules/lucide-static/icons/mic.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-mic"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 19v3" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <rect x="9" y="2" width="6" height="13" rx="3" />
</svg>
`,"/node_modules/lucide-static/icons/microscope.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-microscope"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18h8" />
  <path d="M3 22h18" />
  <path d="M14 22a7 7 0 1 0 0-14h-1" />
  <path d="M9 14h2" />
  <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
  <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
</svg>
`,"/node_modules/lucide-static/icons/minus.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,"/node_modules/lucide-static/icons/monitor.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`,"/node_modules/lucide-static/icons/moon.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,"/node_modules/lucide-static/icons/palette.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"/node_modules/lucide-static/icons/phone.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-phone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
</svg>
`,"/node_modules/lucide-static/icons/pill.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-pill"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7" />
  <path d="m8.5 8.5 7 7" />
</svg>
`,"/node_modules/lucide-static/icons/pin.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17v5" />
  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
</svg>
`,"/node_modules/lucide-static/icons/plus.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"/node_modules/lucide-static/icons/printer.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-printer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
  <rect x="6" y="14" width="12" height="8" rx="1" />
</svg>
`,"/node_modules/lucide-static/icons/qr-code.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-qr-code"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="5" height="5" x="3" y="3" rx="1" />
  <rect width="5" height="5" x="16" y="3" rx="1" />
  <rect width="5" height="5" x="3" y="16" rx="1" />
  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
  <path d="M21 21v.01" />
  <path d="M12 7v3a2 2 0 0 1-2 2H7" />
  <path d="M3 12h.01" />
  <path d="M12 3h.01" />
  <path d="M12 16v.01" />
  <path d="M16 12h1" />
  <path d="M21 12v.01" />
  <path d="M12 21v-1" />
</svg>
`,"/node_modules/lucide-static/icons/rotate-ccw.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`,"/node_modules/lucide-static/icons/route.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-route"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" />
  <circle cx="18" cy="19" r="3" />
  <circle cx="6" cy="5" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/save.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-save"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />
</svg>
`,"/node_modules/lucide-static/icons/scale.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-scale"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
  <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
  <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
  <path d="M7 21h10" />
</svg>
`,"/node_modules/lucide-static/icons/scan-text.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-scan-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 8h8" />
  <path d="M7 12h10" />
  <path d="M7 16h6" />
</svg>
`,"/node_modules/lucide-static/icons/scissors.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-scissors"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="6" cy="6" r="3" />
  <path d="M8.12 8.12 12 12" />
  <path d="M20 4 8.12 15.88" />
  <circle cx="6" cy="18" r="3" />
  <path d="M14.8 14.8 20 20" />
</svg>
`,"/node_modules/lucide-static/icons/search-check.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-search-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m8 11 2 2 4-4" />
  <circle cx="11" cy="11" r="8" />
  <path d="m21 21-4.3-4.3" />
</svg>
`,"/node_modules/lucide-static/icons/search.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,"/node_modules/lucide-static/icons/send.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-send"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
  <path d="M20.7 3.3 9.34 14.66" />
</svg>
`,"/node_modules/lucide-static/icons/settings.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/share-2.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-share-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="18" cy="5" r="3" />
  <circle cx="6" cy="12" r="3" />
  <circle cx="18" cy="19" r="3" />
  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
</svg>
`,"/node_modules/lucide-static/icons/shield-check.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,"/node_modules/lucide-static/icons/signature.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-signature"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
  <path d="M3 21h18" />
</svg>
`,"/node_modules/lucide-static/icons/siren.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-siren"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
  <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
  <path d="M21 12h1" />
  <path d="M18.5 4.5 18 5" />
  <path d="M2 12h1" />
  <path d="M12 2v1" />
  <path d="m4.929 4.929.707.707" />
  <path d="M12 12v6" />
</svg>
`,"/node_modules/lucide-static/icons/sparkles.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/split.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-split"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 3h5v5" />
  <path d="M8 3H3v5" />
  <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
  <path d="m15 9 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/stamp.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-stamp"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
  <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
  <path d="M5 22h14" />
</svg>
`,"/node_modules/lucide-static/icons/stethoscope.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-stethoscope"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 2v2" />
  <path d="M5 2v2" />
  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
  <path d="M8 15a6 6 0 0 0 12 0v-3" />
  <circle cx="20" cy="10" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/store.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-store"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
  <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
</svg>
`,"/node_modules/lucide-static/icons/sun.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,"/node_modules/lucide-static/icons/sunrise.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-sunrise"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v6" />
  <path d="M16 17a4 4 0 0 0-8 0" />
  <path d="m19.07 9.93-1.41 1.41" />
  <path d="M2 17h2" />
  <path d="M20 17h2" />
  <path d="M22 21H2" />
  <path d="m4.93 9.93 1.41 1.41" />
  <path d="m9 6 3-3 3 3" />
</svg>
`,"/node_modules/lucide-static/icons/syringe.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-syringe"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 2 4 4" />
  <path d="m17 7 3-3" />
  <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
  <path d="m9 11 4 4" />
  <path d="m5 19-3 3" />
  <path d="m14 4 6 6" />
</svg>
`,"/node_modules/lucide-static/icons/trash-2.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,"/node_modules/lucide-static/icons/trending-up.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-trending-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 7h6v6" />
  <path d="m22 7-8.5 8.5-5-5L2 17" />
</svg>
`,"/node_modules/lucide-static/icons/triangle-alert.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,"/node_modules/lucide-static/icons/upload.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`,"/node_modules/lucide-static/icons/user.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-user"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
  <circle cx="12" cy="7" r="4" />
</svg>
`,"/node_modules/lucide-static/icons/users.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1" />
  <path d="M22 16v-1a3 3 0 0 0-3-3h-4" />
  <circle cx="16" cy="5" r="3" />
  <circle cx="8" cy="11" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/venus.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-venus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15v7" />
  <path d="M9 19h6" />
  <circle cx="12" cy="9" r="6" />
</svg>
`,"/node_modules/lucide-static/icons/video.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-video"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
  <rect x="2" y="6" width="14" height="12" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/wallet.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-wallet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
</svg>
`,"/node_modules/lucide-static/icons/x.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,"/node_modules/lucide-static/icons/zap.svg":`<!-- @license lucide-static v1.97.0 - ISC -->
<svg
  class="lucide lucide-zap"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
</svg>
`})).map(([e,t])=>[e.split(`/`).pop().slice(0,-4),t.replace(/<!--.*?-->/s,``).trim()])),y=e=>document.querySelector(e),b=y(`#app`),x=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),S=e=>`৳`+Number(e).toLocaleString(`en-IN`);i.isNativePlatform();var t=self!==top,te=e=>String(e||`?`).replace(/^dr\.?\s+/i,``).split(/\s+/).slice(0,2).map(e=>e[0]).join(``).toUpperCase(),ne={BAD_LOGIN:`Email, username or password is wrong.`,NAME_TAKEN:`An account with this email or username already exists. Try signing in.`,PREMIUM:`This file needs premium.`,OFFLINE:`You are offline and this has not been opened on this phone before.`,NOT_ALLOWED:`Only an admin can do this.`,NOT_FOUND:`Not found.`,ALREADY_REVIEWED:`This payment was already reviewed.`,TOO_MANY_PENDING:`You already have 3 payments waiting for review.`,payments_trx:`This transaction ID was already submitted.`,WEAK_PASSWORD:`Use at least 8 characters.`,NOT_DOCX:`Only .docx files work. Open an old .doc file in Word and save it as .docx.`,EMPTY_DOCX:`This Word file has no readable content.`,MIC_BLOCKED:`Allow the microphone for GP Mate in phone settings, then try again.`,NO_SPEECH:`No speech was heard. Try again, or type it.`,STORAGE_FULL:`The demo’s browser storage is full, so this file will not survive a reload.`,BAD_USERNAME:`Use your email, phone number or a name of 3 to 64 letters and numbers, without spaces.`,ASSIST_FAILED:`The search service did not answer. Try again in a minute.`,SLOW_DOWN:`Many people are signing up right now. Try again in a few minutes.`,SIGNUP_FAILED:`The account could not be created. Try again.`,WRONG_DOOR:`This account belongs to another GP Mate app. / এই অ্যাকাউন্ট অন্য অ্যাপের।`,BAD_CODE:`This code is not right. / কোডটা ঠিক নেই।`,SLOT_TAKEN:`That time was just taken. / এই সময়টা এইমাত্র ভরে গেছে।`,TOO_MANY_BOOKINGS:`আপনার ৩টা সিরিয়াল আগেই নেওয়া আছে।`,BAD_SLOT:`এই সময়ে সিরিয়াল নেওয়া যাচ্ছে না। অন্য সময় বেছে নিন।`,BAD_DAY:`এই দিনে সিরিয়াল নেওয়া যাচ্ছে না।`,NEED_CHAMBER:`Fill in your chamber profile first: Home, Chamber.`,NOT_VERIFIED:`This opens after GP Mate checks your BMDC number.`,FILE_BIG:`This PDF is over 3 MB. Take photos of the pages instead. / PDF-টা ৩ MB-র বেশি, পাতার ছবি তুলে দিন।`,BAD_IMAGE:`This picture could not be opened. / ছবিটা খোলা যায়নি।`,PHONE_FULL:`This phone is out of storage. / ফোনে জায়গা নেই।`,NO_FILE:`The file is not on this phone. / ফাইলটা পাওয়া যায়নি।`,FOLDER_FULL:`The folder is full. Delete an old file first. / জায়গা ভরে গেছে, পুরোনো একটা মুছুন।`,NOT_ADMIN:`This account does not have admin access.`},C=e=>{let t=(e==null?void 0:e.message)||``;return ne[t]||console.error(e),ne[t]||(t.includes(`payments_trx`)?ne.payments_trx:/fetch|network/i.test(t)?`No internet connection.`:`Something went wrong: `+t)},re=matchMedia(`(prefers-reduced-motion:reduce)`),ie=`cubic-bezier(.2,.9,.25,1.12)`,ae=()=>re.matches,oe=(e,t,n,r={})=>{if(!ae())try{return e.animate(t,{duration:n,easing:ie,...r})}catch{}},se={dir:``},ce={},le=(e,t,n)=>{let r=e==null?void 0:e.querySelector(t);if(!r)return;let i=r.offsetLeft,a=r.offsetWidth,o=ce[n];ce[n]=[i,a],o&&o[0]!==i&&a&&oe(r,[{transform:`translateX(${o[0]-i}px) scaleX(${o[1]/a})`},{transform:`none`}],430,{pseudoElement:`::before`})},ue=e=>{let t=e.textContent.match(/^(\D*)(\d{1,6})(\D*)$/);if(!t||ae()||+t[2]<2)return;let n=performance.now(),r=i=>{let a=Math.min(1,(i-n)/650),o=Math.round(t[2]*(1-(1-a)**3));e.isConnected&&(e.textContent=t[1]+o+t[3],a<1&&requestAnimationFrame(r))};e.textContent=t[1]+`0`+t[3],requestAnimationFrame(r)},de=e=>{le(y(`.dock`),`[aria-current]`,`dock`),document.querySelectorAll(`.seg`).forEach((e,t)=>le(e,`[aria-pressed=true]`,(e.classList.contains(`steps`)?`steps`:location.hash.split(`-`)[0])+t)),e&&document.querySelectorAll(`.kpi strong`).forEach(ue)};addEventListener(`pointerdown`,e=>{var t,n;let r=(t=(n=e.target).closest)==null?void 0:t.call(n,`button,.btn,.tile,a.file`);if(!r||r.disabled)return;let i=r.getBoundingClientRect();r.style.setProperty(`--px`,e.clientX-i.left+`px`),r.style.setProperty(`--py`,e.clientY-i.top+`px`),oe(r,[{opacity:.26},{opacity:0}],520,{pseudoElement:`::after`,easing:`ease-out`})},{passive:!0});function et(e){let t=document.createElement(`div`);t.className=`done`,t.setAttribute(`role`,`status`),t.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><path d="M30 52l14 14 27-31"/></svg><b>${x(e)}</b>`,document.body.append(t),setTimeout(()=>t.remove(),1500)}var tt;function w(e){let t=y(`#toast`);t||(t=document.createElement(`div`),t.id=`toast`,t.role=`status`,document.body.append(t)),t.textContent=e,oe(t,[{transform:`translate(-50%,24px) scale(.94)`,opacity:0},{transform:`translate(-50%,0)`,opacity:1}],320),clearTimeout(tt),tt=setTimeout(()=>t.textContent=``,4e3)}var nt=(e,t)=>new Promise(n=>{let r=document.createElement(`dialog`);r.innerHTML=`<form method="dialog"><h2>${x(e)}</h2><button value="y" class="hot">${x(t)}</button><button value="" class="soft">${/[\u0980-\u09ff]/.test(t)?`না`:`Cancel`}</button></form>`,document.body.append(r),r.onclose=()=>{n(r.returnValue===`y`),r.remove()},r.showModal()}),T=(e,t,n=``,r=``)=>`<label for="${e}">${t}<input id="${e}" name="${e}" value="${x(n)}" ${r}></label>`,rt=(e,t,n=``,r=``)=>`<label for="${e}">${t}<textarea id="${e}" name="${e}" ${r}>${x(n)}</textarea></label>`,it=(e,t,n,r)=>`<label for="${e}">${t}<select id="${e}" name="${e}">${n.map(e=>{let[t,n]=Array.isArray(e)?e:[e,e];return`<option value="${x(t)}" ${t===r?`selected`:``}>${x(n)}</option>`}).join(``)}</select></label>`,at=(e,t,n=``)=>`<label for="${e}">${t}<span class="pw"><input id="${e}" name="${e}" type="password" required ${n}><button type="button" data-act="peek" data-for="${e}" aria-label="Show or hide password">${v.eye}</button></span></label>`;function E(e,t){let n=y(e);n&&(n.onsubmit=async e=>{e.preventDefault();let r=e.submitter||n.querySelector(`button`);r.disabled=!0;try{await t(Object.fromEntries(new FormData(n)),n)}catch(e){w(C(e))}r.disabled=!1})}var D={peek(e,t){let n=y(`#`+e.for),r=n.type===`password`;n.type=r?`text`:`password`,t.innerHTML=v[r?`eye-off`:`eye`]}};document.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-act]`);if(t){t.disabled=!0;try{await D[t.dataset.act](t.dataset,t)}catch(e){w(C(e))}t.disabled=!1,de()}});var ot=()=>{try{history.replaceState(null,``,`#home`)}catch{location.hash=`home`}},O=e=>{location.hash===`#`+e?dispatchEvent(new Event(`hashchange`)):location.hash=e};t&&document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);t&&(e.preventDefault(),O(t.getAttribute(`href`).slice(1)))});var k=new Map,A=new Map,st,ct,lt=()=>st||=new Promise(e=>{try{let t=indexedDB.open(`gpmate-files`,1);t.onupgradeneeded=()=>t.result.createObjectStore(`b`),t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}}),j=async(e,t)=>{let n=await lt();return n&&new Promise((r,i)=>{let a=n.transaction(`b`,e),o=t(a.objectStore(`b`));a.oncomplete=()=>r(o.result),a.onerror=a.onabort=()=>{var e;return i(((e=a.error)==null?void 0:e.name)===`QuotaExceededError`?Error(`PHONE_FULL`):a.error)}})},M={async put(e,t){if(!ct){var n,r;ct=1,(n=navigator.storage)==null||(r=n.persist)==null||r.call(n).catch(()=>{})}let i={t:t.type,b:await t.arrayBuffer()};await lt()?await j(`readwrite`,t=>t.put(i,e)):k.set(e,i)},async get(e){let t=k.get(e)||await j(`readonly`,t=>t.get(e));return t?new Blob([t.b],{type:t.t}):null},async del(e){k.delete(e),await j(`readwrite`,t=>t.delete(e))}},ut=()=>Math.random().toString(36).slice(2,12),N={rx:[`Old prescription`,`পুরোনো প্রেসক্রিপশন`,`file-pen-line`],lab:[`Lab report`,`রক্ত বা অন্য পরীক্ষা`,`flask-conical`],scan:[`X-ray, USG, CT`,`এক্স-রে, আল্ট্রা, সিটি`,`scan-text`],ecg:[`ECG`,`ইসিজি`,`activity`],skin:[`Wound or skin`,`ক্ষত বা চামড়া`,`bandage`],card:[`Card or letter`,`ছাড়পত্র বা টিকা কার্ড`,`file-text`],other:[`Other`,`অন্য কিছু`,`folder`]},dt={en:{new:`Add to the folder`,what:`What is it?`,title:`Short name (optional)`,day:`Date on the paper`,save:`Save`,cancel:`Cancel`,hide:`Hide a part`,hint:`Drag over a name, number or face to black it out. It cannot be undone after saving.`,undo:`Undo`,del:`Delete`,open:`Open the PDF`,close:`Close`,cmp:`Drag to compare`,next:`Next`,prev:`Previous`,sure:`Delete this file?`},bn:{new:`ফাইল যোগ করুন`,what:`এটা কী?`,title:`ছোট নাম (না দিলেও চলে)`,day:`কাগজে লেখা তারিখ`,save:`রাখুন`,cancel:`বাতিল`,hide:`অংশ ঢাকুন`,hint:`যা ঢাকতে চান তার উপর আঙুল টানুন। রাখার পরে আর ফেরানো যায় না।`,undo:`ফেরান`,del:`মুছুন`,open:`PDF খুলুন`,close:`বন্ধ`,cmp:`টেনে মিলিয়ে দেখুন`,next:`পরেরটা`,prev:`আগেরটা`,sure:`এই ফাইলটা মুছবেন?`}},en=async e=>{let t=URL.createObjectURL(e);try{let e=new Image;return e.src=t,await e.decode(),e}catch{throw Error(`BAD_IMAGE`)}finally{setTimeout(()=>URL.revokeObjectURL(t),5e3)}},P=(e,t=.8)=>new Promise((n,r)=>e.toBlob(e=>e?n(e):r(Error(`BAD_IMAGE`)),`image/jpeg`,t));async function tn(e,t=1700){if(e.type===`application/pdf`){if(e.size>3e6)throw Error(`FILE_BIG`);return new Blob([await e.arrayBuffer()],{type:`application/pdf`})}let n=await en(e),r=Math.min(1,t/Math.max(n.naturalWidth,n.naturalHeight)),i=document.createElement(`canvas`);i.width=Math.max(1,Math.round(n.naturalWidth*r)),i.height=Math.max(1,Math.round(n.naturalHeight*r));let a=i.getContext(`2d`);a.fillStyle=`#fff`,a.fillRect(0,0,i.width,i.height),a.drawImage(n,0,0,i.width,i.height);let o=await P(i);return o.size>25e5?P(i,.55):o}function nn(e,{pdf:t=!0,many:n=!0}={}){let r=document.createElement(`input`);r.type=`file`,r.accept=`image/*`+(t?`,application/pdf`:``),r.multiple=n,r.hidden=!0,document.body.append(r),r.oncancel=()=>r.remove(),r.onchange=async()=>{let t=[...r.files].slice(0,10);r.remove();try{await e(t)}catch(e){w(C(e))}},r.click()}var rn=(e,t)=>{let n=document.createElement(`dialog`);return n.className=e,n.innerHTML=t,document.body.append(n),n.showModal(),n},an=({lang:e=`en`,extra:t=``,kind:n=``,day:r,save:i})=>nn(async a=>{if(!a.length)return;let o=dt[e],s=+(e===`bn`),c=[];for(let e of a)c.push(await tn(e));let l=c.map(e=>e.type===`application/pdf`?``:URL.createObjectURL(e));n||=c[0].type===`application/pdf`?`lab`:``;let u=rn(`add`,`<form method="dialog"><h2>${o.new}</h2><div class="thumbs">${l.map(e=>e?`<img src="${e}" alt="">`:`<span>${v[`file-text`]}PDF</span>`).join(``)}</div><span class="lab">${o.what}</span><div class="chips">${Object.entries(N).map(([e,t])=>`<button type="button" data-k="${e}" aria-pressed="${e===n}">${v[t[2]]}${t[s]}</button>`).join(``)}</div><label>${o.title}<input name="title" maxlength="80" autocomplete="off"></label><label>${o.day}<input name="day" type="date" value="${r}" max="${r}"></label>${t}<button value="y" class="hot">${o.save}</button><button value="" class="soft" formnovalidate>${o.cancel}</button></form>`);u.querySelector(`.chips`).onclick=e=>{let t=e.target.closest(`button`);t&&(n=t.dataset.k,u.querySelectorAll(`.chips button`).forEach(e=>e.setAttribute(`aria-pressed`,e===t)))},u.onclose=async()=>{let e=Object.fromEntries(new FormData(u.querySelector(`form`)));if(u.remove(),l.forEach(e=>e&&URL.revokeObjectURL(e)),u.returnValue===`y`)try{for(let t of c)await i(t,{...e,day:e.day||r,title:(e.title||``).trim(),kind:n||`other`})}catch(e){w(C(e))}}}),F=(e,t=`en`)=>{var n;return e.title||((n=N[e.kind])==null?void 0:n[+(t===`bn`)])||``},on=(e,t,{lang:n=`en`,date:r=e=>e,note:i=()=>``}={})=>`<div class="grid">${e.map((e,a)=>{var o;return`<button type="button" class="fcard" data-act="${t}" data-i="${a}" aria-label="${x(F(e,n)+` `+r(e.day))}"><span class="ph" ${e.mime===`application/pdf`?``:`data-img="${x(e.id)}"`}>${v[e.mime===`application/pdf`?`file-text`:((o=N[e.kind])==null?void 0:o[2])||`folder`]}${e.mime===`application/pdf`?`<em>PDF</em>`:``}</span><b>${x(F(e,n))}</b><small>${x([r(e.day),i(e)].filter(Boolean).join(`, `))}</small></button>`}).join(``)}</div>`,sn=async(e,t)=>{if(!A.has(e.id)){let n=await t(e);if(!n)throw Error(`NO_FILE`);A.set(e.id,URL.createObjectURL(n))}return A.get(e.id)},cn=e=>{URL.revokeObjectURL(A.get(e)),A.delete(e)},ln=(e,t)=>document.querySelectorAll(`[data-img]`).forEach(async n=>{let r=e.find(e=>e.id===n.dataset.img);if(r&&!n.dataset.ok){n.dataset.ok=1;try{let e=new Image;e.alt=``,e.src=await sn(r,t),await e.decode(),n.append(e)}catch{n.classList.add(`gone`)}}});async function un(e,t,{get:n,lang:r=`en`,date:i=e=>e,from:a,acts:o=()=>[]}){let s=dt[r],c=rn(`view`,`<div class="vbar"><span class="grow"><b></b><small></small></span><button class="icn" data-x aria-label="${s.close}">${v.x}</button></div><div class="vbox"></div><div class="vact"></div>`),l=c.querySelector(`.vbox`),u=()=>c.close();c.onclose=()=>c.remove(),c.querySelector(`[data-x]`).onclick=u;let d=async(f=0)=>{let p=e[t];if(!p)return u();c.querySelector(`.vbar b`).textContent=F(p,r),c.querySelector(`.vbar small`).textContent=[i(p.day),e.length>1&&`${t+1} / ${e.length}`].filter(Boolean).join(`, `),l.innerHTML=`<div class="think"><i></i><i></i><i></i></div>`;let m=[...e.length>1?[{i:`arrow-left`,t:s.prev,fn:()=>{t=(t+e.length-1)%e.length,d(-1)}},{i:`arrow-right`,t:s.next,fn:()=>{t=(t+1)%e.length,d(1)}}]:[],...o(p,u,d)],h=c.querySelector(`.vact`);h.innerHTML=m.map((e,t)=>`<button data-k="${t}" class="${e.del?`vdel`:``}">${v[e.i]}<span>${e.t}</span></button>`).join(``),h.onclick=async e=>{let t=e.target.closest(`button`);if(t)try{await m[t.dataset.k].fn()}catch(e){w(C(e))}};try{let i=await sn(p,n);if(e[t]!==p)return;if(p.mime===`application/pdf`){l.innerHTML=`<a class="btn hot" target="_blank" rel="noopener" href="${i}">${v[`file-text`]}${s.open}</a>`;return}let o=new Image;if(o.alt=F(p,r),o.src=i,await o.decode(),l.replaceChildren(o),o.onclick=e=>{let t=o.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=(e.clientY-t.top)/t.height;o.classList.toggle(`zoom`),o.classList.contains(`zoom`)&&(l.scrollLeft=o.offsetWidth*n-l.clientWidth/2,l.scrollTop=o.offsetHeight*r-l.clientHeight/2)},!ae()){if(a){let e=a.getBoundingClientRect(),t=o.getBoundingClientRect();o.animate([{transform:`translate(${e.left+e.width/2-t.left-t.width/2}px,${e.top+e.height/2-t.top-t.height/2}px) scale(${Math.max(.1,e.width/t.width)})`,borderRadius:`60px`},{transform:`none`,borderRadius:`0px`}],{duration:420,easing:`cubic-bezier(.2,.9,.25,1)`}),a=null}else f&&o.animate([{transform:`translateX(${f*60}px)`,opacity:0},{transform:`none`,opacity:1}],{duration:260,easing:`ease-out`})}}catch(e){l.innerHTML=`<p>${x(C(e))}</p>`}},f=0;return l.ontouchstart=e=>f=e.touches.length===1?e.touches[0].clientX:0,l.ontouchend=n=>{let r=n.changedTouches[0].clientX-f;f&&e.length>1&&Math.abs(r)>70&&!l.querySelector(`.zoom`)&&(t=(t+(r<0?1:e.length-1))%e.length,d(r<0?1:-1))},await d(),c}var dn=()=>{let e=document.createElement(`canvas`);e.width=900,e.height=1150;let t=e.getContext(`2d`);return t.fillStyle=`#fdfdf9`,t.fillRect(0,0,900,1150),t.fillStyle=`#14506b`,t.fillRect(0,0,900,120),t.fillStyle=`#fff`,t.font=`bold 42px sans-serif`,t.fillText(`Sample Diagnostic Centre`,40,76),t.fillStyle=`#111`,t.font=`26px sans-serif`,t.fillText(`SAMPLE REPORT, NOT A REAL PATIENT`,40,170),t.font=`bold 30px sans-serif`,t.fillText(`Complete Blood Count`,40,250),t.font=`26px monospace`,[[`Haemoglobin`,`11.2 g/dL`,`11.5-15.5`],[`WBC`,`3.1 x10^9/L`,`4.0-11.0`],[`Neutrophils`,`48 %`,`40-75`],[`Lymphocytes`,`44 %`,`20-45`],[`Platelets`,`92 x10^9/L`,`150-400`],[`HCT`,`41 %`,`36-46`]].forEach((e,n)=>{let r=320+n*70;e.forEach((e,n)=>t.fillText(e,[40,360,640][n],r)),t.fillRect(40,r+22,820,1)}),P(e)},er=`modulepreload`,tr={},nr={},rr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ir=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute(`nonce`));r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return rr(tr,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?nr[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:er,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete nr[i.href],n!=null&&n.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(nr[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ar={BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_SUPABASE_ANON_KEY:`sb_publishable_gTiN1biqYmKqJlfWMSKwYA_28HMUfK_`,VITE_SUPABASE_URL:`https://ihtzfqqtoihodwjsktfc.supabase.co`},or=!ar.VITE_SUPABASE_URL,I=e=>{throw Error(e)},L=e=>String(e).padStart(2,`0`),sr=()=>{let e=new Date(Date.now()+216e5);return new Date(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes())},R=(e=sr())=>`${e.getFullYear()}-${L(e.getMonth()+1)}-${L(e.getDate())}`,z=e=>{let t=sr();return t.setDate(t.getDate()+e),R(t)},cr=e=>{let[t,n]=e.split(`:`).map(Number);return t*60+n},lr=e=>`${L(Math.floor(e/60))}:${L(e%60)}`,ur=e=>{if(!e)return``;let[t,n]=e.split(`:`).map(Number);return`${t%12||12}:${L(n)} ${t<12?`AM`:`PM`}`},dr=(e,t)=>{let[n,r,i]=t.split(`-`).map(Number),a=new Date(n,r-1,i).getDay(),o=new Date,s=[];for(let n of e.hours||[])if(+n.day===a)for(let e=cr(n.from);e<cr(n.to);e+=Math.max(5,+n.mins||10))(t!==R()||e>o.getHours()*60+o.getMinutes())&&s.push({time:lr(e),place:n.place||``});return s.sort((e,t)=>e.time<t.time?-1:1)},ei=e=>String(e).replace(/\s/g,``).toLowerCase(),ti=(e,t)=>{let n=String(e||``).replace(/\D/g,``);return/^01\d{9}$/.test(n)&&(n=`88`+n),`https://wa.me/${n}?text=${encodeURIComponent(t)}`};async function ni(e,t){if(or)return function(e){let t=`gpmate-care-2`,n=()=>Math.random().toString(36).slice(2,12),r=e=>Array.from({length:e},()=>`0123456789abcdef`[Math.random()*16|0]).join(``),i=()=>{let e=[0,1,2,3,4,5,6].map(e=>({day:e,from:`00:00`,to:`23:50`,mins:10,place:`Main chamber`})),t=R(),i=(e,i,a,o,s,c,l={})=>({id:n(),doctor_id:`u1`,patient_id:null,name:i,phone:`01700000000`,age:a,sex:o,reason:c,kind:`chamber`,day:t,time:``,serial:e,status:s,vitals:{},fee:500,paid:s!==`booked`,room:r(32),created_at:new Date().toISOString(),...l});return{users:[{id:`pt1`,username:`patient`,password:`demo1234`,full_name:`Rahima Begum`,phone:`01700000000`,role:`patient`},{id:`st1`,username:`assistant`,password:`demo1234`,full_name:`Sumon`,role:`staff`},{id:`st2`,username:`reception`,password:`demo1234`,full_name:`Mitu`,role:`staff`}],doctors:[{id:`u1`,name:`Dr. Demo Doctor`,degrees:`MBBS`,bmdc:`A-00000`,specialty:`General practice`,chamber:`Demo Chamber, Mirpur 10, Dhaka`,area:`Dhaka`,fee:500,hours:e,video:!0,listed:!0,verified:!0},{id:`d2`,name:`Dr. Sample Paediatrician`,degrees:`MBBS, FCPS (Paediatrics)`,bmdc:`A-00001`,specialty:`Paediatrics`,chamber:`Sample Clinic, Agrabad, Chattogram`,area:`Chattogram`,fee:700,hours:e.map(e=>({...e,from:`17:00`,to:`21:00`,mins:15})),video:!1,listed:!0,verified:!0}],keys:[{doctor_id:`u1`,board:`demoboarddemoboarddemobo`,assistant:`demoassist`,reception:`demorecept`}],staff:[{doctor_id:`u1`,user_id:`st1`,kind:`assistant`,name:`Sumon`},{doctor_id:`u1`,user_id:`st2`,kind:`reception`,name:`Mitu`}],appts:[i(1,`Abdul Karim`,`58`,`Male`,`done`,`BP check`),i(2,`Rahima Begum`,`34`,`Female`,`arrived`,`জ্বর ৩ দিন, শরীর ব্যথা`,{patient_id:`pt1`,vitals:{bp:`110/70`,temp:`102`,pulse:`98`,wt:`56`}}),i(3,`Jamal Uddin`,`45`,`Male`,`booked`,`Upper abdominal pain`),i(4,`Shila Akter`,`26`,`Female`,`booked`,`Pregnancy check-up`)],rx:[],cases:[{id:`c1`,doctor_id:`d2`,asker:`Dr. Sample Paediatrician`,title:`Recurrent wheeze in a 3 year old`,body:`Four episodes in six months, clear between attacks, father has asthma. Would you start a daily inhaled steroid now or wait?`,specialty:`Medicine`,closed:!1,created_at:new Date().toISOString()}],replies:[]}},a,o=()=>{try{a=JSON.parse(localStorage[t])}catch{a=null}if(!a||a.day!==R()){let e=a;a=i(),a.day=R(),e&&(a.users=e.users,a.doctors=e.doctors,a.keys=e.keys,a.staff=e.staff,a.rx=e.rx,a.files=e.files,a.cases=e.cases,a.replies=e.replies,a.appts=[...e.appts.filter(e=>e.day!==R()),...e.appts.some(e=>e.day===R())?e.appts.filter(e=>e.day===R()):a.appts]),s()}return a.files||(a.files=[{id:`demo1`,owner:`pt1`,patient_id:`pt1`,case_id:null,person:`Rahima Begum`,kind:`lab`,title:`CBC`,day:z(-1),mime:`image/jpeg`,share:!0,from_name:``}],s()),a},s=()=>{try{localStorage[t]=JSON.stringify(a)}catch{}},c=`gpmate-care-me-`+e,l=()=>e===`doctor`?`u1`:localStorage[c]||null,u=()=>o().users.find(e=>e.id===l())||null,d=e=>{var t;return l()===e?`doctor`:(t=o().staff.find(t=>t.doctor_id===e&&t.user_id===l()))==null?void 0:t.kind},f=e=>e&&(({password:e,...t})=>t)(e),p={session:async()=>f(u()),async login(e,t){let n=o().users.find(n=>n.username===ei(e)&&n.password===t)||I(`BAD_LOGIN`);return localStorage[c]=n.id,f(n)},async logout(){delete localStorage[c]},async signup(e){o();let t=ei(e.username);return a.users.some(e=>e.username===t)&&I(`NAME_TAKEN`),a.users.push({id:n(),username:t,password:e.password,full_name:e.full_name,phone:e.phone||``,role:e.role}),s(),p.login(t,e.password)},async deleteMe(){o(),a.users=a.users.filter(e=>e.id!==l()),a.appts=a.appts.filter(e=>e.patient_id!==l()),a.rx=a.rx.filter(e=>e.patient_id!==l());for(let e of a.files.filter(e=>e.patient_id===l()))await M.del(`c-`+e.id);a.files=a.files.filter(e=>e.patient_id!==l()),s(),await p.logout()},doctor:async()=>o().doctors.find(e=>e.id===l())||null,async saveDoctor(e){o();let t=a.doctors.find(e=>e.id===l());t?Object.assign(t,e):a.doctors.push({...e,id:l(),verified:!1}),a.keys.some(e=>e.doctor_id===l())||a.keys.push({doctor_id:l(),board:r(24),assistant:r(10),reception:r(10)}),s()},doctors:async()=>o().doctors.filter(e=>e.listed&&e.verified),allDoctors:async()=>o().doctors,async verifyDoctor(e,t){o(),a.doctors.find(t=>t.id===e).verified=t,s()},keys:async()=>o().keys.find(e=>e.doctor_id===l())||null,async newKeys(){o(),Object.assign(a.keys.find(e=>e.doctor_id===l()),{board:r(24),assistant:r(10),reception:r(10)}),s()},staff:async()=>o().staff.filter(e=>e.doctor_id===l()),async removeStaff(e){o(),a.staff=a.staff.filter(t=>t.doctor_id!==l()||t.user_id!==e),s()},async joinDesk(e){o(),e=e.trim().toLowerCase();let t=a.keys.find(t=>t.assistant===e||t.reception===e)||I(`BAD_CODE`);a.staff=a.staff.filter(e=>e.doctor_id!==t.doctor_id||e.user_id!==l()),a.staff.push({doctor_id:t.doctor_id,user_id:l(),kind:t.assistant===e?`assistant`:`reception`,name:u().full_name}),s()},desks:async()=>o().staff.filter(e=>e.user_id===l()).map(e=>({...e,doctor:a.doctors.find(t=>t.id===e.doctor_id)})),taken:async(e,t)=>o().appts.filter(n=>n.doctor_id===e&&n.day===t&&n.status!==`cancelled`&&n.time).map(e=>e.time),async book(e){o();let t=d(e.doctor_id),i=a.appts.filter(t=>t.doctor_id===e.doctor_id&&t.day===e.day);e.time&&i.some(t=>t.time===e.time&&t.status!==`cancelled`)&&I(`SLOT_TAKEN`),!t&&a.appts.filter(e=>e.patient_id===l()&&[`booked`,`arrived`].includes(e.status)&&e.day>=R()).length>=3&&I(`TOO_MANY_BOOKINGS`);let c={id:n(),phone:``,age:``,sex:``,reason:``,kind:`chamber`,time:``,...e,patient_id:t?null:l(),serial:Math.max(0,...i.map(e=>e.serial))+1,status:`booked`,vitals:{},fee:a.doctors.find(t=>t.id===e.doctor_id).fee,paid:!1,room:r(32),created_at:new Date().toISOString()};return a.appts.push(c),s(),c.id},appts:async(e,t,n)=>o().appts.filter(r=>r.doctor_id===e&&r.day>=t&&r.day<=n).sort((e,t)=>e.day<t.day?-1:e.day>t.day?1:e.serial-t.serial),myAppts:async()=>o().appts.filter(e=>e.patient_id===l()).map(e=>({...e,doctor:a.doctors.find(t=>t.id===e.doctor_id)})).sort((e,t)=>e.day<t.day?1:-1),async setAppt(e,t){o();let n=a.appts.find(t=>t.id===e);t.status===`in`&&a.appts.forEach(e=>{e.doctor_id===n.doctor_id&&e.day===n.day&&e.status===`in`&&e!==n&&(e.status=`done`)}),Object.assign(n,t),s()},async board(e){o();let t=a.keys.find(t=>t.board===e);if(!t)return null;let n=a.doctors.find(e=>e.id===t.doctor_id);return{doctor:n.name,degrees:n.degrees,chamber:n.chamber,list:a.appts.filter(e=>e.doctor_id===n.id&&e.day===R()&&e.kind===`chamber`&&![`cancelled`,`absent`].includes(e.status)).sort((e,t)=>e.serial-t.serial).map(e=>({serial:e.serial,name:e.name.split(` `)[0],time:e.time,status:e.status}))}},async shareRx(e){var t;o(),a.doctors.some(e=>e.id===l())||I(`NEED_CHAMBER`);let i=a.rx.find(t=>t.doctor_id===l()&&t.vid===e.vid);i||a.rx.push(i={id:n(),code:r(32),doctor_id:l(),vid:e.vid});let c=(t=a.appts.find(t=>t.id===e.appt))==null?void 0:t.patient_id;return Object.assign(i,{body:e.body,fu:e.fu||null,day:e.day||R(),patient_id:c||i.patient_id||null}),s(),i.code},async unshareRx(e){o(),a.rx=a.rx.filter(t=>t.doctor_id!==l()||t.vid!==e),s()},async verifyRx(e){o();let t=a.rx.find(t=>t.code===e);if(!t)return null;let n=a.doctors.find(e=>e.id===t.doctor_id);return{doctor:n.name,degrees:n.degrees,bmdc:n.bmdc,verified:n.verified,chamber:n.chamber,day:t.day,fu:t.fu,body:t.body}},myRx:async()=>o().rx.filter(e=>e.patient_id===l()).map(e=>({...e,doctor:a.doctors.find(t=>t.id===e.doctor_id)})).reverse(),myFiles:async()=>o().files.filter(e=>e.patient_id===l()).sort((e,t)=>e.day<t.day?1:-1),patientFiles:async e=>o().files.filter(t=>t.patient_id===e&&(t.owner===l()||t.share)&&a.appts.some(t=>t.patient_id===e&&t.doctor_id===l()&&t.status!==`cancelled`)).sort((e,t)=>e.day<t.day?1:-1),async addFile(t,n){var r;o(),a.files.filter(e=>e.patient_id&&e.patient_id===t.patient_id).length>=60&&I(`FOLDER_FULL`);let i=ut();return await M.put(`c-`+i,n),a.files.push({id:i,owner:l(),patient_id:null,case_id:null,person:``,title:``,share:!0,from_name:e===`doctor`&&((r=a.doctors.find(e=>e.id===l()))==null?void 0:r.name)||``,mime:n.type,...t}),s(),i},fileBlob:async e=>await M.get(`c-`+e.id)||(e.id===`demo1`?dn():null),async setFile(e,t){o(),Object.assign(a.files.find(t=>t.id===e),t),s()},async rmFile(e){o(),a.files=a.files.filter(t=>t.id!==e.id),s(),await M.del(`c-`+e.id)},async ahead(e){var t;o();let n=a.appts.find(t=>t.id===e),r=a.appts.filter(e=>e.doctor_id===n.doctor_id&&e.day===n.day&&e.kind===`chamber`);return{now:((t=r.find(e=>e.status===`in`))==null?void 0:t.serial)||null,ahead:r.filter(e=>e.serial<n.serial&&[`booked`,`arrived`,`in`].includes(e.status)).length}},async postCase(e,t){var n;o();let r=ut();a.cases.unshift({id:r,doctor_id:l(),asker:((n=a.doctors.find(e=>e.id===l()))==null?void 0:n.name)||I(`NEED_CHAMBER`),closed:!1,created_at:new Date().toISOString(),...e}),s();for(let e of t)await p.addFile({case_id:r,kind:`other`,day:R()},e);return r},async rmCase(e){o();for(let t of a.files.filter(t=>t.case_id===e))await p.rmFile(t);a.cases=a.cases.filter(t=>t.id!==e),a.replies=a.replies.filter(t=>t.case_id!==e),s()},cases:async()=>o().cases.map(e=>({...e,files:a.files.filter(t=>t.case_id===e.id),replies:a.replies.filter(t=>t.case_id===e.id)})),async askExpert(e){var t;o(),a.cases.unshift({id:n(),doctor_id:l(),asker:((t=a.doctors.find(e=>e.id===l()))==null?void 0:t.name)||I(`NEED_CHAMBER`),closed:!1,created_at:new Date().toISOString(),...e}),s()},async answerCase(e,t){o();let r=a.doctors.find(e=>e.id===l())||I(`NEED_CHAMBER`);a.replies.push({id:n(),case_id:e,doctor_id:l(),name:r.name,specialty:r.specialty,body:t,created_at:new Date().toISOString()}),s()},async closeCase(e){o(),a.cases.find(t=>t.id===e).closed=!0,s()},channel(e,t){let n=new BroadcastChannel(`gpmate-`+e);return n.onmessage=e=>t(e.data),{ready:Promise.resolve(),send:e=>n.postMessage(e),close:()=>n.close()}}};return p}(e);if(!t){let{createClient:n}=await ir(async()=>{let{createClient:e}=await import(`./dist-vVudcXAr.js`);return{createClient:e}},[],import.meta.url);t=n(ar.VITE_SUPABASE_URL,ar.VITE_SUPABASE_ANON_KEY,{auth:{storageKey:`gpmate-`+e}})}return function(e){let t=async e=>{let{data:t,error:n}=await e;if(n)throw Error(n.message);return t},n=(n,r)=>t(e.rpc(n,r)),r=async()=>{var t;return(t=(await e.auth.getSession()).data.session)==null?void 0:t.user.id},i=e=>e.owner+`/`+e.id,a=async e=>[...new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(ei(e))))].slice(0,20).map(e=>e.toString(16).padStart(2,`0`)).join(``)+`@gpmate.invalid`,o={async session(){let n=await r();return n?t(e.from(`profiles`).select(`*`).eq(`id`,n).single()):null},async login(t,n){let{error:r}=await e.auth.signInWithPassword({email:await a(t),password:n});return r&&I(/invalid/i.test(r.message)?`BAD_LOGIN`:r.message),o.session()},logout:()=>e.auth.signOut({scope:`local`}),async signup(t){let{data:n,error:r}=await e.functions.invoke(`signup`,{body:t});return r&&I(/fetch|send a request/i.test(r.message)?`Failed to fetch`:`SIGNUP_FAILED`),n.code!==`OK`&&I(n.code),o.login(t.username,t.password)},async deleteMe(){let a=await t(e.from(`files`).select(`id,owner`).or(`owner.eq.${await r()},patient_id.eq.${await r()}`));a.length&&await e.storage.from(`files`).remove(a.map(i)),await n(`delete_my_account`),await o.logout()},async doctor(){let n=await r();return t(e.from(`doctors`).select(`*`).eq(`id`,n).maybeSingle())},saveDoctor:e=>n(`save_doctor`,{p:e}),doctors:()=>t(e.from(`doctors`).select(`*`).eq(`listed`,!0).eq(`verified`,!0).order(`name`).limit(500)),allDoctors:()=>t(e.from(`doctors`).select(`*`).order(`updated_at`,{ascending:!1}).limit(500)),verifyDoctor:(e,t)=>n(`verify_doctor`,{p_id:e,p_ok:t}),keys:()=>t(e.from(`doctor_keys`).select(`*`).maybeSingle()),newKeys:()=>n(`new_keys`),async staff(){return t(e.from(`desk_staff`).select(`*`).eq(`doctor_id`,await r()))},async removeStaff(n){return t(e.from(`desk_staff`).delete().eq(`doctor_id`,await r()).eq(`user_id`,n))},joinDesk:e=>n(`join_desk`,{p_code:e}),async desks(){return t(e.from(`desk_staff`).select(`*,doctor:doctors(*)`).eq(`user_id`,await r()))},taken:(e,t)=>n(`taken`,{p_doctor:e,p_day:t}),book:e=>n(`book`,{p:e}),appts:(n,r,i)=>t(e.from(`appointments`).select(`*`).eq(`doctor_id`,n).gte(`day`,r).lte(`day`,i).order(`day`).order(`serial`).limit(1e3)),async myAppts(){return t(e.from(`appointments`).select(`*,doctor:doctors(*)`).eq(`patient_id`,await r()).order(`day`,{ascending:!1}).limit(100))},setAppt:(e,t)=>n(`set_appointment`,{p_id:e,p:t}),board:e=>n(`board`,{p_key:e}),shareRx:e=>n(`share_rx`,{p:e}),async unshareRx(n){return t(e.from(`shared_rx`).delete().eq(`doctor_id`,await r()).eq(`vid`,n))},verifyRx:e=>n(`verify_rx`,{p_code:e}),async myRx(){return t(e.from(`shared_rx`).select(`*,doctor:doctors(name,degrees,bmdc)`).eq(`patient_id`,await r()).order(`day`,{ascending:!1}).limit(100))},async myFiles(){return t(e.from(`files`).select(`*`).eq(`patient_id`,await r()).order(`day`,{ascending:!1}).limit(200))},patientFiles:n=>t(e.from(`files`).select(`*`).eq(`patient_id`,n).order(`day`,{ascending:!1}).limit(200)),async addFile(t,a){let o=await n(`add_file`,{p:{...t,mime:a.type}}),s={id:o,owner:await r()},{error:c}=await e.storage.from(`files`).upload(i(s),a,{contentType:a.type});return c&&(await e.from(`files`).delete().eq(`id`,o),I(c.message)),o},async fileBlob(t){let{data:n,error:r}=await e.storage.from(`files`).download(i(t));return r&&I(`NO_FILE`),n},setFile:(n,r)=>t(e.from(`files`).update(r).eq(`id`,n)),async rmFile(n){let{error:r}=await e.storage.from(`files`).remove([i(n)]);r&&I(r.message),await t(e.from(`files`).delete().eq(`id`,n.id))},ahead:e=>n(`queue_ahead`,{p_id:e}),async postCase(e,t){let r=await n(`post_case`,{p:e});try{for(let e of t)await o.addFile({case_id:r,kind:`other`},e)}catch(e){throw await o.rmCase(r),e}return r},async rmCase(n){let r=await t(e.from(`files`).select(`id,owner`).eq(`case_id`,n));r.length&&await e.storage.from(`files`).remove(r.map(i)),await t(e.from(`cases`).delete().eq(`id`,n))},cases:()=>t(e.from(`cases`).select(`*,replies:case_replies(*),files(*)`).order(`created_at`,{ascending:!1}).limit(100)),askExpert:e=>n(`ask_expert`,{p_title:e.title,p_body:e.body,p_specialty:e.specialty}),answerCase:(e,t)=>n(`answer_case`,{p_case:e,p_body:t}),closeCase:e=>n(`close_case`,{p_case:e}),channel(t,n){let r=e.channel(`call-`+t,{config:{broadcast:{self:!1}}});return r.on(`broadcast`,{event:`m`},e=>n(e.payload)),{ready:new Promise((e,t)=>r.subscribe(n=>n===`SUBSCRIBED`?e():n===`CHANNEL_ERROR`||n===`TIMED_OUT`?t(Error(`Failed to fetch`)):0)),send:e=>r.send({type:`broadcast`,event:`m`,payload:e}),close:()=>e.removeChannel(r)}}};return o}(t)}var ri=or;async function ii(e,t,n,r){let i=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640}},audio:!0}),a=Math.random(),o,s,c,l=!1,u=[];n.innerHTML=`<video class="far" autoplay playsinline></video><video class="own" autoplay playsinline muted></video>`;let[d,f]=n.querySelectorAll(`video`);f.srcObject=i,r(`wait`);let p=()=>{o==null||o.close(),u=[],o=new RTCPeerConnection({iceServers:[{urls:[`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`]}]}),i.getTracks().forEach(e=>o.addTrack(e,i)),o.ontrack=e=>d.srcObject=e.streams[0],o.onicecandidate=e=>e.candidate&&s.send({id:a,ice:e.candidate.toJSON()}),o.onconnectionstatechange=()=>{if(l)return;let e=o.connectionState;e===`connected`&&r(`on`),e===`failed`&&r(`fail`)}},m=async()=>{for(let e of u.splice(0))await o.addIceCandidate(e).catch(()=>{})},h=async e=>{try{if(l)return;if(e.hi){let t=c!==e.id;c=e.id,t&&s.send({id:a,hi:1}),t&&a>e.id&&(p(),await o.setLocalDescription(await o.createOffer()),s.send({id:a,sdp:o.localDescription.toJSON()}))}else e.sdp?e.sdp.type===`offer`?(c=e.id,p(),await o.setRemoteDescription(e.sdp),await m(),await o.setLocalDescription(await o.createAnswer()),s.send({id:a,sdp:o.localDescription.toJSON()})):(await o.setRemoteDescription(e.sdp),await m()):e.ice?o!=null&&o.remoteDescription?await o.addIceCandidate(e.ice).catch(()=>{}):u.push(e.ice):e.bye&&(c=null,d.srcObject=null,o==null||o.close(),r(`left`))}catch(e){console.error(e),r(`fail`)}},g=()=>{if(!l){l=!0;try{s==null||s.send({id:a,bye:1})}catch{}setTimeout(()=>s==null?void 0:s.close(),300),o==null||o.close(),i.getTracks().forEach(e=>e.stop())}};try{await(s=e.channel(t,h)).ready,s.send({id:a,hi:1})}catch(e){throw g(),e}return{end:g,toggle(e){let t=i.getTracks().find(t=>t.kind===e);return t.enabled=!t.enabled,t.enabled}}}var B=document.documentElement.dataset.mode||new URLSearchParams(location.search).get(`m`)||`patient`,V=B===`desk`,H=e=>String(e??``).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),U=e=>e?H(e.split(`-`).reverse().join(`/`)):``,ai=e=>{let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(`bn-BD`,{weekday:`long`})},W=(e,t)=>`${e===R()?`আজ`:e===z(1)?`আগামীকাল`:ai(e)+` `+U(e)}${t?`, `+H(ur(t)):``}`,oi={booked:`বুক করা`,arrived:`এসেছেন`,in:`ভেতরে`,done:`শেষ`,absent:`আসেননি`,cancelled:`বাতিল`},G,K,q=null,J,Y={},si=(e,t)=>{clearInterval(J),J=setInterval(()=>document.visibilityState===`visible`&&t(),e)},X=(e,t=``,n=``)=>`<header class="top noprint"><div>${n?`<a class="round" href="#${n}" aria-label="পেছনে">${v[`arrow-left`]}</a>`:``}<h1>${x(e)}</h1>${t?`<p>${x(t)}</p>`:``}</div></header>`,ci=()=>V?[[`home`,`সিরিয়াল`,`clipboard-list`],[`add`,`নতুন রোগী`,`plus`],[`me`,`আমি`,`user`]]:[[`home`,`হোম`,`house`],[`find`,`ডাক্তার`,`stethoscope`],[`files`,`ফাইল`,`folder`],[`rxs`,`প্রেসক্রিপশন`,`file-text`],[`me`,`আমি`,`user`]],li={book:`find`,rx:`rxs`,vit:`home`,call:`home`},Z=(e,t,n)=>{let r=(/^#(\w+)/.exec(location.hash)||[,`home`])[1];if((li[r]||(Y[r]?r:`home`))!==e)throw Error(`STALE`);b.innerHTML=`${t}<main>${n}</main><nav class="dock dock4 noprint" style="grid-template-columns:repeat(${ci().length},1fr)" aria-label="মেনু">${ci().map(([t,n,r])=>`<a href="#${t}" ${t===e?`aria-current="page"`:``}>${v[r]}${n}</a>`).join(``)}</nav>`};function Q(e=!1){let t=V?`staff`:`patient`;b.innerHTML=`<div class="login ${V?`deskin`:`ptin`}"><div class="art"><h1>GP<br>Mate</h1><p>${V?`চেম্বার ডেস্ক। সহকারী ও রিসেপশনের জন্য।`:`রোগীর জন্য। সিরিয়াল নিন, প্রেসক্রিপশন রাখুন।`}</p></div><div class="sheet"><form id="f"><div class="seg"><button type="button" data-act="mode" data-m="" aria-pressed="${!e}">লগইন</button><button type="button" data-act="mode" data-m="1" aria-pressed="${e}">নতুন অ্যাকাউন্ট</button></div>
  ${e?T(`full_name`,`পুরো নাম`,``,`required maxlength="80" autocomplete="name"`)+T(`phone`,`মোবাইল নম্বর`,``,`required inputmode="tel" maxlength="20" autocomplete="tel"`):``}${T(`username`,e?`মোবাইল নম্বর বা ইউজারনেম, এটা দিয়ে লগইন করবেন`:`মোবাইল নম্বর বা ইউজারনেম`,``,`required maxlength="64" autocapitalize="none" spellcheck="false" autocomplete="username"`)}${at(`password`,e?`পাসওয়ার্ড, অন্তত ৮ অক্ষর`:`পাসওয়ার্ড`,e?`minlength="8" autocomplete="new-password"`:`autocomplete="current-password"`)}
  <button class="hot">${e?`অ্যাকাউন্ট খুলুন`:`লগইন`}</button>${ri?(V?`<div class="pair"><button type="button" class="soft" data-act="demo" data-u="assistant">সহকারী ডেমো</button><button type="button" class="soft" data-act="demo" data-u="reception">রিসেপশন ডেমো</button></div>`:`<button type="button" class="soft" data-act="demo" data-u="patient">ডেমো রোগী হয়ে দেখুন</button>`)+`<p class="small mute">ডেমো ভার্সন। সব তথ্য শুধু এই ব্রাউজারে থাকে।</p>`:``}</form></div></div>`,E(`#f`,async n=>{await ui(e?await G.signup({...n,role:t}):await G.login(n.username,n.password))})}async function ui(e){if(e.role!==(V?`staff`:`patient`))throw await G.logout(),Error(`WRONG_DOOR`);K=e,ot(),$()}D.mode=e=>Q(!!e.m),D.demo=async e=>ui(await G.login(e.u,`demo1234`)),D.out=async()=>{clearInterval(J),await G.logout(),K=null,ot(),Q()},D.kill=async()=>{await nt(`অ্যাকাউন্ট আর সব সিরিয়াল স্থায়ীভাবে মুছে যাবে। মুছবেন?`,`মুছে ফেলুন`)&&(await G.deleteMe(),K=null,ot(),Q())};var di=(e=``)=>`<div class="col" style="max-width:520px"><div class="box"><h2>${x(K.full_name||K.username)}</h2><p class="mute">${x(K.phone||K.username)}</p></div>${e}<div class="row"><button class="soft" data-act="out">${v[`log-out`]}লগআউট</button><button class="del" data-act="kill">অ্যাকাউন্ট মুছুন</button></div></div>`,ea=(e,t,n,r)=>`<div class="box"><p><b>${x(e.pt)}</b>${e.age?`, `+x(e.age):``}${e.sex?`, `+x(e.sex):``}</p><p class="mute">${x(t)}, ${U(n)}</p></div>${e.dx?`<h2 class="sech gap">রোগ</h2><p>${x(e.dx)}</p>`:``}<h2 class="sech gap">ওষুধ</h2><div class="files">${(e.meds||[]).map(e=>`<div class="box med"><h3>${x(e.name)}</h3>${(e=>e.slots?`<span class="pics">${[`সকাল`,`দুপুর`,`রাত`].map((t,n)=>`<i class="${e.slots[n]&&e.slots[n]!==`0`?`on`:``}">${v[[`sunrise`,`sun`,`moon`][n]]}<b>${H(e.slots[n]||0)}</b>${t}</i>`).join(``)}</span>`:``)(e)}<p>${x(e.how)}</p></div>`).join(``)}</div>${e.ix?`<h2 class="sech gap">পরীক্ষা</h2><p class="pre">${x(e.ix)}</p>`:``}${e.adv?`<h2 class="sech gap">উপদেশ</h2><p class="pre">${x(e.adv)}</p>`:``}${r?`<div class="clash ok" style="margin-top:20px"><b>${v[`calendar-clock`]}ফলো-আপ: ${W(r)}</b></div>`:``}`;if(B===`patient`){Y.home=async()=>{let[n,r]=await Promise.all([G.myAppts(),G.myRx()]),i=n.filter(e=>e.day>=R()&&[`booked`,`arrived`,`in`].includes(e.status)).reverse(),o=r.filter(e=>e.fu&&e.fu>=z(-14)&&e.fu<=z(3)&&!n.some(t=>t.doctor_id===e.doctor_id&&t.day>e.day&&t.status!==`cancelled`));Z(`home`,X(`আসসালামু আলাইকুম, ${(K.full_name||``).split(` `)[0]}`,`আজ কেমন আছেন?`),`${o.map(e=>{var t;return`<div class="clash"><b>${v[`calendar-clock`]}ফলো-আপের সময়: ${W(e.fu)}</b><p>${x((t=e.doctor)==null?void 0:t.name)} আপনাকে আবার দেখাতে বলেছেন।</p><a class="btn" href="#book-${e.doctor_id}">সিরিয়াল নিন</a></div>`}).join(``)}<section><h2>আপনার সিরিয়াল</h2>${i.length?`<div class="files">${i.map(e).join(``)}</div>`:`<div class="empty">${v[`calendar-clock`]}<p class="mute">কোনো সিরিয়াল নেই।</p><a class="btn hot" href="#find">ডাক্তার খুঁজুন</a></div>`}</section>${a(r)}${n.length>i.length?`<section><h2>আগের সিরিয়াল</h2><div class="files">${n.filter(e=>!i.includes(e)).slice(0,10).map(e=>{var t;return`<div class="file"><span class="grow"><b>${x((t=e.doctor)==null?void 0:t.name)}</b><span class="mute small">${W(e.day,e.time)}</span></span><span class="tag quiet">${oi[e.status]}</span></div>`}).join(``)}</div></section>`:``}<div class="clash bad"><b>${v.siren}জরুরি হলে অপেক্ষা করবেন না</b><p>বুকে চাপ, শ্বাসকষ্ট, এক পাশ অবশ, খিঁচুনি বা বেশি রক্ত গেলে এখনই কাছের হাসপাতালে যান, বা ৯৯৯ নম্বরে ফোন করুন।</p></div>`),t(),si(2e4,()=>{(location.hash||`#home`)===`#home`&&!document.querySelector(`dialog[open]`)&&$(!0)})};let e=e=>{var t,n;let r=e.day===R(),i=e.kind===`video`;return`<div class="${r?`slip`:`box`}"><div class="row sp" style="flex-wrap:nowrap;align-items:flex-start"><div><h3>${x((t=e.doctor)==null?void 0:t.name)}</h3><p>${W(e.day,e.time)}${i?`, ভিডিও`:``}</p></div><span class="tag quiet">${oi[e.status]}</span></div>${r?`<p style="margin-top:12px">সিরিয়াল</p><strong>${H(e.serial)}</strong>`:`<p><b class="big">সিরিয়াল ${H(e.serial)}</b></p>`}<p class="${r?``:`mute`}" style="margin-top:${r?10:0}px">${x(i?`মোবাইলেই কথা হবে`:(n=e.doctor)==null?void 0:n.chamber)}</p>${r&&!i&&e.status!==`in`?`<p class="live2" data-ahead="${e.id}" role="status">আপনার আগে কতজন, দেখছি…</p>`:``}<div class="row ${r?`bot`:``}">${i&&r?`<a class="btn hot" href="#call-${e.id}">${v.video}কলে যান</a>`:``}<a class="btn ${r?``:`soft`}" href="#files">${v.folder}রিপোর্ট দিন</a>${e.status===`in`?``:`<button class="del" data-act="cancel" data-id="${e.id}">বাতিল</button>`}</div></div>`},t=()=>document.querySelectorAll(`[data-ahead]`).forEach(async e=>{try{let t=await G.ahead(e.dataset.ahead);e.textContent=(t.now?`এখন ভেতরে ${H(t.now)} নম্বর। `:`এখনো কেউ ভেতরে নেই। `)+(t.ahead?`আপনার আগে ${H(t.ahead)} জন।`:`এর পরেই আপনি।`)}catch{e.remove()}}),n=()=>`gpmate-pills-`+K.id,r=()=>{try{let e=JSON.parse(localStorage[n()]);return e.day===R()?e:{day:R(),on:[]}}catch{return{day:R(),on:[]}}},i=e=>{let t=[],n=[`সকাল`,`দুপুর`,`রাত`],r=new Set,i=(e,t)=>{let n=+t.n||0,[r,i,a]=e.day.split(`-`).map(Number),[o,s,c]=R().split(`-`).map(Number);return n-Math.round((new Date(o,s-1,c)-new Date(r,i-1,a))/864e5)};for(let n of e)for(let e of n.body.meds||[])!e.slots||i(n,e)<=0||r.has(n.doctor_id+e.name)||(r.add(n.doctor_id+e.name),e.slots.forEach((r,i)=>{r!==`0`&&t.push({i,k:n.id+e.name+i,name:e.name,q:r,tip:e.how.split(`, `).find(e=>/খাবার|প্রয়োজন/.test(e))||``})}));return n.map((e,n)=>[e,t.filter(e=>e.i===n)]).filter(e=>e[1].length)},a=e=>{let t=i(e),n=r().on,a=t.flatMap(e=>e[1]),o=a.filter(e=>n.includes(e.k)).length;return t.length?`<section id="pills"><div class="row sp sech"><h2>আজকের ওষুধ</h2><span class="mute">${H(o)} / ${H(a.length)} খেয়েছেন</span></div>${t.map(([e,t])=>`<h3 class="grp" style="margin:14px 0 8px">${e}</h3><div class="files">${t.map(e=>`<button class="pill" data-act="pill" data-k="${x(e.k)}" aria-pressed="${n.includes(e.k)}"><span class="ck">${v.check}</span><span><b>${x(e.name)}</b><small>${x([H(e.q)+`টি`,e.tip].filter(Boolean).join(`, `))}</small></span></button>`).join(``)}</div>`).join(``)}</section>`:``};D.pill=(e,t)=>{let i=r(),a=i.on.indexOf(e.k),o=a>=0;o?i.on.splice(a,1):i.on.push(e.k);try{localStorage[n()]=JSON.stringify(i)}catch{}t.setAttribute(`aria-pressed`,!o);let s=document.querySelectorAll(`#pills .pill`),c=[...s].filter(e=>e.getAttribute(`aria-pressed`)===`true`).length;document.querySelector(`#pills .mute`).textContent=`${H(c)} / ${H(s.length)} খেয়েছেন`,!o&&c===s.length&&et(`আজকের সব ওষুধ খাওয়া হয়েছে`)};let o=[],s=``,c=e=>G.fileBlob(e);Y.files=async()=>{o=await G.myFiles();let e=[...new Set(o.map(e=>e.person).filter(Boolean))];e.includes(s)||(s=``);let t=s?o.filter(e=>e.person===s):o;Z(`files`,X(`আমার ফাইল`,`পুরোনো প্রেসক্রিপশন আর রিপোর্ট এক জায়গায়`),`<button class="hot" style="width:100%" data-act="addFile">${v.camera}ছবি বা PDF দিন</button>${e.length>1?`<div class="chips" style="margin-top:18px">${[``,...e].map(e=>`<button data-act="whose" data-p="${x(e)}" aria-pressed="${e===s}">${x(e||`সবার`)}</button>`).join(``)}</div>`:``}<div style="margin-top:22px">${t.length?on(t,`file`,{lang:`bn`,date:U,note:e=>[e.owner!==K.id&&`ডাক্তার দিয়েছেন`,!e.share&&`শুধু আপনি দেখেন`].filter(Boolean).join(`, `)}):`<div class="empty">${v.folder}<h2>কাগজ আর হারাবে না</h2><p class="mute">পুরোনো প্রেসক্রিপশন, রক্তের রিপোর্ট, এক্স-রে: ছবি তুলে রাখুন। ডাক্তার দেখার সময় নিজেই খুলে দেখবেন।</p></div>`}</div><p class="small mute" style="margin-top:22px">আপনি যে ডাক্তারের সিরিয়াল নিয়েছেন শুধু তিনিই দেখতে পাবেন। কোনো ফাইল লুকাতে চাইলে ফাইলটা খুলে “ডাক্তার থেকে লুকান” চাপুন।</p>`),o=t,ln(t,c)},D.whose=e=>(s=e.p,$(!0)),D.addFile=()=>an({lang:`bn`,day:R(),extra:`<label>কার কাগজ?<input name="person" maxlength="80" value="${x(s||K.full_name)}" required></label><label class="opt"><span>ডাক্তার দেখতে পারবেন<small>শুধু যাঁর সিরিয়াল নিয়েছেন</small></span><input type="checkbox" class="sw" name="share" checked></label>`,save:async(e,{kind:t,title:n,day:r,person:i,share:a})=>{await G.addFile({patient_id:K.id,kind:t,title:n,day:r,person:(i||``).trim(),share:!!a},e),await $(!0),w(`ফাইল রাখা হয়েছে`)}}),D.file=(e,t)=>un(o,+e.i,{get:c,lang:`bn`,date:U,from:t.querySelector(`.ph`),acts:(e,t)=>[{i:e.share?`eye-off`:`eye`,t:e.share?`ডাক্তার থেকে লুকান`:`ডাক্তারকে দেখান`,fn:async()=>{await G.setFile(e.id,{share:!e.share}),t(),await $(!0),w(e.share?`এখন শুধু আপনি দেখবেন`:`ডাক্তার দেখতে পারবেন`)}},{i:`trash-2`,t:`মুছুন`,del:1,fn:async()=>{await nt(`এই ফাইলটা মুছবেন? আর ফেরানো যাবে না।`,`মুছুন`)&&(await G.rmFile(e),cn(e.id),t(),await $(!0))}}]}),D.cancel=async e=>{await nt(`এই সিরিয়াল বাতিল করবেন?`,`বাতিল করুন`)&&(await G.setAppt(e.id,{status:`cancelled`}),$(!0))},Y.find=async()=>{let e=await G.doctors();Z(`find`,`<header class="top"><div><h1>ডাক্তার খুঁজুন</h1><p>সবার BMDC নম্বর আমাদের যাচাই করা</p><div class="ask">${v.search}<input id="q" type="search" placeholder="নাম, বিষয় বা এলাকা" aria-label="ডাক্তার খুঁজুন"></div></div></header>`,`<div class="files" id="lst"></div>`);let t=()=>{let t=y(`#q`).value.toLowerCase();y(`#lst`).innerHTML=e.filter(e=>`${e.name} ${e.specialty} ${e.area} ${e.chamber}`.toLowerCase().includes(t)).map(e=>`<a class="file" href="#book-${e.id}"><span class="i ini">${x(te(e.name))}</span><span class="grow"><b>${x(e.name)}</b><span class="mute small">${x([e.degrees,e.specialty].filter(Boolean).join(`, `))}<br>${x(e.chamber)}<br>ফি ${H(S(e.fee))}${e.video?`, ভিডিও আছে`:``}</span></span>${v[`chevron-right`]}</a>`).join(``)||`<p class="mute">কোনো ডাক্তার পাওয়া যায়নি।</p>`};y(`#q`).oninput=t,t()};let l,u,d=`chamber`;Y.book=async e=>{let t=(await G.doctors()).find(t=>t.id===e);if(!t)return O(`find`);let n=Array.from({length:14},(e,t)=>z(t)).filter(e=>dr(t,e).length);if(n.includes(l)||(l=n[0]),t.video||(d=`chamber`),!n.length)return Z(`find`,X(t.name,t.degrees,`find`),`<p>এই ডাক্তারের খোলা সময় এখন নেই।</p>`);let r=await G.taken(e,l),i=dr(t,l).filter(e=>!r.includes(e.time));i.some(e=>e.time===u)||(u=``),Z(`find`,X(t.name,[t.degrees,t.specialty,`BMDC `+t.bmdc].filter(Boolean).join(`, `),`find`),`<form id="f" class="col" style="max-width:640px"><p>${x(t.chamber)}<br><b>ফি ${H(S(t.fee))}</b></p>${t.video?`<div class="seg">${[[`chamber`,`চেম্বারে`],[`video`,`ভিডিও কলে`]].map(([e,t])=>`<button type="button" data-act="kind" data-k="${e}" aria-pressed="${e===d}">${t}</button>`).join(``)}</div>`:``}<h2>দিন</h2><div class="slide">${n.map(e=>`<button type="button" class="dayb" data-act="day" data-d="${e}" aria-pressed="${e===l}">${e===R()?`আজ`:ai(e)}<b>${H(+e.slice(8))}</b></button>`).join(``)}</div><h2>সময়</h2>${i.length?`<div class="chips timeb">${i.map(e=>`<button type="button" data-act="time" data-t="${e.time}" aria-pressed="${e.time===u}">${H(ur(e.time))}</button>`).join(``)}</div>`:`<p class="mute">এই দিন সব সময় ভরে গেছে। অন্য দিন দেখুন।</p>`}
    <h2>রোগীর তথ্য</h2>${T(`name`,`রোগীর নাম`,K.full_name,`required maxlength="80"`)}${T(`phone`,`মোবাইল নম্বর`,K.phone,`required inputmode="tel" maxlength="20"`)}<div class="pair">${T(`age`,`বয়স`,``,`maxlength="20" inputmode="numeric" required`)}${it(`sex`,`লিঙ্গ`,[[``,`বেছে নিন`],[`Female`,`নারী`],[`Male`,`পুরুষ`],[`Other`,`অন্যান্য`]])}</div>${rt(`reason`,`কী সমস্যা? এক-দুই লাইনে লিখুন`,``,`maxlength="500"`)}<button class="hot">সিরিয়াল নিন</button><p class="small mute">আপনার নাম, নম্বর আর সমস্যার কথা শুধু এই ডাক্তার ও তাঁর চেম্বারের স্টাফ দেখবেন। ফি চেম্বারে দেবেন।</p></form>`),E(`#f`,async t=>{if(!u)return w(`আগে একটা সময় বেছে নিন।`);try{await G.book({...t,doctor_id:e,day:l,time:u,kind:d})}catch(e){throw e.message===`SLOT_TAKEN`&&$(!0),e}u=``,et(`সিরিয়াল হয়ে গেছে`),O(`home`)})};let f=async e=>{let t=Object.fromEntries(new FormData(y(`#f`)));e(),await $(!0);for(let e in t)y(`#`+e)&&(y(`#`+e).value=t[e])};D.day=e=>f(()=>l=e.d),D.kind=e=>f(()=>d=e.k),D.time=(e,t)=>{u=e.t,t.parentNode.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,e===t))},Y.rxs=async()=>{let e=await G.myRx();Z(`rxs`,X(`প্রেসক্রিপশন`,`ডাক্তার যেগুলো আপনাকে পাঠিয়েছেন`),e.length?`<div class="files">${e.map(e=>{var t;return`<a class="file" href="#rx-${e.id}"><span class="i">${v[`file-text`]}</span><span class="grow"><b>${x(e.body.dx||`প্রেসক্রিপশন`)}</b><span class="mute small">${x((t=e.doctor)==null?void 0:t.name)}, ${U(e.day)}</span></span>${v[`chevron-right`]}</a>`}).join(``)}</div>`:`<p class="mute">এখনো কিছু নেই। অ্যাপে সিরিয়াল নিয়ে দেখালে ডাক্তার এখানে প্রেসক্রিপশন পাঠাতে পারেন।</p>`)},Y.rx=async e=>{var t,n;let r=(await G.myRx()).find(t=>t.id===e);if(!r)return O(`rxs`);Z(`rxs`,X(`প্রেসক্রিপশন`,(t=r.doctor)==null?void 0:t.name,`rxs`),ea(r.body,(n=r.doctor)==null?void 0:n.name,r.day,r.fu)+`<button class="soft noprint" style="margin-top:20px" data-act="print">${v.printer}প্রিন্ট</button>`)},Y.me=()=>Z(`me`,X(`আমি`),di()),Y.call=async e=>{var t;let n=(await G.myAppts()).find(t=>t.id===e);if(!n)return O(`home`);{let e=n.room,r=(t=n.doctor)==null?void 0:t.name,i=`home`;Z(`home`,X(r,`ভিডিও পরামর্শ`,i),`<div class="callbox" id="vid"></div><p id="cs" role="status" style="text-align:center;margin:14px 0">কল শুরু করতে নিচের বাটন চাপুন। ক্যামেরা আর মাইক্রোফোনের অনুমতি লাগবে।</p><div class="row" style="justify-content:center"><button class="hot" data-act="join">${v.video}কলে যুক্ত হন</button><button class="soft" hidden data-act="mute" data-k="audio">মাইক বন্ধ/চালু</button><button class="soft" hidden data-act="mute" data-k="video">ক্যামেরা বন্ধ/চালু</button><button class="del" hidden data-act="hang" data-b="${i}">কল শেষ</button></div>`),D.join=async(t,n)=>{let r={wait:`অপর পক্ষের জন্য অপেক্ষা করছি`,on:`সংযোগ হয়েছে`,left:`অপর পক্ষ কল ছেড়েছেন`,fail:`সংযোগ হয়নি। এক পক্ষ Wi-Fi ব্যবহার করে আবার চেষ্টা করুন, বা ফোনে কথা বলুন।`};try{q=await ii(G,e,y(`#vid`),e=>{let t=y(`#cs`);t&&(t.textContent=r[e])})}catch(e){return console.error(e),w(`ক্যামেরা বা মাইক্রোফোন চালু করা যায়নি।`)}n.hidden=!0,document.querySelectorAll(`[data-act=mute],[data-act=hang]`).forEach(e=>e.hidden=!1)}}}}if(D.print=()=>print(),D.mute=e=>w(q!=null&&q.toggle(e.k)?`চালু`:`বন্ধ`),D.hang=e=>{q==null||q.end(),q=null,O(e.b)},V){let e=R(),t=null,n=()=>`<form id="j" class="box"><h2>চেম্বারে যুক্ত হন</h2><p class="mute">ডাক্তারের অ্যাপে Chamber পাতায় একটা কোড আছে। ডাক্তারের কাছ থেকে নিয়ে এখানে লিখুন।</p>${T(`code`,`চেম্বার কোড`,``,`required autocapitalize="none" autocomplete="off" spellcheck="false"`)}<button class="hot">যুক্ত হন</button></form>`,r=()=>E(`#j`,async e=>{await G.joinDesk(e.code),t=null,w(`যুক্ত হয়েছেন`),O(`home`)}),i=async()=>{let e=(await G.desks()).filter(e=>e.doctor);return t=e.find(e=>e.doctor_id===(t==null?void 0:t.doctor_id))||e[0]||null,e};Y.home=async()=>{let a=await i();if(!t)return Z(`home`,X(`স্বাগতম`),n()),r();let o=await G.appts(t.doctor_id,e,e),s=e=>o.filter(t=>t.status===e).length,c=t.kind===`assistant`,l=scrollY;Z(`home`,`<header class="top"><div><p>${c?`সহকারী`:`রিসেপশন`}</p><h1>${x(t.doctor.name)}</h1>${a.length>1?`<div class="chips" style="margin-top:12px">${a.map(e=>`<button data-act="desk" data-i="${e.doctor_id}" aria-pressed="${e===t}">${x(e.doctor.name)}</button>`).join(``)}</div>`:``}</div></header>`,`<div class="row sp" style="margin-bottom:16px"><label for="dy" style="flex:1">তারিখ<input id="dy" type="date" value="${e}"></label></div><div class="kpi k3"><div><strong>${H(s(`arrived`))}</strong>অপেক্ষায়</div><div><strong>${H(s(`booked`))}</strong>আসবেন</div><div><strong>${H(S(o.filter(e=>e.paid).reduce((e,t)=>e+t.fee,0)))}</strong>ফি উঠেছে</div></div><div class="files">${o.map(e=>`<div class="box qrow s-${e.status}"><div class="row sp"><span class="num">${H(e.serial)}</span><span class="grow"><b>${x(e.name)}</b><br><span class="mute small">${x([e.age,e.time&&ur(e.time),e.kind===`video`&&`ভিডিও`].filter(Boolean).join(`, `))}</span></span><span class="tag ${e.status===`arrived`||e.status===`in`?``:`quiet`}">${oi[e.status]}</span></div>${e.reason?`<p class="small">${x(e.reason)}</p>`:``}<div class="row">${e.status===`booked`?`<button data-act="set" data-id="${e.id}" data-s="arrived">এসেছেন</button><button class="bare" data-act="set" data-id="${e.id}" data-s="absent">আসেননি</button>`:``}${e.status===`arrived`?`<button data-act="set" data-id="${e.id}" data-s="in">ভেতরে পাঠান</button>`:``}${e.status===`in`?`<button data-act="set" data-id="${e.id}" data-s="done">দেখা শেষ</button>`:``}${[`absent`,`cancelled`].includes(e.status)?`<button class="bare" data-act="set" data-id="${e.id}" data-s="booked">আবার চালু</button>`:`<button class="${e.paid?`bare`:`soft`}" data-act="pay" data-id="${e.id}" data-p="${e.paid?``:1}">${e.paid?`ফি পেয়েছি ✓`:`ফি নিন `+H(S(e.fee))}</button>`}${c&&[`arrived`,`booked`,`in`].includes(e.status)?`<a class="btn soft" href="#vit-${e.id}">${e.vitals.bp||e.vitals.temp?`মাপ বদলান`:`প্রেশার, জ্বর মাপুন`}</a>`:``}${e.phone?`<a class="btn bare" href="tel:${x(e.phone)}" aria-label="ফোন করুন">${v.phone}</a><a class="btn bare" target="_blank" rel="noopener" href="${x(ti(e.phone,`${e.name}, ${t.doctor.name} এর কাছে আপনার সিরিয়াল ${e.serial}, ${W(e.day,e.time)}। ঠিকানা: ${t.doctor.chamber}`))}">WhatsApp</a>`:``}</div></div>`).join(``)||`<p class="mute">এই দিনে কোনো সিরিয়াল নেই।</p>`}</div>`),scrollTo(0,l),y(`#dy`).onchange=t=>{t.target.value&&(e=t.target.value,$())},si(15e3,()=>{var e;(location.hash||`#home`)===`#home`&&((e=document.activeElement)==null?void 0:e.id)!==`dy`&&$(!0)})},D.desk=e=>{t={doctor_id:e.i},$()},D.set=async e=>{await G.setAppt(e.id,{status:e.s}),await $(!0)},D.pay=async e=>{await G.setAppt(e.id,{paid:!!e.p}),await $(!0)},Y.add=async()=>{if(await i(),!t)return O(`home`);Z(`add`,X(`নতুন রোগী`,t.doctor.name),`<form id="f" class="col" style="max-width:560px">${T(`name`,`নাম`,``,`required maxlength="80"`)}${T(`phone`,`মোবাইল নম্বর`,``,`inputmode="tel" maxlength="20"`)}<div class="pair">${T(`age`,`বয়স`,``,`maxlength="20"`)}${it(`sex`,`লিঙ্গ`,[[``,`বেছে নিন`],[`Female`,`নারী`],[`Male`,`পুরুষ`],[`Other`,`অন্যান্য`]])}</div>${T(`day`,`দিন`,e<R()?R():e,`type="date" min="${R()}" max="${z(60)}" required`)}${rt(`reason`,`সমস্যা`,``,`maxlength="500"`)}<label class="check"><input type="checkbox" name="here" checked>রোগী এখন চেম্বারে আছেন</label><button class="hot">সিরিয়াল দিন</button></form>`),E(`#f`,async({here:n,...r})=>{let i=await G.book({...r,doctor_id:t.doctor_id});n&&r.day===R()&&await G.setAppt(i,{status:`arrived`}),e=r.day,et(`সিরিয়াল দেওয়া হয়েছে`),O(`home`)})},Y.vit=async e=>{await i();let n=t&&(await G.appts(t.doctor_id,z(-1),z(60))).find(t=>t.id===e);if(!n)return O(`home`);let r=n.vitals;Z(`home`,X(n.name,`ডাক্তার দেখার আগের মাপ`,`home`),`<form id="f" class="col" style="max-width:560px"><div class="pair">${T(`bp`,`প্রেশার`,r.bp,`placeholder="120/80"`)}${T(`pulse`,`পালস`,r.pulse,`inputmode="numeric"`)}${T(`temp`,`তাপমাত্রা °F`,r.temp,`inputmode="decimal"`)}${T(`spo2`,`SpO₂ %`,r.spo2,`inputmode="numeric"`)}${T(`wt`,`ওজন, কেজি`,r.wt,`inputmode="decimal"`)}${T(`sugar`,`সুগার mmol/L`,r.sugar,`inputmode="decimal"`)}</div>${rt(`cc`,`রোগী কী বলছেন`,r.cc||n.reason,`maxlength="500"`)}${T(`allergy`,`কোনো ওষুধে অ্যালার্জি?`,r.allergy)}<button class="hot">ডাক্তারকে পাঠান</button></form>`),E(`#f`,async t=>{await G.setAppt(e,{vitals:t}),w(`ডাক্তারের পর্দায় চলে গেছে`),O(`home`)})},Y.me=()=>{Z(`me`,X(`আমি`),di(n())),r()}}B===`board`&&(Y.home=async e=>{let t=await G.board(location.hash.slice(1));if(!t){b.innerHTML=`<div class="tv"><h1>বোর্ডের লিঙ্কটা ঠিক নেই</h1><p>ডাক্তারের অ্যাপের Chamber পাতা থেকে নতুন লিঙ্ক নিন।</p></div>`;return}let n=t.list.find(e=>e.status===`in`),r=t.list.filter(e=>e.status===`arrived`),i=t.list.filter(e=>e.status===`booked`);b.innerHTML=`<div class="tv"><header><div><h1>${x(t.doctor)}</h1><p>${x(t.degrees)}</p></div><time id="clk"></time></header><div class="tvg"><section class="now"><h2>এখন ভেতরে</h2>${n?`<strong>${H(n.serial)}</strong><p>${x(n.name)}</p>`:`<strong>–</strong><p>পরের জন প্রস্তুত থাকুন</p>`}</section><section><h2>এরপর</h2><ol>${r.slice(0,6).map(e=>`<li><b>${H(e.serial)}</b>${x(e.name)}</li>`).join(``)||`<li>কেউ অপেক্ষায় নেই</li>`}</ol></section></div><footer>${x(t.chamber)}${i.length?`<span>এখনো আসেননি: ${H(i.map(e=>e.serial).slice(0,12).join(`, `))}</span>`:``}</footer></div>`,y(`#clk`).textContent=new Date().toLocaleTimeString(`bn-BD`,{hour:`numeric`,minute:`2-digit`})}),B===`rx`&&(Y.home=async()=>{let e=await G.verifyRx(location.hash.slice(1));b.innerHTML=e?`${X(e.verified?`আসল প্রেসক্রিপশন`:`প্রেসক্রিপশন পাওয়া গেছে`,e.doctor)}<main style="max-width:640px"><div class="clash ${e.verified?`ok`:``}" style="margin-bottom:16px"><b>${v[e.verified?`shield-check`:`triangle-alert`]}${e.verified?`এই প্রেসক্রিপশন GP Mate-এ রাখা আছে, ডাক্তারের BMDC নম্বর যাচাই করা`:`ডাক্তারের BMDC নম্বর এখনো যাচাই হয়নি`}</b><p>${x([e.doctor,e.degrees,e.bmdc&&`BMDC `+e.bmdc].filter(Boolean).join(`, `))}<br>${x(e.chamber)}</p></div><p class="small mute">কাগজের ওষুধের সাথে নিচেরগুলো মিলিয়ে নিন।</p>${ea(e.body,e.doctor,e.day,e.fu)}</main>`:`${X(`মিল পাওয়া যায়নি`)}<main><p>এই কোডের কোনো প্রেসক্রিপশন নেই। কাগজটা নকল হতে পারে, বা ডাক্তার এটা সরিয়ে নিয়েছেন। ডাক্তারের চেম্বারে ফোন করে জেনে নিন।</p></main>`});var ta=B===`board`||B===`rx`,$=ta?()=>Y.home().catch(e=>{b.querySelector(`.tv`)||(b.innerHTML=`<p style="padding:24px">${x(C(e))}</p>`)}):function(e,t){let n={},r=[],i=``,a=0,o=0;try{history.scrollRestoration=`manual`}catch{}addEventListener(`scroll`,()=>{n[i||`#home`]=scrollY},{passive:!0});let s=async(r,i)=>{if(t())return;let a=scrollY,s=++o,c=r!==!0,[,l,u]=(decodeURIComponent(location.hash.slice(1))||`home`).match(/^(\w+)(?:-(.+))?$/)||[],d=document.body;c&&(d.dataset.go=se.dir||(i?`back`:`fwd`)),se.dir=``;let f=c&&setTimeout(()=>d.classList.add(`busy`),200);try{await(l in e?e[l]:e.home)(u)}catch(e){if(e.message===`STALE`)return;w(C(e))}finally{clearTimeout(f),s===o&&d.classList.remove(`busy`)}s===o&&(de(c),scrollTo(0,r===!0?a:i&&n[location.hash]||0),c&&setTimeout(()=>{s===o&&delete d.dataset.go},950))};return addEventListener(`hashchange`,()=>{let e=performance.now();if(i===location.hash&&e-a<50)return;let t=i===location.hash,n=!t&&r[r.length-2]===location.hash;n?r.pop():t||r.push(location.hash),r.length>50&&r.shift(),i=location.hash,a=e,s(void 0,n)}),(e,t)=>(r.length||(i=location.hash||`#home`,r.push(i)),s(e,t))}(Y,()=>{if(clearInterval(J),q&&=(q.end(),null),!K)return Q(),!0});document.documentElement.lang=`bn`,(async()=>{try{if(G=await ni(B),ta){addEventListener(`hashchange`,$),await $(),B===`board`&&si(8e3,$);return}(K=await G.session())&&K.role!==(V?`staff`:`patient`)&&(K=null),K?$():Q()}catch(e){b.innerHTML=`<p style="padding:24px">${x(C(e))}</p>`}})();