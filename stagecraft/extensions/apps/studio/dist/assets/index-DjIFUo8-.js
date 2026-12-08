import{connectApp as p0,followDataChanges as m0}from"/app-platform/1/sdk.js";import{jsxs as b,jsx as m,Fragment as ne}from"/app-platform/1/jsx-runtime.js";import g0,{version as y0,useRef as Te,useLayoutEffect as Kr,useEffect as Ke,useState as gi,Fragment as Ra}from"/app-platform/1/react.js";import{createRoot as v0}from"/app-platform/1/react-dom-client.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();var w0=Symbol.for("preact-signals");function za(){if(un>1)un--;else{var e,t=!1;for((function(){var i=Jo;for(Jo=void 0;i!==void 0;){var s=i.S;if(s.v===i.v)for(var o=s.t;o!==void 0;o=o.x)o.i===i.i&&(o.i=s.i);i=i.o}})();Yi!==void 0;){var n=Yi;for(Yi=void 0,Wo++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Jm(n))try{n.c()}catch(i){t||(e=i,t=!0)}n=r}}if(Wo=0,un--,t)throw e}}function _e(e){if(un>0)return e();xl=++b0,un++;try{return e()}finally{za()}}var Gi,ke=void 0;function Da(e){var t=ke,n=Gi;ke=void 0,Gi=void 0;try{return e()}finally{ke=t,Gi=n}}var Yi=void 0,un=0,Wo=0,b0=0,xl=0,Jo=void 0,Ho=0;function Wm(e){if(ke!==void 0){var t=e.n;if(t===void 0||t.t!==ke)return t={i:0,S:e,p:ke.s,n:void 0,t:ke,e:void 0,x:void 0,r:t},ke.s!==void 0&&(ke.s.n=t),ke.s=t,e.n=t,32&ke.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=ke.s,t.n=void 0,ke.s.n=t,ke.s=t),t}}function Xe(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}Xe.prototype.brand=w0;Xe.prototype.h=function(){return!0};Xe.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n!==void 0?n.e=e:Da(function(){var r;(r=t.W)==null||r.call(t)}))};Xe.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&Da(function(){var i;(i=t.Z)==null||i.call(t)}))}};Xe.prototype.subscribe=function(e){var t=this;return Ku(function(){var n=t.value;Da(function(){return e(n)})},{name:"sub"})};Xe.prototype.valueOf=function(){return this.value};Xe.prototype.toString=function(){return this.value+""};Xe.prototype.toJSON=function(){return this.value};Xe.prototype.peek=function(){var e=this;return Da(function(){return e.value})};Object.defineProperty(Xe.prototype,"value",{get:function(){var e=Wm(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Wo>100)throw new Error("Cycle detected");(function(n){un!==0&&Wo===0&&n.l!==xl&&(n.l=xl,Jo={S:n,v:n.v,i:n.i,o:Jo})})(this),this.v=e,this.i++,Ho++,un++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{za()}}}});function K(e,t){return new Xe(e,t)}function Jm(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Hm(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Gm(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function kr(e,t){Xe.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Ho-1,this.f=4}kr.prototype=new Xe;kr.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Ho))return!0;if(this.g=Ho,this.f|=1,this.i>0&&!Jm(this))return this.f&=-2,!0;var e=ke;try{Hm(this),ke=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(n){this.v=n,this.f|=16,this.i++}return ke=e,Gm(this),this.f&=-2,!0};kr.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}Xe.prototype.S.call(this,e)};kr.prototype.U=function(e){if(this.t!==void 0&&(Xe.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}};kr.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}};Object.defineProperty(kr.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var e=Wm(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function qe(e,t){return new kr(e,t)}function Ym(e){var t=e.j;if(e.j=void 0,typeof t=="function"){un++;var n=ke;ke=void 0;try{t()}catch(r){throw e.f&=-2,e.f|=8,Uu(e),r}finally{ke=n,za()}}}function Uu(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,Ym(e)}function k0(e){if(ke!==this)throw new Error("Out-of-order effect");Gm(this),ke=e,this.f&=-2;try{8&this.f&&Uu(this)}finally{za()}}function yi(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Gi&&Gi.push(this)}yi.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t=="function"&&(this.j=t)}finally{e()}};yi.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Ym(this),Hm(this),un++;var e=ke;return ke=this,k0.bind(this,e)};yi.prototype.N=function(){2&this.f||(this.f|=2,this.u=Yi,Yi=this)};yi.prototype.d=function(){this.f|=8,1&this.f||Uu(this)};yi.prototype.dispose=function(){this.d()};function Ku(e,t){var n=new yi(e,t);try{n.c()}catch(i){throw n.d(),i}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var Tc={exports:{}},_c={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rf;function x0(){if(Rf)return _c;Rf=1;var e=g0;function t(f,d){return f===d&&(f!==0||1/f===1/d)||f!==f&&d!==d}var n=typeof Object.is=="function"?Object.is:t,r=e.useState,i=e.useEffect,s=e.useLayoutEffect,o=e.useDebugValue;function a(f,d){var h=d(),y=r({inst:{value:h,getSnapshot:d}}),p=y[0].inst,g=y[1];return s(function(){p.value=h,p.getSnapshot=d,c(p)&&g({inst:p})},[f,h,d]),i(function(){return c(p)&&g({inst:p}),f(function(){c(p)&&g({inst:p})})},[f]),o(h),h}function c(f){var d=f.getSnapshot;f=f.value;try{var h=d();return!n(f,h)}catch{return!0}}function l(f,d){return d()}var u=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?l:a;return _c.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:u,_c}var zf;function $0(){return zf||(zf=1,Tc.exports=x0()),Tc.exports}var S0=$0(),T0=y0.split(".").map(Number)[0],_0=Symbol.for(T0>=19?"react.transitional.element":"react.element"),N0=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__,er,Xm=Symbol.dispose||Symbol.for("Symbol.dispose");function Nc(e,t){var n=t.effect.S();return er=t,E0.bind(t,e,n)}function E0(e,t){t(),er=e}var Df,$l,Lf=function(){},A0=((Df={u:0,effect:{s:void 0,c:function(){},S:function(){return Lf},d:function(){}},subscribe:function(){return Lf},getSnapshot:function(){return 0},S:function(){},f:function(){}})[Xm]=function(){},Df),O0=Promise.prototype.then.bind(Promise.resolve());function I0(){$l||($l=O0(Qm))}function Qm(){var e;$l=void 0,(e=er)==null||e.f()}var C0=typeof window<"u"?Kr:Ke;function eg(e,t){e===void 0&&(e=0),I0();var n=Te();n.current==null&&(typeof window>"u"?n.current=A0:n.current=(function(i,s){var o,a,c,l,u=0,f=Ku(function(){a=this},{name:"Component"});return a.c=function(){if(u=u+1|0,N0){var d;(d=a.y)==null||d.call(a)}l&&l()},(o={u:i,effect:a,subscribe:function(d){return l=d,function(){u=u+1|0,l=void 0,f()}},getSnapshot:function(){return u},S:function(){if(er!=null){var d=er.u,h=this.u;d==0&&h==0||d==0&&h==1?(er.f(),c=Nc(void 0,this)):d==1&&h==0||d==2&&h==0||(c=Nc(er,this))}else c=Nc(void 0,this)},f:function(){var d=c;c=void 0,d?.()}})[Xm]=function(){this.f()},o})(e));var r=n.current;return S0.useSyncExternalStore(r.subscribe,r.getSnapshot,r.getSnapshot),r.S(),e===0&&C0(Qm),r}Object.defineProperties(Xe.prototype,{$$typeof:{configurable:!0,value:_0},type:{configurable:!0,value:function(e){var t=e.data,n=eg(1);try{return t.value}finally{n.f()}}},props:{configurable:!0,get:function(){var e=this;return{data:{get value(){return e.value}}}}},ref:{configurable:!0,value:null}});function R(e,t){return eg(e)}function Sl(e){const t=Object.values(e).filter(r=>typeof r=="number");return Object.entries(e).filter(([r,i])=>t.indexOf(+r)===-1).map(([r,i])=>i)}function Ff(e,t="|"){return e.map(n=>sg(n)).join(t)}function Tl(e,t){return typeof t=="bigint"?t.toString():t}class M0{constructor(t){this._getter=t,this._value=void 0}get value(){const t=this._getter;return t!==void 0&&(this._value=t(),this._getter=void 0),this._value}}function La(e){return new M0(e)}function P0(e){return e==null}function Vu(e){const t=e.startsWith("^")?1:0,n=e.endsWith("$")?e.length-1:e.length;return e.slice(t,n)}function j0(e,t){const n=e/t,r=Math.round(n),i=4*Number.EPSILON*Math.max(Math.abs(n),1);return Math.abs(n-r)<i?0:n-r}function vn(e,t,n){Object.defineProperty(e,t,{value:n,writable:!0,enumerable:!0,configurable:!0})}function Zu(e){const t=Object.getOwnPropertyDescriptor(e,"shape");return t?.get?t.get.raw:t?.value}function pn(e){return Zu(e._zod.def)??e._zod.def.shape}function tg(e,t,n){Object.defineProperty(e,t,{get(){const r=n();return vn(this,t,r),r},enumerable:!0,configurable:!0})}function ng(e,t,n){t in e?vn(e,t,n):e[t]=n}function pr(e,t,n,r){const i=pn(t);for(const s of n){const o=Object.getOwnPropertyDescriptor(i,s);o.enumerable&&(o.get?tg(e,s,()=>{const a=t._zod.def.shape[s];return r?r(a,s):a}):ng(e,s,r?r(o.value,s):o.value))}}function R0(e,t){for(const n of Reflect.ownKeys(t)){const r=Object.getOwnPropertyDescriptor(t,n);r.enumerable&&(r.get?tg(e,n,()=>t[n]):ng(e,n,r.value))}}function ht(...e){const t={};for(const n of e){const r=Object.getOwnPropertyDescriptors(n);Object.assign(t,r)}return Object.defineProperties({},t)}function z0(e){return JSON.stringify(e)}function D0(e){return e.toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/[\s_-]+/g,"-").replace(/^-+|-+$/g,"")}const rg="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function gs(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}const L0=La(()=>{if(zt.jitless||typeof navigator<"u"&&navigator?.userAgent?.includes("Cloudflare"))return!1;try{const e=Function;return new e(""),!0}catch{return!1}});function Xr(e){if(gs(e)===!1)return!1;const t=e.constructor;if(t===void 0||typeof t!="function")return!0;const n=t.prototype;return!(gs(n)===!1||Object.prototype.hasOwnProperty.call(n,"isPrototypeOf")===!1)}function ig(e){return Xr(e)?{...e}:Array.isArray(e)?[...e]:e instanceof Map?new Map(e):e instanceof Set?new Set(e):e}const F0=new Set(["string","number","symbol"]);function Qr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Wn(e,t,n){const r=new e._zod.constr(t??e._zod.def);return(!t||n?.parent)&&(r._zod.parent=e),r}function U(e){const t=e;if(!t)return{};if(typeof t=="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw new Error("Cannot specify both `message` and `error` params");t.error=t.message}return delete t.message,typeof t.error=="string"?{...t,error:()=>t.error}:t}function sg(e){return typeof e=="bigint"?e.toString()+"n":typeof e=="string"?`"${e}"`:`${e}`}function B0(e){return Object.keys(e).filter(t=>e[t]._zod.optin!==void 0&&e[t]._zod.optout==="optional")}const og={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-34028234663852886e22,34028234663852886e22],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]},U0={int64:[BigInt("-9223372036854775808"),BigInt("9223372036854775807")],uint64:[BigInt(0),BigInt("18446744073709551615")]};function K0(e,t){const n=e._zod.def,r=n.checks;if(r&&r.length>0)throw new Error(".pick() cannot be used on object schemas containing refinements");const s={};return pr(s,e,Fa(e,t)),Wn(e,ht(n,{shape:s,checks:[]}))}function Fa(e,t){const n=pn(e),r=[];for(const i of Reflect.ownKeys(t)){if(!Object.getOwnPropertyDescriptor(n,i)?.enumerable)throw new Error(`Unrecognized key: "${String(i)}"`);t[i]&&r.push(i)}return r}function V0(e,t){const n=e._zod.def,r=n.checks;if(r&&r.length>0)throw new Error(".omit() cannot be used on object schemas containing refinements");const s=new Set(Fa(e,t)),o={};return pr(o,e,Reflect.ownKeys(pn(e)).filter(a=>!s.has(a))),Wn(e,ht(n,{shape:o,checks:[]}))}function Z0(e,t){if(!Xr(t))throw new Error("Invalid input to extend: expected a plain object");const n=e._zod.def.checks;if(n&&n.length>0){const i=pn(e);for(const s of Reflect.ownKeys(t))if(Object.getOwnPropertyDescriptor(i,s)!==void 0)throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")}return Wn(e,ht(e._zod.def,{shape:ag(e,t)}))}function ag(e,t){const n={};return pr(n,e,Reflect.ownKeys(pn(e))),R0(n,t),n}function q0(e,t){if(!Xr(t))throw new Error("Invalid input to safeExtend: expected a plain object");return Wn(e,ht(e._zod.def,{shape:ag(e,t)}))}function W0(e,t){if(!t?._zod?.def)throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");if(e._zod.def.checks?.length)throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");const n={};pr(n,e,Reflect.ownKeys(pn(e))),pr(n,t,Reflect.ownKeys(pn(t)));const r=ht(e._zod.def,{shape:n,get catchall(){return t._zod.def.catchall},checks:t._zod.def.checks??[]});return Wn(e,r)}function Bf(e,t,n,r="partial"){const s=t._zod.def.checks;if(s&&s.length>0)throw new Error(`.${r}() cannot be used on object schemas containing refinements`);const a=n?new Set(Fa(t,n)):void 0,c={};return pr(c,t,Reflect.ownKeys(pn(t)),e&&((l,u)=>a&&!a.has(u)?l:new e({type:"optional",innerType:l}))),Wn(t,ht(t._zod.def,{shape:c,checks:[]}))}function J0(e,t,n){const r=n?new Set(Fa(t,n)):void 0,i={};return pr(i,t,Reflect.ownKeys(pn(t)),(s,o)=>r&&!r.has(o)?s:new e({type:"nonoptional",innerType:s})),Wn(t,ht(t._zod.def,{shape:i}))}function on(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue!==!0)return!0;return!1}function H0(e,t=0){if(e.aborted===!0)return!0;for(let n=t;n<e.issues.length;n++)if(e.issues[n]?.continue===!1)return!0;return!1}function Mr(e,t){return t.map(n=>{var r;return(r=n).path??(r.path=[]),n.path.unshift(e),n})}function _i(e){return typeof e=="string"?e:e?.message}function Uf(e){const t=[];for(const n of e??[]){const r=n._zod.def;if(!/_(length|size)$|_equals$/.test(r.check))break;const i=r.maximum??r.length??r.size;i>=0&&t.push([i,n])}return t}function _l(e,t,n){var r;for(let i=t;i<e.length;i++)(r=e[i]).schema??(r.schema=n)}function Bn(e,t,n){var r;const i=e.inst?._zod?.traits;i?.has("$ZodType")&&(i.has("$ZodCheck")?(r=e).schema??(r.schema=e.inst):e.schema=e.inst);const s=e.schema!==e.inst?e.schema?._zod.def?.error:void 0,o=e.message?e.message:_i(e.inst?._zod.def?.error?.(e))??_i(s?.(e))??_i(t?.error?.(e))??_i(n.customError?.(e))??_i(n.localeError?.(e))??"Invalid input",a={};for(const c of Object.keys(e))c==="inst"||c==="schema"||c==="continue"||c==="input"||c==="__proto__"||(a[c]=e[c]);return a.path??(a.path=[]),a.message=o,t?.reportInput&&(a.input=e.input),a}const G0=/[\uD800-\uDBFF]/;function qu(e){const t=e.length;if(!G0.test(e))return t;let n=t;for(let r=0;r<t-1;r++)(e.charCodeAt(r)&64512)===55296&&(e.charCodeAt(r+1)&64512)===56320&&(n--,r++);return n}function Wu(e){return Array.isArray(e)?"array":typeof e=="string"?"string":"unknown"}function Y0(e){const t=typeof e;switch(t){case"number":return Number.isNaN(e)?"nan":"number";case"object":{if(e===null)return"null";if(Array.isArray(e))return"array";const n=e;if(n&&Object.getPrototypeOf(n)!==Object.prototype&&"constructor"in n&&n.constructor)return n.constructor.name}}return t}function ys(...e){const[t,n,r]=e;return typeof t=="string"?{message:t,code:"custom",input:n,inst:r}:{...t}}function X0(e,t){for(const n in t){const r=Object.getOwnPropertyDescriptor(t,n);r.get?Object.defineProperty(e,n,{...r,enumerable:!1}):Q0(e,n,r.value)}}function Un(e,t,n,r=!0){return Object.defineProperty(e,t,{configurable:!0,writable:!0,enumerable:r,value:n}),n}function cg(e,t,n){return Un(e,t,n,!1)}function lg(e,t){for(const n in e){const r=e[n];Object.defineProperty(t,n,{configurable:!0,enumerable:!0,get(){return Un(this,n,r(this))},set(i){Un(this,n,i)}})}return t}function Q0(e,t,n){Object.defineProperty(e,t,{configurable:!0,get(){return this==null?n:Un(this,t,n.bind(this))},set(r){Un(this,t,r)}})}function ek(e,t){const n=Object.getPrototypeOf(e);return t in n?void 0:n}let Ec,_n=!1;const tk={configurable:!0,get(){_n=!0}};function de(e,t,n){const r=Object.getPrototypeOf(e._zod);if(t in r&&Ec!==e._zod){Ec=void 0;return}Ec=e._zod,Object.defineProperty(r,t,{configurable:!0,get(){Object.defineProperty(this,t,tk);const i=_n;_n=!1;try{const s=n(this);return _n?delete this[t]:Object.defineProperty(this,t,{configurable:!0,writable:!0,value:s}),_n=_n||i,s}catch(s){throw delete this[t],_n=_n||i,s}},set(i){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:i})}})}function nk(e,t,n,r){const i=ek(e,t);i&&Object.defineProperty(i,t,{configurable:!0,get(){const s={configurable:!0,writable:!0,enumerable:r,value:void 0};return Object.defineProperty(this,t,s),s.value=n(this),Object.defineProperty(this,t,s),s.value},set(s){Object.defineProperty(this,t,{configurable:!0,writable:!0,enumerable:r,value:s})}})}const rk="~constantCatch";function ik(e){const t=()=>e;return t[rk]=!0,t}var Kf;const Ac={value:void 0,enumerable:!1};let Vf="captureStackTrace"in Error?Error:null;function sk(e){const t=Vf;if(t){const n=t.stackTraceLimit;if(typeof n=="number"){try{t.stackTraceLimit=0}catch{return Vf=null,new e}try{return new e}finally{t.stackTraceLimit=n}}}return new e}function A(e,t,n,r){const i={};function s(d){this.def=d,this.constr=f,this.traits=new Set}s.prototype=i;const o=n,a=o&&new WeakSet;function c(d,h){if(d._zod){if(d._zod.traits.has(e))return}else{Ac.value=new s(h);try{Object.defineProperty(d,"_zod",Ac)}finally{Ac.value=void 0}}if(d._zod.traits.add(e),t(d,h),a){const p=Object.getPrototypeOf(d),g=d._zod.constr.prototype;let v=p;for(;v&&v!==g;)v=Object.getPrototypeOf(v);const w=v??p;a.has(w)||(a.add(w),X0(w,o))}const y=f.prototype;for(const p in y)Object.prototype.hasOwnProperty.call(y,p)&&(p in d||(d[p]=y[p].bind(d)))}const l=r?.Parent??Object;class u extends l{}Object.defineProperty(u,"name",{value:e});function f(d){const h=r?.Parent?sk(u):this;c(h,d);const y=h._zod.deferred;if(y){for(const g of y)g();h._zod.deferred=void 0}const p=globalThis.__zod_globalConfig?.postProcessor;return p&&p(h),h}return Object.defineProperty(f,"init",{value:c}),Object.defineProperty(f,Symbol.hasInstance,{value:d=>r?.Parent&&d instanceof r.Parent?!0:d?._zod?.traits?.has(e)}),Object.defineProperty(f,"name",{value:e}),f}class ar extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class ug extends Error{constructor(t){super(`Encountered unidirectional transform during encode: ${t}`),this.name="ZodEncodeError"}}(Kf=globalThis).__zod_globalConfig??(Kf.__zod_globalConfig={});const zt=globalThis.__zod_globalConfig;function Dt(e){return e&&Object.assign(zt,e),zt}function ok(){const e=this._zod;return e.message??(e.message=JSON.stringify(e.def,Tl,2)),e.message}function ak(e){this._zod.message=e}const ck={get:ok,set:ak,enumerable:!0,configurable:!0},Oc={value:void 0,enumerable:!1},Zf=new WeakSet([Object.prototype,Error.prototype]),lk=(e,t)=>{e.name="$ZodError",Oc.value=t,Object.defineProperty(e,"issues",Oc),Oc.value=void 0,Object.defineProperty(e,"message",ck);const n=Object.getPrototypeOf(e);Zf.has(n)||(Zf.add(n),Object.defineProperty(n,"toString",{configurable:!0,enumerable:!1,get(){const r=()=>this.message;return Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,"toString",{value:r,configurable:!0,writable:!0})}}))},uk=A("$ZodError",lk);function dk(e,t,n){return Object.prototype.hasOwnProperty.call(e,t)||(t==="__proto__"?Object.defineProperty(e,t,{value:n(),writable:!0,enumerable:!0,configurable:!0}):e[t]=n()),e[t]}function fk(e,t=n=>n.message){const n={},r=[];for(const i of e.issues)i.path.length>0?dk(n,i.path[0],()=>[]).push(t(i)):r.push(t(i));return{formErrors:r,fieldErrors:n}}function hk(e,t=n=>n.message){const n={_errors:[]},r=(i,s=[])=>{for(const o of i.issues)if(o.code==="invalid_union"&&o.errors.length)o.errors.map(a=>r({issues:a},[...s,...o.path]));else if(o.code==="invalid_key")r({issues:o.issues},[...s,...o.path]);else if(o.code==="invalid_element")r({issues:o.issues},[...s,...o.path]);else{const a=[...s,...o.path];if(a.length===0)n._errors.push(t(o));else{let c=n,l=0;for(;l<a.length;){const u=a[l],f=l===a.length-1;if(u==="_errors"){f&&c._errors.push(t(o)),l++;continue}Object.prototype.hasOwnProperty.call(c,u)||Object.defineProperty(c,u,{value:{_errors:[]},enumerable:!0,writable:!0,configurable:!0});const d=c[u];f&&d._errors.push(t(o)),c=d,l++}}}};return r(e),n}function Ba(e,t){return{callee:t?.callee??e,Err:t?.Err}}const Ju=e=>{const t=(n,r,i,s)=>{const o=i?{...i,async:!1}:{async:!1},a=n._zod.run({value:r,issues:[]},o);if(a instanceof Promise)throw new ar;if(a.issues.length){const c=new(s?.Err??e)(a.issues.map(l=>Bn(l,o,Dt())));throw rg(c,s?.callee??t),c}return a.value};return t},Hu=e=>{const t=async(n,r,i,s)=>{const o=i?{...i,async:!0}:{async:!0};let a=n._zod.run({value:r,issues:[]},o);if(a instanceof Promise&&(a=await a),a.issues.length){const c=new(s?.Err??e)(a.issues.map(l=>Bn(l,o,Dt())));throw rg(c,s?.callee??t),c}return a.value};return t},Gu=e=>(t,n,r)=>{const i=r?{...r,async:!1}:{async:!1},s=t._zod.run({value:n,issues:[]},i);if(s instanceof Promise)throw new ar;return s.issues.length?dg(e,s.issues,i):{success:!0,data:s.value}};function dg(e,t,n){let r;return{success:!1,get error(){return r||(r=new e(t.map(i=>Bn(i,n,Dt()))),t=void 0,n=void 0),r},set error(i){r=i,t=void 0,n=void 0}}}const Yu=e=>async(t,n,r)=>{const i=r?{...r,async:!0}:{async:!0};let s=t._zod.run({value:n,issues:[]},i);return s instanceof Promise&&(s=await s),s.issues.length?dg(e,s.issues,i):{success:!0,data:s.value}},pk=Symbol.for("zod.compile.invalid"),mk=Symbol.for("zod.compile.fallback"),gk=((e,t,n)=>{const r=e._zod.bag.validator;if(r!==void 0){if(r(t)!==pk)return!0;if(r.definite===!0&&n===void 0)return!1}return yk(e,t,n)});function yk(e,t,n){const r=n?{...n,async:!1,abortEarly:!0}:{async:!1,abortEarly:!0},i=e._zod.bag.fallbackRun;let s;if(i?(r[mk]=!0,s=i({value:t,issues:[]},r)):s=e._zod.run({value:t,issues:[]},r),s instanceof Promise)throw new ar;return s.issues.length===0}const vk=async(e,t,n)=>{const r=n?{...n,async:!0,abortEarly:!0}:{async:!0,abortEarly:!0};let i=e._zod.run({value:t,issues:[]},r);return i instanceof Promise&&(i=await i),i.issues.length===0},wk=e=>{const t=Ju(e),n=(r,i,s,o)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return t(r,i,a,Ba(n,o))};return n},bk=e=>{const t=Ju(e),n=(r,i,s,o)=>t(r,i,s,Ba(n,o));return n},kk=e=>{const t=Hu(e),n=async(r,i,s,o)=>{const a=s?{...s,direction:"backward"}:{direction:"backward"};return await t(r,i,a,Ba(n,o))};return n},xk=e=>{const t=Hu(e),n=async(r,i,s,o)=>await t(r,i,s,Ba(n,o));return n},$k=e=>(t,n,r)=>{const i=r?{...r,direction:"backward"}:{direction:"backward"};return Gu(e)(t,n,i)},Sk=e=>(t,n,r)=>Gu(e)(t,n,r),Tk=e=>async(t,n,r)=>{const i=r?{...r,direction:"backward"}:{direction:"backward"};return Yu(e)(t,n,i)},_k=e=>async(t,n,r)=>Yu(e)(t,n,r),Nk=/^[cC][0-9a-z]{6,}$/,Ek=/^[0-9a-z]+$/,Ak=/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,Ok=/^[0-9a-vA-V]{20}$/,Ik=/^[A-Za-z0-9]{27}$/,Ck=/^[a-zA-Z0-9_-]{21}$/;function Mk(e){return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`)}const Pk=/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,jk=/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,qf=e=>e?new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`):/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,Rk=/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,zk="^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";function Dk(){return new RegExp(zk,"u")}const Lk=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Fk=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,Bk=/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,Uk=/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Kk=/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,Vk=/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,Zk=/^https?$/,qk=/^\+[1-9]\d{6,14}$/,fg="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";function Wk(e){return new RegExp(`^${e}$`)}const Jk=Wk(fg);function Nl(e){const t="(?:[01]\\d|2[0-3]):[0-5]\\d";return typeof e.precision=="number"?e.precision===-1?`${t}`:e.precision===0?`${t}:[0-5]\\d`:`${t}:[0-5]\\d\\.\\d{${e.precision}}`:e.seconds?`${t}:[0-5]\\d(?:\\.\\d+)?`:`${t}(?::[0-5]\\d(?:\\.\\d+)?)?`}function Hk(e){return new RegExp(`^${Nl(e)}$`)}function Gk(e){const t=["Z"];e.offset&&t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");const n=`${Nl({precision:e.precision,seconds:!0})}(?:${t.join("|")})`,r=e.local?`${n}|${Nl({precision:e.precision})}`:n;return new RegExp(`^${fg}T(?:${r})$`)}const Yk=/^[\s\S]{0,}$/,Xk=/^-?\d+$/,Xu=/^-?\d+(?:\.\d+)?$/,Qk=/^(?:true|false)$/i,ex=/^[^A-Z]*$/,tx=/^[^a-z]*$/,ft=A("$ZodCheck",(e,t)=>{var n;e._zod??(e._zod={}),e._zod.def=t,(n=e._zod).onattach??(n.onattach=[])}),Qu=e=>{const t=e.value;return!P0(t)&&t.length!==void 0},Go={number:"number",bigint:"bigint",object:"date"},hg=A("$ZodCheckLessThan",(e,t)=>{ft.init(e,t);const n=Go[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value<=t.value:r.value<t.value)||r.issues.push({origin:Go[typeof r.value]??n,code:"too_big",maximum:typeof t.value=="object"?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),pg=A("$ZodCheckGreaterThan",(e,t)=>{ft.init(e,t);const n=Go[typeof t.value];e._zod.check=r=>{(t.inclusive?r.value>=t.value:r.value>t.value)||r.issues.push({origin:Go[typeof r.value]??n,code:"too_small",minimum:typeof t.value=="object"?t.value.getTime():t.value,input:r.value,inclusive:t.inclusive,inst:e,continue:!t.abort})}}),nx=A("$ZodCheckMultipleOf",(e,t)=>{ft.init(e,t),e._zod.check=n=>{if(typeof n.value!=typeof t.value)throw new Error("Cannot mix number and bigint in multiple_of check.");(typeof n.value=="bigint"?t.value!==BigInt(0)&&n.value%t.value===BigInt(0):j0(n.value,t.value)===0)||n.issues.push({origin:typeof n.value,code:"not_multiple_of",divisor:t.value,input:n.value,inst:e,continue:!t.abort})}}),rx=A("$ZodCheckNumberFormat",(e,t)=>{ft.init(e,t),t.format=t.format||"float64";const n=t.format?.includes("int"),r=n?"int":"number",[i,s]=og[t.format];e._zod.check=o=>{const a=o.value;if(n){if(!Number.isInteger(a)){o.issues.push({expected:r,format:t.format,code:"invalid_type",continue:!1,input:a,inst:e});return}if(!Number.isSafeInteger(a)){a>0?o.issues.push({input:a,code:"too_big",maximum:Number.MAX_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!t.abort}):o.issues.push({input:a,code:"too_small",minimum:Number.MIN_SAFE_INTEGER,note:"Integers must be within the safe integer range.",inst:e,origin:r,inclusive:!0,continue:!t.abort});return}}a<i&&o.issues.push({origin:"number",input:a,code:"too_small",minimum:i,inclusive:!0,inst:e,continue:!t.abort}),a>s&&o.issues.push({origin:"number",input:a,code:"too_big",maximum:s,inclusive:!0,inst:e,continue:!t.abort})}}),ix=A("$ZodCheckMaxLength",(e,t)=>{var n;ft.init(e,t),(n=e._zod.def).when??(n.when=Qu),e._zod.check=r=>{const i=r.value,s=i.length;if((typeof i=="string"&&s>t.maximum?qu(i):s)<=t.maximum)return;const a=Wu(i);r.issues.push({origin:a,code:"too_big",maximum:t.maximum,inclusive:!0,input:i,inst:e,continue:!t.abort})}}),sx=A("$ZodCheckMinLength",(e,t)=>{var n;ft.init(e,t),(n=e._zod.def).when??(n.when=Qu),e._zod.check=r=>{const i=r.value,s=i.length;if((typeof i=="string"&&s>=t.minimum&&s<t.minimum*2?qu(i):s)>=t.minimum)return;const a=Wu(i);r.issues.push({origin:a,code:"too_small",minimum:t.minimum,inclusive:!0,input:i,inst:e,continue:!t.abort})}}),ox=A("$ZodCheckLengthEquals",(e,t)=>{var n;ft.init(e,t),(n=e._zod.def).when??(n.when=Qu),e._zod.check=r=>{const i=r.value,s=i.length,o=typeof i=="string"&&s>=t.length&&s<=t.length*2?qu(i):s;if(o===t.length)return;const a=Wu(i),c=o>t.length;r.issues.push({origin:a,...c?{code:"too_big",maximum:t.length}:{code:"too_small",minimum:t.length},inclusive:!0,exact:!0,input:r.value,inst:e,continue:!t.abort})}}),Ua=A("$ZodCheckStringFormat",(e,t)=>{var n,r;ft.init(e,t),t.pattern?(n=e._zod).check??(n.check=i=>{t.pattern.lastIndex=0,!t.pattern.test(i.value)&&i.issues.push({origin:"string",code:"invalid_format",format:t.format,input:i.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})}):(r=e._zod).check??(r.check=()=>{})}),ax=A("$ZodCheckRegex",(e,t)=>{Ua.init(e,t),e._zod.check=n=>{t.pattern.lastIndex=0,!t.pattern.test(n.value)&&n.issues.push({origin:"string",code:"invalid_format",format:"regex",input:n.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}}),cx=A("$ZodCheckLowerCase",(e,t)=>{t.pattern??(t.pattern=ex),Ua.init(e,t)}),lx=A("$ZodCheckUpperCase",(e,t)=>{t.pattern??(t.pattern=tx),Ua.init(e,t)}),ux=A("$ZodCheckIncludes",(e,t)=>{ft.init(e,t);const n=Qr(t.includes),r=new RegExp(typeof t.position=="number"?`^.{${t.position},}${n}`:n);t.pattern=r,e._zod.check=i=>{i.value.includes(t.includes,t.position)||i.issues.push({origin:"string",code:"invalid_format",format:"includes",includes:t.includes,input:i.value,inst:e,continue:!t.abort})}}),dx=A("$ZodCheckStartsWith",(e,t)=>{ft.init(e,t);const n=new RegExp(`^${Qr(t.prefix)}.*`);t.pattern??(t.pattern=n),e._zod.check=r=>{r.value.startsWith(t.prefix)||r.issues.push({origin:"string",code:"invalid_format",format:"starts_with",prefix:t.prefix,input:r.value,inst:e,continue:!t.abort})}}),fx=A("$ZodCheckEndsWith",(e,t)=>{ft.init(e,t);const n=new RegExp(`.*${Qr(t.suffix)}$`);t.pattern??(t.pattern=n),e._zod.check=r=>{r.value.endsWith(t.suffix)||r.issues.push({origin:"string",code:"invalid_format",format:"ends_with",suffix:t.suffix,input:r.value,inst:e,continue:!t.abort})}}),hx=A("$ZodCheckOverwrite",(e,t)=>{ft.init(e,t),e._zod.check=n=>{n.value=t.tx(n.value)}});class px{constructor(t=[],n={}){this.content=[],this.indent=0,this.args=t,this.closed=n}indented(t){this.indent+=1;try{t(this)}finally{this.indent-=1}}write(t){if(typeof t=="function"){t(this,{execution:"sync"}),t(this,{execution:"async"});return}const r=t.split(`
`).filter(o=>o),i=Math.min(...r.map(o=>o.length-o.trimStart().length)),s=r.map(o=>o.slice(i)).map(o=>" ".repeat(this.indent*2)+o);for(const o of s)this.content.push(o)}compile(){const t=Function,n=this?.content??[""];return new t(...Object.keys(this.closed),`return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed))}}const mx={major:4,minor:6,patch:7},Ee=A("$ZodType",(e,t)=>{var n;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=mx;const r=e._zod.def.checks,i=e._zod.traits.has("$ZodCheck")?[e,...r??[]]:r?.length?[...r]:[];for(const s of i)for(const o of s._zod.onattach)o(e);if(i.length===0)(n=e._zod).deferred??(n.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{const s=(a,c,l)=>{if(a.memo)return a;let u=on(a),f;for(const d of c){if(d._zod.def.when){if(H0(a)||!d._zod.def.when(a))continue}else if(u)continue;const h=a.issues.length,y=d._zod.check(a);if(y instanceof Promise&&l?.async===!1)throw new ar;if(f||y instanceof Promise)f=(f??Promise.resolve()).then(async()=>{await y,a.issues.length!==h&&(_l(a.issues,h,e),u||(u=on(a,h)))});else{if(a.issues.length===h)continue;_l(a.issues,h,e),u||(u=on(a,h))}}return f?f.then(()=>a):a},o=(a,c,l)=>{if(on(a))return a.aborted=!0,a;const u=s(c,i,l);if(u instanceof Promise){if(l.async===!1)throw new ar;return u.then(f=>e._zod.parse(f,l))}return e._zod.parse(u,l)};e._zod.run=(a,c)=>{if(c.skipChecks)return e._zod.parse(a,c);if(c.direction==="backward"){const u=e._zod.parse({value:a.value,issues:[]},{...c,skipChecks:!0});return u instanceof Promise?u.then(f=>o(f,a,c)):o(u,a,c)}const l=e._zod.parse(a,c);if(l instanceof Promise){if(c.async===!1)throw new ar;return l.then(u=>s(u,i,c))}return s(l,i,c)}}},{get"~standard"(){return cg(this,"~standard",gg(this))},set"~standard"(e){Un(this,"~standard",e)}}),mg=(e,t)=>e.issues.length?{issues:e.issues.map(n=>Bn(n,t,Dt()))}:{value:e.value};async function gx(e,t){const n={async:!0};return mg(await e._zod.run({value:t,issues:[]},n),n)}function gg(e){return{validate:t=>{const n={async:!1};try{const r=e._zod.run({value:t,issues:[]},n);if(!(r instanceof Promise))return mg(r,n)}catch{}return gx(e,t)},vendor:"zod",version:1}}const ed=A("$ZodString",(e,t)=>{Ee.init(e,t),e._zod.pattern=t.pattern??Yk,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=String(n.value)}catch{}return typeof n.value=="string"||n.issues.push({expected:"string",code:"invalid_type",input:n.value,inst:e}),n}}),$e=A("$ZodStringFormat",(e,t)=>{Ua.init(e,t),ed.init(e,t)}),yx=A("$ZodGUID",(e,t)=>{t.pattern??(t.pattern=jk),$e.init(e,t)}),vx=A("$ZodUUID",(e,t)=>{if(t.version){const r={v1:1,v2:2,v3:3,v4:4,v5:5,v6:6,v7:7,v8:8}[t.version];if(r===void 0)throw new Error(`Invalid UUID version: "${t.version}"`);t.pattern??(t.pattern=qf(r))}else t.pattern??(t.pattern=qf());$e.init(e,t)}),wx=A("$ZodEmail",(e,t)=>{t.pattern??(t.pattern=Rk),$e.init(e,t)}),yg=1,Yo=2;function vg(e){try{return typeof URL<"u"&&typeof URL.canParse=="function"?URL.canParse(e):(new URL(e),!0)}catch{return!1}}function bx(e,t){return!("normalize"in t)&&!("hostname"in t)&&!("protocol"in t)?vg(e)||Yo:kx(e,t)}function kx(e,t){if(!t.normalize&&t.protocol?.source===Zk.source&&!/^https?:\/\//i.test(e))return yg;try{if(typeof URL<"u"){const n=URL;if(typeof n.parse=="function")return n.parse(e)??Yo}return new URL(e)}catch{return Yo}}const xx=/[\t\n\r]/g;function Wf(e){return e.replace(xx,"")}function $x(e,t){return t.lastIndex=0,t.test(e.hostname)}function Sx(e,t){return t.lastIndex=0,t.test(e.protocol.endsWith(":")?e.protocol.slice(0,-1):e.protocol)}const Tx=A("$ZodURL",(e,t)=>{$e.init(e,t),e._zod.check=n=>{try{const r=n.value.trim(),i=bx(r,t);if(i===yg){n.issues.push({code:"invalid_format",format:"url",note:"Invalid URL format",input:n.value,inst:e,continue:!t.abort});return}if(i===Yo){n.issues.push({code:"invalid_format",format:"url",input:n.value,inst:e,continue:!t.abort});return}if(i===!0){n.value=Wf(r);return}t.hostname&&!$x(i,t.hostname)&&n.issues.push({code:"invalid_format",format:"url",note:"Invalid hostname",pattern:t.hostname.source,input:n.value,inst:e,continue:!t.abort}),t.protocol&&!Sx(i,t.protocol)&&n.issues.push({code:"invalid_format",format:"url",note:"Invalid protocol",pattern:t.protocol.source,input:n.value,inst:e,continue:!t.abort}),n.value=t.normalize?i.href:Wf(r);return}catch{n.issues.push({code:"invalid_format",format:"url",input:n.value,inst:e,continue:!t.abort})}}}),_x=A("$ZodEmoji",(e,t)=>{t.pattern??(t.pattern=Dk()),$e.init(e,t)}),Nx=A("$ZodNanoID",(e,t)=>{if(t.length!==void 0&&(!Number.isInteger(t.length)||t.length<1))throw new Error(`Invalid nanoid length: ${t.length}`);t.pattern??(t.pattern=t.length===void 0?Ck:Mk(t.length)),$e.init(e,t)}),Ex=A("$ZodCUID",(e,t)=>{t.pattern??(t.pattern=Nk),$e.init(e,t)}),Ax=A("$ZodCUID2",(e,t)=>{t.pattern??(t.pattern=Ek),$e.init(e,t)}),Ox=A("$ZodULID",(e,t)=>{t.pattern??(t.pattern=Ak),$e.init(e,t)}),Ix=A("$ZodXID",(e,t)=>{t.pattern??(t.pattern=Ok),$e.init(e,t)}),Cx=A("$ZodKSUID",(e,t)=>{t.pattern??(t.pattern=Ik),$e.init(e,t)}),Mx=A("$ZodISODateTime",(e,t)=>{t.pattern??(t.pattern=Gk(t)),$e.init(e,t)}),Px=A("$ZodISODate",(e,t)=>{t.pattern??(t.pattern=Jk),$e.init(e,t)}),jx=A("$ZodISOTime",(e,t)=>{t.pattern??(t.pattern=Hk(t)),$e.init(e,t)}),Rx=A("$ZodISODuration",(e,t)=>{t.pattern??(t.pattern=Pk),$e.init(e,t)}),zx=A("$ZodIPv4",(e,t)=>{t.pattern??(t.pattern=Lk),$e.init(e,t)}),Dx=/^[0-9a-fA-F:.]+$/;function wg(e){return Dx.test(e)?vg(`http://[${e}]`):!1}const Lx=A("$ZodIPv6",(e,t)=>{t.pattern??(t.pattern=Fk),$e.init(e,t),e._zod.check=n=>{wg(n.value)||n.issues.push({code:"invalid_format",format:"ipv6",input:n.value,inst:e,continue:!t.abort})}}),Fx=A("$ZodCIDRv4",(e,t)=>{t.pattern??(t.pattern=Bk),$e.init(e,t)});function Bx(e){const t=e.split("/");if(t.length!==2)return!1;const[n,r]=t;if(!r)return!1;const i=Number(r);return`${i}`!==r||i<0||i>128?!1:wg(n)}const Ux=A("$ZodCIDRv6",(e,t)=>{t.pattern??(t.pattern=Uk),$e.init(e,t),e._zod.check=n=>{Bx(n.value)||n.issues.push({code:"invalid_format",format:"cidrv6",input:n.value,inst:e,continue:!t.abort})}});function bg(e){if(e==="")return!0;if(/\s/.test(e)||e.length%4!==0)return!1;try{return atob(e),!0}catch{return!1}}const kg=/^[0-9a-zA-Z+/]*={0,2}$/,Kx=A("$ZodBase64",(e,t)=>{t.pattern??(t.pattern=kg),$e.init(e,t),e._zod.check=n=>{bg(n.value)||n.issues.push({code:"invalid_format",format:"base64",input:n.value,inst:e,continue:!t.abort})}}),td=/^[A-Za-z0-9_-]*$/;function Vx(e){if(!td.test(e))return!1;const t=e.replace(/[-_]/g,r=>r==="-"?"+":"/"),n=t.padEnd(Math.ceil(t.length/4)*4,"=");return bg(n)}const Zx=A("$ZodBase64URL",(e,t)=>{t.pattern??(t.pattern=td),$e.init(e,t),e._zod.check=n=>{Vx(n.value)||n.issues.push({code:"invalid_format",format:"base64url",input:n.value,inst:e,continue:!t.abort})}}),qx=A("$ZodE164",(e,t)=>{t.pattern??(t.pattern=qk),$e.init(e,t)});function Wx(e,t=null){try{const n=e.split(".");if(n.length!==3)return!1;const[r]=n;if(!r)return!1;const i=JSON.parse(atob(r));return!("typ"in i&&i?.typ!=="JWT"||!i.alg||t&&(!("alg"in i)||i.alg!==t))}catch{return!1}}const Jx=A("$ZodJWT",(e,t)=>{$e.init(e,t),e._zod.check=n=>{Wx(n.value,t.alg)||n.issues.push({code:"invalid_format",format:"jwt",input:n.value,inst:e,continue:!t.abort})}}),xg=A("$ZodNumber",(e,t)=>{Ee.init(e,t),e._zod.pattern=Xu,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=Number(n.value)}catch{}const i=n.value;if(typeof i=="number"&&!Number.isNaN(i)&&Number.isFinite(i))return n;const s=typeof i=="number"?Number.isNaN(i)?"NaN":Number.isFinite(i)?void 0:String(i):void 0;return n.issues.push({expected:"number",code:"invalid_type",input:i,inst:e,...s?{received:s}:{}}),n}}),Hx=A("$ZodNumberFormat",(e,t)=>{rx.init(e,t),xg.init(e,t)}),Gx=A("$ZodBoolean",(e,t)=>{Ee.init(e,t),e._zod.pattern=Qk,e._zod.parse=(n,r)=>{if(t.coerce)try{n.value=!!n.value}catch{}const i=n.value;return typeof i=="boolean"||n.issues.push({expected:"boolean",code:"invalid_type",input:i,inst:e}),n}}),Yx=A("$ZodUnknown",(e,t)=>{Ee.init(e,t),e._zod.parse=n=>n}),Xx=A("$ZodNever",(e,t)=>{Ee.init(e,t),e._zod.parse=(n,r)=>(n.issues.push({expected:"never",code:"invalid_type",input:n.value,inst:e}),n)});function Qx(e,t){const n=Uf(e._zod.def.checks);if(!n.length)return;const r=Math.min(...n.map(s=>s[0])),i=e._zod.parse;e._zod.parse=(s,o)=>{const a=t(s.value);if(a>r&&!o?.skipChecks&&o?.direction!=="backward"){for(const[c,l]of Uf(e._zod.def.checks))if(a>c&&l._zod.def.when(s)){const u=s.issues.length;return l._zod.check(s),s.issues[u].continue=!1,_l(s.issues,u,e),s}}return i(s,o)}}const e$=e=>Array.isArray(e)?e.length:-1;function Jf(e,t,n){e.issues.length&&t.issues.push(...Mr(n,e.issues)),t.value[n]=e.value}const t$=A("$ZodArray",(e,t)=>{Ee.init(e,t);const n=zt.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{const s=r.value;if(!Array.isArray(s))return r.issues.push({expected:"array",code:"invalid_type",input:s,inst:e}),r;r.value=n?n.alloc(e,r,Array(s.length),i):Array(s.length);const o=[],a=i?.abortEarly;for(let c=0;c<s.length;c++){const l=s[c],u=t.element._zod.run({value:l,issues:[]},i);if(u instanceof Promise)o.push(u.then(f=>Jf(f,r,c)));else if(Jf(u,r,c),a&&u.issues.length!==0&&on(u))break}return o.length?Promise.all(o).then(()=>r):r},Qx(e,e$)});function Xo(e,t,n,r,i,s){const o=n in r,a=s==="optional";if(!(!o&&a&&i==="optional")){if(e.issues.length){if(i!==void 0&&a&&!o)return;t.issues.push(...Mr(n,e.issues))}if(!o&&i===void 0){e.issues.length||t.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[n]});return}e.value===void 0?(o||i==="defaulted"&&!a)&&(t.value[n]=void 0):t.value[n]=e.value}}const n$=[];function $g(e){const t=Object.keys(e.shape),n=Object.getOwnPropertySymbols(e.shape),r=n.length?n:n$,i=r.length?[...t,...r]:t;for(const o of i)if(!e.shape?.[o]?._zod?.traits?.has("$ZodType"))throw new Error(`Invalid element at key "${String(o)}": expected a Zod schema`);const s=B0(e.shape);return{...e,allKeys:i,symbolKeys:r,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(s)}}function Sg(e,t,n,r,i,s,o){const a=[],c=i.keySet,l=i.catchall._zod,u=l.def.type,f=l.optin,d=l.optout;let h=0;for(const y in t){if(o&&n.issues.length!==h){if(on(n,h))break;h=n.issues.length}if(c.has(y))continue;if(y==="__proto__"){u==="never"&&a.push(y);continue}if(u==="never"){a.push(y);continue}const p=l.run({value:t[y],issues:[]},r);p instanceof Promise?e.push(p.then(g=>Xo(g,n,y,t,f,d))):Xo(p,n,y,t,f,d)}return a.length&&n.issues.push({code:"unrecognized_keys",keys:a,input:t,inst:s,continue:!0}),e.length?Promise.all(e).then(()=>n):n}const r$=A("$ZodObject",(e,t)=>{Ee.init(e,t);const n=Object.getOwnPropertyDescriptor(t,"shape"),r=n?.get?n.get.raw:t.shape??{};if(r){const l=()=>{const u={...r};return Object.defineProperty(t,"shape",{value:u}),l.raw=u,u};l.raw=r,Object.defineProperty(t,"shape",{get:l})}const i=La(()=>$g(t));de(e,"propValues",l=>{const u=l.def.shape,f={};for(const d in u){const h=u[d]._zod;if(h.values){Object.prototype.hasOwnProperty.call(f,d)||vn(f,d,new Set);for(const y of h.values)f[d].add(y);h.optin!==void 0&&f[d].add(void 0)}}return f});const s=gs,o=t.catchall;let a;const c=zt.memoizer;c?.attach(e),e._zod.parse=(l,u)=>{a??(a=i.value);const f=l.value;if(!s(f))return l.issues.push({expected:"object",code:"invalid_type",input:f,inst:e}),l;l.value=c?c.alloc(e,l,{},u):{};const d=[],h=a.shape,y=u?.abortEarly;let p=l.issues.length;for(const g of a.allKeys){if(y&&l.issues.length!==p){if(on(l,p))break;p=l.issues.length}if(g==="__proto__")continue;const v=h[g],w=v._zod.optin,x=v._zod.optout,_=v._zod.run({value:f[g],issues:[]},u);_ instanceof Promise?d.push(_.then(k=>Xo(k,l,g,f,w,x))):Xo(_,l,g,f,w,x)}return o?Sg(d,f,l,u,i.value,e,y===!0):d.length?Promise.all(d).then(()=>l):l}}),i$=A("$ZodObjectJIT",(e,t)=>{r$.init(e,t);const n=e._zod.parse,r=La(()=>$g(t)),i=zt.memoizer,s=h=>{const y=r.value,p=y.symbolKeys,g=new px(["payload","ctx"],{shape:h,inst:e,memo:i,syms:p}),v=k=>`shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`,w=(k,T)=>`
          let ${k}_ab = false;
          for (let i = 0; i < ${k}.issues.length; i++) {
            const iss = ${k}.issues[i];
            iss.path = iss.path ? [${T}, ...iss.path] : [${T}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${k}_ab = true;
          }
          if (${k}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;g.write("const input = payload.value;");const x=Object.create(null);let _=0;for(const k of y.allKeys)x[k]=`key_${_++}`;g.write(i?"const newResult = memo.alloc(inst, payload, {}, ctx);":"const newResult = {};");for(const k of y.allKeys){if(k==="__proto__")continue;const T=x[k],I=typeof k=="symbol"?`syms[${p.indexOf(k)}]`:z0(k),N=`${I} in input`,S=h[k],O=S?._zod?.optin,M=O!==void 0,P=S?._zod?.optout==="optional";if(g.write(`const ${T} = ${v(I)};`),M&&P){const H=O==="optional"?`${T}_present`:`${T}.value !== undefined || ${T}_present`;g.write(`
        const ${T}_present = ${N};
        if (!${T}.issues.length || ${T}_present) {
          if (${T}.issues.length) {${w(T,I)}
          }

          if (${H}) {
            newResult[${I}] = ${T}.value;
          }
        }

      `)}else M?(g.write(`
        if (${T}.issues.length) {${w(T,I)}
        }
      `),O==="defaulted"?g.write(`newResult[${I}] = ${T}.value;`):g.write(`
        if (${T}.value !== undefined || ${N}) {
          newResult[${I}] = ${T}.value;
        }
      `)):g.write(`
        const ${T}_present = ${N};
        if (${T}.issues.length) {${w(T,I)}
        }
        if (!${T}_present && !${T}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${I}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${T}_present) {
          newResult[${I}] = ${T}.value;
        }

      `)}return g.write("payload.value = newResult;"),g.write("return payload;"),g.compile()};let o;const a=gs,c=!zt.jitless,u=c&&L0.value,f=t.catchall;let d;e._zod.parse=(h,y)=>{d??(d=r.value);const p=h.value;return a(p)?c&&u&&y?.async===!1&&y.jitless!==!0?(o||(o=s(t.shape)),h=o(h,y),f?Sg([],p,h,y,d,e,y?.abortEarly===!0):h):n(h,y):(h.issues.push({expected:"object",code:"invalid_type",input:p,inst:e}),h)}});function Hf(e,t,n,r){for(const s of e)if(s.issues.length===0)return t.value=s.value,t;const i=e.filter(s=>!on(s));return i.length===1?(t.value=i[0].value,i[0]):(t.issues.push({code:"invalid_union",input:t.value,inst:n,errors:e.map(s=>s.issues.map(o=>Bn(o,r,Dt())))}),t)}const Tg=A("$ZodUnion",(e,t)=>{Ee.init(e,t),de(e,"optin",r=>r.def.options.some(i=>i._zod.optin==="defaulted")?"defaulted":r.def.options.some(i=>i._zod.optin!==void 0)?"optional":void 0),de(e,"optout",r=>r.def.options.some(i=>i._zod.optout==="optional")?"optional":void 0),de(e,"values",r=>{if(r.def.options.every(i=>i._zod.values))return new Set(r.def.options.flatMap(i=>Array.from(i._zod.values)))}),de(e,"pattern",r=>{if(r.def.options.every(i=>i._zod.pattern)){const i=r.def.options.map(s=>s._zod.pattern);return new RegExp(`^(${i.map(s=>Vu(s.source)).join("|")})$`)}});const n=t.options.length===1?t.options[0]._zod.run:null;e._zod.parse=(r,i)=>{if(n)return n(r,i);let s=!1;const o=[];for(const a of t.options){const c=a._zod.run({value:r.value,issues:[]},i);if(c instanceof Promise)o.push(c),s=!0;else{if(c.issues.length===0)return c;o.push(c)}}return s?Promise.all(o).then(a=>Hf(a,r,e,i)):Hf(o,r,e,i)}});function s$(e){const t=new Map;for(const n of e.options){const r=n._zod.propValues?.[e.discriminator];if(!r||r.size===0)throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);for(const i of r)if(t.has(i)){if(i!==void 0)throw new Error(`Duplicate discriminator value "${String(i)}"`);t.set(i,null)}else t.set(i,n)}return t}const o$=A("$ZodDiscriminatedUnion",(e,t)=>{t.inclusive=!1,Tg.init(e,t);const n=e._zod.parse;de(e,"propValues",i=>{const s={};let o=0;for(const a of i.def.options){const c=a._zod.propValues;if(!c||Object.keys(c).length===0)throw new Error(`Invalid discriminated union option at index "${i.def.options.indexOf(a)}"`);c[i.def.discriminator]?.has(void 0)&&o++;for(const[l,u]of Object.entries(c)){Object.prototype.hasOwnProperty.call(s,l)||vn(s,l,new Set);for(const f of u)s[l].add(f)}}return!i.def.unionFallback&&o>1&&s[i.def.discriminator]?.delete(void 0),s}),t.options.forEach((i,s)=>{const o=Zu(i._zod.def);if(o&&!Object.prototype.hasOwnProperty.call(o,t.discriminator))throw new Error(`Invalid discriminated union option at index "${s}"`)});const r=La(()=>s$(t));e._zod.parse=(i,s)=>{const o=i.value;if(!gs(o))return i.issues.push({code:"invalid_type",expected:"object",input:o,inst:e}),i;const a=o?.[t.discriminator],c=r.value.get(a);return c&&(a!==void 0||s.direction!=="backward")?c._zod.run(i,s):t.unionFallback||s.direction==="backward"?n(i,s):(i.issues.push({code:"invalid_union",errors:[],note:"No matching discriminator",discriminator:t.discriminator,options:Array.from(r.value.keys()).filter(l=>r.value.get(l)!==null),input:o,path:[t.discriminator],inst:e}),i)}}),a$=A("$ZodIntersection",(e,t)=>{Ee.init(e,t),e._zod.parse=(n,r)=>{const i=n.value,s=t.left._zod.run({value:i,issues:[]},r),o=t.right._zod.run({value:i,issues:[]},r);return s instanceof Promise||o instanceof Promise?Promise.all([s,o]).then(([c,l])=>Gf(n,c,l)):Gf(n,s,o)}});function El(e,t){if(e===t)return{valid:!0,data:e};if(e instanceof Date&&t instanceof Date&&+e==+t)return{valid:!0,data:e};if(Xr(e)&&Xr(t)){const n=Object.keys(t),r=Object.keys(e).filter(s=>n.indexOf(s)!==-1),i={...e,...t};Object.prototype.hasOwnProperty.call(i,"__proto__")&&delete i.__proto__;for(const s of r){if(s==="__proto__")continue;const o=El(e[s],t[s]);if(!o.valid)return{valid:!1,mergeErrorPath:[s,...o.mergeErrorPath]};i[s]=o.data}return{valid:!0,data:i}}if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return{valid:!1,mergeErrorPath:[]};const n=[];for(let r=0;r<e.length;r++){const i=e[r],s=t[r],o=El(i,s);if(!o.valid)return{valid:!1,mergeErrorPath:[r,...o.mergeErrorPath]};n.push(o.data)}return{valid:!0,data:n}}return{valid:!1,mergeErrorPath:[]}}function Gf(e,t,n){const r=new Map;let i;const s=new Map,o=(l,u)=>{let f;if(l.code==="unrecognized_keys"&&!l.path?.length)i??(i=l),f=l.keys;else if(l.code==="invalid_key"&&l.origin==="record"&&l.path?.length===1){const d=String(l.path[0]);s.has(d)||s.set(d,l),f=[d]}else return!1;for(const d of f)r.has(d)||r.set(d,{}),r.get(d)[u]=!0;return!0};for(const l of t.issues)o(l,"l")||e.issues.push(l);for(const l of n.issues)o(l,"r")||e.issues.push(l);const a=[...r].filter(([,l])=>l.l&&l.r).map(([l])=>l);if(a.length){const l=i?a.filter(u=>i.keys.includes(u)):[];l.length&&e.issues.push({...i,keys:l});for(const u of a)!l.includes(u)&&s.has(u)&&e.issues.push(s.get(u))}const c=El(t.value,n.value);if(!c.valid){if(on(e))return e;throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`)}return e.value=c.data,e}const c$=A("$ZodRecord",(e,t)=>{Ee.init(e,t);const n=zt.memoizer;n?.attach(e),e._zod.parse=(r,i)=>{const s=r.value;if(!Xr(s))return r.issues.push({expected:"record",code:"invalid_type",input:s,inst:e}),r;const o=[],a=t.keyType._zod.values;if(a&&!t.partial){r.value=n?n.alloc(e,r,{},i):{};const c=new Set;for(const u of a)if(typeof u=="string"||typeof u=="number"||typeof u=="symbol"){if(c.add(typeof u=="number"?u.toString():u),u==="__proto__")continue;const f=t.keyType._zod.run({value:u,issues:[]},i);if(f instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(f.issues.length){r.issues.push({code:"invalid_key",origin:"record",issues:f.issues.map(y=>Bn(y,i,Dt())),input:u,path:[u],inst:e});continue}const d=f.value;if(d==="__proto__")continue;const h=t.valueType._zod.run({value:s[u],issues:[]},i);h instanceof Promise?o.push(h.then(y=>{y.issues.length&&r.issues.push(...Mr(u,y.issues)),r.value[d]=y.value})):(h.issues.length&&r.issues.push(...Mr(u,h.issues)),r.value[d]=h.value)}let l;for(const u in s)if(!c.has(u))if(t.mode==="loose"){if(u==="__proto__")continue;r.value[u]=s[u]}else l=l??[],l.push(u);l&&l.length>0&&r.issues.push({code:"unrecognized_keys",input:s,inst:e,keys:l,continue:!0})}else{r.value=n?n.alloc(e,r,{},i):{};let c;for(const l of Reflect.ownKeys(s)){if(l==="__proto__"||!Object.prototype.propertyIsEnumerable.call(s,l))continue;let u=t.keyType._zod.run({value:l,issues:[]},i);if(u instanceof Promise)throw new Error("Async schemas not supported in object keys currently");if(typeof l=="string"&&Xu.test(l)&&u.issues.length){const y=t.keyType._zod.run({value:Number(l),issues:[]},i);if(y instanceof Promise)throw new Error("Async schemas not supported in object keys currently");y.issues.length===0&&(u=y)}if(u.issues.length){t.mode==="loose"?r.value[l]=s[l]:a?(c=c??[],c.push(l)):r.issues.push({code:"invalid_key",origin:"record",issues:u.issues.map(y=>Bn(y,i,Dt())),input:l,path:[l],inst:e});continue}const d=u.value;if(d==="__proto__")continue;const h=t.valueType._zod.run({value:s[l],issues:[]},i);h instanceof Promise?o.push(h.then(y=>{y.issues.length&&r.issues.push(...Mr(l,y.issues)),r.value[d]=y.value})):(h.issues.length&&r.issues.push(...Mr(l,h.issues)),r.value[d]=h.value)}c&&c.length>0&&r.issues.push({code:"unrecognized_keys",input:s,inst:e,keys:c,continue:!0})}return o.length?Promise.all(o).then(()=>r):r}}),l$=A("$ZodEnum",(e,t)=>{Ee.init(e,t);const n=Sl(t.entries),r=new Set(n);e._zod.values=r,de(e,"pattern",i=>{const s=Sl(i.def.entries).filter(o=>F0.has(typeof o));return new RegExp(s.length?`^(${s.map(o=>Qr(o.toString())).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(i,s)=>{const o=i.value;return r.has(o)||i.issues.push({code:"invalid_value",values:n,input:o,inst:e}),i}}),u$=A("$ZodLiteral",(e,t)=>{Ee.init(e,t);const n=new Set(t.values);e._zod.values=n,de(e,"pattern",r=>{const i=r.def.values;return new RegExp(i.length?`^(${i.map(s=>typeof s=="string"?Qr(s):s?Qr(s.toString()):String(s)).join("|")})$`:"^[^\\s\\S]$")}),e._zod.parse=(r,i)=>{const s=r.value;return n.has(s)||r.issues.push({code:"invalid_value",values:t.values,input:s,inst:e}),r}}),d$=A("$ZodTransform",(e,t)=>{Ee.init(e,t),e._zod.optin="optional",zt.memoizer?.guard(e),e._zod.parse=(n,r)=>{if(r.direction==="backward")throw new ug(e.constructor.name);const i=t.transform(n.value,n);if(r.async)return(i instanceof Promise?i:Promise.resolve(i)).then(o=>(n.value=o,n));if(i instanceof Promise)throw new ar;return n.value=i,n}});function Yf(e,t){return e.value=t.issues.length?void 0:t.value,e}const _g=A("$ZodOptional",(e,t)=>{Ee.init(e,t),de(e,"optin",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),e._zod.optout="optional",de(e,"values",n=>{const r=n.def.innerType._zod.values;return r?new Set([...r,void 0]):void 0}),de(e,"pattern",n=>{const r=n.def.innerType._zod.pattern;return r?new RegExp(`^(${Vu(r.source)})?$`):void 0}),e._zod.parse=(n,r)=>{if(n.value===void 0){if(t.innerType._zod.optin!=="defaulted")return n;const i=t.innerType._zod.run({value:n.value,issues:[]},r);return i instanceof Promise?i.then(s=>Yf(n,s)):Yf(n,i)}return t.innerType._zod.run(n,r)}}),f$=A("$ZodExactOptional",(e,t)=>{_g.init(e,t),de(e,"values",n=>n.def.innerType._zod.values),de(e,"pattern",n=>n.def.innerType._zod.pattern),e._zod.parse=(n,r)=>t.innerType._zod.run(n,r)}),h$=A("$ZodNullable",(e,t)=>{Ee.init(e,t),de(e,"optin",n=>n.def.innerType._zod.optin),de(e,"optout",n=>n.def.innerType._zod.optout),de(e,"pattern",n=>{const r=n.def.innerType._zod.pattern;return r?new RegExp(`^(${Vu(r.source)}|null)$`):void 0}),de(e,"values",n=>n.def.innerType._zod.values?new Set([...n.def.innerType._zod.values,null]):void 0),e._zod.parse=(n,r)=>n.value===null?n:t.innerType._zod.run(n,r)}),p$=A("$ZodDefault",(e,t)=>{Ee.init(e,t),e._zod.optin="defaulted",de(e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,r)=>{if(r.direction==="backward")return t.innerType._zod.run(n,r);if(n.value===void 0)return n.value=t.defaultValue,n;const i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(s=>Xf(s,t)):Xf(i,t)}});function Xf(e,t){return e.value===void 0&&(e.value=t.defaultValue),e}const m$=A("$ZodPrefault",(e,t)=>{Ee.init(e,t),e._zod.optin="defaulted",de(e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,r)=>(r.direction==="backward"||n.value===void 0&&(n.value=t.defaultValue),t.innerType._zod.run(n,r))}),g$=A("$ZodNonOptional",(e,t)=>{Ee.init(e,t),de(e,"values",n=>{const r=n.def.innerType._zod.values;return r?new Set([...r].filter(i=>i!==void 0)):void 0}),e._zod.parse=(n,r)=>{const i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(s=>Qf(s,e)):Qf(i,e)}});function Qf(e,t){return!e.issues.length&&e.value===void 0&&e.issues.push({code:"invalid_type",expected:"nonoptional",input:e.value,inst:t}),e}function eh(e,t,n,r){return t.issues.length?(e.value=n.catchValue({...t,value:e.value,error:{issues:t.issues.map(i=>Bn(i,r,Dt()))},input:e.value}),e):(e.value=t.value,t.memo&&(e.memo=!0),e)}const y$=A("$ZodCatch",(e,t)=>{Ee.init(e,t),de(e,"optin",n=>n.def.innerType._zod.optin==="defaulted"?"defaulted":"optional"),de(e,"optout",n=>n.def.innerType._zod.optout),de(e,"values",n=>n.def.innerType._zod.values),e._zod.parse=(n,r)=>{if(r.direction==="backward")return t.innerType._zod.run(n,r);const i=t.innerType._zod.run({value:n.value,issues:[]},r);return i instanceof Promise?i.then(s=>eh(n,s,t,r)):eh(n,i,t,r)}}),v$=A("$ZodPipe",(e,t)=>{Ee.init(e,t),de(e,"values",n=>n.def.in._zod.values),de(e,"optin",n=>n.def.in._zod.optin),de(e,"optout",n=>n.def.out._zod.optout),de(e,"propValues",n=>n.def.in._zod.propValues),e._zod.parse=(n,r)=>{if(r.direction==="backward"){const s=t.out._zod.run(n,r);return s instanceof Promise?s.then(o=>eo(o,t.in,r)):eo(s,t.in,r)}const i=t.in._zod.run(n,r);return i instanceof Promise?i.then(s=>eo(s,t.out,r)):eo(i,t.out,r)}});function eo(e,t,n){return e.issues.some(r=>r.code!=="unrecognized_keys")?(e.aborted=!0,e):t._zod.run({value:e.value,issues:e.issues},n)}const w$=A("$ZodReadonly",(e,t)=>{Ee.init(e,t),de(e,"propValues",n=>n.def.innerType._zod.propValues),de(e,"values",n=>n.def.innerType._zod.values),de(e,"optin",n=>n.def.innerType?._zod?.optin),de(e,"optout",n=>n.def.innerType?._zod?.optout),e._zod.parse=(n,r)=>{if(r.direction==="backward")return t.innerType._zod.run(n,r);const i=t.innerType._zod.run(n,r);return i instanceof Promise?i.then(th):th(i)}});function th(e){return e.memo||(e.value=Object.freeze(e.value)),e}const b$=A("$ZodCustom",(e,t)=>{ft.init(e,t),Ee.init(e,t),e._zod.parse=(n,r)=>n,e._zod.check=n=>{const r=n.value,i=t.fn(r);if(i instanceof Promise)return i.then(s=>nh(s,n,r,e));nh(i,n,r,e)}});function nh(e,t,n,r){if(!e){const i={code:"custom",input:n,inst:r,path:[...r._zod.def.path??[]],continue:!r._zod.def.abort};r._zod.def.params&&(i.params=r._zod.def.params),t.issues.push(ys(i))}}class k$ extends Error{constructor(){super("Cannot parse a reference cycle that closes through a transform"),this.name="ZodCyclicError"}}const Al="~memo",rh=[];function Ng(e){return e!==null&&typeof e=="object"}function Ic(e){return e.map(t=>t.path?{...t,path:t.path.slice()}:{...t})}const Eg=new WeakMap,Fi=0,_o=1,Xi=2;function No(e,t,n){const r=Eg.get(e);if(r!==void 0)return r?Xi:Fi;if(t.has(e))return Xi;t.add(e);let i=Fi;const s=u=>{if(i!==Xi&&u?._zod){const f=No(u,t);f>i&&(i=f)}},o=(u,f)=>{let d=Fi;for(const h of Reflect.ownKeys(u)){const y=Object.getOwnPropertyDescriptor(u,h);if(!y.enumerable)continue;const p=y.get?_o:y.value?._zod?No(y.value,t):Fi;p>d&&(d=p)}return d},a=u=>{u>i&&(i=u)},c=e._zod.def;switch(c.type){case"object":{const u=Zu(c);a(u?o(u):_o),s(c.catchall);break}case"array":s(c.element);break;case"tuple":for(const u of c.items)s(u);s(c.rest);break;case"record":case"map":s(c.keyType),s(c.valueType);break;case"set":s(c.valueType);break;case"union":for(const u of c.options)s(u);break;case"intersection":s(c.left),s(c.right);break;case"optional":case"nullable":case"default":case"prefault":case"catch":case"readonly":case"nonoptional":case"promise":case"success":s(c.innerType);break;case"pipe":s(c.in),s(c.out);break;case"function":s(c.input),s(c.output);break;case"lazy":{const u=c._cachedInner??void 0;a(u?No(u,t):_o);break}case"template_literal":case"string":case"number":case"int":case"boolean":case"bigint":case"symbol":case"undefined":case"null":case"void":case"never":case"any":case"unknown":case"date":case"nan":case"enum":case"literal":case"file":case"transform":case"custom":break;default:for(const u in c){const f=Object.getOwnPropertyDescriptor(c,u);if(!f||f.get)continue;const d=f.value;if(!(!d||typeof d!="object")){if(d._zod)s(d);else if(Array.isArray(d))for(const h of d)s(h)}}}return t.delete(e),x$(e,i)}function x$(e,t){return t!==_o&&Eg.set(e,t===Xi),t}function $$(e,t){let n=e.buckets.get(t);return n||(n=new WeakMap,e.buckets.set(t,n)),n}let to;const no=[],S$={alloc(e,t,n){const r=to;if(!r)return n;to=void 0;const i={value:n,issues:null};return r.set(t.value,i),no.push(i),n},guard(e){var t;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{const n=e._zod.parse,r=(i,s)=>{if(s.direction!=="backward"&&_$(s,i.value))throw new k$;return n(i,s)};e._zod.parse=r,e._zod.run===n&&(e._zod.run=r)})},attach(e){var t;let n,r=!1,i,s;(t=e._zod).deferred??(t.deferred=[]),e._zod.deferred.push(()=>{const o=e._zod.parse,a=(c,l)=>{if(n===void 0){const v=No(e,new Set);if(v===Fi)return e._zod.parse=o,e._zod.run===a&&(e._zod.run=o),o(c,l);v===Xi||r?n=!0:r=!0}const u=c.value;if(!Ng(u))return o(c,l);let f=l[Al];f||(f={buckets:new WeakMap,backEdges:void 0},l[Al]=f);let d;i===l?d=s:(d=$$(f,e),i=l,s=d);const h=d.get(u);if(h)return c.value=h.value,h.issues?h.issues.length&&c.issues.push(...Ic(h.issues)):(c.memo=!0,f.backEdges??(f.backEdges=new WeakSet),f.backEdges.add(h.value)),c;to=d;const y=no.length,p=o(c,l);to=void 0;const g=no.length>y?no.pop():void 0;return p instanceof Promise?p.then(v=>(g&&(g.issues=v.issues.length?Ic(v.issues):rh),v)):(g&&(g.issues=p.issues.length?Ic(p.issues):rh),p)};e._zod.parse=a,e._zod.run===o&&(e._zod.run=a)})}};function T$(){return S$}function _$(e,t){const n=e[Al]?.backEdges;return n!==void 0&&Ng(t)&&n.has(t)}const N$=()=>{const e={string:{unit:"characters",verb:"to have"},file:{unit:"bytes",verb:"to have"},array:{unit:"items",verb:"to have"},set:{unit:"items",verb:"to have"},map:{unit:"entries",verb:"to have"}};function t(s){return e[s]??null}const n={regex:"input",email:"email address",url:"URL",emoji:"emoji",uuid:"UUID",uuidv4:"UUIDv4",uuidv6:"UUIDv6",nanoid:"nanoid",guid:"GUID",cuid:"cuid",cuid2:"cuid2",ulid:"ULID",xid:"XID",ksuid:"KSUID",datetime:"ISO datetime",date:"ISO date",time:"ISO time",duration:"ISO duration",ipv4:"IPv4 address",ipv6:"IPv6 address",mac:"MAC address",cidrv4:"IPv4 range",cidrv6:"IPv6 range",base64:"base64-encoded string",base64url:"base64url-encoded string",json_string:"JSON string",e164:"E.164 number",currency_code:"currency code",credit_card:"credit card number",iban:"IBAN",jwt:"JWT",template_literal:"input"},r={nan:"NaN"};function i(s,o){return s==="number"&&typeof o=="number"&&!Number.isFinite(o)?String(o):r[s]??s}return s=>{switch(s.code){case"invalid_type":{const o=i(s.expected),a=Y0(s.input),c=i(a,s.input);return`Invalid input: expected ${o}, received ${c}`}case"invalid_value":return s.values.length===1?`Invalid input: expected ${sg(s.values[0])}`:`Invalid option: expected one of ${Ff(s.values,"|")}`;case"too_big":{const o=s.exact?"exactly ":s.inclusive?"<=":"<",a=t(s.origin);return a?`Too big: expected ${s.origin??"value"} to have ${o}${s.maximum.toString()} ${a.unit??"elements"}`:`Too big: expected ${s.origin??"value"} to be ${o}${s.maximum.toString()}`}case"too_small":{const o=s.exact?"exactly ":s.inclusive?">=":">",a=t(s.origin);return a?`Too small: expected ${s.origin} to have ${o}${s.minimum.toString()} ${a.unit}`:`Too small: expected ${s.origin} to be ${o}${s.minimum.toString()}`}case"invalid_format":{const o=s;return o.format==="starts_with"?`Invalid string: must start with "${o.prefix}"`:o.format==="ends_with"?`Invalid string: must end with "${o.suffix}"`:o.format==="includes"?`Invalid string: must include "${o.includes}"`:o.format==="regex"?`Invalid string: must match pattern ${o.pattern}`:`Invalid ${n[o.format]??s.format}`}case"not_multiple_of":return`Invalid number: must be a multiple of ${s.divisor}`;case"unrecognized_keys":return`Unrecognized key${s.keys.length>1?"s":""}: ${Ff(s.keys,", ")}`;case"invalid_key":return`Invalid key in ${s.origin}`;case"invalid_union":return s.options&&Array.isArray(s.options)&&s.options.length>0?`Invalid discriminator value. Expected ${s.options.map(a=>`'${a}'`).join(" | ")}`:s.inclusive===!1?"Invalid input: more than one option matched":"Invalid input";case"invalid_element":return`Invalid value in ${s.origin}`;default:return"Invalid input"}}};function E$(){return{localeError:N$()}}var ih;class A${constructor(){this._map=new WeakMap,this._idmap=new Map}add(t,...n){const r=n[0];return this._map.set(t,r),r&&typeof r=="object"&&"id"in r&&this._idmap.set(r.id,t),this}clear(){return this._map=new WeakMap,this._idmap=new Map,this}remove(t){const n=this._map.get(t);return n&&typeof n=="object"&&"id"in n&&this._idmap.delete(n.id),this._map.delete(t),this}get(t){const n=t._zod.parent;if(n){const r={...this.get(n)??{}};delete r.id;const i={...r,...this._map.get(t)};return Object.keys(i).length?i:void 0}return this._map.get(t)}has(t){return this._map.has(t)}}function O$(){return new A$}(ih=globalThis).__zod_globalRegistry??(ih.__zod_globalRegistry=O$());const Bi=globalThis.__zod_globalRegistry;function nd(e){return e.checks&&(e.checks=[...e.checks]),e}function I$(e,t){return new e(nd({type:"string",...U(t)}))}function C$(e,t){return new e({type:"string",format:"email",check:"string_format",abort:!1,...U(t)})}function M$(e,t){return new e({type:"string",format:"guid",check:"string_format",abort:!1,...U(t)})}function P$(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,...U(t)})}function j$(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v4",...U(t)})}function R$(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v6",...U(t)})}function z$(e,t){return new e({type:"string",format:"uuid",check:"string_format",abort:!1,version:"v7",...U(t)})}function D$(e,t){return new e({type:"string",format:"url",check:"string_format",abort:!1,...U(t)})}function L$(e,t){return new e({type:"string",format:"emoji",check:"string_format",abort:!1,...U(t)})}function F$(e,t){return new e({type:"string",format:"nanoid",check:"string_format",abort:!1,...U(t)})}function B$(e,t){return new e({type:"string",format:"cuid",check:"string_format",abort:!1,...U(t)})}function U$(e,t){return new e({type:"string",format:"cuid2",check:"string_format",abort:!1,...U(t)})}function K$(e,t){return new e({type:"string",format:"ulid",check:"string_format",abort:!1,...U(t)})}function V$(e,t){return new e({type:"string",format:"xid",check:"string_format",abort:!1,...U(t)})}function Z$(e,t){return new e({type:"string",format:"ksuid",check:"string_format",abort:!1,...U(t)})}function q$(e,t){return new e({type:"string",format:"ipv4",check:"string_format",abort:!1,...U(t)})}function W$(e,t){return new e({type:"string",format:"ipv6",check:"string_format",abort:!1,...U(t)})}function J$(e,t){return new e({type:"string",format:"cidrv4",check:"string_format",abort:!1,...U(t)})}function H$(e,t){return new e({type:"string",format:"cidrv6",check:"string_format",abort:!1,...U(t)})}function G$(e,t){return new e({type:"string",format:"base64",check:"string_format",abort:!1,...U(t)})}function Y$(e,t){return new e({type:"string",format:"base64url",check:"string_format",abort:!1,...U(t)})}function X$(e,t){return new e({type:"string",format:"e164",check:"string_format",abort:!1,...U(t)})}function Q$(e,t){return new e({type:"string",format:"jwt",check:"string_format",abort:!1,...U(t)})}function e1(e,t){return new e({type:"string",format:"datetime",check:"string_format",offset:!1,local:!1,precision:null,...U(t)})}function t1(e,t){return new e({type:"string",format:"date",check:"string_format",...U(t)})}function n1(e,t){return new e({type:"string",format:"time",check:"string_format",precision:null,...U(t)})}function r1(e,t){return new e({type:"string",format:"duration",check:"string_format",...U(t)})}function i1(e,t){return new e(nd({type:"number",checks:[],...U(t)}))}function s1(e,t){return new e(nd({type:"number",coerce:!0,checks:[],...U(t)}))}function o1(e,t){return new e({type:"number",check:"number_format",abort:!1,format:"safeint",...U(t)})}function a1(e,t){return new e({type:"boolean",...U(t)})}function c1(e){return new e({type:"unknown"})}function l1(e,t){return new e({type:"never",...U(t)})}function sh(e,t){return new hg({check:"less_than",...U(t),value:e,inclusive:!1})}function Cc(e,t){return new hg({check:"less_than",...U(t),value:e,inclusive:!0})}function oh(e,t){return new pg({check:"greater_than",...U(t),value:e,inclusive:!1})}function Mc(e,t){return new pg({check:"greater_than",...U(t),value:e,inclusive:!0})}function ah(e,t){return new nx({check:"multiple_of",...U(t),value:e})}function Ag(e,t){return new ix({check:"max_length",...U(t),maximum:e})}function Qo(e,t){return new sx({check:"min_length",...U(t),minimum:e})}function Og(e,t){return new ox({check:"length_equals",...U(t),length:e})}function u1(e,t){return new ax({check:"string_format",format:"regex",...U(t),pattern:e})}function d1(e){return new cx({check:"string_format",format:"lowercase",...U(e)})}function f1(e){return new lx({check:"string_format",format:"uppercase",...U(e)})}function h1(e,t){return new ux({check:"string_format",format:"includes",...U(t),includes:e})}function p1(e,t){return new dx({check:"string_format",format:"starts_with",...U(t),prefix:e})}function m1(e,t){return new fx({check:"string_format",format:"ends_with",...U(t),suffix:e})}function vi(e){return new hx({check:"overwrite",tx:e})}function g1(e){return vi(t=>t.normalize(e))}function y1(){return vi(e=>e.trim())}function v1(){return vi(e=>e.toLowerCase())}function w1(){return vi(e=>e.toUpperCase())}function b1(){return vi(e=>D0(e))}function k1(e,t,n){return new e({type:"array",element:t,...U(n)})}function x1(e,t,n){return new e({type:"custom",check:"custom",fn:t,...U(n)})}function $1(e,t){const n=S1(r=>(r.addIssue=i=>{if(typeof i=="string")r.issues.push(ys(i,r.value,n._zod.def));else{const s=i;s.fatal&&(s.continue=!1),s.code??(s.code="custom"),"input"in s||(s.input=r.value),s.inst??(s.inst=n),s.continue??(s.continue=!n._zod.def.abort),r.issues.push(ys(s))}},e(r.value,r)),t);return n}function S1(e,t){const n=new ft({check:"custom",...U(t)});return n._zod.check=e,n}function Qi(e,...t){for(const n of t)for(const r of Reflect.ownKeys(n))Object.prototype.propertyIsEnumerable.call(n,r)&&vn(e,r,n[r]);return e}function Ig(e){let t=e?.target??"draft-2020-12";return t==="draft-4"&&(t="draft-04"),t==="draft-7"&&(t="draft-07"),{processors:e.processors??{},metadataRegistry:e?.metadata??Bi,target:t,unrepresentable:e?.unrepresentable??"throw",override:e?.override??(()=>{}),io:e?.io??"output",counter:0,seen:new Map,sharedDefsExtractedFor:void 0,sharedEmitDoneFor:void 0,cycles:e?.cycles??"ref",reused:e?.reused??"inline",intersections:[],deferred:[],external:e?.external??void 0}}function Kn(e,t,n,r,i){const s=typeof t.unrepresentable=="function"?t.unrepresentable({zodSchema:e,path:r.path,message:i}):t.unrepresentable;if(s==="any")return!1;if(s===void 0||s==="throw")throw new Error(i);return Object.assign(n,s),!0}function Re(e,t,n={path:[],schemaPath:[]}){var r;const i=e._zod.def,s=t.seen.get(e);if(s)return s.count++,n.schemaPath.includes(e)&&(s.cycle=n.path),s.schema;const o={schema:{},count:1,cycle:void 0,path:n.path};t.seen.set(e,o),t.sharedDefsExtractedFor=void 0,t.sharedEmitDoneFor=void 0;const a=e._zod.toJSONSchema?.();if(a)o.schema=a;else{const u={...n,schemaPath:[...n.schemaPath,e],path:n.path};if(e._zod.processJSONSchema)e._zod.processJSONSchema(t,o.schema,u);else{const d=o.schema,h=t.processors[i.type];if(!h)throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);h(e,t,d,u)}const f=e._zod.parent;f&&(o.ref||(o.ref=f),Re(f,t,u),t.seen.get(f).isParent=!0)}const c=t.metadataRegistry.get(e);return c&&Qi(o.schema,c),t.io==="input"&&Qe(e)&&(delete o.schema.examples,delete o.schema.default),t.io==="input"&&"_prefault"in o.schema&&((r=o.schema).default??(r.default=o.schema._prefault)),delete o.schema._prefault,t.seen.get(e).schema}function ch(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}function Cg(e,t){const n=e.seen.get(t);if(!n)throw new Error("Unprocessed schema. This is a bug in Zod.");if(e.external&&e.sharedDefsExtractedFor===e.external)return;const r=new Map;for(const o of e.seen.entries()){const a=e.metadataRegistry.get(o[0])?.id;if(a){const c=r.get(a);if(c&&c!==o[0])throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);r.set(a,o[0])}}const i=o=>{const a=e.target==="draft-2020-12"?"$defs":"definitions";if(e.external){const f=e.external.registry.get(o[0])?.id,d=e.external.uri??(y=>y);if(f)return{ref:d(f)};const h=o[1].defId??o[1].schema.id??`schema${e.counter++}`;return o[1].defId=h,{defId:h,ref:`${d("__shared")}#/${a}/${ch(h)}`}}const c="#",l=`${c}/${a}/`;if(o[1]===n&&!o[1].schema.id)return{ref:c};const u=o[1].schema.id??`__schema${e.counter++}`;return{defId:u,ref:l+ch(u)}},s=o=>{if(o[1].schema.$ref)return;const a=o[1],{ref:c,defId:l}=i(o);a.def={...a.schema},l&&(a.defId=l);const u=a.schema;for(const f in u)delete u[f];u.$ref=c};if(e.cycles==="throw")for(const o of e.seen.entries()){const a=o[1];if(a.cycle)throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`)}for(const o of e.seen.entries()){const a=o[1];if(t===o[0]){s(o);continue}if(e.external){const l=e.external.registry.get(o[0])?.id;if(t!==o[0]&&l){s(o);continue}}if(e.metadataRegistry.get(o[0])?.id){s(o);continue}if(a.cycle){s(o);continue}a.count>1&&e.reused==="ref"&&s(o)}e.external&&(e.sharedDefsExtractedFor=e.external)}function Mg(e){const t=e.anyOf;if(!Array.isArray(t)||t.length===0||e.type!==void 0)return;const n=[];for(const r of t){if(!r||typeof r!="object")return;Mg(r);const i=Object.keys(r);if(i.length!==1||i[0]!=="type")return;const s=r.type;for(const o of Array.isArray(s)?s:[s]){if(typeof o!="string")return;n.includes(o)||n.push(o)}}delete e.anyOf,e.type=n.length===1?n[0]:n}const Pg=new Set(["type","properties","required","additionalProperties"]),lh=["oneOf","anyOf"];function uh(e){const t=e.additionalProperties;return t===void 0||t===!1||typeof t!="object"||t===null?null:Object.keys(t).length?t:null}function Ol(e){const t=[];for(const s of e){if(typeof s!="object"||s.type!=="object")return null;for(const o in s)if(!Pg.has(o))return null;t.push(s)}const n={},r=new Set;for(const s of t){for(const o in s.properties){if(Object.prototype.hasOwnProperty.call(n,o))continue;const a=[];for(const l of t){const u=l.properties?.[o]??uh(l);u!=null&&(a.some(f=>JSON.stringify(f)===JSON.stringify(u))||a.push(u))}const c=a.length===1?a[0]:Ol(a)??{allOf:a};vn(n,o,c)}for(const o of s.required??[])r.add(o)}const i={type:"object",properties:n};if(r.size&&(i.required=[...r]),t.every(s=>s.additionalProperties===!1))i.additionalProperties=!1;else{const s=[];for(const o of t){const a=uh(o);a&&!s.some(c=>JSON.stringify(c)===JSON.stringify(a))&&s.push(a)}s.length===1?i.additionalProperties=s[0]:s.length>1&&(i.additionalProperties={allOf:s})}return i}function T1(e){const t=e.allOf;if(!Array.isArray(t)||t.length<2)return;for(const i of Pg)if(i in e)return;const n=t.filter(i=>lh.some(s=>Array.isArray(i[s])));let r=null;if(!n.length)r=Ol(t);else{const i=n[0],s=lh.find(c=>Array.isArray(i[c]));if(Object.keys(i).length!==1)return;const o=t.filter(c=>c!==i),a=i[s].map(c=>Ol([...o,c]));if(a.some(c=>!c))return;r={[s]:a}}r&&(delete e.allOf,Qi(e,r))}function jg(e,t){const n=e.seen.get(t);if(!n)throw new Error("Unprocessed schema. This is a bug in Zod.");const r=a=>{const c=e.seen.get(a);if(c.ref===null)return;const l=c.def??c.schema,u={...l},f=c.ref;if(c.ref=null,f){r(f);const h=e.seen.get(f),y=h.schema;if(y.$ref&&(e.target==="draft-07"||e.target==="draft-04"||e.target==="openapi-3.0")?(l.allOf=l.allOf??[],l.allOf.push(y)):Qi(l,y),Qi(l,u),a._zod.parent===f)for(const g in l)g==="$ref"||g==="allOf"||g in u||delete l[g];if(y.$ref&&h.def)for(const g in l)g==="$ref"||g==="allOf"||g in h.def&&JSON.stringify(l[g])===JSON.stringify(h.def[g])&&delete l[g]}const d=a._zod.parent;if(d&&d!==f){r(d);const h=e.seen.get(d);if(h?.schema.$ref&&(l.$ref=h.schema.$ref,h.def))for(const y in l)y==="$ref"||y==="allOf"||y in h.def&&JSON.stringify(l[y])===JSON.stringify(h.def[y])&&delete l[y]}e.override({zodSchema:a,jsonSchema:l,path:c.path??[]})};if(!e.external||e.sharedEmitDoneFor!==e.external){for(const a of[...e.seen.entries()].reverse())r(a[0]);if(e.target!=="openapi-3.0")for(const a of e.seen.entries())Mg(a[1].def??a[1].schema);for(const a of e.deferred)a();if(e.intersections.length){const a=new Map;for(const c of e.seen.values())for(const l of[c.schema,c.def]){const u=l?.allOf;if(!Array.isArray(u))continue;const f=a.get(u);f?f.push(l):a.set(u,[l])}for(const c of e.intersections)for(const l of a.get(c)??[])T1(l)}}const i={};if(e.target==="draft-2020-12"?i.$schema="https://json-schema.org/draft/2020-12/schema":e.target==="draft-07"?i.$schema="http://json-schema.org/draft-07/schema#":e.target==="draft-04"?i.$schema="http://json-schema.org/draft-04/schema#":e.target,e.external?.uri){const a=e.external.registry.get(t)?.id;if(!a)throw new Error("Schema is missing an `id` property");i.$id=e.external.uri(a)}Qi(i,n.defId?n.schema:n.def??n.schema);const s=e.metadataRegistry.get(t)?.id;s!==void 0&&i.id===s&&delete i.id;const o=e.external?.defs??{};if(!e.external||e.sharedEmitDoneFor!==e.external)for(const a of e.seen.entries()){const c=a[1];c.def&&c.defId&&(c.def.id===c.defId&&delete c.def.id,vn(o,c.defId,c.def))}e.external&&(e.sharedEmitDoneFor=e.external),e.external||Object.keys(o).length>0&&(e.target==="draft-2020-12"?i.$defs=o:i.definitions=o);try{const a=JSON.parse(JSON.stringify(i));return Object.defineProperty(a,"~standard",{value:{...t["~standard"],jsonSchema:{input:ea(t,"input",e.processors),output:ea(t,"output",e.processors)}},enumerable:!1,writable:!1}),a}catch{throw new Error("Error converting schema to JSON.")}}function Qe(e,t){const n=t??{seen:new Set};if(n.seen.has(e))return!1;n.seen.add(e);const r=e._zod.def;if(r.type==="transform")return!0;if(r.type==="array")return Qe(r.element,n);if(r.type==="set")return Qe(r.valueType,n);if(r.type==="lazy")return Qe(r.getter(),n);if(r.type==="promise"||r.type==="optional"||r.type==="nonoptional"||r.type==="nullable"||r.type==="readonly"||r.type==="default"||r.type==="prefault"||r.type==="catch")return Qe(r.innerType,n);if(r.type==="intersection")return Qe(r.left,n)||Qe(r.right,n);if(r.type==="record"||r.type==="map")return Qe(r.keyType,n)||Qe(r.valueType,n);if(r.type==="pipe")return e._zod.traits.has("$ZodCodec")?!0:Qe(r.in,n)||Qe(r.out,n);if(r.type==="object"){for(const i in r.shape)if(Qe(r.shape[i],n))return!0;return!1}if(r.type==="union"){for(const i of r.options)if(Qe(i,n))return!0;return!1}if(r.type==="tuple"){for(const i of r.items)if(Qe(i,n))return!0;return!!(r.rest&&Qe(r.rest,n))}return!1}const _1=(e,t={})=>n=>{const r=Ig({...n,processors:t});return Re(e,r),Cg(r,e),jg(r,e)},ea=(e,t,n={})=>r=>{const{libraryOptions:i,target:s}=r??{},o=Ig({...i??{},target:s,io:t,processors:n});return Re(e,o),Cg(o,e),jg(o,e)},ei=(e,t,n)=>{(e[t]===void 0||n>e[t])&&(e[t]=n)},ti=(e,t,n)=>{(e[t]===void 0||n<e[t])&&(e[t]=n)},dh=(e,t)=>{ei(e,"minimum",t),ti(e,"maximum",t)},Rg=(e,t)=>{e.multipleOf??(e.multipleOf=[]),e.multipleOf.includes(t)||e.multipleOf.push(t)},zg=(e,t)=>{e.patterns??(e.patterns=new Set),e.patterns.add(t)},Dg=(e,t)=>{e.mime=e.mime?e.mime.filter(n=>t.includes(n)):[...t]},Lg=(e,t)=>{e.format=t,t.includes("int")&&(e.isInt=!0)},fh=(e,t)=>ei(e,"minimum",t.minimum),hh=(e,t)=>ti(e,"maximum",t.maximum),ph=e=>(t,n)=>{Lg(t,n.format);const[r,i]=e[n.format];ei(t,"minimum",r),ti(t,"maximum",i)},N1={greater_than:(e,t)=>ei(e,t.inclusive?"minimum":"exclusiveMinimum",t.value),less_than:(e,t)=>ti(e,t.inclusive?"maximum":"exclusiveMaximum",t.value),multiple_of:(e,t)=>Rg(e,t.value),number_format:ph(og),bigint_format:ph(U0),min_length:fh,max_length:hh,length_equals:(e,t)=>dh(e,t.length),min_size:fh,max_size:hh,size_equals:(e,t)=>dh(e,t.size),string_format:(e,t)=>{Lg(e,t.format),t.pattern&&zg(e,t.pattern),(t.format==="base64"||t.format==="base64url")&&(e.contentEncoding=t.format),(t.local||t.precision===-1)&&(e.laxFormat=!0)},mime_type:(e,t)=>Dg(e,t.mime)};function jt(e){const t={},n=e._zod.def,r=e._zod.traits.has("$ZodCheck")?[e,...n.checks??[]]:n.checks??[];for(const s of r)N1[s._zod.def.check]?.(t,s._zod.def);const i=e._zod.bag;i.minimum!==void 0&&ei(t,"minimum",i.minimum),i.exclusiveMinimum!==void 0&&ei(t,"exclusiveMinimum",i.exclusiveMinimum),i.maximum!==void 0&&ti(t,"maximum",i.maximum),i.exclusiveMaximum!==void 0&&ti(t,"exclusiveMaximum",i.exclusiveMaximum),i.multipleOf!==void 0&&Rg(t,i.multipleOf),i.format!==void 0&&(t.format??(t.format=i.format),i.format.includes("int")&&(t.isInt=!0)),i.mime&&Dg(t,i.mime);for(const s of i.patterns??[])zg(t,s);return t}const E1={guid:"uuid",url:"uri",datetime:"date-time",json_string:"json-string",regex:""},A1=new Map([[kg,Kk],[td,Vk]]),Fg=e=>A1.get(e)??e,O1=(e,t,n,r)=>{const i=n;i.type="string";const{minimum:s,maximum:o,format:a,patterns:c,contentEncoding:l,laxFormat:u}=jt(e);if(typeof s=="number"&&(i.minLength=s),typeof o=="number"&&(i.maxLength=o),a&&(i.format=E1[a]??a,i.format===""&&delete i.format,(a==="time"||u)&&delete i.format),l&&(i.contentEncoding=l),c&&c.size>0){const f=[...c].map(Fg);f.length===1?i.pattern=f[0].source:f.length>1&&(i.allOf=[...f.map(d=>({...t.target==="draft-07"||t.target==="draft-04"||t.target==="openapi-3.0"?{type:"string"}:{},pattern:d.source}))])}},I1=(e,t,n,r)=>{const i=n,{minimum:s,maximum:o,multipleOf:a,exclusiveMaximum:c,exclusiveMinimum:l,isInt:u}=jt(e);i.type=u?"integer":"number";const f=typeof l=="number"&&l>=(s??Number.NEGATIVE_INFINITY),d=typeof c=="number"&&c<=(o??Number.POSITIVE_INFINITY),h=t.target==="draft-04"||t.target==="openapi-3.0";if(f?h?(i.minimum=l,i.exclusiveMinimum=!0):i.exclusiveMinimum=l:typeof s=="number"&&(i.minimum=s),d?h?(i.maximum=c,i.exclusiveMaximum=!0):i.exclusiveMaximum=c:typeof o=="number"&&(i.maximum=o),a){const y=new Set;for(const v of a)Number.isFinite(v)&&v!==0?y.add(Math.abs(v)):Kn(e,t,i,r,`A multipleOf divisor of ${v} cannot be represented in JSON Schema`);const[p,...g]=y;p!==void 0&&(i.multipleOf=p),g.length&&(i.allOf=[...i.allOf??[],...g.map(v=>({multipleOf:v}))])}},C1=(e,t,n,r)=>{n.type="boolean"},M1=(e,t,n,r)=>{n.not={}},P1=(e,t,n,r)=>{},j1=(e,t,n,r)=>{const i=e._zod.def,s=Sl(i.entries);if(s.length===0){n.not={};return}s.every(o=>typeof o=="number")&&(n.type="number"),s.every(o=>typeof o=="string")&&(n.type="string"),n.enum=s},R1=(e,t,n,r)=>{const i=e._zod.def;if(i.values.length===0){n.not={};return}const s=[];for(const o of i.values)if(o===void 0){if(Kn(e,t,n,r,"Literal `undefined` cannot be represented in JSON Schema"))return}else if(typeof o=="bigint"){if(Kn(e,t,n,r,"BigInt literals cannot be represented in JSON Schema"))return;s.push(Number(o))}else s.push(o);if(s.length!==0)if(s.length===1){const o=s[0];n.type=o===null?"null":typeof o,t.target==="draft-04"||t.target==="openapi-3.0"?n.enum=[o]:n.const=o}else s.every(o=>typeof o=="number")&&(n.type="number"),s.every(o=>typeof o=="string")&&(n.type="string"),s.every(o=>typeof o=="boolean")&&(n.type="boolean"),s.every(o=>o===null)&&(n.type="null"),n.enum=s},z1=(e,t,n,r)=>{Kn(e,t,n,r,"Custom types cannot be represented in JSON Schema")},D1=(e,t,n,r)=>{Kn(e,t,n,r,"Transforms cannot be represented in JSON Schema")},L1=(e,t,n,r)=>{const i=n,s=e._zod.def,{minimum:o,maximum:a}=jt(e);typeof o=="number"&&(i.minItems=o),typeof a=="number"&&(i.maxItems=a),i.type="array",i.items=Re(s.element,t,{...r,path:[...r.path,"items"]})};function ta(e){const t=e._zod.def;return t.type==="pipe"&&t.in._zod.traits.has("$ZodTransform")?ta(t.out):t.type==="catch"?ta(t.innerType):e._zod.optin}const F1=(e,t,n,r)=>{const i=n,s=e._zod.def,o=s.shape;if(Object.getOwnPropertySymbols(o).length&&Kn(e,t,i,r,"Symbol keys cannot be represented in JSON Schema"))return;i.type="object",i.properties={};for(const l in o)vn(i.properties,l,Re(o[l],t,{...r,path:[...r.path,"properties",l]}));const c=[];for(const l of Object.keys(o)){const u=s.shape[l];(t.io==="input"?ta(u)===void 0:u._zod.optout===void 0)&&c.push(l)}c.length>0&&(i.required=c),s.catchall?._zod.def.type==="never"?i.additionalProperties=!1:s.catchall?s.catchall&&(i.additionalProperties=Re(s.catchall,t,{...r,path:[...r.path,"additionalProperties"]})):t.io==="output"&&(i.additionalProperties=!1)},B1=(e,t,n,r)=>{const i=e._zod.def,s=i.inclusive===!1,o=i.options.map((a,c)=>Re(a,t,{...r,path:[...r.path,s?"oneOf":"anyOf",c]}));s?n.oneOf=o:n.anyOf=o},U1=(e,t,n,r)=>{const i=e._zod.def,s=Re(i.left,t,{...r,path:[...r.path,"allOf",0]}),o=Re(i.right,t,{...r,path:[...r.path,"allOf",1]}),a=l=>"allOf"in l&&Object.keys(l).length===1,c=[...a(s)?s.allOf:[s],...a(o)?o.allOf:[o]];n.allOf=c,t.intersections.push(c)};function Il(e,t,n){if(t.$ref){if(n.has(t))return t;n.add(t);const y=e.get(t)?.def;if(!y)return t;const p=Il(e,y,n);return p===y?t:p}for(const y of["anyOf","oneOf"]){const p=t[y];if(!Array.isArray(p))continue;const g=p.map(v=>Il(e,v,n));g.some((v,w)=>v!==p[w])&&(t={...t,[y]:g})}const r=Array.isArray(t.type)?t.type:[t.type],i=!r.includes("string")&&r.some(y=>y==="number"||y==="integer"),s=t.enum??(t.const!==void 0?[t.const]:void 0);if(!i&&!s?.some(y=>typeof y=="number"))return t;const{minimum:o,maximum:a,exclusiveMinimum:c,exclusiveMaximum:l,multipleOf:u,format:f,id:d,...h}=t;return h.enum?h.enum=h.enum.map(y=>typeof y=="number"?String(y):y):typeof h.const=="number"&&(h.const=String(h.const)),i&&(h.type="string",s||(h.pattern=(r.includes("number")?Xu:Xk).source)),h}const Cl=new WeakMap;function K1(e){const t=new Map;for(const r of e.seen.values())r.def&&!t.has(r.schema)&&t.set(r.schema,r);const n=new Map;for(const r of Cl.get(e)??[]){const i=e.seen.get(r),s=(i?.def??i?.schema)?.propertyNames;if(!s||s===!0||n.has(s))continue;const o=Il(t,s,new Set);o!==s&&n.set(s,o)}if(n.size)for(const r of e.seen.values())for(const i of[r.schema,r.def]){const s=i&&n.get(i.propertyNames);s&&(i.propertyNames=s)}}const V1=(e,t,n,r)=>{const i=n,s=e._zod.def;i.type="object";const o=s.keyType,a=jt(o).patterns;if(s.mode==="loose"&&a&&a.size>0){const u=Re(s.valueType,t,{...r,path:[...r.path,"patternProperties","*"]});i.patternProperties={};for(const f of a)vn(i.patternProperties,Fg(f).source,u)}else{if(t.target==="draft-07"||t.target==="draft-2020-12"){i.propertyNames=Re(s.keyType,t,{...r,path:[...r.path,"propertyNames"]});let u=Cl.get(t);u||(u=[],Cl.set(t,u),t.deferred.push(()=>K1(t))),u.push(e)}i.additionalProperties=Re(s.valueType,t,{...r,path:[...r.path,"additionalProperties"]})}const c=o._zod.values,l=t.io==="input"&&ta(s.valueType)!==void 0;if(c&&!s.partial&&!l){const u=[...c].filter(f=>typeof f=="string"||typeof f=="number");u.length>0&&(i.required=u.map(String))}},Z1=(e,t,n,r)=>{const i=e._zod.def,s=Re(i.innerType,t,r),o=t.seen.get(e);t.target==="openapi-3.0"?(o.ref=i.innerType,n.nullable=!0):n.anyOf=[s,{type:"null"}]},q1=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);s.ref=i.innerType},rd=Symbol();function Bg(e,t,n,r,i){let s=!1;const o=JSON.stringify(e,(a,c)=>typeof c!="bigint"?c:(s=!0,null));return s?(Kn(t,n,r,i,"BigInt defaults cannot be represented in JSON Schema"),rd):JSON.parse(o)}const W1=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);s.ref=i.innerType;const o=Bg(i.defaultValue,e,t,n,r);o!==rd&&(n.default=o)},J1=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);if(s.ref=i.innerType,t.io!=="input")return;const o=Bg(i.defaultValue,e,t,n,r);o!==rd&&(n._prefault=o)},H1=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);s.ref=i.innerType;let o;try{o=i.catchValue(void 0)}catch{Kn(e,t,n,r,"Dynamic catch values are not supported in JSON Schema");return}n.default=o},G1=(e,t,n,r)=>{const i=e._zod.def,s=i.in._zod.traits.has("$ZodTransform"),o=t.io==="input"?s?i.out:i.in:i.out;Re(o,t,r);const a=t.seen.get(e);a.ref=o},Y1=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);s.ref=i.innerType,n.readOnly=!0},Ug=(e,t,n,r)=>{const i=e._zod.def;Re(i.innerType,t,r);const s=t.seen.get(e);s.ref=i.innerType},mh=new WeakSet([Object.prototype,Error.prototype]);function ro(e,t,n){Object.defineProperty(e,t,{configurable:!0,enumerable:!1,get(){const r=n(this);return Object.defineProperty(this,t,{value:r,configurable:!0,writable:!0}),r},set(r){Object.defineProperty(this,t,{value:r,configurable:!0,writable:!0})}})}const X1=(e,t)=>{uk.init(e,t),e.name="ZodError";const n=Object.getPrototypeOf(e);mh.has(n)||(mh.add(n),ro(n,"format",r=>i=>hk(r,i)),ro(n,"flatten",r=>i=>fk(r,i)),ro(n,"addIssue",r=>i=>{r.issues.push(i),r.message=JSON.stringify(r.issues,Tl,2)}),ro(n,"addIssues",r=>i=>{r.issues.push(...i),r.message=JSON.stringify(r.issues,Tl,2)}),Object.defineProperty(n,"isEmpty",{configurable:!0,enumerable:!1,get(){return this.issues.length===0}}))},Ot=A("ZodError",X1,void 0,{Parent:Error}),Q1=Ju(Ot),eS=Hu(Ot),tS=Gu(Ot),nS=Yu(Ot),rS=wk(Ot),iS=bk(Ot),sS=kk(Ot),oS=xk(Ot),aS=$k(Ot),cS=Sk(Ot),lS=Tk(Ot),uS=_k(Ot);function dS(){zt.localeError||Dt(E$())}function Ka(){zt.memoizer||Dt({memoizer:T$()})}const Ae=A("ZodType",(e,t)=>(dS(),Ee.init(e,t),e.def=t,e.type=t.type,e),{check(...e){const t=this.def;return this.clone(ht(t,{checks:[...t.checks??[],...e.map(n=>typeof n=="function"?{_zod:{check:n,def:{check:"custom"},onattach:[]}}:n)]}),{parent:!0})},with(...e){return this.check(...e)},clone(e,t){return Wn(this,e,t)},brand(){return this},register(e,t){return e.add(this,t),this},refine(e,t){return this.check(sT(e,t))},superRefine(e,t){return this.check(oT(e,t))},overwrite(e){return this.check(vi(e))},optional(){return vh(this)},exactOptional(){return qS(this)},nullable(){return wh(this)},nullish(){return vh(wh(this))},nonoptional(e){return XS(this,e)},array(){return ce(this)},or(e){return Jn([this,e])},and(e){return US(this,e)},transform(e){return bh(this,ZS(e))},default(e){return HS(this,e)},prefault(e){return YS(this,e)},catch(e){return eT(this,e)},pipe(e){return bh(this,e)},readonly(){return rT(this)},describe(e){const t=this.clone();return Bi.add(t,{description:e}),t},meta(...e){if(e.length===0)return Bi.get(this);const t=this.clone();return Bi.add(t,e[0]),t},isOptional(){return this.safeParse(void 0).success},isNullable(){return this.safeParse(null).success},apply(e,...t){return t.length===0?e(this):e(this,...t)},get"~standard"(){return cg(this,"~standard",{...gg(this),jsonSchema:{input:ea(this,"input"),output:ea(this,"output")}})},set"~standard"(e){Un(this,"~standard",e)},parse:function e(t,n){return Q1(this,t,n,{callee:e})},parseAsync:async function e(t,n){return await eS(this,t,n,{callee:e})},safeParse(e,t){return tS(this,e,t)},async safeParseAsync(e,t){return nS(this,e,t)},get spa(){return this?.safeParseAsync},set spa(e){Un(this,"spa",e)},validate(e,t){return gk(this,e,t)},validateAsync(e,t){return vk(this,e,t)},encode:function e(t,n){return rS(this,t,n,{callee:e})},decode:function e(t,n){return iS(this,t,n,{callee:e})},encodeAsync:async function e(t,n){return await sS(this,t,n,{callee:e})},decodeAsync:async function e(t,n){return await oS(this,t,n,{callee:e})},safeEncode(e,t){return aS(this,e,t)},safeDecode(e,t){return cS(this,e,t)},async safeEncodeAsync(e,t){return lS(this,e,t)},async safeDecodeAsync(e,t){return uS(this,e,t)},toJSONSchema(e){return _1(this,{})(e)},get description(){return Bi.get(this)?.description},get _def(){return this._zod.def}}),Kg=A("_ZodString",(e,t)=>{ed.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>O1(e,n,r)},lg({format:e=>jt(e).format??null,minLength:e=>jt(e).minimum??null,maxLength:e=>jt(e).maximum??null},{regex(...e){return this.check(u1(...e))},includes(...e){return this.check(h1(...e))},startsWith(...e){return this.check(p1(...e))},endsWith(...e){return this.check(m1(...e))},min(...e){return this.check(Qo(...e))},max(...e){return this.check(Ag(...e))},length(...e){return this.check(Og(...e))},nonempty(...e){return this.check(Qo(1,...e))},lowercase(e){return this.check(d1(e))},uppercase(e){return this.check(f1(e))},trim(){return this.check(y1())},normalize(...e){return this.check(g1(...e))},toLowerCase(){return this.check(v1())},toUpperCase(){return this.check(w1())},slugify(){return this.check(b1())}})),fS=A("ZodString",(e,t)=>{ed.init(e,t),Kg.init(e,t)},{email(e){return this.check(C$(yS,e))},url(e){return this.check(D$(wS,e))},jwt(e){return this.check(Q$(PS,e))},emoji(e){return this.check(L$(bS,e))},guid(e){return this.check(M$(vS,e))},uuid(e){return this.check(P$(io,e))},uuidv4(e){return this.check(j$(io,e))},uuidv6(e){return this.check(R$(io,e))},uuidv7(e){return this.check(z$(io,e))},nanoid(e){return this.check(F$(kS,e))},cuid(e){return this.check(B$(xS,e))},cuid2(e){return this.check(U$($S,e))},ulid(e){return this.check(K$(SS,e))},base64(e){return this.check(G$(IS,e))},base64url(e){return this.check(Y$(CS,e))},xid(e){return this.check(V$(TS,e))},ksuid(e){return this.check(Z$(_S,e))},ipv4(e){return this.check(q$(NS,e))},ipv6(e){return this.check(W$(ES,e))},cidrv4(e){return this.check(J$(AS,e))},cidrv6(e){return this.check(H$(OS,e))},e164(e){return this.check(X$(MS,e))},datetime(e){return this.check(e1(hS,e))},date(e){return this.check(t1(pS,e))},time(e){return this.check(n1(mS,e))},duration(e){return this.check(r1(gS,e))}});function $(e){return I$(fS,e)}const Oe=A("ZodStringFormat",(e,t)=>{$e.init(e,t),Kg.init(e,t)}),hS=A("ZodISODateTime",(e,t)=>{Mx.init(e,t),Oe.init(e,t)}),pS=A("ZodISODate",(e,t)=>{Px.init(e,t),Oe.init(e,t)}),mS=A("ZodISOTime",(e,t)=>{jx.init(e,t),Oe.init(e,t)}),gS=A("ZodISODuration",(e,t)=>{Rx.init(e,t),Oe.init(e,t)}),yS=A("ZodEmail",(e,t)=>{wx.init(e,t),Oe.init(e,t)}),vS=A("ZodGUID",(e,t)=>{yx.init(e,t),Oe.init(e,t)}),io=A("ZodUUID",(e,t)=>{vx.init(e,t),Oe.init(e,t)}),wS=A("ZodURL",(e,t)=>{Tx.init(e,t),Oe.init(e,t)}),bS=A("ZodEmoji",(e,t)=>{_x.init(e,t),Oe.init(e,t)}),kS=A("ZodNanoID",(e,t)=>{Nx.init(e,t),Oe.init(e,t)}),xS=A("ZodCUID",(e,t)=>{Ex.init(e,t),Oe.init(e,t)}),$S=A("ZodCUID2",(e,t)=>{Ax.init(e,t),Oe.init(e,t)}),SS=A("ZodULID",(e,t)=>{Ox.init(e,t),Oe.init(e,t)}),TS=A("ZodXID",(e,t)=>{Ix.init(e,t),Oe.init(e,t)}),_S=A("ZodKSUID",(e,t)=>{Cx.init(e,t),Oe.init(e,t)}),NS=A("ZodIPv4",(e,t)=>{zx.init(e,t),Oe.init(e,t)}),ES=A("ZodIPv6",(e,t)=>{Lx.init(e,t),Oe.init(e,t)}),AS=A("ZodCIDRv4",(e,t)=>{Fx.init(e,t),Oe.init(e,t)}),OS=A("ZodCIDRv6",(e,t)=>{Ux.init(e,t),Oe.init(e,t)}),IS=A("ZodBase64",(e,t)=>{Kx.init(e,t),Oe.init(e,t)}),CS=A("ZodBase64URL",(e,t)=>{Zx.init(e,t),Oe.init(e,t)}),MS=A("ZodE164",(e,t)=>{qx.init(e,t),Oe.init(e,t)}),PS=A("ZodJWT",(e,t)=>{Jx.init(e,t),Oe.init(e,t)}),id=A("ZodNumber",(e,t)=>{xg.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>I1(e,n,r,i),e.isFinite=!0},lg({minValue:e=>{const{minimum:t,exclusiveMinimum:n}=jt(e);return Math.max(t??Number.NEGATIVE_INFINITY,n??Number.NEGATIVE_INFINITY)},maxValue:e=>{const{maximum:t,exclusiveMaximum:n}=jt(e);return Math.min(t??Number.POSITIVE_INFINITY,n??Number.POSITIVE_INFINITY)},isInt:e=>{const{isInt:t,multipleOf:n}=jt(e);return!!t||!!n?.some(Number.isSafeInteger)},format:e=>jt(e).format??null},{gt(e,t){return this.check(oh(e,t))},gte(e,t){return this.check(Mc(e,t))},min(e,t){return this.check(Mc(e,t))},lt(e,t){return this.check(sh(e,t))},lte(e,t){return this.check(Cc(e,t))},max(e,t){return this.check(Cc(e,t))},int(e){return this.check(gh(e))},safe(e){return this.check(gh(e))},positive(e){return this.check(oh(0,e))},nonnegative(e){return this.check(Mc(0,e))},negative(e){return this.check(sh(0,e))},nonpositive(e){return this.check(Cc(0,e))},multipleOf(e,t){return this.check(ah(e,t))},step(e,t){return this.check(ah(e,t))},finite(){return this}}));function J(e){return i1(id,e)}const jS=A("ZodNumberFormat",(e,t)=>{Hx.init(e,t),id.init(e,t)});function gh(e){return o1(jS,e)}const RS=A("ZodBoolean",(e,t)=>{Gx.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>C1(e,n,r)});function Xt(e){return a1(RS,e)}const zS=A("ZodUnknown",(e,t)=>{Yx.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>P1()});function mt(){return c1(zS)}const DS=A("ZodNever",(e,t)=>{Xx.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>M1(e,n,r)});function Vg(e){return l1(DS,e)}const LS=A("ZodArray",(e,t)=>{Ka(),t$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>L1(e,n,r,i),e.element=t.element},{min(e,t){return this.check(Qo(e,t))},nonempty(e){return this.check(Qo(1,e))},max(e,t){return this.check(Ag(e,t))},length(e,t){return this.check(Og(e,t))},unwrap(){return this.element}});function ce(e,t){return k1(LS,e,t)}const Zg=A("ZodObject",(e,t)=>{Ka(),i$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>F1(e,n,r,i),nk(e,"shape",n=>n._zod.def.shape,!1)},{keyof(){return Ve(Object.keys(this._zod.def.shape))},catchall(e){return this.clone(ht(this._zod.def,{catchall:e}))},passthrough(){return this.clone(ht(this._zod.def,{catchall:mt()}))},loose(){return this.clone(ht(this._zod.def,{catchall:mt()}))},strict(){return this.clone(ht(this._zod.def,{catchall:Vg()}))},strip(){return this.clone(ht(this._zod.def,{catchall:void 0}))},extend(e){return Z0(this,e)},safeExtend(e){return q0(this,e)},merge(e){return W0(this,e)},pick(e){return K0(this,e)},omit(e){return V0(this,e)},partial(...e){return Bf(Wg,this,e[0])},exactPartial(...e){return Bf(Jg,this,e[0],"exactPartial")},required(...e){return J0(Hg,this,e[0])}});function We(e,t){const n={type:"object",shape:e??{},...U(t)};return new Zg(n)}function z(e,t){return new Zg({type:"object",shape:e,catchall:Vg(),...U(t)})}const qg=A("ZodUnion",(e,t)=>{Tg.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>B1(e,n,r,i),e.options=t.options});function Jn(e,t){return new qg({type:"union",options:e,...U(t)})}const FS=A("ZodDiscriminatedUnion",(e,t)=>{qg.init(e,t),o$.init(e,t)});function sd(e,t,n){return new FS({type:"union",options:t,discriminator:e,...U(n)})}const BS=A("ZodIntersection",(e,t)=>{a$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>U1(e,n,r,i)});function US(e,t){return new BS({type:"intersection",left:e,right:t})}const yh=A("ZodRecord",(e,t)=>{Ka(),c$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>V1(e,n,r,i),e.keyType=t.keyType,e.valueType=t.valueType});function ye(e,t,n){return!t||!t._zod?new yh({type:"record",keyType:$(),valueType:e,...U(t)}):new yh({type:"record",keyType:e,valueType:t,...U(n)})}const Ml=A("ZodEnum",(e,t)=>{l$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(r,i,s)=>j1(e,r,i),e.enum=t.entries,e.options=[...e._zod.values];const n=new Set(Object.keys(t.entries));e.extract=(r,i)=>{const s={};for(const o of r)if(n.has(o))s[o]=t.entries[o];else throw new Error(`Key ${o} not found in enum`);return new Ml({...t,checks:[],...U(i),entries:s})},e.exclude=(r,i)=>{const s={...t.entries};for(const o of r)if(n.has(o))delete s[o];else throw new Error(`Key ${o} not found in enum`);return new Ml({...t,checks:[],...U(i),entries:s})}});function Ve(e,t){const n=Array.isArray(e)?Object.fromEntries(e.map(r=>[r,r])):e;return new Ml({type:"enum",entries:n,...U(t)})}const KS=A("ZodLiteral",(e,t)=>{u$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>R1(e,n,r,i),e.values=new Set(t.values),Object.defineProperty(e,"value",{get(){if(t.values.length>1)throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");return t.values[0]}})});function be(e,t){return new KS({type:"literal",values:Array.isArray(e)?e:[e],...U(t)})}const VS=A("ZodTransform",(e,t)=>{Ka(),d$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>D1(e,n,r,i),e._zod.parse=(n,r)=>{if(r.direction==="backward")throw new ug(e.constructor.name);n.addIssue=s=>{if(typeof s=="string")n.issues.push(ys(s,n.value,t));else{const o=s;o.fatal&&(o.continue=!1),o.code??(o.code="custom"),"input"in o||(o.input=n.value),o.inst??(o.inst=e),n.issues.push(ys(o))}};const i=t.transform(n.value,n);return i instanceof Promise?i.then(s=>(n.value=s,n)):(n.value=i,n)}});function ZS(e){return new VS({type:"transform",transform:e})}const Wg=A("ZodOptional",(e,t)=>{_g.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>Ug(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function vh(e){return new Wg({type:"optional",innerType:e})}const Jg=A("ZodExactOptional",(e,t)=>{f$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>Ug(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function qS(e){return new Jg({type:"optional",innerType:e})}const WS=A("ZodNullable",(e,t)=>{h$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>Z1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function wh(e){return new WS({type:"nullable",innerType:e})}const JS=A("ZodDefault",(e,t)=>{p$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>W1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType,e.removeDefault=e.unwrap});function HS(e,t){return new JS({type:"default",innerType:e,get defaultValue(){return typeof t=="function"?t():ig(t)}})}const GS=A("ZodPrefault",(e,t)=>{m$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>J1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function YS(e,t){return new GS({type:"prefault",innerType:e,get defaultValue(){return typeof t=="function"?t():ig(t)}})}const Hg=A("ZodNonOptional",(e,t)=>{g$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>q1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function XS(e,t){return new Hg({type:"nonoptional",innerType:e,...U(t)})}const QS=A("ZodCatch",(e,t)=>{y$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>H1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType,e.removeCatch=e.unwrap});function eT(e,t){return new QS({type:"catch",innerType:e,catchValue:typeof t=="function"?t:ik(t)})}const tT=A("ZodPipe",(e,t)=>{v$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>G1(e,n,r,i),e.in=t.in,e.out=t.out});function bh(e,t){return new tT({type:"pipe",in:e,out:t})}const nT=A("ZodReadonly",(e,t)=>{w$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>Y1(e,n,r,i),e.unwrap=()=>e._zod.def.innerType});function rT(e){return new nT({type:"readonly",innerType:e})}const iT=A("ZodCustom",(e,t)=>{b$.init(e,t),Ae.init(e,t),e._zod.processJSONSchema=(n,r,i)=>z1(e,n,r,i)});function sT(e,t={}){return x1(iT,e,t)}function oT(e,t){return $1(e,t)}function aT(e){return s1(id,e)}Dt({jitless:!0});const cT=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ut=(e,t)=>e>>>t|e<<32-t;function Gg(e){const t=Math.ceil((e.length+9)/64),n=new Uint8Array(t*64);n.set(e),n[e.length]=128;const r=new DataView(n.buffer),i=e.length*8;r.setUint32(n.length-8,Math.floor(i/4294967296)),r.setUint32(n.length-4,i>>>0);const s=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),o=new Uint32Array(64);for(let l=0;l<t;l++){for(let w=0;w<16;w++)o[w]=r.getUint32(l*64+w*4);for(let w=16;w<64;w++){const x=Ut(o[w-15],7)^Ut(o[w-15],18)^o[w-15]>>>3,_=Ut(o[w-2],17)^Ut(o[w-2],19)^o[w-2]>>>10;o[w]=o[w-16]+x+o[w-7]+_}let[u,f,d,h,y,p,g,v]=s;for(let w=0;w<64;w++){const x=Ut(y,6)^Ut(y,11)^Ut(y,25),_=y&p^~y&g,k=v+x+_+cT[w]+o[w]>>>0,T=Ut(u,2)^Ut(u,13)^Ut(u,22),I=u&f^u&d^f&d,N=T+I>>>0;v=g,g=p,p=y,y=h+k>>>0,h=d,d=f,f=u,u=k+N>>>0}s[0]+=u,s[1]+=f,s[2]+=d,s[3]+=h,s[4]+=y,s[5]+=p,s[6]+=g,s[7]+=v}const a=new Uint8Array(32),c=new DataView(a.buffer);for(let l=0;l<8;l++)c.setUint32(l*4,s[l]);return a}function dn(e){return Eo(e,new Set)}function Eo(e,t){if(e==null)return null;if(typeof e=="bigint")return Number.isSafeInteger(Number(e))?Number(e):String(e);if(typeof e=="number"){if(!Number.isFinite(e))throw new TypeError(`${e} has no JSON form`);return e}if(typeof e=="boolean"||typeof e=="string")return e;if(typeof e!="object")throw new TypeError(`a ${typeof e} has no JSON form`);if(e instanceof Date)return e.toISOString();if(t.has(e))throw new TypeError("a cyclic value has no JSON form");t.add(e);try{if(Array.isArray(e))return e.map(n=>Eo(n,t));if(e instanceof Map){const n=Pl();for(const[r,i]of e){if(typeof r!="string")throw new TypeError("a map with non-string keys has no JSON form");i!==void 0&&jl(n,r,Eo(i,t))}return n}if(lT(e)){const n=Pl();for(const[r,i]of Object.entries(e))i!==void 0&&jl(n,r,Eo(i,t));return n}throw new TypeError(`a ${Object.prototype.toString.call(e).slice(8,-1)} has no JSON form; convert it first (in CEL, e.g. string(x))`)}finally{t.delete(e)}}function lT(e){const t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}function Pl(){return{}}function jl(e,t,n){Object.defineProperty(e,t,{value:n,enumerable:!0,writable:!0,configurable:!0})}function Jt(e){const t=n=>{if(Array.isArray(n))return n.map(t);if(n!==null&&typeof n=="object"){const r=Pl();for(const i of Object.keys(n).sort())jl(r,i,t(n[i]));return r}return n};return JSON.stringify(t(dn(e)))}async function wn(e){const t=new TextEncoder().encode(Jt(e)),n=globalThis.crypto?.subtle,r=n===void 0?Gg(t):new Uint8Array(await n.digest("SHA-256",t));return`sha256:${Array.from(r,i=>i.toString(16).padStart(2,"0")).join("")}`}function Rl(e,t){let n=e;for(const r of t.split(".")){if(n===null||typeof n!="object"||Array.isArray(n)||!Object.hasOwn(n,r))return;n=n[r]}return n}const Pc=184,es=48,Vr=24,kh=24,uT=6,xh=20,$h=26,Sh=16,so=5.5,dT=34,fT=14,oo=8,hT=46,pT=12,Th=8,Tt="*any",_h={open:"Open",triaged:"Triaged",in_progress:"In progress",shipped:"Shipped",closed:"Closed"};function Nh(e){if(e==="")return"No status";if(_h[e]!==void 0)return _h[e];const t=e.replace(/[_-]+/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function mT(e){const t=new Set(e.stages.map(c=>c.id)),n=new Map;for(const c of e.stages)n.set(c.id,c.transitions.filter(l=>!l.loop&&t.has(l.to)).map(l=>l.to));const r=new Map,i=e.stages.find(c=>c.initial)??e.stages[0];if(i===void 0)return r;const s=new Set,o=[],a=c=>{if(!s.has(c)){s.add(c);for(const l of n.get(c)??[])a(l);o.push(c)}};a(i.id),o.reverse(),r.set(i.id,0);for(const c of o){const l=r.get(c);if(l!==void 0)for(const u of n.get(c)??[])(r.get(u)??-1)<l+1&&r.set(u,l+1)}return r}function gT(e,t,n){const r=new Map;for(const a of e.stages){const c=a.tracker?.entries?.find(l=>l.on==="enter"&&l.status!==void 0)?.status;r.set(a.id,a.tracker?.status??c)}const i=new Map;for(const a of t.stages)for(const c of a.transitions)c.loop||!r.has(c.to)||i.set(c.to,[...i.get(c.to)??[],a.id]);const s=t.stages.map((a,c)=>({s:a,i:c})).sort((a,c)=>(n.get(a.s.id)??1e6+a.i)-(n.get(c.s.id)??1e6+c.i)),o=new Map;for(const{s:a,i:c}of s){const l=r.get(a.id);if(l!==void 0){o.set(a.id,l);continue}const u=(i.get(a.id)??[]).filter(d=>o.has(d)).sort((d,h)=>(n.get(h)??0)-(n.get(d)??0)||d.localeCompare(h))[0];if(u!==void 0){o.set(a.id,o.get(u));continue}const f=c>0?o.get(t.stages[c-1].id):void 0;o.set(a.id,f??"")}return o}function Eh(e,t,n="across"){const r=mT(t),i=gT(e,t,r),s=(E,V)=>r.get(E.id)??1e6+V,o=new Map;t.stages.forEach((E,V)=>{const G=i.get(E.id);o.set(G,Math.min(o.get(G)??1/0,s(E,V)))});const a=[...o.keys()].sort((E,V)=>o.get(E)-o.get(V)),c=new Map,l=a.map(()=>[]),u=E=>({...E,col:0,x:0,y:0,w:Pc,h:0,exits:[]});t.stages.forEach((E,V)=>{const G=u({id:E.id,kind:"stage",stage:E,index:V,flow:s(E,V),lane:a.indexOf(i.get(E.id))});c.set(E.id,G),l[G.lane].push(G)});for(const E of l)E.sort((V,G)=>s(V.stage,V.index)-s(G.stage,G.index));if(t.globalTransitions.length>0){const E=c.get(t.globalTransitions[0].to),V=u({id:Tt,kind:"any",index:-1,flow:-1,lane:E?.lane??a.length-1});c.set(Tt,V),l[V.lane].unshift(V)}l.forEach(E=>E.forEach((V,G)=>V.col=G));const f=Math.max(1,...l.map(E=>E.length)),d=n==="down",h=E=>d?E.lane:E.col,y=E=>d?E.col:E.lane,p=d?a.length:f,g=d?f:a.length,v=new Map,w=new Map,x=(E,V)=>{const G=E.get(V)??0;return E.set(V,G+1),G},_=[];for(const E of c.values())(E.kind==="any"?t.globalTransitions:E.stage.transitions).forEach((G,Ie)=>{const Fe={t:G,x:0,y:0,global:E.kind==="any"};E.exits.push(Fe);const Be=c.get(G.to);if(Be===void 0)return;const Tn=E.kind==="any"?"global":G.loop?"loop":"forward",Ue=y(E),He=h(E),Ft=y(Be),yt=h(Be),Bt={v1:He},Yn=d&&yt<=He?"right":"left",Xn=Ft===Ue?yt>He?Ue:Ue+1:Ft>Ue?Ft:Ft+1;Yn==="right"?yt!==He&&(Bt.h=Xn,Bt.v2=yt):yt!==He+1&&(Bt.h=Xn,Bt.v2=yt-1),_.push({id:`${E.id}:${G.path}`,from:E,exitIndex:Ie,slot:Fe,to:Be,kind:Tn,channels:Bt,tracks:{v1:0},entry:0,side:Yn})});const k=E=>(E.side==="right"?0:2)+(E.kind==="forward"?0:1),T=[..._].sort((E,V)=>k(E)-k(V));for(const E of T)E.tracks.v1=x(v,E.channels.v1),E.channels.h!==void 0&&(E.tracks.h=x(w,E.channels.h)),E.channels.v2!==void 0&&(E.tracks.v2=E.channels.v2===E.channels.v1?E.tracks.v1:x(v,E.channels.v2));const I=new Map;for(const E of _){const V=`${E.side}:${E.to.id}`;I.set(V,[...I.get(V)??[],E])}for(const E of I.values())E.sort((V,G)=>y(V.from)-y(G.from)||h(V.from)-h(G.from)||V.exitIndex-G.exitIndex),E.forEach((V,G)=>V.entry=(G+1)*kh);for(const E of c.values()){const V=es+E.exits.length*Vr+uT,G=Math.max(I.get(`left:${E.id}`)?.length??0,I.get(`right:${E.id}`)?.length??0);E.h=Math.max(V,(G+1)*kh)}const N=E=>$h+(v.get(E)??0)*so,S=E=>Sh+(w.get(E)??0)*so,O=new Map;let M=xh;O.set(-1,M),M+=N(-1);const P=[];for(let E=0;E<p;E++)P.push(M),M+=Pc,O.set(E,M),M+=N(E);const H=M+xh,oe=(E,V)=>O.get(E)+$h/2+V*so,le=Array.from({length:g},()=>[]);for(const E of c.values())le[y(E)].push(E);const q=[],he=new Map,Le=d?pT:dT;let Me=oo+(d?hT:0);le.forEach((E,V)=>{he.set(V,Me),Me+=S(V);const G=Math.max(...E.map(Ie=>Ie.h))+Le+fT;if(!d){const Ie=a[V];q.push({key:Ie,label:Nh(Ie),x:0,y:Me,w:H,h:G})}for(const Ie of E)Ie.x=P[h(Ie)],Ie.y=Me+Le;Me+=G}),he.set(g,Me),Me+=S(g);const gt=Me+oo;d&&a.forEach((E,V)=>q.push({key:E,label:Nh(E),x:P[V]-Th,y:oo,w:Pc+2*Th,h:gt-2*oo}));const rn=(E,V)=>he.get(E)+Sh/2+V*so;for(const E of c.values())E.exits.forEach((V,G)=>{V.x=E.x+E.w,V.y=E.y+es+G*Vr+Vr/2});const _r=_.map(E=>{const V={x:E.slot.x,y:E.slot.y},G=E.to.y+E.entry,Ie=oe(E.channels.v1,E.tracks.v1),Fe=[V,{x:Ie,y:V.y}];if(E.channels.h===void 0)Fe.push({x:Ie,y:G});else{const Ue=rn(E.channels.h,E.tracks.h),He=oe(E.channels.v2,E.tracks.v2);Fe.push({x:Ie,y:Ue},{x:He,y:Ue},{x:He,y:G})}Fe.push({x:E.side==="left"?E.to.x:E.to.x+E.to.w,y:G});const Be=E.slot.t,Tn=yT(Fe);return{id:E.id,from:E.from.id,to:E.to.id,path:Be.path,kind:E.kind,humanStop:Be.humanStop,conditional:Be.conditionalHumanStop,manual:Be.manual,points:Tn,d:vT(Tn,7)}});return{orientation:n,tiles:c,lanes:q,edges:_r,width:H,height:gt}}function yT(e){const t=[];for(const n of e){const r=t[t.length-1];if(r!==void 0&&r.x===n.x&&r.y===n.y)continue;const i=t[t.length-2];if(i!==void 0&&r!==void 0&&(i.x===r.x&&r.x===n.x||i.y===r.y&&r.y===n.y)){t[t.length-1]=n;continue}t.push(n)}return t}const Kt=e=>String(Math.round(e*10)/10);function vT(e,t){let n=`M${Kt(e[0].x)},${Kt(e[0].y)}`;for(let i=1;i<e.length-1;i++){const s=e[i-1],o=e[i],a=e[i+1],c=Math.hypot(o.x-s.x,o.y-s.y),l=Math.hypot(a.x-o.x,a.y-o.y),u=Math.min(t,c/2,l/2),f={x:o.x-(o.x-s.x)/c*u,y:o.y-(o.y-s.y)/c*u},d={x:o.x+(a.x-o.x)/l*u,y:o.y+(a.y-o.y)/l*u};n+=` L${Kt(f.x)},${Kt(f.y)} Q${Kt(o.x)},${Kt(o.y)} ${Kt(d.x)},${Kt(d.y)}`}const r=e[e.length-1];return n+=` L${Kt(r.x)},${Kt(r.y)}`,n}const wT=.75,bT=.85,kT=.4;function zl(e,t){const n=(t.width-8)/e.width,r=e.orientation==="down"?n:Math.min(n,(t.height-8)/e.height);return Math.max(kT,Math.min(1,Math.round(r*20)/20))}function xT(e,t,n,r){const i=zl({...e,orientation:"across"},n),s=zl({...t,orientation:"down"},n);return r==="across"?i<wT&&s>i?"down":"across":i>=bT||s<=i?"across":"down"}function Ah(e){let t=3735928559,n=1103547991;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);t=Math.imul(t^i,2654435761),n=Math.imul(n^i,1597334677)}return t=Math.imul(t^t>>>16,2246822507),t^=Math.imul(n^n>>>13,3266489909),n=Math.imul(n^n>>>16,2246822507),n^=Math.imul(t^t>>>13,3266489909),(4294967296*(2097151&n)+(t>>>0)).toString(36)}function Yg(e){const t={};for(const n of e.stages)t[n.id]=Ah(Jt(n));return(e.globalTransitions??[]).length>0&&(t[Tt]=Ah(Jt(e.globalTransitions))),t}function $T(e,t){return e===null?new Set:new Set(Object.keys(t).filter(n=>e[n]!==t[n]))}function Xg(e,t,n){if(e===null||n==="all")return{...t};const r={};for(const i of Object.keys(t))n.includes(i)?r[i]=t[i]:Object.hasOwn(e,i)&&(r[i]=e[i]);return r}function ST(e){if(e===null)return null;try{const t=JSON.parse(e);if(t===null||typeof t!="object"||Array.isArray(t))return null;const n={};for(const[r,i]of Object.entries(t))typeof i=="string"&&(n[r]=i);return n}catch{return null}}const Qg=65279,TT=9,cr=10,ey=13,Dl=32,Ui=33,Ao=34,Oo=35,Ll=37,Fl=38,Ki=39,Bl=42,Oh=43,od=44,Nn=45,Ih=46,Vi=58,_T=60,Io=62,Zi=63,ty=64,ad=91,NT=92,cd=93,ny=96,ld=123,Ul=124,ud=125;function Ct(e){return e===cr||e===ey}function tr(e){return e===TT||e===Dl}function ct(e){return tr(e)||Ct(e)}function Nr(e){return e===od||e===ad||e===cd||e===ld||e===ud}const dd=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function ET(e){if(e===null)return!1;let t,n=0;const r=e.length,i=dd;for(let s=0;s<r;s++)if(t=i.indexOf(e.charAt(s)),!(t>64)){if(t<0)return!1;n+=6}return n%8===0}function AT(e){const t=e.replace(/[\r\n=]/g,""),n=t.length,r=dd,i=[];let s=0;for(let a=0;a<n;a++)a%4===0&&a&&(i.push(s>>16&255),i.push(s>>8&255),i.push(s&255)),s=s<<6|r.indexOf(t.charAt(a));const o=n%4*6;return o===0?(i.push(s>>16&255),i.push(s>>8&255),i.push(s&255)):o===18?(i.push(s>>10&255),i.push(s>>2&255)):o===12&&i.push(s>>4&255),new Uint8Array(i)}function OT(e){const t=e.length,n=dd;let r="",i=0;for(let o=0;o<t;o++)o%3===0&&o&&(r+=n[i>>18&63],r+=n[i>>12&63],r+=n[i>>6&63],r+=n[i&63]),i=(i<<8)+e[o];const s=t%3;return s===0?(r+=n[i>>18&63],r+=n[i>>12&63],r+=n[i>>6&63],r+=n[i&63]):s===2?(r+=n[i>>10&63],r+=n[i>>4&63],r+=n[i<<2&63],r+=n[64]):s===1&&(r+=n[i>>2&63],r+=n[i<<4&63],r+=n[64],r+=n[64]),r}function IT(e){return e instanceof Uint8Array}const CT={tag:"tag:yaml.org,2002:binary",construct:AT,kind:"scalar",predicate:IT,represent:OT,resolve:ET},ry=["true","True","TRUE"],MT=["false","False","FALSE"],PT=[...ry,...MT],jT={tag:"tag:yaml.org,2002:bool",kind:"scalar",defaultStyle:"lowercase",predicate:e=>typeof e=="boolean"||e instanceof Boolean,construct:e=>ry.includes(e),resolve:e=>PT.includes(e),represent:{lowercase:e=>(e instanceof Boolean?e.valueOf():e)?"true":"false",uppercase:e=>(e instanceof Boolean?e.valueOf():e)?"TRUE":"FALSE",camelcase:e=>(e instanceof Boolean?e.valueOf():e)?"True":"False"}};function fd(e){return e!==null&&typeof e=="object"}function hd(e){return e===0&&Number.NEGATIVE_INFINITY===1/e}function na(e){return Object.prototype.toString.call(e)==="[object Object]"}const RT=new RegExp("^(?:[-+]?(?:0|[1-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function zT(e){return!(!RT.test(e)||e[e.length-1]==="_")}function DT(e){let t=e.replace(/_/g,"").toLowerCase();const n=t[0]==="-"?-1:1;return t[0]&&"+-".includes(t[0])&&(t=t.slice(1)),t===".inf"?n===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:t===".nan"?NaN:n*parseFloat(t)}const LT=/^[-+]?[0-9]+e/;function FT(e,t){const n=e instanceof Number?e.valueOf():e;if(isNaN(n))switch(t){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===n)switch(t){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===n)switch(t){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(hd(n))return"-0.0";const r=n.toString(10);return LT.test(r)?r.replace("e",".e"):r}function BT(e){return e instanceof Number&&(e=e.valueOf()),typeof e=="number"&&(e%1!==0||hd(e))}const UT={tag:"tag:yaml.org,2002:float",construct:DT,defaultStyle:"lowercase",kind:"scalar",predicate:BT,represent:FT,resolve:zT};function ts(e,t,n){return t<=e&&e<=n}function KT(e){return ts(e,48,57)||ts(e,65,70)||ts(e,97,102)}function VT(e){return ts(e,48,55)}function ZT(e){return ts(e,48,57)}function qT(e){const t=e.length;let n=0,r=!1;if(!t)return!1;let i=e[n];if((i==="-"||i==="+")&&(i=e[++n]),i==="0"){if(n+1===t)return!0;if(i=e[++n],i==="b"){for(n++;n<t;n++)if(i=e[n],i!=="_"){if(i!=="0"&&i!=="1")return!1;r=!0}return r&&i!=="_"}if(i==="x"){for(n++;n<t;n++)if(i=e[n],i!=="_"){if(!KT(e.charCodeAt(n)))return!1;r=!0}return r&&i!=="_"}for(;n<t;n++)if(i=e[n],i!=="_"){if(!VT(e.charCodeAt(n)))return!1;r=!0}return r&&i!=="_"}if(i==="_")return!1;for(;n<t;n++)if(i=e[n],i!=="_"){if(!ZT(e.charCodeAt(n)))return!1;r=!0}return!r||i==="_"?!1:/^(:[0-5]?[0-9])+$/.test(e.slice(n))}function WT(e){let t=e;t.includes("_")&&(t=t.replace(/_/g,""));let n=1,r=t[0];return(r==="-"||r==="+")&&(r==="-"&&(n=-1),t=t.slice(1),r=t[0]),t==="0"?0:r==="0"?t[1]==="b"?n*parseInt(t.slice(2),2):t[1]==="x"?n*parseInt(t,16):n*parseInt(t,8):n*parseInt(t,10)}function JT(e){return e instanceof Number&&(e=e.valueOf()),typeof e=="number"&&e%1===0&&!hd(e)}const HT={tag:"tag:yaml.org,2002:int",construct:WT,defaultStyle:"decimal",kind:"scalar",predicate:JT,represent:{binary(e){const t=e instanceof Number?e.valueOf():e;return t>=0?`0b${t.toString(2)}`:`-0b${t.toString(2).slice(1)}`},octal(e){const t=e instanceof Number?e.valueOf():e;return t>=0?`0${t.toString(8)}`:`-0${t.toString(8).slice(1)}`},decimal(e){return(e instanceof Number?e.valueOf():e).toString(10)},hexadecimal(e){const t=e instanceof Number?e.valueOf():e;return t>=0?`0x${t.toString(16).toUpperCase()}`:`-0x${t.toString(16).toUpperCase().slice(1)}`}},resolve:qT},GT={tag:"tag:yaml.org,2002:map",resolve(){return!0},construct(e){return e!==null?e:{}},kind:"mapping"},YT={tag:"tag:yaml.org,2002:merge",kind:"scalar",resolve:e=>e==="<<"||e===null,construct:e=>e},XT={tag:"tag:yaml.org,2002:null",kind:"scalar",defaultStyle:"lowercase",predicate:e=>e===null,construct:()=>null,resolve:e=>e==="~"||e==="null"||e==="Null"||e==="NULL",represent:{lowercase:()=>"null",uppercase:()=>"NULL",camelcase:()=>"Null"}};function QT(e){const t=new Set;for(const n of e){if(!na(n))return!1;const r=Object.keys(n);if(r.length!==1)return!1;for(const i of r){if(t.has(i))return!1;t.add(i)}}return!0}const e_={tag:"tag:yaml.org,2002:omap",kind:"sequence",resolve:QT,construct(e){return e}};function t_(e){return e===null?!0:e.every(t=>na(t)&&Object.keys(t).length===1)}const n_={tag:"tag:yaml.org,2002:pairs",construct(e){return e?.flatMap(Object.entries)??[]},kind:"sequence",resolve:t_},Ch=/^\/(?<regexp>[\s\S]+)\/(?<modifiers>[gismuy]*)$/,r_={tag:"tag:yaml.org,2002:js/regexp",kind:"scalar",resolve(e){if(e===null||!e.length)return!1;if(e.charAt(0)==="/"){const t=e.match(Ch)?.groups;if(!t)return!1;const n=t.modifiers??"";if(new Set(n).size<n.length)return!1}return!0},construct(e){const{regexp:t=e,modifiers:n=""}=e.match(Ch)?.groups??{};return new RegExp(t,n)},predicate:e=>e instanceof RegExp,represent:e=>e.toString()},i_={tag:"tag:yaml.org,2002:seq",kind:"sequence",resolve:()=>!0,construct:e=>e!==null?e:[]},s_={tag:"tag:yaml.org,2002:set",kind:"mapping",construct:e=>e!==null?e:{},resolve:e=>e===null?!0:Object.values(e).every(t=>t===null)},o_={tag:"tag:yaml.org,2002:str",kind:"scalar",resolve:()=>!0,construct:e=>e!==null?e:""},iy=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),sy=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function a_(e){return e===null?!1:iy.exec(e)!==null||sy.exec(e)!==null}function c_(e){let t=iy.exec(e);if(t===null&&(t=sy.exec(e)),t===null)throw new Error("Cannot construct YAML timestamp: date resolve error");const n=+t[1],r=+t[2]-1,i=+t[3];if(!t[4])return new Date(Date.UTC(n,r,i));const s=+t[4],o=+t[5],a=+t[6];let c=0;if(t[7]){let f=t[7].slice(0,3);for(;f.length<3;)f+="0";c=+f}let l=null;if(t[9]&&t[10]){const f=+t[10],d=+(t[11]||0);l=(f*60+d)*6e4,t[9]==="-"&&(l=-l)}const u=new Date(Date.UTC(n,r,i,s,o,a,c));return l&&u.setTime(u.getTime()-l),u}function l_(e){return e.toISOString()}const u_={tag:"tag:yaml.org,2002:timestamp",construct:c_,predicate(e){return e instanceof Date},kind:"scalar",represent:l_,resolve:a_},d_={tag:"tag:yaml.org,2002:js/undefined",kind:"scalar",resolve(){return!0},construct(){},predicate(e){return typeof e>"u"},represent(){return""}};function f_(e,t){const n={fallback:new Map,mapping:new Map,scalar:new Map,sequence:new Map},r=n.fallback;for(const i of[...e,...t])n[i.kind].set(i.tag,i),r.set(i.tag,i);return n}function zs({explicitTypes:e=[],implicitTypes:t=[],include:n}){n&&(t.push(...n.implicitTypes),e.push(...n.explicitTypes));const r=f_(t,e);return{implicitTypes:t,explicitTypes:e,typeMap:r}}const oy=zs({explicitTypes:[o_,i_,GT]}),ay=zs({implicitTypes:[XT,jT,HT,UT],include:oy}),cy=zs({include:ay}),Va=zs({explicitTypes:[CT,e_,n_,s_],implicitTypes:[u_,YT],include:cy}),h_=zs({explicitTypes:[r_,d_],include:Va}),ly=new Map([["core",cy],["default",Va],["failsafe",oy],["json",ay],["extended",h_]]),ao=1,Mh=2,Ph=3,co=4,jc=1,p_=2,jh=3,m_=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,g_=/[\x85\u2028\u2029]/,y_=/[,\[\]\{\}]/,Rh=/^(?:!|!!|![a-z\-]+!)$/i,zh=/^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i,v_=new Map([[120,2],[117,4],[85,8]]),Dh=new Map([[48,"\0"],[97,"\x07"],[98,"\b"],[116,"	"],[9,"	"],[110,`
`],[118,"\v"],[102,"\f"],[114,"\r"],[101,"\x1B"],[32," "],[34,'"'],[47,"/"],[92,"\\"],[78,""],[95," "],[76,"\u2028"],[80,"\u2029"]]);function w_(e){if(48<=e&&e<=57)return e-48;const t=e|32;return 97<=t&&t<=102?t-97+10:-1}function b_(e){return 48<=e&&e<=57?e-48:-1}function k_(e){return e<=65535?String.fromCharCode(e):String.fromCharCode((e-65536>>10)+55296,(e-65536&1023)+56320)}const Lh=4,Fh=75,Bh=`\0\r
\u2028\u2029`;function x_(e,t){if(!e)return null;let n=t,r=t,i="",s="";for(;n>0&&!Bh.includes(e.charAt(n-1));)if(n--,t-n>Fh/2-1){i=" ... ",n+=5;break}for(;r<e.length&&!Bh.includes(e.charAt(r));)if(r++,r-t>Fh/2-1){s=" ... ",r-=5;break}const o=e.slice(n,r),a=" ".repeat(Lh),c=" ".repeat(Lh+t-n+i.length);return`${a+i+o+s}
${c}^`}function $_(e,t,n,r){let i=`at line ${n+1}, column ${r+1}`;const s=x_(e,t);return s&&(i+=`:
${s}`),i}class S_{constructor(t,{schema:n=Va,onWarning:r,allowDuplicateKeys:i=!1}){this.lineIndent=0,this.lineStart=0,this.position=0,this.line=0,this.checkLineBreaks=!1,this.tagMap=new Map,this.anchorMap=new Map,this.result="",this.input=t,this.onWarning=r,this.allowDuplicateKeys=i,this.implicitTypes=n.implicitTypes,this.typeMap=n.typeMap,this.length=t.length,this.readIndent()}skipWhitespaces(){let t=this.peek();for(;tr(t);)t=this.next()}skipComment(){let t=this.peek();if(t===Oo)for(t=this.next();t!==0&&!Ct(t);)t=this.next()}readIndent(){let t=this.peek();for(;t===Dl;)this.lineIndent+=1,t=this.next()}peek(t=0){return this.input.charCodeAt(this.position+t)}next(){return this.position+=1,this.peek()}#e(t){const n=$_(this.input,this.position,this.line,this.position-this.lineStart);return new SyntaxError(`${t} ${n}`)}dispatchWarning(t){const n=this.#e(t);this.onWarning?.(n)}yamlDirectiveHandler(t){if(t.length!==1)throw this.#e("Cannot handle YAML directive: YAML directive accepts exactly one argument");const n=/^([0-9]+)\.([0-9]+)$/.exec(t[0]);if(n===null)throw this.#e("Cannot handle YAML directive: ill-formed argument");const r=parseInt(n[1],10),i=parseInt(n[2],10);if(r!==1)throw this.#e("Cannot handle YAML directive: unacceptable YAML version");return this.checkLineBreaks=i<2,i!==1&&i!==2&&this.dispatchWarning("Cannot handle YAML directive: unsupported YAML version"),t[0]??null}tagDirectiveHandler(t){if(t.length!==2)throw this.#e(`Cannot handle tag directive: directive accepts exactly two arguments, received ${t.length}`);const n=t[0],r=t[1];if(!Rh.test(n))throw this.#e(`Cannot handle tag directive: ill-formed handle (first argument) in "${n}"`);if(this.tagMap.has(n))throw this.#e(`Cannot handle tag directive: previously declared suffix for "${n}" tag handle`);if(!zh.test(r))throw this.#e("Cannot handle tag directive: ill-formed tag prefix (second argument) of the TAG directive");this.tagMap.set(n,r)}captureSegment(t,n,r){if(t<n){const i=this.input.slice(t,n);if(r)for(let s=0;s<i.length;s++){const o=i.charCodeAt(s);if(!(o===9||32<=o&&o<=1114111))throw this.#e(`Expected valid JSON character: received "${o}"`)}else if(m_.test(i))throw this.#e("Stream contains non-printable characters");this.result+=i}}readBlockSequence(t){let n=!1;const r=this.tag,i=this.anchor,s=[];this.anchor!==null&&typeof this.anchor<"u"&&this.anchorMap.set(this.anchor,s);let o=this.peek();for(;o!==0&&o===Nn;){const a=this.peek(1);if(!ct(a))break;if(n=!0,this.position++,this.skipSeparationSpace(!0,-1)&&this.lineIndent<=t){s.push(null),o=this.peek();continue}const c=this.line;if(this.composeNode({parentIndent:t,nodeContext:Ph,allowToSeek:!1,allowCompact:!0}),s.push(this.result),this.skipSeparationSpace(!0,-1),o=this.peek(),(this.line===c||this.lineIndent>t)&&o!==0)throw this.#e("Cannot read block sequence: bad indentation of a sequence entry");if(this.lineIndent<t)break}return n?(this.tag=r,this.anchor=i,this.kind="sequence",this.result=s,!0):!1}mergeMappings(t,n,r){if(!fd(n))throw this.#e("Cannot merge mappings: the provided source object is unacceptable");for(const[i,s]of Object.entries(n))Object.hasOwn(t,i)||(Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}),r.add(i))}storeMappingPair(t,n,r,i,s,o,a){if(Array.isArray(i)){i=Array.prototype.slice.call(i);for(let c=0;c<i.length;c++){if(Array.isArray(i[c]))throw this.#e("Cannot store mapping pair: nested arrays are not supported inside keys");typeof i=="object"&&na(i[c])&&(i[c]="[object Object]")}}if(typeof i=="object"&&na(i)&&(i="[object Object]"),i=String(i),r==="tag:yaml.org,2002:merge")if(Array.isArray(s))for(let c=0;c<s.length;c++)this.mergeMappings(t,s[c],n);else this.mergeMappings(t,s,n);else{if(!this.allowDuplicateKeys&&!n.has(i)&&Object.hasOwn(t,i))throw this.line=o||this.line,this.position=a||this.position,this.#e("Cannot store mapping pair: duplicated key");Object.defineProperty(t,i,{value:s,writable:!0,enumerable:!0,configurable:!0}),n.delete(i)}return t}readLineBreak(){const t=this.peek();if(t===cr)this.position++;else if(t===ey)this.position++,this.peek()===cr&&this.position++;else throw this.#e("Cannot read line: line break not found");this.line+=1,this.lineStart=this.position}skipSeparationSpace(t,n){let r=0,i=this.peek();for(;i!==0&&(this.skipWhitespaces(),i=this.peek(),t&&(this.skipComment(),i=this.peek()),Ct(i));)this.readLineBreak(),i=this.peek(),r++,this.lineIndent=0,this.readIndent(),i=this.peek();return n!==-1&&r!==0&&this.lineIndent<n&&this.dispatchWarning("deficient indentation"),r}testDocumentSeparator(){let t=this.peek();return!!((t===Nn||t===Ih)&&t===this.peek(1)&&t===this.peek(2)&&(t=this.peek(3),t===0||ct(t)))}writeFoldedLines(t){t===1?this.result+=" ":t>1&&(this.result+=`
`.repeat(t-1))}readPlainScalar(t,n){const r=this.kind,i=this.result;let s=this.peek();if(ct(s)||Nr(s)||s===Oo||s===Fl||s===Bl||s===Ui||s===Ul||s===Io||s===Ki||s===Ao||s===Ll||s===ty||s===ny)return!1;let o;if((s===Zi||s===Nn)&&(o=this.peek(1),ct(o)||n&&Nr(o)))return!1;this.kind="scalar",this.result="";let a=this.position,c=this.position,l=!1,u=0;for(;s!==0;){if(s===Vi){if(o=this.peek(1),ct(o)||n&&Nr(o))break}else if(s===Oo){const f=this.peek(-1);if(ct(f))break}else{if(this.position===this.lineStart&&this.testDocumentSeparator()||n&&Nr(s))break;if(Ct(s)){u=this.line;const f=this.lineStart,d=this.lineIndent;if(this.skipSeparationSpace(!1,-1),this.lineIndent>=t){l=!0,s=this.peek();continue}else{this.position=a,this.line=u,this.lineStart=f,this.lineIndent=d;break}}}l&&(this.captureSegment(c,a,!1),this.writeFoldedLines(this.line-u),c=a=this.position,l=!1),tr(s)||(a=this.position+1),s=this.next()}return this.captureSegment(c,a,!1),this.result?!0:(this.kind=r,this.result=i,!1)}readSingleQuotedScalar(t){let n=this.peek();if(n!==Ki)return!1;this.kind="scalar",this.result="",this.position++;let r=this.position,i=this.position;for(n=this.peek();n!==0;){if(n===Ki)if(this.captureSegment(r,this.position,!0),n=this.next(),n===Ki)r=this.position,this.position++,i=this.position;else return!0;else if(Ct(n))this.captureSegment(r,i,!0),this.writeFoldedLines(this.skipSeparationSpace(!1,t)),r=i=this.position;else{if(this.position===this.lineStart&&this.testDocumentSeparator())throw this.#e("Unexpected end of the document within a single quoted scalar");this.position++,i=this.position}n=this.peek()}throw this.#e("Unexpected end of the stream within a single quoted scalar")}readDoubleQuotedScalar(t){let n=this.peek();if(n!==Ao)return!1;this.kind="scalar",this.result="",this.position++;let r=this.position,i=this.position,s;for(n=this.peek();n!==0;){if(n===Ao)return this.captureSegment(i,this.position,!0),this.position++,!0;if(n===NT){if(this.captureSegment(i,this.position,!0),n=this.next(),Ct(n))this.skipSeparationSpace(!1,t);else if(n<256&&Dh.has(n))this.result+=Dh.get(n),this.position++;else if((s=v_.get(n)??0)>0){let o=s,a=0;for(;o>0;o--)if(n=this.next(),(s=w_(n))>=0)a=(a<<4)+s;else throw this.#e("Cannot read double quoted scalar: expected hexadecimal character");this.result+=k_(a),this.position++}else throw this.#e("Cannot read double quoted scalar: unknown escape sequence");i=r=this.position}else if(Ct(n))this.captureSegment(i,r,!0),this.writeFoldedLines(this.skipSeparationSpace(!1,t)),i=r=this.position;else{if(this.position===this.lineStart&&this.testDocumentSeparator())throw this.#e("Unexpected end of the document within a double quoted scalar");this.position++,r=this.position}n=this.peek()}throw this.#e("Unexpected end of the stream within a double quoted scalar")}readFlowCollection(t){let n=this.peek(),r,i=!0,s={};if(n===ad)r=cd,i=!1,s=[];else if(n===ld)r=ud;else return!1;this.anchor!==null&&typeof this.anchor<"u"&&this.anchorMap.set(this.anchor,s),n=this.next();const o=this.tag,a=this.anchor;let c=!0,l=null,u=null,f=null,d=!1,h=!1,y=0,p=0;const g=new Set;for(;n!==0;){if(this.skipSeparationSpace(!0,t),n=this.peek(),n===r)return this.position++,this.tag=o,this.anchor=a,this.kind=i?"mapping":"sequence",this.result=s,!0;if(!c)throw this.#e("Cannot read flow collection: missing comma between flow collection entries");f=u=l=null,h=d=!1,n===Zi&&(y=this.peek(1),ct(y)&&(h=d=!0,this.position++,this.skipSeparationSpace(!0,t))),p=this.line,this.composeNode({parentIndent:t,nodeContext:ao,allowToSeek:!1,allowCompact:!0}),f=this.tag||null,u=this.result,this.skipSeparationSpace(!0,t),n=this.peek(),(d||this.line===p)&&n===Vi&&(h=!0,n=this.next(),this.skipSeparationSpace(!0,t),this.composeNode({parentIndent:t,nodeContext:ao,allowToSeek:!1,allowCompact:!0}),l=this.result),i?this.storeMappingPair(s,g,f,u,l):h?s.push(this.storeMappingPair({},g,f,u,l)):s.push(u),this.skipSeparationSpace(!0,t),n=this.peek(),n===od?(c=!0,n=this.next()):c=!1}throw this.#e("Cannot read flow collection: unexpected end of the stream within a flow collection")}readBlockScalar(t){let n=jc,r=!1,i=!1,s=t,o=0,a=!1,c=this.peek(),l=!1;if(c===Ul)l=!1;else if(c===Io)l=!0;else return!1;this.kind="scalar",this.result="";let u=0;for(;c!==0;)if(c=this.next(),c===Oh||c===Nn)if(jc===n)n=c===Oh?jh:p_;else throw this.#e("Cannot read block: chomping mode identifier repeated");else if((u=b_(c))>=0){if(u===0)throw this.#e("Cannot read block: indentation width must be greater than 0");if(!i)s=t+u-1,i=!0;else throw this.#e("Cannot read block: indentation width identifier repeated")}else break;for(tr(c)&&(this.skipWhitespaces(),this.skipComment(),c=this.peek());c!==0;){for(this.readLineBreak(),this.lineIndent=0,c=this.peek();(!i||this.lineIndent<s)&&c===Dl;)this.lineIndent++,c=this.next();if(!i&&this.lineIndent>s&&(s=this.lineIndent),Ct(c)){o++;continue}if(this.lineIndent<s){n===jh?this.result+=`
`.repeat(r?1+o:o):n===jc&&r&&(this.result+=`
`);break}l?tr(c)?(a=!0,this.result+=`
`.repeat(r?1+o:o)):a?(a=!1,this.result+=`
`.repeat(o+1)):o===0?r&&(this.result+=" "):this.result+=`
`.repeat(o):this.result+=`
`.repeat(r?1+o:o),r=!0,i=!0,o=0;const f=this.position;for(;!Ct(c)&&c!==0;)c=this.next();this.captureSegment(f,this.position,!1)}return!0}readBlockMapping(t,n){const r=this.tag,i=this.anchor,s={},o=new Set;let a=!1,c,l,u=null,f=null,d=null,h=!1,y=!1;this.anchor!==null&&typeof this.anchor<"u"&&this.anchorMap.set(this.anchor,s);let p=this.peek();for(;p!==0;){const g=this.peek(1);if(c=this.line,l=this.position,(p===Zi||p===Vi)&&ct(g)){if(p===Zi)h&&(this.storeMappingPair(s,o,u,f,null),u=null,f=null,d=null),y=!0,h=!0,a=!0;else if(h)h=!1,a=!0;else throw this.#e("Cannot read block as explicit mapping pair is incomplete: a key node is missed or followed by a non-tabulated empty line");this.position+=1,p=g}else if(this.composeNode({parentIndent:n,nodeContext:Mh,allowToSeek:!1,allowCompact:!0}))if(this.line===c)if(p=this.peek(),this.skipWhitespaces(),p=this.peek(),p===Vi){if(p=this.next(),!ct(p))throw this.#e("Cannot read block: a whitespace character is expected after the key-value separator within a block mapping");h&&(this.storeMappingPair(s,o,u,f,null),u=null,f=null,d=null),y=!0,h=!1,a=!1,u=this.tag,f=this.result}else{if(y)throw this.#e("Cannot read an implicit mapping pair: missing colon");return this.tag=r,this.anchor=i,!0}else{if(y)throw this.#e("Cannot read a block mapping entry: a multiline key may not be an implicit key");return this.tag=r,this.anchor=i,!0}else break;if((this.line===c||this.lineIndent>t)&&(this.composeNode({parentIndent:t,nodeContext:co,allowToSeek:!0,allowCompact:a})&&(h?f=this.result:d=this.result),h||(this.storeMappingPair(s,o,u,f,d,c,l),u=f=d=null),this.skipSeparationSpace(!0,-1),p=this.peek()),this.lineIndent>t&&p!==0)throw this.#e("Cannot read block: bad indentation of a mapping entry");if(this.lineIndent<t)break}return h&&this.storeMappingPair(s,o,u,f,null),y&&(this.tag=r,this.anchor=i,this.kind="mapping",this.result=s),y}readTagProperty(){let t=!1,n=!1,r="",i,s=this.peek();if(s!==Ui)return!1;if(this.tag!==null)throw this.#e("Cannot read tag property: duplication of a tag property");s=this.next(),s===_T?(t=!0,s=this.next()):s===Ui?(n=!0,r="!!",s=this.next()):r="!";let o=this.position;if(t){do s=this.next();while(s!==0&&s!==Io);if(this.position<this.length)i=this.input.slice(o,this.position),s=this.next();else throw this.#e("Cannot read tag property: unexpected end of stream")}else{for(;s!==0&&!ct(s);){if(s===Ui){if(n)throw this.#e("Cannot read tag property: tag suffix cannot contain an exclamation mark");if(r=this.input.slice(o-1,this.position+1),!Rh.test(r))throw this.#e("Cannot read tag property: named tag handle contains invalid characters");n=!0,o=this.position+1}s=this.next()}if(i=this.input.slice(o,this.position),y_.test(i))throw this.#e("Cannot read tag property: tag suffix cannot contain flow indicator characters")}if(i&&!zh.test(i))throw this.#e(`Cannot read tag property: invalid characters in tag name "${i}"`);if(t)this.tag=i;else if(this.tagMap.has(r))this.tag=this.tagMap.get(r)+i;else if(r==="!")this.tag=`!${i}`;else if(r==="!!")this.tag=`tag:yaml.org,2002:${i}`;else throw this.#e(`Cannot read tag property: undeclared tag handle "${r}"`);return!0}readAnchorProperty(){let t=this.peek();if(t!==Fl)return!1;if(this.anchor!==null)throw this.#e("Cannot read anchor property: duplicate anchor property");t=this.next();const n=this.position;for(;t!==0&&!ct(t)&&!Nr(t);)t=this.next();if(this.position===n)throw this.#e("Cannot read anchor property: name of an anchor node must contain at least one character");return this.anchor=this.input.slice(n,this.position),!0}readAlias(){if(this.peek()!==Bl)return!1;let t=this.next();const n=this.position;for(;t!==0&&!ct(t)&&!Nr(t);)t=this.next();if(this.position===n)throw this.#e("Cannot read alias: alias name must contain at least one character");const r=this.input.slice(n,this.position);if(!this.anchorMap.has(r))throw this.#e(`Cannot read alias: unidentified alias "${r}"`);return this.result=this.anchorMap.get(r),this.skipSeparationSpace(!0,-1),!0}composeNode({parentIndent:t,nodeContext:n,allowToSeek:r,allowCompact:i}){let s=1,o=!1,a=!1,c;this.tag=null,this.anchor=null,this.kind=null,this.result=null;const l=co===n||Ph===n;let u=l;const f=l;if(r&&this.skipSeparationSpace(!0,-1)&&(o=!0,this.lineIndent>t?s=1:this.lineIndent===t?s=0:this.lineIndent<t&&(s=-1)),s===1)for(;this.readTagProperty()||this.readAnchorProperty();)this.skipSeparationSpace(!0,-1)?(o=!0,u=f,this.lineIndent>t?s=1:this.lineIndent===t?s=0:this.lineIndent<t&&(s=-1)):u=!1;if(u&&(u=o||i),s===1||co===n){const h=ao===n||Mh===n?t:t+1,y=this.position-this.lineStart;if(s===1)if(u&&(this.readBlockSequence(y)||this.readBlockMapping(y,h))||this.readFlowCollection(h))a=!0;else{if(l&&this.readBlockScalar(h)||this.readSingleQuotedScalar(h)||this.readDoubleQuotedScalar(h))a=!0;else if(this.readAlias()){if(a=!0,this.tag!==null||this.anchor!==null)throw this.#e("Cannot compose node: alias node should not have any properties")}else this.readPlainScalar(h,ao===n)&&(a=!0,this.tag===null&&(this.tag="?"));this.anchor!==null&&this.anchorMap.set(this.anchor,this.result)}else s===0&&(a=u&&this.readBlockSequence(y))}if(this.tag!==null&&this.tag!=="!")if(this.tag==="?"){for(let d=0;d<this.implicitTypes.length;d++)if(c=this.implicitTypes[d],c.resolve(this.result)){this.result=c.construct(this.result),this.tag=c.tag,this.anchor!==null&&this.anchorMap.set(this.anchor,this.result);break}}else if(this.typeMap[this.kind??"fallback"].has(this.tag)){if(c=this.typeMap[this.kind??"fallback"].get(this.tag),this.result!==null&&c.kind!==this.kind)throw this.#e(`Unacceptable node kind for !<${this.tag}> tag: it should be "${c.kind}", not "${this.kind}"`);if(c.resolve(this.result))this.result=c.construct(this.result),this.anchor!==null&&this.anchorMap.set(this.anchor,this.result);else throw this.#e(`Cannot resolve a node with !<${this.tag}> explicit tag`)}else throw this.#e(`Cannot resolve unknown tag !<${this.tag}>`);return this.tag!==null||this.anchor!==null||a}readDirectives(){let t=!1,n=null,r=this.peek();for(;r!==0&&(this.skipSeparationSpace(!0,-1),r=this.peek(),!(this.lineIndent>0||r!==Ll));){t=!0,r=this.next();let i=this.position;for(;r!==0&&!ct(r);)r=this.next();const s=this.input.slice(i,this.position),o=[];if(s.length<1)throw this.#e("Cannot read document: directive name length must be greater than zero");for(;r!==0&&(this.skipWhitespaces(),this.skipComment(),r=this.peek(),!Ct(r));){for(i=this.position;r!==0&&!ct(r);)r=this.next();o.push(this.input.slice(i,this.position))}switch(r!==0&&this.readLineBreak(),s){case"YAML":if(n!==null)throw this.#e("Cannot handle YAML directive: duplication of %YAML directive");n=this.yamlDirectiveHandler(o);break;case"TAG":this.tagDirectiveHandler(o);break;default:this.dispatchWarning(`unknown document directive "${s}"`);break}r=this.peek()}return t}readDocument(){const t=this.position;this.checkLineBreaks=!1,this.tagMap=new Map,this.anchorMap=new Map;const n=this.readDirectives();if(this.skipSeparationSpace(!0,-1),this.lineIndent===0&&this.peek()===Nn&&this.peek(1)===Nn&&this.peek(2)===Nn)this.position+=3,this.skipSeparationSpace(!0,-1);else if(n)throw this.#e("Cannot read document: directives end mark is expected");if(this.composeNode({parentIndent:this.lineIndent-1,nodeContext:co,allowToSeek:!1,allowCompact:!0}),this.skipSeparationSpace(!0,-1),this.checkLineBreaks&&g_.test(this.input.slice(t,this.position))&&this.dispatchWarning("non-ASCII line breaks are interpreted as content"),this.position===this.lineStart&&this.testDocumentSeparator())this.peek()===Ih&&(this.position+=3,this.skipSeparationSpace(!0,-1));else if(this.position<this.length-1)throw this.#e("Cannot read document: end of the stream or a document separator is expected");return this.result}*readDocuments(){for(;this.position<this.length-1;)yield this.readDocument()}}function T_(e){return e=String(e),e.length>0&&(Ct(e.charCodeAt(e.length-1))||(e+=`
`),e.charCodeAt(0)===65279&&(e=e.slice(1))),e+="\0",e}function Za(e,t={}){e=T_(e);const r=new S_(e,{...t,schema:ly.get(t.schema)}).readDocuments(),i=r.next().value;if(!r.next().done)throw new SyntaxError("Found more than 1 document in the stream: expected a single document");return i??null}const uy=1,dy=2,fy=3,hy=4,qi=5,__=/^\n* /,N_=new Map([[0,"\\0"],[7,"\\a"],[8,"\\b"],[9,"\\t"],[10,"\\n"],[11,"\\v"],[12,"\\f"],[13,"\\r"],[27,"\\e"],[34,'\\"'],[92,"\\\\"],[133,"\\N"],[160,"\\_"],[8232,"\\L"],[8233,"\\P"]]),E_=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"];function Uh(e){const t=e.toString(16).toUpperCase();if(e<=255)return`\\x${t.padStart(2,"0")}`;if(e<=65535)return`\\u${t.padStart(4,"0")}`;if(e<=4294967295)return`\\U${t.padStart(8,"0")}`;throw new Error("Code point within a string may not be greater than 0xFFFFFFFF")}function A_(e){const t=new Map;for(let n of Object.keys(e)){const r=String(e[n]);n.slice(0,2)==="!!"&&(n=`tag:yaml.org,2002:${n.slice(2)}`),t.set(n,r)}return t}function Kh(e,t){const n=" ".repeat(t);return e.split(`
`).map(r=>r.length?n+r:r).join(`
`)}function Vh(e,t){return`
${" ".repeat(e*t)}`}function ra(e){return 32<=e&&e<=126||161<=e&&e<=55295&&e!==8232&&e!==8233||57344<=e&&e<=65533&&e!==Qg||65536<=e&&e<=1114111}function Kl(e){return ra(e)&&e!==Qg&&e!==od&&e!==ad&&e!==cd&&e!==ld&&e!==ud&&e!==Vi&&e!==Oo}function O_(e){return Kl(e)&&!tr(e)&&e!==Nn&&e!==Zi&&e!==Fl&&e!==Bl&&e!==Ui&&e!==Ul&&e!==Io&&e!==Ki&&e!==Ao&&e!==Ll&&e!==ty&&e!==ny}function py(e){return __.test(e)}function I_(e,t,n,r,i,s){const o=r!==-1;let a=!1,c=!1,l=-1,u=O_(e.charCodeAt(0))&&!tr(e.charCodeAt(e.length-1)),f,d;if(t)for(d=0;d<e.length;d++){if(f=e.charCodeAt(d),!ra(f))return qi;u=u&&Kl(f)}else{for(d=0;d<e.length;d++){if(f=e.charCodeAt(d),f===cr)a=!0,o&&(c=c||d-l-1>r&&e[l+1]!==" ",l=d);else if(!ra(f))return qi;u=u&&Kl(f)}c=c||o&&d-l-1>r&&e[l+1]!==" "}return!a&&!c?u&&!i.some(h=>h.resolve(e))?uy:s==="'"?dy:qi:n>9&&py(e)?qi:c?hy:fy}function Zh(e,t){if(e===""||e[0]===" ")return e;const n=/ [^ ]/g;let r=0,i,s=0,o=0;const a=[];for(const c of e.matchAll(n))o=c.index,o-r>t&&(i=s>r?s:o,a.push(e.slice(r,i)),r=i+1),s=o;return e.length-r>t&&s>r?(a.push(e.slice(r,s)),a.push(e.slice(s+1))):a.push(e.slice(r)),a.join(`
`)}function qh(e){return e.at(-1)===`
`?e.slice(0,-1):e}function C_(e,t){const n=/(\n+)([^\n]*)/g;let r=(()=>{let a=e.indexOf(`
`);return a=a!==-1?a:e.length,n.lastIndex=a,Zh(e.slice(0,a),t)})(),i=e[0]===`
`||e[0]===" ",s,o;for(;o=n.exec(e);){const a=o[1],c=o[2]||"";s=c[0]===" ",r+=a+(!i&&!s&&c!==""?`
`:"")+Zh(c,t),i=s}return r}function M_(e){let t="",n,r,i;for(let s=0;s<e.length;s++){if(n=e.charCodeAt(s),n>=55296&&n<=56319&&(r=e.charCodeAt(s+1),r>=56320&&r<=57343)){t+=Uh((n-55296)*1024+r-56320+65536),s++;continue}i=N_.get(n),t+=!i&&ra(n)?e[s]:i||Uh(n)}return t}function Wh(e,t){const n=py(e)?String(t):"",r=e[e.length-1]===`
`,s=r&&(e[e.length-2]===`
`||e===`
`)?"+":r?"":"-";return`${n}${s}
`}function my(e,t,n){if(!fd(e))return;if(t.has(e)){n.add(e);return}t.add(e);const r=Array.isArray(e)?e:Object.values(e);for(const i of r)my(i,t,n)}class P_{constructor({schema:t=Va,indent:n=2,arrayIndent:r=!0,skipInvalid:i=!1,flowLevel:s=-1,styles:o=void 0,sortKeys:a=!1,lineWidth:c=80,useAnchors:l=!0,compatMode:u=!0,condenseFlow:f=!1,quoteStyle:d="'"}){this.duplicates=[],this.usedDuplicates=new Set,this.styleMap=new Map,this.indent=Math.max(1,n),this.arrayIndent=r,this.skipInvalid=i,this.flowLevel=s,o&&(this.styleMap=A_(o)),this.sortKeys=a,this.lineWidth=c,this.useAnchors=l,this.compatMode=u,this.condenseFlow=f,this.implicitTypes=t.implicitTypes,this.explicitTypes=t.explicitTypes,this.quoteStyle=d}stringifyScalar(t,{level:n,isKey:r}){if(t.length===0)return"''";if(this.compatMode&&E_.includes(t))return`'${t}'`;const i=this.indent*Math.max(1,n),s=this.lineWidth===-1?-1:Math.max(Math.min(this.lineWidth,40),this.lineWidth-i),o=r||this.flowLevel>-1&&n>=this.flowLevel;switch(I_(t,o,this.indent,s,this.implicitTypes,this.quoteStyle)){case uy:return t;case dy:return`'${t.replace(/'/g,"''")}'`;case fy:return`|${Wh(t,this.indent)}${qh(Kh(t,i))}`;case hy:return`>${Wh(t,this.indent)}${qh(Kh(C_(t,s),i))}`;case qi:return`"${M_(t)}"`;default:throw new TypeError("Invalid scalar style should be unreachable: please file a bug report against Deno at https://github.com/denoland/std/issues")}}stringifyFlowSequence(t,{level:n}){const r=[];for(const s of t){const o=this.stringifyNode(s,{level:n,block:!1,compact:!1,isKey:!1});o!==null&&r.push(o)}const i=this.condenseFlow?",":", ";return`[${r.join(i)}]`}stringifyBlockSequence(t,{level:n,compact:r}){const i=Vh(this.indent,n),s=r?"":i,o=[];for(const a of t){const c=this.stringifyNode(a,{level:n+1,block:!0,compact:!0,isKey:!1});if(c===null)continue;const l=cr===c.charCodeAt(0)?"-":"- ";o.push(`${l}${c}`)}return o.length?s+o.join(i):"[]"}stringifyFlowMapping(t,{level:n}){const r=this.condenseFlow?'"':"",i=this.condenseFlow?":":": ",s=[];for(const[o,a]of Object.entries(t)){const c=this.stringifyNode(o,{level:n,block:!1,compact:!1,isKey:!1});if(c===null)continue;const l=this.stringifyNode(a,{level:n,block:!1,compact:!1,isKey:!1});if(l===null)continue;const u=c.length>1024?"? ":"";s.push(r+u+c+r+i+l)}return`{${s.join(", ")}}`}stringifyBlockMapping(t,{tag:n,level:r,compact:i}){const s=Object.keys(t);if(this.sortKeys===!0)s.sort();else if(typeof this.sortKeys=="function")s.sort(this.sortKeys);else if(this.sortKeys)throw new TypeError(`"sortKeys" must be a boolean or a function: received ${typeof this.sortKeys}`);const o=Vh(this.indent,r),a=[];for(const l of s){const u=t[l],f=this.stringifyNode(l,{level:r+1,block:!0,compact:!0,isKey:!0});if(f===null)continue;const d=n!==null&&n!=="?"||f.length>1024,h=this.stringifyNode(u,{level:r+1,block:!0,compact:d,isKey:!1});if(h===null)continue;let y="";d&&(y+=f.charCodeAt(0)===cr?"?":"? "),y+=f,d&&(y+=o),y+=h.charCodeAt(0)===cr?":":": ",y+=h,a.push(y)}const c=i?"":o;return a.length?c+a.join(o):"{}"}getTypeRepresentation(t,n){if(!t.represent)return n;const r=this.styleMap.get(t.tag)??t.defaultStyle;if(typeof t.represent=="function")return t.represent(n,r);const i=t.represent[r];if(!i)throw new TypeError(`!<${t.tag}> tag resolver accepts not "${r}" style`);return i(n,r)}detectType(t){for(const n of this.implicitTypes)if(n.predicate?.(t))return t=this.getTypeRepresentation(n,t),{tag:"?",value:t};for(const n of this.explicitTypes)if(n.predicate?.(t))return t=this.getTypeRepresentation(n,t),{tag:n.tag,value:t};return{tag:null,value:t}}stringifyNode(t,{level:n,block:r,compact:i,isKey:s}){const o=this.detectType(t),a=o.tag;if(t=o.value,r&&(r=this.flowLevel<0||this.flowLevel>n),typeof t=="string"||t instanceof String)t=t instanceof String?t.valueOf():t,a!=="?"&&(t=this.stringifyScalar(t,{level:n,isKey:s}));else if(fd(t)){const c=this.duplicates.indexOf(t),l=c!==-1;if(l){if(this.usedDuplicates.has(t))return`*ref_${c}`;this.usedDuplicates.add(t)}if((a!==null&&a!=="?"||l||this.indent!==2&&n>0)&&(i=!1),Array.isArray(t)){const u=!this.arrayIndent&&n>0?n-1:n;r&&t.length!==0?(t=this.stringifyBlockSequence(t,{level:u,compact:i}),l&&(t=`&ref_${c}${t}`)):(t=this.stringifyFlowSequence(t,{level:u}),l&&(t=`&ref_${c} ${t}`))}else r&&Object.keys(t).length!==0?(t=this.stringifyBlockMapping(t,{tag:a,level:n,compact:i}),l&&(t=`&ref_${c}${t}`)):(t=this.stringifyFlowMapping(t,{level:n}),l&&(t=`&ref_${c} ${t}`))}else{if(this.skipInvalid)return null;throw new TypeError(`Cannot stringify ${typeof t}`)}return a!==null&&a!=="?"&&(t=`!<${a}> ${t}`),t}stringify(t){if(this.useAnchors){const r=new Set,i=new Set;my(t,r,i),this.duplicates=[...i],this.usedDuplicates=new Set}const n=this.stringifyNode(t,{level:0,block:!0,compact:!0,isKey:!1});return n!==null?`${n}
`:""}}function gy(e,t={}){return new P_({...t,schema:ly.get(t.schema)}).stringify(e)}const pd=Symbol.for("yaml.alias"),Vl=Symbol.for("yaml.document"),Dn=Symbol.for("yaml.map"),yy=Symbol.for("yaml.pair"),Qt=Symbol.for("yaml.scalar"),wi=Symbol.for("yaml.seq"),_t=Symbol.for("yaml.node.type"),xr=e=>!!e&&typeof e=="object"&&e[_t]===pd,qa=e=>!!e&&typeof e=="object"&&e[_t]===Vl,Ds=e=>!!e&&typeof e=="object"&&e[_t]===Dn,je=e=>!!e&&typeof e=="object"&&e[_t]===yy,me=e=>!!e&&typeof e=="object"&&e[_t]===Qt,Ls=e=>!!e&&typeof e=="object"&&e[_t]===wi;function Ce(e){if(e&&typeof e=="object")switch(e[_t]){case Dn:case wi:return!0}return!1}function Ne(e){if(e&&typeof e=="object")switch(e[_t]){case pd:case Dn:case Qt:case wi:return!0}return!1}const vy=e=>(me(e)||Ce(e))&&!!e.anchor,Qn=Symbol("break visit"),j_=Symbol("skip children"),ns=Symbol("remove node");function bi(e,t){const n=R_(t);qa(e)?Pr(null,e.contents,n,Object.freeze([e]))===ns&&(e.contents=null):Pr(null,e,n,Object.freeze([]))}bi.BREAK=Qn;bi.SKIP=j_;bi.REMOVE=ns;function Pr(e,t,n,r){const i=z_(e,t,n,r);if(Ne(i)||je(i))return D_(e,r,i),Pr(e,i,n,r);if(typeof i!="symbol"){if(Ce(t)){r=Object.freeze(r.concat(t));for(let s=0;s<t.items.length;++s){const o=Pr(s,t.items[s],n,r);if(typeof o=="number")s=o-1;else{if(o===Qn)return Qn;o===ns&&(t.items.splice(s,1),s-=1)}}}else if(je(t)){r=Object.freeze(r.concat(t));const s=Pr("key",t.key,n,r);if(s===Qn)return Qn;s===ns&&(t.key=null);const o=Pr("value",t.value,n,r);if(o===Qn)return Qn;o===ns&&(t.value=null)}}return i}function R_(e){return typeof e=="object"&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function z_(e,t,n,r){if(typeof n=="function")return n(e,t,r);if(Ds(t))return n.Map?.(e,t,r);if(Ls(t))return n.Seq?.(e,t,r);if(je(t))return n.Pair?.(e,t,r);if(me(t))return n.Scalar?.(e,t,r);if(xr(t))return n.Alias?.(e,t,r)}function D_(e,t,n){const r=t[t.length-1];if(Ce(r))r.items[e]=n;else if(je(r))e==="key"?r.key=n:r.value=n;else if(qa(r))r.contents=n;else{const i=xr(r)?"alias":"scalar";throw new Error(`Cannot replace node with ${i} parent`)}}const L_={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},F_=e=>e.replace(/[!,[\]{}]/g,t=>L_[t]);class tt{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},tt.defaultYaml,t),this.tags=Object.assign({},tt.defaultTags,n)}clone(){const t=new tt(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){const t=new tt(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:tt.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},tt.defaultTags);break}return t}add(t,n){this.atNextDocument&&(this.yaml={explicit:tt.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},tt.defaultTags),this.atNextDocument=!1);const r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case"%TAG":{if(r.length!==2&&(n(0,"%TAG directive should contain exactly two parts"),r.length<2))return!1;const[s,o]=r;return this.tags[s]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,r.length!==1)return n(0,"%YAML directive should contain exactly one part"),!1;const[s]=r;if(s==="1.1"||s==="1.2")return this.yaml.version=s,!0;{const o=/^\d+\.\d+$/.test(s);return n(6,`Unsupported YAML version ${s}`,o),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(t,n){if(t==="!")return"!";if(t[0]!=="!")return n(`Not a valid tag: ${t}`),null;if(t[1]==="<"){const o=t.slice(2,-1);return o==="!"||o==="!!"?(n(`Verbatim tags aren't resolved, so ${t} is invalid.`),null):(t[t.length-1]!==">"&&n("Verbatim tags must end with a >"),o)}const[,r,i]=t.match(/^(.*!)([^!]*)$/s);i||n(`The ${t} tag has no suffix`);const s=this.tags[r];if(s)try{return s+decodeURIComponent(i)}catch(o){return n(String(o)),null}return r==="!"?t:(n(`Could not resolve tag: ${t}`),null)}tagString(t){for(const[n,r]of Object.entries(this.tags))if(t.startsWith(r))return n+F_(t.substring(r.length));return t[0]==="!"?t:`!<${t}>`}toString(t){const n=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],r=Object.entries(this.tags);let i;if(t&&r.length>0&&Ne(t.contents)){const s={};bi(t.contents,(o,a)=>{Ne(a)&&a.tag&&(s[a.tag]=!0)}),i=Object.keys(s)}else i=[];for(const[s,o]of r)s==="!!"&&o==="tag:yaml.org,2002:"||(!t||i.some(a=>a.startsWith(o)))&&n.push(`%TAG ${s} ${o}`);return n.join(`
`)}}tt.defaultYaml={explicit:!1,version:"1.2"};tt.defaultTags={"!!":"tag:yaml.org,2002:"};function wy(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){const n=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw new Error(n)}return!0}function by(e){const t=new Set;return bi(e,{Value(n,r){r.anchor&&t.add(r.anchor)}}),t}function ky(e,t){for(let n=1;;++n){const r=`${e}${n}`;if(!t.has(r))return r}}function B_(e,t){const n=[],r=new Map;let i=null;return{onAnchor:s=>{n.push(s),i??(i=by(e));const o=ky(t,i);return i.add(o),o},setAnchors:()=>{for(const s of n){const o=r.get(s);if(typeof o=="object"&&o.anchor&&(me(o.node)||Ce(o.node)))o.node.anchor=o.anchor;else{const a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=s,a}}},sourceObjects:r}}function jr(e,t,n,r){if(r&&typeof r=="object")if(Array.isArray(r))for(let i=0,s=r.length;i<s;++i){const o=r[i],a=jr(e,r,String(i),o);a===void 0?delete r[i]:a!==o&&(r[i]=a)}else if(r instanceof Map)for(const i of Array.from(r.keys())){const s=r.get(i),o=jr(e,r,i,s);o===void 0?r.delete(i):o!==s&&r.set(i,o)}else if(r instanceof Set)for(const i of Array.from(r)){const s=jr(e,r,i,i);s===void 0?r.delete(i):s!==i&&(r.delete(i),r.add(s))}else for(const[i,s]of Object.entries(r)){const o=jr(e,r,i,s);o===void 0?delete r[i]:o!==s&&(r[i]=o)}return e.call(t,n,r)}function xt(e,t,n){if(Array.isArray(e))return e.map((r,i)=>xt(r,String(i),n));if(e&&typeof e.toJSON=="function"){if(!n||!vy(e))return e.toJSON(t,n);const r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=s=>{r.res=s,delete n.onCreate};const i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e=="bigint"&&!n?.keep?Number(e):e}class md{constructor(t){Object.defineProperty(this,_t,{value:t})}clone(){const t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(t.range=this.range.slice()),t}toJS(t,{mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:s}={}){if(!qa(t))throw new TypeError("A document argument is required");const o={anchors:new Map,doc:t,keep:!0,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},a=xt(this,"",o);if(typeof i=="function")for(const{count:c,res:l}of o.anchors.values())i(l,c);return typeof s=="function"?jr(s,{"":a},"",a):a}}class gd extends md{constructor(t){super(pd),this.source=t,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(t,n){let r;n?.aliasResolveCache?r=n.aliasResolveCache:(r=[],bi(t,{Node:(s,o)=>{(xr(o)||vy(o))&&r.push(o)}}),n&&(n.aliasResolveCache=r));let i;for(const s of r){if(s===this)break;s.anchor===this.source&&(i=s)}return i}toJSON(t,n){if(!n)return{source:this.source};const{anchors:r,doc:i,maxAliasCount:s}=n,o=this.resolve(i,n);if(!o){const c=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(c)}let a=r.get(o);if(a||(xt(o,null,n),a=r.get(o)),a?.res===void 0){const c="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(c)}if(s>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=Co(i,o,r)),a.count*a.aliasCount>s)){const c="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(c)}return a.res}toString(t,n,r){const i=`*${this.source}`;if(t){if(wy(this.source),t.options.verifyAliasOrder&&!t.anchors.has(this.source)){const s=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(s)}if(t.implicitKey)return`${i} `}return i}}function Co(e,t,n){if(xr(t)){const r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}else if(Ce(t)){let r=0;for(const i of t.items){const s=Co(e,i,n);s>r&&(r=s)}return r}else if(je(t)){const r=Co(e,t.key,n),i=Co(e,t.value,n);return Math.max(r,i)}return 1}const xy=e=>!e||typeof e!="function"&&typeof e!="object";class re extends md{constructor(t){super(Qt),this.value=t}toJSON(t,n){return n?.keep?this.value:xt(this.value,t,n)}toString(){return String(this.value)}}re.BLOCK_FOLDED="BLOCK_FOLDED";re.BLOCK_LITERAL="BLOCK_LITERAL";re.PLAIN="PLAIN";re.QUOTE_DOUBLE="QUOTE_DOUBLE";re.QUOTE_SINGLE="QUOTE_SINGLE";const U_="tag:yaml.org,2002:";function K_(e,t,n){if(t){const r=n.filter(s=>s.tag===t),i=r.find(s=>!s.format)??r[0];if(!i)throw new Error(`Tag ${t} not found`);return i}return n.find(r=>r.identify?.(e)&&!r.format)}function vs(e,t,n){if(qa(e)&&(e=e.contents),Ne(e))return e;if(je(e)){const f=n.schema[Dn].createNode?.(n.schema,null,n);return f.items.push(e),f}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<"u"&&e instanceof BigInt)&&(e=e.valueOf());const{aliasDuplicateObjects:r,onAnchor:i,onTagObj:s,schema:o,sourceObjects:a}=n;let c;if(r&&e&&typeof e=="object"){if(c=a.get(e),c)return c.anchor??(c.anchor=i(e)),new gd(c.anchor);c={anchor:null,node:null},a.set(e,c)}t?.startsWith("!!")&&(t=U_+t.slice(2));let l=K_(e,t,o.tags);if(!l){if(e&&typeof e.toJSON=="function"&&(e=e.toJSON()),!e||typeof e!="object"){const f=new re(e);return c&&(c.node=f),f}l=e instanceof Map?o[Dn]:Symbol.iterator in Object(e)?o[wi]:o[Dn]}s&&(s(l),delete n.onTagObj);const u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from=="function"?l.nodeClass.from(n.schema,e,n):new re(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function ia(e,t,n){let r=n;for(let i=t.length-1;i>=0;--i){const s=t[i];if(typeof s=="number"&&Number.isInteger(s)&&s>=0){const o=[];o[s]=r,r=o}else r=new Map([[s,r]])}return vs(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:e,sourceObjects:new Map})}const Wi=e=>e==null||typeof e=="object"&&!!e[Symbol.iterator]().next().done;class $y extends md{constructor(t,n){super(t),Object.defineProperty(this,"schema",{value:n,configurable:!0,enumerable:!1,writable:!0})}clone(t){const n=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return t&&(n.schema=t),n.items=n.items.map(r=>Ne(r)||je(r)?r.clone(t):r),this.range&&(n.range=this.range.slice()),n}addIn(t,n){if(Wi(t))this.add(n);else{const[r,...i]=t,s=this.get(r,!0);if(Ce(s))s.addIn(i,n);else if(s===void 0&&this.schema)this.set(r,ia(this.schema,i,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`)}}deleteIn(t){const[n,...r]=t;if(r.length===0)return this.delete(n);const i=this.get(n,!0);if(Ce(i))return i.deleteIn(r);throw new Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}getIn(t,n){const[r,...i]=t,s=this.get(r,!0);return i.length===0?!n&&me(s)?s.value:s:Ce(s)?s.getIn(i,n):void 0}hasAllNullValues(t){return this.items.every(n=>{if(!je(n))return!1;const r=n.value;return r==null||t&&me(r)&&r.value==null&&!r.commentBefore&&!r.comment&&!r.tag})}hasIn(t){const[n,...r]=t;if(r.length===0)return this.has(n);const i=this.get(n,!0);return Ce(i)?i.hasIn(r):!1}setIn(t,n){const[r,...i]=t;if(i.length===0)this.set(r,n);else{const s=this.get(r,!0);if(Ce(s))s.setIn(i,n);else if(s===void 0&&this.schema)this.set(r,ia(this.schema,i,n));else throw new Error(`Expected YAML collection at ${r}. Remaining path: ${i}`)}}}const V_=e=>e.replace(/^(?!$)(?: $)?/gm,"#");function an(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}const nr=(e,t,n)=>e.endsWith(`
`)?an(n,t):n.includes(`
`)?`
`+an(n,t):(e.endsWith(" ")?"":" ")+n,Sy="flow",Zl="block",Mo="quoted";function Wa(e,t,n="flow",{indentAtStart:r,lineWidth:i=80,minContentWidth:s=20,onFold:o,onOverflow:a}={}){if(!i||i<0)return e;i<s&&(s=0);const c=Math.max(1+s,1+i-t.length);if(e.length<=c)return e;const l=[],u={};let f=i-t.length;typeof r=="number"&&(r>i-Math.max(2,s)?l.push(0):f=i-r);let d,h,y=!1,p=-1,g=-1,v=-1;n===Zl&&(p=Jh(e,p,t.length),p!==-1&&(f=p+c));for(let x;x=e[p+=1];){if(n===Mo&&x==="\\"){switch(g=p,e[p+1]){case"x":p+=3;break;case"u":p+=5;break;case"U":p+=9;break;default:p+=1}v=p}if(x===`
`)n===Zl&&(p=Jh(e,p,t.length)),f=p+t.length+c,d=void 0;else{if(x===" "&&h&&h!==" "&&h!==`
`&&h!=="	"){const _=e[p+1];_&&_!==" "&&_!==`
`&&_!=="	"&&(d=p)}if(p>=f)if(d)l.push(d),f=d+c,d=void 0;else if(n===Mo){for(;h===" "||h==="	";)h=x,x=e[p+=1],y=!0;const _=p>v+1?p-2:g-1;if(u[_])return e;l.push(_),u[_]=!0,f=_+c,d=void 0}else y=!0}h=x}if(y&&a&&a(),l.length===0)return e;o&&o();let w=e.slice(0,l[0]);for(let x=0;x<l.length;++x){const _=l[x],k=l[x+1]||e.length;_===0?w=`
${t}${e.slice(0,k)}`:(n===Mo&&u[_]&&(w+=`${e[_]}\\`),w+=`
${t}${e.slice(_+1,k)}`)}return w}function Jh(e,t,n){let r=t,i=t+1,s=e[i];for(;s===" "||s==="	";)if(t<i+n)s=e[++t];else{do s=e[++t];while(s&&s!==`
`);r=t,i=t+1,s=e[i]}return r}const Ja=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Ha=e=>/^(%|---|\.\.\.)/m.test(e);function Z_(e,t,n){if(!t||t<0)return!1;const r=t-n,i=e.length;if(i<=r)return!1;for(let s=0,o=0;s<i;++s)if(e[s]===`
`){if(s-o>r)return!0;if(o=s+1,i-o<=r)return!1}return!0}function rs(e,t){const n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;const{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,s=t.indent||(Ha(e)?"  ":"");let o="",a=0;for(let c=0,l=n[c];l;l=n[++c])if(l===" "&&n[c+1]==="\\"&&n[c+2]==="n"&&(o+=n.slice(a,c)+"\\ ",c+=1,a=c,l="\\"),l==="\\")switch(n[c+1]){case"u":{o+=n.slice(a,c);const u=n.substr(c+2,4);switch(u){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:u.substr(0,2)==="00"?o+="\\x"+u.substr(2):o+=n.substr(c,6)}c+=5,a=c+1}break;case"n":if(r||n[c+2]==='"'||n.length<i)c+=1;else{for(o+=n.slice(a,c)+`

`;n[c+2]==="\\"&&n[c+3]==="n"&&n[c+4]!=='"';)o+=`
`,c+=2;o+=s,n[c+2]===" "&&(o+="\\"),c+=1,a=c+1}break;default:c+=1}return o=a?o+n.slice(a):n,r?o:Wa(o,s,Mo,Ja(t,!1))}function ql(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return rs(e,t);const n=t.indent||(Ha(e)?"  ":""),r="'"+e.replace(/'/g,"''").replace(/\n+/g,`$&
${n}`)+"'";return t.implicitKey?r:Wa(r,n,Sy,Ja(t,!1))}function Rr(e,t){const{singleQuote:n}=t.options;let r;if(n===!1)r=rs;else{const i=e.includes('"'),s=e.includes("'");i&&!s?r=ql:s&&!i?r=rs:r=n?ql:rs}return r(e,t)}let Wl;try{Wl=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{Wl=/\n+(?!\n|$)/g}function Po({comment:e,type:t,value:n},r,i,s){const{blockQuote:o,commentString:a,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return Rr(n,r);const l=r.indent||(r.forceBlockIndent||Ha(n)?"  ":""),u=o==="literal"?!0:o==="folded"||t===re.BLOCK_FOLDED?!1:t===re.BLOCK_LITERAL?!0:!Z_(n,c,l.length);if(!n)return u?`|
`:`>
`;let f,d;for(d=n.length;d>0;--d){const k=n[d-1];if(k!==`
`&&k!=="	"&&k!==" ")break}let h=n.substring(d);const y=h.indexOf(`
`);y===-1?f="-":n===h||y!==h.length-1?(f="+",s&&s()):f="",h&&(n=n.slice(0,-h.length),h[h.length-1]===`
`&&(h=h.slice(0,-1)),h=h.replace(Wl,`$&${l}`));let p=!1,g,v=-1;for(g=0;g<n.length;++g){const k=n[g];if(k===" ")p=!0;else if(k===`
`)v=g;else break}let w=n.substring(0,v<g?v+1:g);w&&(n=n.substring(w.length),w=w.replace(/\n+/g,`$&${l}`));let _=(p?l?"2":"1":"")+f;if(e&&(_+=" "+a(e.replace(/ ?[\r\n]+/g," ")),i&&i()),!u){const k=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${l}`);let T=!1;const I=Ja(r,!0);o!=="folded"&&t!==re.BLOCK_FOLDED&&(I.onOverflow=()=>{T=!0});const N=Wa(`${w}${k}${h}`,l,Zl,I);if(!T)return`>${_}
${l}${N}`}return n=n.replace(/\n+/g,`$&${l}`),`|${_}
${l}${w}${n}${h}`}function q_(e,t,n,r){const{type:i,value:s}=e,{actualString:o,implicitKey:a,indent:c,indentStep:l,inFlow:u}=t;if(a&&s.includes(`
`)||u&&/[[\]{},]/.test(s))return Rr(s,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(s))return a||u||!s.includes(`
`)?Rr(s,t):Po(e,t,n,r);if(!a&&!u&&i!==re.PLAIN&&s.includes(`
`))return Po(e,t,n,r);if(Ha(s)){if(c==="")return t.forceBlockIndent=!0,Po(e,t,n,r);if(a&&c===l)return Rr(s,t)}const f=s.replace(/\n+/g,`$&
${c}`);if(o){const d=p=>p.default&&p.tag!=="tag:yaml.org,2002:str"&&p.test?.test(f),{compat:h,tags:y}=t.doc.schema;if(y.some(d)||h?.some(d))return Rr(s,t)}return a?f:Wa(f,c,Sy,Ja(t,!1))}function yd(e,t,n,r){const{implicitKey:i,inFlow:s}=t,o=typeof e.value=="string"?e:Object.assign({},e,{value:String(e.value)});let{type:a}=e;a!==re.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(a=re.QUOTE_DOUBLE);const c=u=>{switch(u){case re.BLOCK_FOLDED:case re.BLOCK_LITERAL:return i||s?Rr(o.value,t):Po(o,t,n,r);case re.QUOTE_DOUBLE:return rs(o.value,t);case re.QUOTE_SINGLE:return ql(o.value,t);case re.PLAIN:return q_(o,t,n,r);default:return null}};let l=c(a);if(l===null){const{defaultKeyType:u,defaultStringType:f}=t.options,d=i&&u||f;if(l=c(d),l===null)throw new Error(`Unsupported default string type ${d}`)}return l}function Ty(e,t){const n=Object.assign({blockQuote:!0,commentString:V_,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:"true",verifyAliasOrder:!0},e.schema.toStringOptions,t);let r;switch(n.collectionStyle){case"block":r=!1;break;case"flow":r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?" ":"",indent:"",indentStep:typeof n.indent=="number"?" ".repeat(n.indent):"  ",inFlow:r,options:n}}function W_(e,t){if(t.tag){const i=e.filter(s=>s.tag===t.tag);if(i.length>0)return i.find(s=>s.format===t.format)??i[0]}let n,r;if(me(t)){r=t.value;let i=e.filter(s=>s.identify?.(r));if(i.length>1){const s=i.filter(o=>o.test);s.length>0&&(i=s)}n=i.find(s=>s.format===t.format)??i.find(s=>!s.format)}else r=t,n=e.find(i=>i.nodeClass&&r instanceof i.nodeClass);if(!n){const i=r?.constructor?.name??(r===null?"null":typeof r);throw new Error(`Tag not resolved for ${i} value`)}return n}function J_(e,t,{anchors:n,doc:r}){if(!r.directives)return"";const i=[],s=(me(e)||Ce(e))&&e.anchor;s&&wy(s)&&(n.add(s),i.push(`&${s}`));const o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(" ")}function ni(e,t,n,r){if(je(e))return e.toString(t,n,r);if(xr(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw new TypeError("Cannot stringify circular structure without alias nodes");t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i;const s=Ne(e)?e:t.doc.createNode(e,{onTagObj:c=>i=c});i??(i=W_(t.doc.schema.tags,s));const o=J_(s,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);const a=typeof i.stringify=="function"?i.stringify(s,t,n,r):me(s)?yd(s,t,n,r):s.toString(t,n,r);return o?me(s)||a[0]==="{"||a[0]==="["?`${o} ${a}`:`${o}
${t.indent}${a}`:a}function H_({key:e,value:t},n,r,i){const{allNullValues:s,doc:o,indent:a,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:f}}=n;let d=Ne(e)&&e.comment||null;if(f){if(d)throw new Error("With simple keys, key nodes cannot have comments");if(Ce(e)||!Ne(e)&&typeof e=="object"){const I="With simple keys, collection cannot be used as a key value";throw new Error(I)}}let h=!f&&(!e||d&&t==null&&!n.inFlow||Ce(e)||(me(e)?e.type===re.BLOCK_FOLDED||e.type===re.BLOCK_LITERAL:typeof e=="object"));n=Object.assign({},n,{allNullValues:!1,implicitKey:!h&&(f||!s),indent:a+c});let y=!1,p=!1,g=ni(e,n,()=>y=!0,()=>p=!0);if(!h&&!n.inFlow&&g.length>1024){if(f)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");h=!0}if(n.inFlow){if(s||t==null)return y&&r&&r(),g===""?"?":h?`? ${g}`:g}else if(s&&!f||t==null&&h)return g=`? ${g}`,d&&!y?g+=nr(g,n.indent,l(d)):p&&i&&i(),g;y&&(d=null),h?(d&&(g+=nr(g,n.indent,l(d))),g=`? ${g}
${a}:`):(g=`${g}:`,d&&(g+=nr(g,n.indent,l(d))));let v,w,x;Ne(t)?(v=!!t.spaceBefore,w=t.commentBefore,x=t.comment):(v=!1,w=null,x=null,t&&typeof t=="object"&&(t=o.createNode(t))),n.implicitKey=!1,!h&&!d&&me(t)&&(n.indentAtStart=g.length+1),p=!1,!u&&c.length>=2&&!n.inFlow&&!h&&Ls(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let _=!1;const k=ni(t,n,()=>_=!0,()=>p=!0);let T=" ";if(d||v||w){if(T=v?`
`:"",w){const I=l(w);T+=`
${an(I,n.indent)}`}k===""&&!n.inFlow?T===`
`&&x&&(T=`

`):T+=`
${n.indent}`}else if(!h&&Ce(t)){const I=k[0],N=k.indexOf(`
`),S=N!==-1,O=n.inFlow??t.flow??t.items.length===0;if(S||!O){let M=!1;if(S&&(I==="&"||I==="!")){let P=k.indexOf(" ");I==="&"&&P!==-1&&P<N&&k[P+1]==="!"&&(P=k.indexOf(" ",P+1)),(P===-1||N<P)&&(M=!0)}M||(T=`
${n.indent}`)}}else(k===""||k[0]===`
`)&&(T="");return g+=T+k,n.inFlow?_&&r&&r():x&&!_?g+=nr(g,n.indent,l(x)):p&&i&&i(),g}function G_(e,t){(e==="debug"||e==="warn")&&console.warn(t)}const lo="<<",fn={identify:e=>e===lo||typeof e=="symbol"&&e.description===lo,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new re(Symbol(lo)),{addToJSMap:_y}),stringify:()=>lo},Y_=(e,t)=>(fn.identify(t)||me(t)&&(!t.type||t.type===re.PLAIN)&&fn.identify(t.value))&&e?.doc.schema.tags.some(n=>n.tag===fn.tag&&n.default);function _y(e,t,n){if(n=e&&xr(n)?n.resolve(e.doc):n,Ls(n))for(const r of n.items)Rc(e,t,r);else if(Array.isArray(n))for(const r of n)Rc(e,t,r);else Rc(e,t,n)}function Rc(e,t,n){const r=e&&xr(n)?n.resolve(e.doc):n;if(!Ds(r))throw new Error("Merge sources must be maps or map aliases");const i=r.toJSON(null,e,Map);for(const[s,o]of i)t instanceof Map?t.has(s)||t.set(s,o):t instanceof Set?t.add(s):Object.prototype.hasOwnProperty.call(t,s)||Object.defineProperty(t,s,{value:o,writable:!0,enumerable:!0,configurable:!0});return t}function Ny(e,t,{key:n,value:r}){if(Ne(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(Y_(e,n))_y(e,t,r);else{const i=xt(n,"",e);if(t instanceof Map)t.set(i,xt(r,i,e));else if(t instanceof Set)t.add(i);else{const s=X_(n,i,e),o=xt(r,s,e);s in t?Object.defineProperty(t,s,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[s]=o}}return t}function X_(e,t,n){if(t===null)return"";if(typeof t!="object")return String(t);if(Ne(e)&&n?.doc){const r=Ty(n.doc,{});r.anchors=new Set;for(const s of n.anchors.keys())r.anchors.add(s.anchor);r.inFlow=!0,r.inStringifyKey=!0;const i=e.toString(r);if(!n.mapKeyWarned){let s=JSON.stringify(i);s.length>40&&(s=s.substring(0,36)+'..."'),G_(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${s}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return i}return JSON.stringify(t)}function vd(e,t,n){const r=vs(e,void 0,n),i=vs(t,void 0,n);return new it(r,i)}class it{constructor(t,n=null){Object.defineProperty(this,_t,{value:yy}),this.key=t,this.value=n}clone(t){let{key:n,value:r}=this;return Ne(n)&&(n=n.clone(t)),Ne(r)&&(r=r.clone(t)),new it(n,r)}toJSON(t,n){const r=n?.mapAsMap?new Map:{};return Ny(n,r,this)}toString(t,n,r){return t?.doc?H_(this,t,n,r):JSON.stringify(this)}}function Ey(e,t,n){return(t.inFlow??e.flow?eN:Q_)(e,t,n)}function Q_({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:s,onChompKeep:o,onComment:a}){const{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:s,type:null});let f=!1;const d=[];for(let y=0;y<t.length;++y){const p=t[y];let g=null;if(Ne(p))!f&&p.spaceBefore&&d.push(""),sa(n,d,p.commentBefore,f),p.comment&&(g=p.comment);else if(je(p)){const w=Ne(p.key)?p.key:null;w&&(!f&&w.spaceBefore&&d.push(""),sa(n,d,w.commentBefore,f))}f=!1;let v=ni(p,u,()=>g=null,()=>f=!0);g&&(v+=nr(v,s,l(g))),f&&g&&(f=!1),d.push(r+v)}let h;if(d.length===0)h=i.start+i.end;else{h=d[0];for(let y=1;y<d.length;++y){const p=d[y];h+=p?`
${c}${p}`:`
`}}return e?(h+=`
`+an(l(e),c),a&&a()):f&&o&&o(),h}function eN({items:e},t,{flowChars:n,itemIndent:r}){const{indent:i,indentStep:s,flowCollectionPadding:o,options:{commentString:a}}=t;r+=s;const c=Object.assign({},t,{indent:r,inFlow:!0,type:null});let l=!1,u=0;const f=[];for(let y=0;y<e.length;++y){const p=e[y];let g=null;if(Ne(p))p.spaceBefore&&f.push(""),sa(t,f,p.commentBefore,!1),p.comment&&(g=p.comment);else if(je(p)){const w=Ne(p.key)?p.key:null;w&&(w.spaceBefore&&f.push(""),sa(t,f,w.commentBefore,!1),w.comment&&(l=!0));const x=Ne(p.value)?p.value:null;x?(x.comment&&(g=x.comment),x.commentBefore&&(l=!0)):p.value==null&&w?.comment&&(g=w.comment)}g&&(l=!0);let v=ni(p,c,()=>g=null);l||(l=f.length>u||v.includes(`
`)),y<e.length-1?v+=",":t.options.trailingComma&&(t.options.lineWidth>0&&(l||(l=f.reduce((w,x)=>w+x.length+2,2)+(v.length+2)>t.options.lineWidth)),l&&(v+=",")),g&&(v+=nr(v,r,a(g))),f.push(v),u=f.length}const{start:d,end:h}=n;if(f.length===0)return d+h;if(!l){const y=f.reduce((p,g)=>p+g.length+2,2);l=t.options.lineWidth>0&&y>t.options.lineWidth}if(l){let y=d;for(const p of f)y+=p?`
${s}${i}${p}`:`
`;return`${y}
${i}${h}`}else return`${d}${o}${f.join(" ")}${o}${h}`}function sa({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,"")),r){const s=an(t(r),e);n.push(s.trimStart())}}function rr(e,t){const n=me(t)?t.value:t;for(const r of e)if(je(r)&&(r.key===t||r.key===n||me(r.key)&&r.key.value===n))return r}class kt extends $y{static get tagName(){return"tag:yaml.org,2002:map"}constructor(t){super(Dn,t),this.items=[]}static from(t,n,r){const{keepUndefined:i,replacer:s}=r,o=new this(t),a=(c,l)=>{if(typeof s=="function")l=s.call(n,c,l);else if(Array.isArray(s)&&!s.includes(c))return;(l!==void 0||i)&&o.items.push(vd(c,l,r))};if(n instanceof Map)for(const[c,l]of n)a(c,l);else if(n&&typeof n=="object")for(const c of Object.keys(n))a(c,n[c]);return typeof t.sortMapEntries=="function"&&o.items.sort(t.sortMapEntries),o}add(t,n){let r;je(t)?r=t:!t||typeof t!="object"||!("key"in t)?r=new it(t,t?.value):r=new it(t.key,t.value);const i=rr(this.items,r.key),s=this.schema?.sortMapEntries;if(i){if(!n)throw new Error(`Key ${r.key} already set`);me(i.value)&&xy(r.value)?i.value.value=r.value:i.value=r.value}else if(s){const o=this.items.findIndex(a=>s(r,a)<0);o===-1?this.items.push(r):this.items.splice(o,0,r)}else this.items.push(r)}delete(t){const n=rr(this.items,t);return n?this.items.splice(this.items.indexOf(n),1).length>0:!1}get(t,n){const i=rr(this.items,t)?.value;return(!n&&me(i)?i.value:i)??void 0}has(t){return!!rr(this.items,t)}set(t,n){this.add(new it(t,n),!0)}toJSON(t,n,r){const i=r?new r:n?.mapAsMap?new Map:{};n?.onCreate&&n.onCreate(i);for(const s of this.items)Ny(n,i,s);return i}toString(t,n,r){if(!t)return JSON.stringify(this);for(const i of this.items)if(!je(i))throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);return!t.allNullValues&&this.hasAllNullValues(!1)&&(t=Object.assign({},t,{allNullValues:!0})),Ey(this,t,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:t.indent||"",onChompKeep:r,onComment:n})}}const ki={collection:"map",default:!0,nodeClass:kt,tag:"tag:yaml.org,2002:map",resolve(e,t){return Ds(e)||t("Expected a mapping for this tag"),e},createNode:(e,t,n)=>kt.from(e,t,n)};class mr extends $y{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(t){super(wi,t),this.items=[]}add(t){this.items.push(t)}delete(t){const n=uo(t);return typeof n!="number"?!1:this.items.splice(n,1).length>0}get(t,n){const r=uo(t);if(typeof r!="number")return;const i=this.items[r];return!n&&me(i)?i.value:i}has(t){const n=uo(t);return typeof n=="number"&&n<this.items.length}set(t,n){const r=uo(t);if(typeof r!="number")throw new Error(`Expected a valid index, not ${t}.`);const i=this.items[r];me(i)&&xy(n)?i.value=n:this.items[r]=n}toJSON(t,n){const r=[];n?.onCreate&&n.onCreate(r);let i=0;for(const s of this.items)r.push(xt(s,String(i++),n));return r}toString(t,n,r){return t?Ey(this,t,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(t.indent||"")+"  ",onChompKeep:r,onComment:n}):JSON.stringify(this)}static from(t,n,r){const{replacer:i}=r,s=new this(t);if(n&&Symbol.iterator in Object(n)){let o=0;for(let a of n){if(typeof i=="function"){const c=n instanceof Set?a:String(o++);a=i.call(n,c,a)}s.items.push(vs(a,void 0,r))}}return s}}function uo(e){let t=me(e)?e.value:e;return t&&typeof t=="string"&&(t=Number(t)),typeof t=="number"&&Number.isInteger(t)&&t>=0?t:null}const xi={collection:"seq",default:!0,nodeClass:mr,tag:"tag:yaml.org,2002:seq",resolve(e,t){return Ls(e)||t("Expected a sequence for this tag"),e},createNode:(e,t,n)=>mr.from(e,t,n)},Ga={identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),yd(e,t,n,r)}},Ya={identify:e=>e==null,createNode:()=>new re(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new re(null),stringify:({source:e},t)=>typeof e=="string"&&Ya.test.test(e)?e:t.options.nullStr},wd={identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new re(e[0]==="t"||e[0]==="T"),stringify({source:e,value:t},n){if(e&&wd.test.test(e)){const r=e[0]==="t"||e[0]==="T";if(t===r)return e}return t?n.options.trueStr:n.options.falseStr}};function Lt({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r=="bigint")return String(r);const i=typeof r=="number"?r:Number(r);if(!isFinite(i))return isNaN(i)?".nan":i<0?"-.inf":".inf";let s=Object.is(r,-0)?"-0":JSON.stringify(r);if(!e&&t&&(!n||n==="tag:yaml.org,2002:float")&&/^\d/.test(s)){let o=s.indexOf(".");o<0&&(o=s.length,s+=".");let a=t-(s.length-o-1);for(;a-- >0;)s+="0"}return s}const Ay={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Lt},Oy={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){const t=Number(e.value);return isFinite(t)?t.toExponential():Lt(e)}},Iy={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){const t=new re(parseFloat(e)),n=e.indexOf(".");return n!==-1&&e[e.length-1]==="0"&&(t.minFractionDigits=e.length-n-1),t},stringify:Lt},Xa=e=>typeof e=="bigint"||Number.isInteger(e),bd=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function Cy(e,t,n){const{value:r}=e;return Xa(r)&&r>=0?n+r.toString(t):Lt(e)}const My={identify:e=>Xa(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(e,t,n)=>bd(e,2,8,n),stringify:e=>Cy(e,8,"0o")},Py={identify:Xa,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>bd(e,0,10,n),stringify:Lt},jy={identify:e=>Xa(e)&&e>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>bd(e,2,16,n),stringify:e=>Cy(e,16,"0x")},tN=[ki,xi,Ga,Ya,wd,My,Py,jy,Ay,Oy,Iy];function Hh(e){return typeof e=="bigint"||Number.isInteger(e)}const fo=({value:e})=>JSON.stringify(e),nN=[{identify:e=>typeof e=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:e=>e,stringify:fo},{identify:e=>e==null,createNode:()=>new re(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:fo},{identify:e=>typeof e=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:e=>e==="true",stringify:fo},{identify:Hh,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Hh(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:fo}],rN={default:!0,tag:"",test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}},iN=[ki,xi].concat(nN,rN),kd={identify:e=>e instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(e,t){if(typeof atob=="function"){const n=atob(e.replace(/[\n\r]/g,"")),r=new Uint8Array(n.length);for(let i=0;i<n.length;++i)r[i]=n.charCodeAt(i);return r}else return t("This environment does not support reading binary tags; either Buffer or atob is required"),e},stringify({comment:e,type:t,value:n},r,i,s){if(!n)return"";const o=n;let a;if(typeof btoa=="function"){let c="";for(let l=0;l<o.length;++l)c+=String.fromCharCode(o[l]);a=btoa(c)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(t??(t=re.BLOCK_LITERAL),t!==re.QUOTE_DOUBLE){const c=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),l=Math.ceil(a.length/c),u=new Array(l);for(let f=0,d=0;f<l;++f,d+=c)u[f]=a.substr(d,c);a=u.join(t===re.BLOCK_LITERAL?`
`:" ")}return yd({comment:e,type:t,value:a},r,i,s)}};function Ry(e,t){if(Ls(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!je(r)){if(Ds(r)){r.items.length>1&&t("Each pair must have its own sequence indicator");const i=r.items[0]||new it(new re(null));if(r.commentBefore&&(i.key.commentBefore=i.key.commentBefore?`${r.commentBefore}
${i.key.commentBefore}`:r.commentBefore),r.comment){const s=i.value??i.key;s.comment=s.comment?`${r.comment}
${s.comment}`:r.comment}r=i}e.items[n]=je(r)?r:new it(r)}}else t("Expected a sequence for this tag");return e}function zy(e,t,n){const{replacer:r}=n,i=new mr(e);i.tag="tag:yaml.org,2002:pairs";let s=0;if(t&&Symbol.iterator in Object(t))for(let o of t){typeof r=="function"&&(o=r.call(t,String(s++),o));let a,c;if(Array.isArray(o))if(o.length===2)a=o[0],c=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){const l=Object.keys(o);if(l.length===1)a=l[0],c=o[a];else throw new TypeError(`Expected tuple with one key, not ${l.length} keys`)}else a=o;i.items.push(vd(a,c,n))}return i}const xd={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:Ry,createNode:zy};class Zr extends mr{constructor(){super(),this.add=kt.prototype.add.bind(this),this.delete=kt.prototype.delete.bind(this),this.get=kt.prototype.get.bind(this),this.has=kt.prototype.has.bind(this),this.set=kt.prototype.set.bind(this),this.tag=Zr.tag}toJSON(t,n){if(!n)return super.toJSON(t);const r=new Map;n?.onCreate&&n.onCreate(r);for(const i of this.items){let s,o;if(je(i)?(s=xt(i.key,"",n),o=xt(i.value,s,n)):s=xt(i,"",n),r.has(s))throw new Error("Ordered maps must not include duplicate keys");r.set(s,o)}return r}static from(t,n,r){const i=zy(t,n,r),s=new this;return s.items=i.items,s}}Zr.tag="tag:yaml.org,2002:omap";const $d={collection:"seq",identify:e=>e instanceof Map,nodeClass:Zr,default:!1,tag:"tag:yaml.org,2002:omap",resolve(e,t){const n=Ry(e,t),r=[];for(const{key:i}of n.items)me(i)&&(r.includes(i.value)?t(`Ordered maps must not include duplicate keys: ${i.value}`):r.push(i.value));return Object.assign(new Zr,n)},createNode:(e,t,n)=>Zr.from(e,t,n)};function Dy({value:e,source:t},n){return t&&(e?Ly:Fy).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}const Ly={identify:e=>e===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new re(!0),stringify:Dy},Fy={identify:e=>e===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new re(!1),stringify:Dy},sN={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()==="nan"?NaN:e[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:Lt},oN={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,"")),stringify(e){const t=Number(e.value);return isFinite(t)?t.toExponential():Lt(e)}},aN={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){const t=new re(parseFloat(e.replace(/_/g,""))),n=e.indexOf(".");if(n!==-1){const r=e.substring(n+1).replace(/_/g,"");r[r.length-1]==="0"&&(t.minFractionDigits=r.length)}return t},stringify:Lt},Fs=e=>typeof e=="bigint"||Number.isInteger(e);function Qa(e,t,n,{intAsBigInt:r}){const i=e[0];if((i==="-"||i==="+")&&(t+=1),e=e.substring(t).replace(/_/g,""),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`;break}const o=BigInt(e);return i==="-"?BigInt(-1)*o:o}const s=parseInt(e,n);return i==="-"?-1*s:s}function Sd(e,t,n){const{value:r}=e;if(Fs(r)){const i=r.toString(t);return r<0?"-"+n+i.substr(1):n+i}return Lt(e)}const cN={identify:Fs,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Qa(e,2,2,n),stringify:e=>Sd(e,2,"0b")},lN={identify:Fs,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Qa(e,1,8,n),stringify:e=>Sd(e,8,"0")},uN={identify:Fs,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Qa(e,0,10,n),stringify:Lt},dN={identify:Fs,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Qa(e,2,16,n),stringify:e=>Sd(e,16,"0x")};class qr extends kt{constructor(t){super(t),this.tag=qr.tag}add(t){let n;je(t)?n=t:t&&typeof t=="object"&&"key"in t&&"value"in t&&t.value===null?n=new it(t.key,null):n=new it(t,null),rr(this.items,n.key)||this.items.push(n)}get(t,n){const r=rr(this.items,t);return!n&&je(r)?me(r.key)?r.key.value:r.key:r}set(t,n){if(typeof n!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);const r=rr(this.items,t);r&&!n?this.items.splice(this.items.indexOf(r),1):!r&&n&&this.items.push(new it(t))}toJSON(t,n){return super.toJSON(t,n,Set)}toString(t,n,r){if(!t)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},t,{allNullValues:!0}),n,r);throw new Error("Set items must all have null values")}static from(t,n,r){const{replacer:i}=r,s=new this(t);if(n&&Symbol.iterator in Object(n))for(let o of n)typeof i=="function"&&(o=i.call(n,o,o)),s.items.push(vd(o,null,r));return s}}qr.tag="tag:yaml.org,2002:set";const Td={collection:"map",identify:e=>e instanceof Set,nodeClass:qr,default:!1,tag:"tag:yaml.org,2002:set",createNode:(e,t,n)=>qr.from(e,t,n),resolve(e,t){if(Ds(e)){if(e.hasAllNullValues(!0))return Object.assign(new qr,e);t("Set items must all have null values")}else t("Expected a mapping for this tag");return e}};function _d(e,t){const n=e[0],r=n==="-"||n==="+"?e.substring(1):e,i=o=>t?BigInt(o):Number(o),s=r.replace(/_/g,"").split(":").reduce((o,a)=>o*i(60)+i(a),i(0));return n==="-"?i(-1)*s:s}function By(e){let{value:t}=e,n=o=>o;if(typeof t=="bigint")n=o=>BigInt(o);else if(isNaN(t)||!isFinite(t))return Lt(e);let r="";t<0&&(r="-",t*=n(-1));const i=n(60),s=[t%i];return t<60?s.unshift(0):(t=(t-s[0])/i,s.unshift(t%i),t>=60&&(t=(t-s[0])/i,s.unshift(t))),r+s.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const Uy={identify:e=>typeof e=="bigint"||Number.isInteger(e),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>_d(e,n),stringify:By},Ky={identify:e=>typeof e=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>_d(e,!1),stringify:By},ec={identify:e=>e instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(e){const t=e.match(ec.test);if(!t)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,n,r,i,s,o,a]=t.map(Number),c=t[7]?Number((t[7]+"00").substr(1,3)):0;let l=Date.UTC(n,r-1,i,s||0,o||0,a||0,c);const u=t[8];if(u&&u!=="Z"){let f=_d(u,!1);Math.abs(f)<30&&(f*=60),l-=6e4*f}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,"")??""},Gh=[ki,xi,Ga,Ya,Ly,Fy,cN,lN,uN,dN,sN,oN,aN,kd,fn,$d,xd,Td,Uy,Ky,ec],Yh=new Map([["core",tN],["failsafe",[ki,xi,Ga]],["json",iN],["yaml11",Gh],["yaml-1.1",Gh]]),Xh={binary:kd,bool:wd,float:Iy,floatExp:Oy,floatNaN:Ay,floatTime:Ky,int:Py,intHex:jy,intOct:My,intTime:Uy,map:ki,merge:fn,null:Ya,omap:$d,pairs:xd,seq:xi,set:Td,timestamp:ec},fN={"tag:yaml.org,2002:binary":kd,"tag:yaml.org,2002:merge":fn,"tag:yaml.org,2002:omap":$d,"tag:yaml.org,2002:pairs":xd,"tag:yaml.org,2002:set":Td,"tag:yaml.org,2002:timestamp":ec};function zc(e,t,n){const r=Yh.get(t);if(r&&!e)return n&&!r.includes(fn)?r.concat(fn):r.slice();let i=r;if(!i)if(Array.isArray(e))i=[];else{const s=Array.from(Yh.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`)}if(Array.isArray(e))for(const s of e)i=i.concat(s);else typeof e=="function"&&(i=e(i.slice()));return n&&(i=i.concat(fn)),i.reduce((s,o)=>{const a=typeof o=="string"?Xh[o]:o;if(!a){const c=JSON.stringify(o),l=Object.keys(Xh).map(u=>JSON.stringify(u)).join(", ");throw new Error(`Unknown custom tag ${c}; use one of ${l}`)}return s.includes(a)||s.push(a),s},[])}const hN=(e,t)=>e.key<t.key?-1:e.key>t.key?1:0;class Nd{constructor({compat:t,customTags:n,merge:r,resolveKnownTags:i,schema:s,sortMapEntries:o,toStringDefaults:a}){this.compat=Array.isArray(t)?zc(t,"compat"):t?zc(null,t):null,this.name=typeof s=="string"&&s||"core",this.knownTags=i?fN:{},this.tags=zc(n,this.name,r),this.toStringOptions=a??null,Object.defineProperty(this,Dn,{value:ki}),Object.defineProperty(this,Qt,{value:Ga}),Object.defineProperty(this,wi,{value:xi}),this.sortMapEntries=typeof o=="function"?o:o===!0?hN:null}clone(){const t=Object.create(Nd.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}}function pN(e,t){const n=[];let r=t.directives===!0;if(t.directives!==!1&&e.directives){const c=e.directives.toString(e);c?(n.push(c),r=!0):e.directives.docStart&&(r=!0)}r&&n.push("---");const i=Ty(e,t),{commentString:s}=i.options;if(e.commentBefore){n.length!==1&&n.unshift("");const c=s(e.commentBefore);n.unshift(an(c,""))}let o=!1,a=null;if(e.contents){if(Ne(e.contents)){if(e.contents.spaceBefore&&r&&n.push(""),e.contents.commentBefore){const u=s(e.contents.commentBefore);n.push(an(u,""))}i.forceBlockIndent=!!e.comment,a=e.contents.comment}const c=a?void 0:()=>o=!0;let l=ni(e.contents,i,()=>a=null,c);a&&(l+=nr(l,"",s(a))),(l[0]==="|"||l[0]===">")&&n[n.length-1]==="---"?n[n.length-1]=`--- ${l}`:n.push(l)}else n.push(ni(e.contents,i));if(e.directives?.docEnd)if(e.comment){const c=s(e.comment);c.includes(`
`)?(n.push("..."),n.push(an(c,""))):n.push(`... ${c}`)}else n.push("...");else{let c=e.comment;c&&o&&(c=c.replace(/^\n+/,"")),c&&((!o||a)&&n[n.length-1]!==""&&n.push(""),n.push(an(s(c),"")))}return n.join(`
`)+`
`}class tc{constructor(t,n,r){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,_t,{value:Vl});let i=null;typeof n=="function"||Array.isArray(n)?i=n:r===void 0&&n&&(r=n,n=void 0);const s=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},r);this.options=s;let{version:o}=s;r?._directives?(this.directives=r._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new tt({version:o}),this.setSchema(o,r),this.contents=t===void 0?null:this.createNode(t,i,r)}clone(){const t=Object.create(tc.prototype,{[_t]:{value:Vl}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=Ne(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(t){Er(this.contents)&&this.contents.add(t)}addIn(t,n){Er(this.contents)&&this.contents.addIn(t,n)}createAlias(t,n){if(!t.anchor){const r=by(this);t.anchor=!n||r.has(n)?ky(n||"a",r):n}return new gd(t.anchor)}createNode(t,n,r){let i;if(typeof n=="function")t=n.call({"":t},"",t),i=n;else if(Array.isArray(n)){const g=w=>typeof w=="number"||w instanceof String||w instanceof Number,v=n.filter(g).map(String);v.length>0&&(n=n.concat(v)),i=n}else r===void 0&&n&&(r=n,n=void 0);const{aliasDuplicateObjects:s,anchorPrefix:o,flow:a,keepUndefined:c,onTagObj:l,tag:u}=r??{},{onAnchor:f,setAnchors:d,sourceObjects:h}=B_(this,o||"a"),y={aliasDuplicateObjects:s??!0,keepUndefined:c??!1,onAnchor:f,onTagObj:l,replacer:i,schema:this.schema,sourceObjects:h},p=vs(t,u,y);return a&&Ce(p)&&(p.flow=!0),d(),p}createPair(t,n,r={}){const i=this.createNode(t,null,r),s=this.createNode(n,null,r);return new it(i,s)}delete(t){return Er(this.contents)?this.contents.delete(t):!1}deleteIn(t){return Wi(t)?this.contents==null?!1:(this.contents=null,!0):Er(this.contents)?this.contents.deleteIn(t):!1}get(t,n){return Ce(this.contents)?this.contents.get(t,n):void 0}getIn(t,n){return Wi(t)?!n&&me(this.contents)?this.contents.value:this.contents:Ce(this.contents)?this.contents.getIn(t,n):void 0}has(t){return Ce(this.contents)?this.contents.has(t):!1}hasIn(t){return Wi(t)?this.contents!==void 0:Ce(this.contents)?this.contents.hasIn(t):!1}set(t,n){this.contents==null?this.contents=ia(this.schema,[t],n):Er(this.contents)&&this.contents.set(t,n)}setIn(t,n){Wi(t)?this.contents=n:this.contents==null?this.contents=ia(this.schema,Array.from(t),n):Er(this.contents)&&this.contents.setIn(t,n)}setSchema(t,n={}){typeof t=="number"&&(t=String(t));let r;switch(t){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new tt({version:"1.1"}),r={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=t:this.directives=new tt({version:t}),r={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,r=null;break;default:{const i=JSON.stringify(t);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`)}}if(n.schema instanceof Object)this.schema=n.schema;else if(r)this.schema=new Nd(Object.assign(r,n));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:t,jsonArg:n,mapAsMap:r,maxAliasCount:i,onAnchor:s,reviver:o}={}){const a={anchors:new Map,doc:this,keep:!t,mapAsMap:r===!0,mapKeyWarned:!1,maxAliasCount:typeof i=="number"?i:100},c=xt(this.contents,n??"",a);if(typeof s=="function")for(const{count:l,res:u}of a.anchors.values())s(u,l);return typeof o=="function"?jr(o,{"":c},"",c):c}toJSON(t,n){return this.toJS({json:!0,jsonArg:t,mapAsMap:!1,onAnchor:n})}toString(t={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in t&&(!Number.isInteger(t.indent)||Number(t.indent)<=0)){const n=JSON.stringify(t.indent);throw new Error(`"indent" option must be a positive integer, not ${n}`)}return pN(this,t)}}function Er(e){if(Ce(e))return!0;throw new Error("Expected a YAML collection as document contents")}class Vy extends Error{constructor(t,n,r,i){super(),this.name=t,this.code=r,this.message=i,this.pos=n}}class Ji extends Vy{constructor(t,n,r){super("YAMLParseError",t,n,r)}}class mN extends Vy{constructor(t,n,r){super("YAMLWarning",t,n,r)}}const Qh=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(a=>t.linePos(a));const{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let s=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,"");if(s>=60&&o.length>80){const a=Math.min(s-39,o.length-79);o="…"+o.substring(a),s-=a-1}if(o.length>80&&(o=o.substring(0,79)+"…"),r>1&&/^ *$/.test(o.substring(0,s))){let a=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);a.length>80&&(a=a.substring(0,79)+`…
`),o=a+o}if(/[^ ]/.test(o)){let a=1;const c=n.linePos[1];c?.line===r&&c.col>i&&(a=Math.max(1,Math.min(c.col-i,80-s)));const l=" ".repeat(s)+"^".repeat(a);n.message+=`:

${o}
${l}
`}};function ri(e,{flow:t,indicator:n,next:r,offset:i,onError:s,parentIndent:o,startOnNewline:a}){let c=!1,l=a,u=a,f="",d="",h=!1,y=!1,p=null,g=null,v=null,w=null,x=null,_=null,k=null;for(const N of e)switch(y&&(N.type!=="space"&&N.type!=="newline"&&N.type!=="comma"&&s(N.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),y=!1),p&&(l&&N.type!=="comment"&&N.type!=="newline"&&s(p,"TAB_AS_INDENT","Tabs are not allowed as indentation"),p=null),N.type){case"space":!t&&(n!=="doc-start"||r?.type!=="flow-collection")&&N.source.includes("	")&&(p=N),u=!0;break;case"comment":{u||s(N,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const S=N.source.substring(1)||" ";f?f+=d+S:f=S,d="",l=!1;break}case"newline":l?f?f+=N.source:(!_||n!=="seq-item-ind")&&(c=!0):d+=N.source,l=!0,h=!0,(g||v)&&(w=N),u=!0;break;case"anchor":g&&s(N,"MULTIPLE_ANCHORS","A node can have at most one anchor"),N.source.endsWith(":")&&s(N.offset+N.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),g=N,k??(k=N.offset),l=!1,u=!1,y=!0;break;case"tag":{v&&s(N,"MULTIPLE_TAGS","A node can have at most one tag"),v=N,k??(k=N.offset),l=!1,u=!1,y=!0;break}case n:(g||v)&&s(N,"BAD_PROP_ORDER",`Anchors and tags must be after the ${N.source} indicator`),_&&s(N,"UNEXPECTED_TOKEN",`Unexpected ${N.source} in ${t??"collection"}`),_=N,l=n==="seq-item-ind"||n==="explicit-key-ind",u=!1;break;case"comma":if(t){x&&s(N,"UNEXPECTED_TOKEN",`Unexpected , in ${t}`),x=N,l=!1,u=!1;break}default:s(N,"UNEXPECTED_TOKEN",`Unexpected ${N.type} token`),l=!1,u=!1}const T=e[e.length-1],I=T?T.offset+T.source.length:i;return y&&r&&r.type!=="space"&&r.type!=="newline"&&r.type!=="comma"&&(r.type!=="scalar"||r.source!=="")&&s(r.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),p&&(l&&p.indent<=o||r?.type==="block-map"||r?.type==="block-seq")&&s(p,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:x,found:_,spaceBefore:c,comment:f,hasNewline:h,anchor:g,tag:v,newlineAfterProp:w,end:I,start:k??I}}function ws(e){if(!e)return null;switch(e.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(e.source.includes(`
`))return!0;if(e.end){for(const t of e.end)if(t.type==="newline")return!0}return!1;case"flow-collection":for(const t of e.items){for(const n of t.start)if(n.type==="newline")return!0;if(t.sep){for(const n of t.sep)if(n.type==="newline")return!0}if(ws(t.key)||ws(t.value))return!0}return!1;default:return!0}}function Jl(e,t,n){if(t?.type==="flow-collection"){const r=t.end[0];r.indent===e&&(r.source==="]"||r.source==="}")&&ws(t)&&n(r,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function Zy(e,t,n){const{uniqueKeys:r}=e.options;if(r===!1)return!1;const i=typeof r=="function"?r:(s,o)=>s===o||me(s)&&me(o)&&s.value===o.value;return t.some(s=>i(s.key,n))}const ep="All mapping items must start at the same column";function gN({composeNode:e,composeEmptyNode:t},n,r,i,s){const o=s?.nodeClass??kt,a=new o(n.schema);n.atRoot&&(n.atRoot=!1);let c=r.offset,l=null;for(const u of r.items){const{start:f,key:d,sep:h,value:y}=u,p=ri(f,{indicator:"explicit-key-ind",next:d??h?.[0],offset:c,onError:i,parentIndent:r.indent,startOnNewline:!0}),g=!p.found;if(g){if(d&&(d.type==="block-seq"?i(c,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in d&&d.indent!==r.indent&&i(c,"BAD_INDENT",ep)),!p.anchor&&!p.tag&&!h){l=p.end,p.comment&&(a.comment?a.comment+=`
`+p.comment:a.comment=p.comment);continue}(p.newlineAfterProp||ws(d))&&i(d??f[f.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else p.found?.indent!==r.indent&&i(c,"BAD_INDENT",ep);n.atKey=!0;const v=p.end,w=d?e(n,d,p,i):t(n,v,f,null,p,i);n.schema.compat&&Jl(r.indent,d,i),n.atKey=!1,Zy(n,a.items,w)&&i(v,"DUPLICATE_KEY","Map keys must be unique");const x=ri(h??[],{indicator:"map-value-ind",next:y,offset:w.range[2],onError:i,parentIndent:r.indent,startOnNewline:!d||d.type==="block-scalar"});if(c=x.end,x.found){g&&(y?.type==="block-map"&&!x.hasNewline&&i(c,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),n.options.strict&&p.start<x.found.offset-1024&&i(w.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const _=y?e(n,y,x,i):t(n,c,h,null,x,i);n.schema.compat&&Jl(r.indent,y,i),c=_.range[2];const k=new it(w,_);n.options.keepSourceTokens&&(k.srcToken=u),a.items.push(k)}else{g&&i(w.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),x.comment&&(w.comment?w.comment+=`
`+x.comment:w.comment=x.comment);const _=new it(w);n.options.keepSourceTokens&&(_.srcToken=u),a.items.push(_)}}return l&&l<c&&i(l,"IMPOSSIBLE","Map comment with trailing content"),a.range=[r.offset,c,l??c],a}function yN({composeNode:e,composeEmptyNode:t},n,r,i,s){const o=s?.nodeClass??mr,a=new o(n.schema);n.atRoot&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let c=r.offset,l=null;for(const{start:u,value:f}of r.items){const d=ri(u,{indicator:"seq-item-ind",next:f,offset:c,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!d.found)if(d.anchor||d.tag||f)f?.type==="block-seq"?i(d.end,"BAD_INDENT","All sequence items must start at the same column"):i(c,"MISSING_CHAR","Sequence item without - indicator");else{l=d.end,d.comment&&(a.comment=d.comment);continue}const h=f?e(n,f,d,i):t(n,d.end,u,null,d,i);n.schema.compat&&Jl(r.indent,f,i),c=h.range[2],a.items.push(h)}return a.range=[r.offset,c,l??c],a}function Bs(e,t,n,r){let i="";if(e){let s=!1,o="";for(const a of e){const{source:c,type:l}=a;switch(l){case"space":s=!0;break;case"comment":{n&&!s&&r(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const u=c.substring(1)||" ";i?i+=o+u:i=u,o="";break}case"newline":i&&(o+=c),s=!0;break;default:r(a,"UNEXPECTED_TOKEN",`Unexpected ${l} at node end`)}t+=c.length}}return{comment:i,offset:t}}const Dc="Block collections are not allowed within flow collections",Lc=e=>e&&(e.type==="block-map"||e.type==="block-seq");function vN({composeNode:e,composeEmptyNode:t},n,r,i,s){const o=r.start.source==="{",a=o?"flow map":"flow sequence",c=s?.nodeClass??(o?kt:mr),l=new c(n.schema);l.flow=!0;const u=n.atRoot;u&&(n.atRoot=!1),n.atKey&&(n.atKey=!1);let f=r.offset+r.start.source.length;for(let g=0;g<r.items.length;++g){const v=r.items[g],{start:w,key:x,sep:_,value:k}=v,T=ri(w,{flow:a,indicator:"explicit-key-ind",next:x??_?.[0],offset:f,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!T.found){if(!T.anchor&&!T.tag&&!_&&!k){g===0&&T.comma?i(T.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):g<r.items.length-1&&i(T.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),T.comment&&(l.comment?l.comment+=`
`+T.comment:l.comment=T.comment),f=T.end;continue}!o&&n.options.strict&&ws(x)&&i(x,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(g===0)T.comma&&i(T.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(T.comma||i(T.start,"MISSING_CHAR",`Missing , between ${a} items`),T.comment){let I="";e:for(const N of w)switch(N.type){case"comma":case"space":break;case"comment":I=N.source.substring(1);break e;default:break e}if(I){let N=l.items[l.items.length-1];je(N)&&(N=N.value??N.key),N.comment?N.comment+=`
`+I:N.comment=I,T.comment=T.comment.substring(I.length+1)}}if(!o&&!_&&!T.found){const I=k?e(n,k,T,i):t(n,T.end,_,null,T,i);l.items.push(I),f=I.range[2],Lc(k)&&i(I.range,"BLOCK_IN_FLOW",Dc)}else{n.atKey=!0;const I=T.end,N=x?e(n,x,T,i):t(n,I,w,null,T,i);Lc(x)&&i(N.range,"BLOCK_IN_FLOW",Dc),n.atKey=!1;const S=ri(_??[],{flow:a,indicator:"map-value-ind",next:k,offset:N.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(S.found){if(!o&&!T.found&&n.options.strict){if(_)for(const P of _){if(P===S.found)break;if(P.type==="newline"){i(P,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}T.start<S.found.offset-1024&&i(S.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else k&&("source"in k&&k.source?.[0]===":"?i(k,"MISSING_CHAR",`Missing space after : in ${a}`):i(S.start,"MISSING_CHAR",`Missing , or : between ${a} items`));const O=k?e(n,k,S,i):S.found?t(n,S.end,_,null,S,i):null;O?Lc(k)&&i(O.range,"BLOCK_IN_FLOW",Dc):S.comment&&(N.comment?N.comment+=`
`+S.comment:N.comment=S.comment);const M=new it(N,O);if(n.options.keepSourceTokens&&(M.srcToken=v),o){const P=l;Zy(n,P.items,N)&&i(I,"DUPLICATE_KEY","Map keys must be unique"),P.items.push(M)}else{const P=new kt(n.schema);P.flow=!0,P.items.push(M);const H=(O??N).range;P.range=[N.range[0],H[1],H[2]],l.items.push(P)}f=O?O.range[2]:S.end}}const d=o?"}":"]",[h,...y]=r.end;let p=f;if(h?.source===d)p=h.offset+h.source.length;else{const g=a[0].toUpperCase()+a.substring(1),v=u?`${g} must end with a ${d}`:`${g} in block collection must be sufficiently indented and end with a ${d}`;i(f,u?"MISSING_CHAR":"BAD_INDENT",v),h&&h.source.length!==1&&y.unshift(h)}if(y.length>0){const g=Bs(y,p,n.options.strict,i);g.comment&&(l.comment?l.comment+=`
`+g.comment:l.comment=g.comment),l.range=[r.offset,p,g.offset]}else l.range=[r.offset,p,p];return l}function Fc(e,t,n,r,i,s){const o=n.type==="block-map"?gN(e,t,n,r,s):n.type==="block-seq"?yN(e,t,n,r,s):vN(e,t,n,r,s),a=o.constructor;return i==="!"||i===a.tagName?(o.tag=a.tagName,o):(i&&(o.tag=i),o)}function wN(e,t,n,r,i){const s=r.tag,o=s?t.directives.tagName(s.source,d=>i(s,"TAG_RESOLVE_FAILED",d)):null;if(n.type==="block-seq"){const{anchor:d,newlineAfterProp:h}=r,y=d&&s?d.offset>s.offset?d:s:d??s;y&&(!h||h.offset<y.offset)&&i(y,"MISSING_CHAR","Missing newline after block sequence props")}const a=n.type==="block-map"?"map":n.type==="block-seq"?"seq":n.start.source==="{"?"map":"seq";if(!s||!o||o==="!"||o===kt.tagName&&a==="map"||o===mr.tagName&&a==="seq")return Fc(e,t,n,i,o);let c=t.schema.tags.find(d=>d.tag===o&&d.collection===a);if(!c){const d=t.schema.knownTags[o];if(d?.collection===a)t.schema.tags.push(Object.assign({},d,{default:!1})),c=d;else return d?i(s,"BAD_COLLECTION_TYPE",`${d.tag} used for ${a} collection, but expects ${d.collection??"scalar"}`,!0):i(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Fc(e,t,n,i,o)}const l=Fc(e,t,n,i,o,c),u=c.resolve?.(l,d=>i(s,"TAG_RESOLVE_FAILED",d),t.options)??l,f=Ne(u)?u:new re(u);return f.range=l.range,f.tag=o,c?.format&&(f.format=c.format),f}function bN(e,t,n){const r=t.offset,i=kN(t,e.options.strict,n);if(!i)return{value:"",type:null,comment:"",range:[r,r,r]};const s=i.mode===">"?re.BLOCK_FOLDED:re.BLOCK_LITERAL,o=t.source?xN(t.source):[];let a=o.length;for(let p=o.length-1;p>=0;--p){const g=o[p][1];if(g===""||g==="\r")a=p;else break}if(a===0){const p=i.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"";let g=r+i.length;return t.source&&(g+=t.source.length),{value:p,type:s,comment:i.comment,range:[r,g,g]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let p=0;p<a;++p){const[g,v]=o[p];if(v===""||v==="\r")i.indent===0&&g.length>c&&(c=g.length);else{g.length<c&&n(l+g.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),i.indent===0&&(c=g.length),u=p,c===0&&!e.atRoot&&n(l,"BAD_INDENT","Block scalar values in collections must be indented");break}l+=g.length+v.length+1}for(let p=o.length-1;p>=a;--p)o[p][0].length>c&&(a=p+1);let f="",d="",h=!1;for(let p=0;p<u;++p)f+=o[p][0].slice(c)+`
`;for(let p=u;p<a;++p){let[g,v]=o[p];l+=g.length+v.length+1;const w=v[v.length-1]==="\r";if(w&&(v=v.slice(0,-1)),v&&g.length<c){const _=`Block scalar lines must not be less indented than their ${i.indent?"explicit indentation indicator":"first line"}`;n(l-v.length-(w?2:1),"BAD_INDENT",_),g=""}s===re.BLOCK_LITERAL?(f+=d+g.slice(c)+v,d=`
`):g.length>c||v[0]==="	"?(d===" "?d=`
`:!h&&d===`
`&&(d=`

`),f+=d+g.slice(c)+v,d=`
`,h=!0):v===""?d===`
`?f+=`
`:d=`
`:(f+=d+v,d=" ",h=!1)}switch(i.chomp){case"-":break;case"+":for(let p=a;p<o.length;++p)f+=`
`+o[p][0].slice(c);f[f.length-1]!==`
`&&(f+=`
`);break;default:f+=`
`}const y=r+i.length+t.source.length;return{value:f,type:s,comment:i.comment,range:[r,y,y]}}function kN({offset:e,props:t},n,r){if(t[0].type!=="block-scalar-header")return r(t[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:i}=t[0],s=i[0];let o=0,a="",c=-1;for(let d=1;d<i.length;++d){const h=i[d];if(!a&&(h==="-"||h==="+"))a=h;else{const y=Number(h);!o&&y?o=y:c===-1&&(c=e+d)}}c!==-1&&r(c,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${i}`);let l=!1,u="",f=i.length;for(let d=1;d<t.length;++d){const h=t[d];switch(h.type){case"space":l=!0;case"newline":f+=h.source.length;break;case"comment":n&&!l&&r(h,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),f+=h.source.length,u=h.source.substring(1);break;case"error":r(h,"UNEXPECTED_TOKEN",h.message),f+=h.source.length;break;default:{const y=`Unexpected token in block scalar header: ${h.type}`;r(h,"UNEXPECTED_TOKEN",y);const p=h.source;p&&typeof p=="string"&&(f+=p.length)}}}return{mode:s,indent:o,chomp:a,comment:u,length:f}}function xN(e){const t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),s=[r?.[1]?[r[1],n.slice(r[1].length)]:["",n]];for(let o=1;o<t.length;o+=2)s.push([t[o],t[o+1]]);return s}function $N(e,t,n){const{offset:r,type:i,source:s,end:o}=e;let a,c;const l=(d,h,y)=>n(r+d,h,y);switch(i){case"scalar":a=re.PLAIN,c=SN(s,l);break;case"single-quoted-scalar":a=re.QUOTE_SINGLE,c=TN(s,l);break;case"double-quoted-scalar":a=re.QUOTE_DOUBLE,c=_N(s,l);break;default:return n(e,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${i}`),{value:"",type:null,comment:"",range:[r,r+s.length,r+s.length]}}const u=r+s.length,f=Bs(o,u,t,n);return{value:c,type:a,comment:f.comment,range:[r,u,f.offset]}}function SN(e,t){let n="";switch(e[0]){case"	":n="a tab character";break;case",":n="flow indicator character ,";break;case"%":n="directive indicator character %";break;case"|":case">":{n=`block scalar indicator ${e[0]}`;break}case"@":case"`":{n=`reserved character ${e[0]}`;break}}return n&&t(0,"BAD_SCALAR_START",`Plain value cannot start with ${n}`),qy(e)}function TN(e,t){return(e[e.length-1]!=="'"||e.length===1)&&t(e.length,"MISSING_CHAR","Missing closing 'quote"),qy(e.slice(1,-1)).replace(/''/g,"'")}function qy(e){let t,n;try{t=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),n=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{t=/(.*?)[ \t]*\r?\n/sy,n=/[ \t]*(.*?)[ \t]*\r?\n/sy}let r=t.exec(e);if(!r)return e;let i=r[1],s=" ",o=t.lastIndex;for(n.lastIndex=o;r=n.exec(e);)r[1]===""?s===`
`?i+=s:s=`
`:(i+=s+r[1],s=" "),o=n.lastIndex;const a=/[ \t]*(.*)/sy;return a.lastIndex=o,r=a.exec(e),i+s+(r?.[1]??"")}function _N(e,t){let n="";for(let r=1;r<e.length-1;++r){const i=e[r];if(!(i==="\r"&&e[r+1]===`
`))if(i===`
`){const{fold:s,offset:o}=NN(e,r);n+=s,r=o}else if(i==="\\"){let s=e[++r];const o=EN[s];if(o)n+=o;else if(s===`
`)for(s=e[r+1];s===" "||s==="	";)s=e[++r+1];else if(s==="\r"&&e[r+1]===`
`)for(s=e[++r+1];s===" "||s==="	";)s=e[++r+1];else if(s==="x"||s==="u"||s==="U"){const a={x:2,u:4,U:8}[s];n+=AN(e,r+1,a,t),r+=a}else{const a=e.substr(r-1,2);t(r-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),n+=a}}else if(i===" "||i==="	"){const s=r;let o=e[r+1];for(;o===" "||o==="	";)o=e[++r+1];o!==`
`&&!(o==="\r"&&e[r+2]===`
`)&&(n+=r>s?e.slice(s,r+1):i)}else n+=i}return(e[e.length-1]!=='"'||e.length===1)&&t(e.length,"MISSING_CHAR",'Missing closing "quote'),n}function NN(e,t){let n="",r=e[t+1];for(;(r===" "||r==="	"||r===`
`||r==="\r")&&!(r==="\r"&&e[t+2]!==`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||(n=" "),{fold:n,offset:t}}const EN={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function AN(e,t,n,r){const i=e.substr(t,n),o=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;if(isNaN(o)){const a=e.substr(t-2,n+2);return r(t-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}return String.fromCodePoint(o)}function Wy(e,t,n,r){const{value:i,type:s,comment:o,range:a}=t.type==="block-scalar"?bN(e,t,r):$N(t,e.options.strict,r),c=n?e.directives.tagName(n.source,f=>r(n,"TAG_RESOLVE_FAILED",f)):null;let l;e.options.stringKeys&&e.atKey?l=e.schema[Qt]:c?l=ON(e.schema,i,c,n,r):t.type==="scalar"?l=IN(e,i,t,r):l=e.schema[Qt];let u;try{const f=l.resolve(i,d=>r(n??t,"TAG_RESOLVE_FAILED",d),e.options);u=me(f)?f:new re(f)}catch(f){const d=f instanceof Error?f.message:String(f);r(n??t,"TAG_RESOLVE_FAILED",d),u=new re(i)}return u.range=a,u.source=i,s&&(u.type=s),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function ON(e,t,n,r,i){if(n==="!")return e[Qt];const s=[];for(const a of e.tags)if(!a.collection&&a.tag===n)if(a.default&&a.test)s.push(a);else return a;for(const a of s)if(a.test?.test(t))return a;const o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,"TAG_RESOLVE_FAILED",`Unresolved tag: ${n}`,n!=="tag:yaml.org,2002:str"),e[Qt])}function IN({atKey:e,directives:t,schema:n},r,i,s){const o=n.tags.find(a=>(a.default===!0||e&&a.default==="key")&&a.test?.test(r))||n[Qt];if(n.compat){const a=n.compat.find(c=>c.default&&c.test?.test(r))??n[Qt];if(o.tag!==a.tag){const c=t.tagString(o.tag),l=t.tagString(a.tag),u=`Value may be parsed as either ${c} or ${l}`;s(i,"TAG_RESOLVE_FAILED",u,!0)}}return o}function CN(e,t,n){if(t){n??(n=t.length);for(let r=n-1;r>=0;--r){let i=t[r];switch(i.type){case"space":case"comment":case"newline":e-=i.source.length;continue}for(i=t[++r];i?.type==="space";)e+=i.source.length,i=t[++r];break}}return e}const MN={composeNode:Jy,composeEmptyNode:Ed};function Jy(e,t,n,r){const i=e.atKey,{spaceBefore:s,comment:o,anchor:a,tag:c}=n;let l,u=!0;switch(t.type){case"alias":l=PN(e,t,r),(a||c)&&r(t,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":l=Wy(e,t,c,r),a&&(l.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":try{l=wN(MN,e,t,n,r),a&&(l.anchor=a.source.substring(1))}catch(f){const d=f instanceof Error?f.message:String(f);r(t,"RESOURCE_EXHAUSTION",d)}break;default:{const f=t.type==="error"?t.message:`Unsupported token (type: ${t.type})`;r(t,"UNEXPECTED_TOKEN",f),u=!1}}return l??(l=Ed(e,t.offset,void 0,null,n,r)),a&&l.anchor===""&&r(a,"BAD_ALIAS","Anchor cannot be an empty string"),i&&e.options.stringKeys&&(!me(l)||typeof l.value!="string"||l.tag&&l.tag!=="tag:yaml.org,2002:str")&&r(c??t,"NON_STRING_KEY","With stringKeys, all keys must be strings"),s&&(l.spaceBefore=!0),o&&(t.type==="scalar"&&t.source===""?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function Ed(e,t,n,r,{spaceBefore:i,comment:s,anchor:o,tag:a,end:c},l){const u={type:"scalar",offset:CN(t,n,r),indent:-1,source:""},f=Wy(e,u,a,l);return o&&(f.anchor=o.source.substring(1),f.anchor===""&&l(o,"BAD_ALIAS","Anchor cannot be an empty string")),i&&(f.spaceBefore=!0),s&&(f.comment=s,f.range[2]=c),f}function PN({options:e},{offset:t,source:n,end:r},i){const s=new gd(n.substring(1));s.source===""&&i(t,"BAD_ALIAS","Alias cannot be an empty string"),s.source.endsWith(":")&&i(t+n.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const o=t+n.length,a=Bs(r,o,e.strict,i);return s.range=[t,o,a.offset],a.comment&&(s.comment=a.comment),s}function jN(e,t,{offset:n,start:r,value:i,end:s},o){const a=Object.assign({_directives:t},e),c=new tc(void 0,a),l={atKey:!1,atRoot:!0,directives:c.directives,options:c.options,schema:c.schema},u=ri(r,{indicator:"doc-start",next:i??s?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});u.found&&(c.directives.docStart=!0,i&&(i.type==="block-map"||i.type==="block-seq")&&!u.hasNewline&&o(u.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),c.contents=i?Jy(l,i,u,o):Ed(l,u.end,r,null,u,o);const f=c.contents.range[2],d=Bs(s,f,!1,o);return d.comment&&(c.comment=d.comment),c.range=[n,f,d.offset],c}function Ni(e){if(typeof e=="number")return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];const{offset:t,source:n}=e;return[t,t+(typeof n=="string"?n.length:1)]}function tp(e){let t="",n=!1,r=!1;for(let i=0;i<e.length;++i){const s=e[i];switch(s[0]){case"#":t+=(t===""?"":r?`

`:`
`)+(s.substring(1)||" "),n=!0,r=!1;break;case"%":e[i+1]?.[0]!=="#"&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}class RN{constructor(t={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(n,r,i,s)=>{const o=Ni(n);s?this.warnings.push(new mN(o,r,i)):this.errors.push(new Ji(o,r,i))},this.directives=new tt({version:t.version||"1.2"}),this.options=t}decorate(t,n){const{comment:r,afterEmptyLine:i}=tp(this.prelude);if(r){const s=t.contents;if(n)t.comment=t.comment?`${t.comment}
${r}`:r;else if(i||t.directives.docStart||!s)t.commentBefore=r;else if(Ce(s)&&!s.flow&&s.items.length>0){let o=s.items[0];je(o)&&(o=o.key);const a=o.commentBefore;o.commentBefore=a?`${r}
${a}`:r}else{const o=s.commentBefore;s.commentBefore=o?`${r}
${o}`:r}}n?(Array.prototype.push.apply(t.errors,this.errors),Array.prototype.push.apply(t.warnings,this.warnings)):(t.errors=this.errors,t.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:tp(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(t,n=!1,r=-1){for(const i of t)yield*this.next(i);yield*this.end(n,r)}*next(t){switch(t.type){case"directive":this.directives.add(t.source,(n,r,i)=>{const s=Ni(t);s[0]+=n,this.onError(s,"BAD_DIRECTIVE",r,i)}),this.prelude.push(t.source),this.atDirectives=!0;break;case"document":{const n=jN(this.options,this.directives,t,this.onError);this.atDirectives&&!n.directives.docStart&&this.onError(t,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(n,!1),this.doc&&(yield this.doc),this.doc=n,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(t.source);break;case"error":{const n=t.source?`${t.message}: ${JSON.stringify(t.source)}`:t.message,r=new Ji(Ni(t),"UNEXPECTED_TOKEN",n);this.atDirectives||!this.doc?this.errors.push(r):this.doc.errors.push(r);break}case"doc-end":{if(!this.doc){const r="Unexpected doc-end without preceding document";this.errors.push(new Ji(Ni(t),"UNEXPECTED_TOKEN",r));break}this.doc.directives.docEnd=!0;const n=Bs(t.end,t.offset+t.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),n.comment){const r=this.doc.comment;this.doc.comment=r?`${r}
${n.comment}`:n.comment}this.doc.range[2]=n.offset;break}default:this.errors.push(new Ji(Ni(t),"UNEXPECTED_TOKEN",`Unsupported token ${t.type}`))}}*end(t=!1,n=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(t){const r=Object.assign({_directives:this.directives},this.options),i=new tc(void 0,r);this.atDirectives&&this.onError(n,"MISSING_CHAR","Missing directives-end indicator line"),i.range=[0,n,n],this.decorate(i,!1),yield i}}}const Hy="\uFEFF",Gy="",Yy="",Hl="";function zN(e){switch(e){case Hy:return"byte-order-mark";case Gy:return"doc-mode";case Yy:return"flow-error-end";case Hl:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(e[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}function It(e){switch(e){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const np=new Set("0123456789ABCDEFabcdef"),DN=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),ho=new Set(",[]{}"),LN=new Set(` ,[]{}
\r	`),Bc=e=>!e||LN.has(e);let FN=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(t,n=!1){if(t){if(typeof t!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+t:t,this.lineEndPos=null}this.atEnd=!n;let r=this.next??"stream";for(;r&&(n||this.hasChars(1));)r=yield*this.parseNext(r)}atLineEnd(){let t=this.pos,n=this.buffer[t];for(;n===" "||n==="	";)n=this.buffer[++t];return!n||n==="#"||n===`
`?!0:n==="\r"?this.buffer[t+1]===`
`:!1}charAt(t){return this.buffer[this.pos+t]}continueScalar(t){let n=this.buffer[t];if(this.indentNext>0){let r=0;for(;n===" ";)n=this.buffer[++r+t];if(n==="\r"){const i=this.buffer[r+t+1];if(i===`
`||!i&&!this.atEnd)return t+r+1}return n===`
`||r>=this.indentNext||!n&&!this.atEnd?t+r:-1}if(n==="-"||n==="."){const r=this.buffer.substr(t,3);if((r==="---"||r==="...")&&It(this.buffer[t+3]))return-1}return t}getLine(){let t=this.lineEndPos;return(typeof t!="number"||t!==-1&&t<this.pos)&&(t=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=t),t===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[t-1]==="\r"&&(t-=1),this.buffer.substring(this.pos,t))}hasChars(t){return this.pos+t<=this.buffer.length}setNext(t){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=t,null}peek(t){return this.buffer.substr(this.pos,t)}*parseNext(t){switch(t){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let t=this.getLine();if(t===null)return this.setNext("stream");if(t[0]===Hy&&(yield*this.pushCount(1),t=t.substring(1)),t[0]==="%"){let n=t.length,r=t.indexOf("#");for(;r!==-1;){const s=t[r-1];if(s===" "||s==="	"){n=r-1;break}else r=t.indexOf("#",r+1)}for(;;){const s=t[n-1];if(s===" "||s==="	")n-=1;else break}const i=(yield*this.pushCount(n))+(yield*this.pushSpaces(!0));return yield*this.pushCount(t.length-i),this.pushNewline(),"stream"}if(this.atLineEnd()){const n=yield*this.pushSpaces(!0);return yield*this.pushCount(t.length-n),yield*this.pushNewline(),"stream"}return yield Gy,yield*this.parseLineStart()}*parseLineStart(){const t=this.charAt(0);if(!t&&!this.atEnd)return this.setNext("line-start");if(t==="-"||t==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const n=this.peek(3);if((n==="---"||n==="...")&&It(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,n==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!It(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[t,n]=this.peek(2);if(!n&&!this.atEnd)return this.setNext("block-start");if((t==="-"||t==="?"||t===":")&&It(n)){const r=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=r,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const t=this.getLine();if(t===null)return this.setNext("doc");let n=yield*this.pushIndicators();switch(t[n]){case"#":yield*this.pushCount(t.length-n);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Bc),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return n+=yield*this.parseBlockScalarHeader(),n+=yield*this.pushSpaces(!0),yield*this.pushCount(t.length-n),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let t,n,r=-1;do t=yield*this.pushNewline(),t>0?(n=yield*this.pushSpaces(!1),this.indentValue=r=n):n=0,n+=yield*this.pushSpaces(!0);while(t+n>0);const i=this.getLine();if(i===null)return this.setNext("flow");if((r!==-1&&r<this.indentNext&&i[0]!=="#"||r===0&&(i.startsWith("---")||i.startsWith("..."))&&It(i[3]))&&!(r===this.indentNext-1&&this.flowLevel===1&&(i[0]==="]"||i[0]==="}")))return this.flowLevel=0,yield Yy,yield*this.parseLineStart();let s=0;for(;i[s]===",";)s+=yield*this.pushCount(1),s+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(s+=yield*this.pushIndicators(),i[s]){case void 0:return"flow";case"#":return yield*this.pushCount(i.length-s),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Bc),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const o=this.charAt(1);if(this.flowKey||It(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const t=this.charAt(0);let n=this.buffer.indexOf(t,this.pos+1);if(t==="'")for(;n!==-1&&this.buffer[n+1]==="'";)n=this.buffer.indexOf("'",n+2);else for(;n!==-1;){let s=0;for(;this.buffer[n-1-s]==="\\";)s+=1;if(s%2===0)break;n=this.buffer.indexOf('"',n+1)}const r=this.buffer.substring(0,n);let i=r.indexOf(`
`,this.pos);if(i!==-1){for(;i!==-1;){const s=this.continueScalar(i+1);if(s===-1)break;i=r.indexOf(`
`,s)}i!==-1&&(n=i-(r[i-1]==="\r"?2:1))}if(n===-1){if(!this.atEnd)return this.setNext("quoted-scalar");n=this.buffer.length}return yield*this.pushToIndex(n+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let t=this.pos;for(;;){const n=this.buffer[++t];if(n==="+")this.blockScalarKeep=!0;else if(n>"0"&&n<="9")this.blockScalarIndent=Number(n)-1;else if(n!=="-")break}return yield*this.pushUntil(n=>It(n)||n==="#")}*parseBlockScalar(){let t=this.pos-1,n=0,r;e:for(let s=this.pos;r=this.buffer[s];++s)switch(r){case" ":n+=1;break;case`
`:t=s,n=0;break;case"\r":{const o=this.buffer[s+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!r&&!this.atEnd)return this.setNext("block-scalar");if(n>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=n:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const s=this.continueScalar(t+1);if(s===-1)break;t=this.buffer.indexOf(`
`,s)}while(t!==-1);if(t===-1){if(!this.atEnd)return this.setNext("block-scalar");t=this.buffer.length}}let i=t+1;for(r=this.buffer[i];r===" ";)r=this.buffer[++i];if(r==="	"){for(;r==="	"||r===" "||r==="\r"||r===`
`;)r=this.buffer[++i];t=i-1}else if(!this.blockScalarKeep)do{let s=t-1,o=this.buffer[s];o==="\r"&&(o=this.buffer[--s]);const a=s;for(;o===" ";)o=this.buffer[--s];if(o===`
`&&s>=this.pos&&s+1+n>a)t=s;else break}while(!0);return yield Hl,yield*this.pushToIndex(t+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const t=this.flowLevel>0;let n=this.pos-1,r=this.pos-1,i;for(;i=this.buffer[++r];)if(i===":"){const s=this.buffer[r+1];if(It(s)||t&&ho.has(s))break;n=r}else if(It(i)){let s=this.buffer[r+1];if(i==="\r"&&(s===`
`?(r+=1,i=`
`,s=this.buffer[r+1]):n=r),s==="#"||t&&ho.has(s))break;if(i===`
`){const o=this.continueScalar(r+1);if(o===-1)break;r=Math.max(r,o-2)}}else{if(t&&ho.has(i))break;n=r}return!i&&!this.atEnd?this.setNext("plain-scalar"):(yield Hl,yield*this.pushToIndex(n+1,!0),t?"flow":"doc")}*pushCount(t){return t>0?(yield this.buffer.substr(this.pos,t),this.pos+=t,t):0}*pushToIndex(t,n){const r=this.buffer.slice(this.pos,t);return r?(yield r,this.pos+=r.length,r.length):(n&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Bc))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{const t=this.flowLevel>0,n=this.charAt(1);if(It(n)||t&&ho.has(n))return t?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let t=this.pos+2,n=this.buffer[t];for(;!It(n)&&n!==">";)n=this.buffer[++t];return yield*this.pushToIndex(n===">"?t+1:t,!1)}else{let t=this.pos+1,n=this.buffer[t];for(;n;)if(DN.has(n))n=this.buffer[++t];else if(n==="%"&&np.has(this.buffer[t+1])&&np.has(this.buffer[t+2]))n=this.buffer[t+=3];else break;return yield*this.pushToIndex(t,!1)}}*pushNewline(){const t=this.buffer[this.pos];return t===`
`?yield*this.pushCount(1):t==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(t){let n=this.pos-1,r;do r=this.buffer[++n];while(r===" "||t&&r==="	");const i=n-this.pos;return i>0&&(yield this.buffer.substr(this.pos,i),this.pos=n),i}*pushUntil(t){let n=this.pos,r=this.buffer[n];for(;!t(r);)r=this.buffer[++n];return yield*this.pushToIndex(n,!1)}};class BN{constructor(){this.lineStarts=[],this.addNewLine=t=>this.lineStarts.push(t),this.linePos=t=>{let n=0,r=this.lineStarts.length;for(;n<r;){const s=n+r>>1;this.lineStarts[s]<t?n=s+1:r=s}if(this.lineStarts[n]===t)return{line:n+1,col:1};if(n===0)return{line:0,col:t};const i=this.lineStarts[n-1];return{line:n,col:t-i+1}}}}function An(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function rp(e){for(let t=0;t<e.length;++t)switch(e[t].type){case"space":case"comment":case"newline":break;default:return t}return-1}function Xy(e){switch(e?.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function po(e){switch(e.type){case"document":return e.start;case"block-map":{const t=e.items[e.items.length-1];return t.sep??t.start}case"block-seq":return e.items[e.items.length-1].start;default:return[]}}function Ar(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;e[++t]?.type==="space";);return e.splice(t,e.length)}function ip(e){if(e.start.type==="flow-seq-start")for(const t of e.items)t.sep&&!t.value&&!An(t.start,"explicit-key-ind")&&!An(t.sep,"map-value-ind")&&(t.key&&(t.value=t.key),delete t.key,Xy(t.value)?t.value.end?Array.prototype.push.apply(t.value.end,t.sep):t.value.end=t.sep:Array.prototype.push.apply(t.start,t.sep),delete t.sep)}let UN=class{constructor(t){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new FN,this.onNewLine=t}*parse(t,n=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const r of this.lexer.lex(t,n))yield*this.next(r);n||(yield*this.end())}*next(t){if(this.source=t,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=t.length;return}const n=zN(t);if(n)if(n==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=n,yield*this.step(),n){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+t.length);break;case"space":this.atNewLine&&t[0]===" "&&(this.indent+=t.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=t.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=t.length}else{const r=`Not a YAML token: ${t}`;yield*this.pop({type:"error",offset:this.offset,message:r,source:t}),this.offset+=t.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const t=this.peek(1);if(this.type==="doc-end"&&t?.type!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!t)return yield*this.stream();switch(t.type){case"document":return yield*this.document(t);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(t);case"block-scalar":return yield*this.blockScalar(t);case"block-map":return yield*this.blockMap(t);case"block-seq":return yield*this.blockSequence(t);case"flow-collection":return yield*this.flowCollection(t);case"doc-end":return yield*this.documentEnd(t)}yield*this.pop()}peek(t){return this.stack[this.stack.length-t]}*pop(t){const n=t??this.stack.pop();if(!n)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield n;else{const r=this.peek(1);switch(n.type==="block-scalar"?n.indent="indent"in r?r.indent:0:n.type==="flow-collection"&&r.type==="document"&&(n.indent=0),n.type==="flow-collection"&&ip(n),r.type){case"document":r.value=n;break;case"block-scalar":r.props.push(n);break;case"block-map":{const i=r.items[r.items.length-1];if(i.value){r.items.push({start:[],key:n,sep:[]}),this.onKeyLine=!0;return}else if(i.sep)i.value=n;else{Object.assign(i,{key:n,sep:[]}),this.onKeyLine=!i.explicitKey;return}break}case"block-seq":{const i=r.items[r.items.length-1];i.value?r.items.push({start:[],value:n}):i.value=n;break}case"flow-collection":{const i=r.items[r.items.length-1];!i||i.value?r.items.push({start:[],key:n,sep:[]}):i.sep?i.value=n:Object.assign(i,{key:n,sep:[]});return}default:yield*this.pop(),yield*this.pop(n)}if((r.type==="document"||r.type==="block-map"||r.type==="block-seq")&&(n.type==="block-map"||n.type==="block-seq")){const i=n.items[n.items.length-1];i&&!i.sep&&!i.value&&i.start.length>0&&rp(i.start)===-1&&(n.indent===0||i.start.every(s=>s.type!=="comment"||s.indent<n.indent))&&(r.type==="document"?r.end=i.start:r.items.push({start:i.start}),n.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const t={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&t.start.push(this.sourceToken),this.stack.push(t);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(t){if(t.value)return yield*this.lineEnd(t);switch(this.type){case"doc-start":{rp(t.start)!==-1?(yield*this.pop(),yield*this.step()):t.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":t.start.push(this.sourceToken);return}const n=this.startBlockValue(t);n?this.stack.push(n):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(t){if(this.type==="map-value-ind"){const n=po(this.peek(2)),r=Ar(n);let i;t.end?(i=t.end,i.push(this.sourceToken),delete t.end):i=[this.sourceToken];const s={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:r,key:t,sep:i}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=s}else yield*this.lineEnd(t)}*blockScalar(t){switch(this.type){case"space":case"comment":case"newline":t.props.push(this.sourceToken);return;case"scalar":if(t.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(t){const n=t.items[t.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,n.value){const r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else if(n.sep)n.sep.push(this.sourceToken);else{if(this.atIndentedComment(n.start,t.indent)){const i=t.items[t.items.length-2]?.value?.end;if(Array.isArray(i)){Array.prototype.push.apply(i,n.start),i.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return}if(this.indent>=t.indent){const r=!this.onKeyLine&&this.indent===t.indent,i=r&&(n.sep||n.explicitKey)&&this.type!=="seq-item-ind";let s=[];if(i&&n.sep&&!n.value){const o=[];for(let a=0;a<n.sep.length;++a){const c=n.sep[a];switch(c.type){case"newline":o.push(a);break;case"space":break;case"comment":c.indent>t.indent&&(o.length=0);break;default:o.length=0}}o.length>=2&&(s=n.sep.splice(o[1]))}switch(this.type){case"anchor":case"tag":i||n.value?(s.push(this.sourceToken),t.items.push({start:s}),this.onKeyLine=!0):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"explicit-key-ind":!n.sep&&!n.explicitKey?(n.start.push(this.sourceToken),n.explicitKey=!0):i||n.value?(s.push(this.sourceToken),t.items.push({start:s,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(n.explicitKey)if(n.sep)if(n.value)t.items.push({start:[],key:null,sep:[this.sourceToken]});else if(An(n.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]});else if(Xy(n.key)&&!An(n.sep,"newline")){const o=Ar(n.start),a=n.key,c=n.sep;c.push(this.sourceToken),delete n.key,delete n.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:a,sep:c}]})}else s.length>0?n.sep=n.sep.concat(s,this.sourceToken):n.sep.push(this.sourceToken);else if(An(n.start,"newline"))Object.assign(n,{key:null,sep:[this.sourceToken]});else{const o=Ar(n.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]})}else n.sep?n.value||i?t.items.push({start:s,key:null,sep:[this.sourceToken]}):An(n.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const o=this.flowScalar(this.type);i||n.value?(t.items.push({start:s,key:o,sep:[]}),this.onKeyLine=!0):n.sep?this.stack.push(o):(Object.assign(n,{key:o,sep:[]}),this.onKeyLine=!0);return}default:{const o=this.startBlockValue(t);if(o){if(o.type==="block-seq"){if(!n.explicitKey&&n.sep&&!An(n.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else r&&t.items.push({start:s});this.stack.push(o);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(t){const n=t.items[t.items.length-1];switch(this.type){case"newline":if(n.value){const r="end"in n.value?n.value.end:void 0;(Array.isArray(r)?r[r.length-1]:void 0)?.type==="comment"?r?.push(this.sourceToken):t.items.push({start:[this.sourceToken]})}else n.start.push(this.sourceToken);return;case"space":case"comment":if(n.value)t.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(n.start,t.indent)){const i=t.items[t.items.length-2]?.value?.end;if(Array.isArray(i)){Array.prototype.push.apply(i,n.start),i.push(this.sourceToken),t.items.pop();return}}n.start.push(this.sourceToken)}return;case"anchor":case"tag":if(n.value||this.indent<=t.indent)break;n.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==t.indent)break;n.value||An(n.start,"seq-item-ind")?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return}if(this.indent>t.indent){const r=this.startBlockValue(t);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(t){const n=t.items[t.items.length-1];if(this.type==="flow-error-end"){let r;do yield*this.pop(),r=this.peek(1);while(r?.type==="flow-collection")}else if(t.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!n||n.sep?t.items.push({start:[this.sourceToken]}):n.start.push(this.sourceToken);return;case"map-value-ind":!n||n.value?t.items.push({start:[],key:null,sep:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):Object.assign(n,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!n||n.value?t.items.push({start:[this.sourceToken]}):n.sep?n.sep.push(this.sourceToken):n.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const i=this.flowScalar(this.type);!n||n.value?t.items.push({start:[],key:i,sep:[]}):n.sep?this.stack.push(i):Object.assign(n,{key:i,sep:[]});return}case"flow-map-end":case"flow-seq-end":t.end.push(this.sourceToken);return}const r=this.startBlockValue(t);r?this.stack.push(r):(yield*this.pop(),yield*this.step())}else{const r=this.peek(2);if(r.type==="block-map"&&(this.type==="map-value-ind"&&r.indent===t.indent||this.type==="newline"&&!r.items[r.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&r.type!=="flow-collection"){const i=po(r),s=Ar(i);ip(t);const o=t.end.splice(1,t.end.length);o.push(this.sourceToken);const a={type:"block-map",offset:t.offset,indent:t.indent,items:[{start:s,key:t,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(t)}}flowScalar(t){if(this.onNewLine){let n=this.source.indexOf(`
`)+1;for(;n!==0;)this.onNewLine(this.offset+n),n=this.source.indexOf(`
`,n)+1}return{type:t,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(t){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const n=po(t),r=Ar(n);return r.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const n=po(t),r=Ar(n);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:r,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(t,n){return this.type!=="comment"||this.indent<=n?!1:t.every(r=>r.type==="newline"||r.type==="space")}*documentEnd(t){this.type!=="doc-mode"&&(t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(t){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:t.end?t.end.push(this.sourceToken):t.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}};function KN(e){const t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new BN||null,prettyErrors:t}}function VN(e,t={}){const{lineCounter:n,prettyErrors:r}=KN(t),i=new UN(n?.addNewLine),s=new RN(t);let o=null;for(const a of s.compose(i.parse(e),!0,e.length))if(!o)o=a;else if(o.options.logLevel!=="silent"){o.errors.push(new Ji(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return r&&n&&(o.errors.forEach(Qh(e,n)),o.warnings.forEach(Qh(e,n))),o}class nc extends Error{#e;#t;#n;#i;constructor({name:t,code:n,message:r,node:i,cause:s,range:o}){super(r,s?{cause:s}:void 0),this.name=t,this.#t=n,this.#i=r,this.#e=i,this.#n=o&&Uc(o)||Uc(i),i?.input&&(this.message=ap(this.#i,i,this.#n))}get node(){return this.#e}get code(){return this.#t}get range(){return this.#n}get summary(){return this.#i}withAst(t){return this.#e||!t?.input?this:(this.#e=t,this.#n??=Uc(t),this.message=ap(this.#i,t,this.#n),this)}}function Ad(e,t,n,r,i){if(typeof n=="string")return{name:e,code:t,message:n,node:r,cause:i};const s=n;if(typeof s!="object")throw new Error("First param to error must be a string or object");return{name:e,code:s.code||t,message:s.message,node:s.node,cause:s.cause,range:s.range}}class sp extends nc{constructor(t,n,r){super(Ad("ParseError","parse_error",t,n,r))}}class Gl extends nc{constructor(t,n,r){super(Ad("EvaluationError","evaluation_error",t,n,r))}}let op=class extends nc{constructor(t,n,r){super(Ad("TypeError","type_error",t,n,r))}};function nt(e,t,n){return typeof e=="object"?new sp(e):new sp({code:e,message:t,node:n})}function ie(e,t,n){return typeof e=="object"?new Gl(e):new Gl({code:e,message:t,node:n})}function ZN(e,t,n){return typeof e=="object"?new op(e):new op({code:e,message:t,node:n})}function Uc(e){const t=e?.pos??e?.start;if(typeof t!="number")return;const n=typeof e.end=="number"?e.end:t;return{start:t,end:n}}function ap(e,t,n){const r=t.pos??n?.start;if(typeof r!="number")return e;const i=t.input;let s=1,o=0,a=0;for(;o<r;)i[o]===`
`?(s++,a=0):a++,o++;let c=r,l=r;for(;c>0&&i[c-1]!==`
`;)c--;for(;l<i.length&&i[l]!==`
`;)l++;const u=i.slice(c,l),f=`> ${`${s}`.padStart(4," ")} | ${u}
${" ".repeat(9+a)}^`;return`${e}

${f}`}function Yl(e,t){return e instanceof nc?e.withAst(t):e}class Rt{#e;constructor(t){this.#e=t}static of(t){return t===void 0?oa:new Rt(t)}static none(){return oa}hasValue(){return this.#e!==void 0}value(){if(this.#e===void 0)throw ie("optional_value_missing","Optional value is not present");return this.#e}or(t){if(this.#e!==void 0)return this;if(t instanceof Rt)return t;throw ie("invalid_optional_argument","Optional.or must be called with an Optional argument")}orValue(t){return this.#e===void 0?t:this.#e}get[Symbol.toStringTag](){return"optional"}[Symbol.for("nodejs.util.inspect.custom")](){return this.#e===void 0?"Optional { none }":`Optional { value: ${JSON.stringify(this.#e)} }`}}const oa=Object.freeze(new Rt);class Qy{}const ev=new Qy;function qN(e,t){const n=t?ev:void 0;e.deleteVariable("optional"),e.registerConstant("optional","OptionalNamespace",n)}function WN(e){const t={async:!1},n=(d,h)=>e.registerFunctionOverload(d,h,t),r=e.enableOptionalTypes?ev:void 0;e.registerType("OptionalNamespace",Qy),e.registerConstant("optional","OptionalNamespace",r),n("optional.hasValue(): bool",d=>d.hasValue()),n("optional<A>.value(): A",d=>d.value()),e.registerFunctionOverload("OptionalNamespace.none(): optional<T>",()=>Rt.none()),n("OptionalNamespace.of(A): optional<A>",(d,h)=>Rt.of(h));function i(d,h,y){if(d instanceof Rt)return d;throw ie("optional_expected",`${y} must be optional`,h)}function s(d,h,y){const p=d.eval(h.receiver,y);return p instanceof Promise?p.then(g=>o(g,d,h,y)):o(p,d,h,y)}function o(d,h,y,p){const g=i(d,y.receiver,`${y.functionDesc} receiver`);return g.hasValue()?y.onHasValue(g):y.onEmpty(h,y,p)}function a(d,h,y,p){const g=d.check(h,y);if(g.kind==="optional")return g;if(g.kind==="dyn")return d.getType("optional");throw d.createError("optional_expected",`${p} must be optional, got '${g}'`,h)}function c({functionDesc:d,evaluate:h,typeCheck:y,onHasValue:p,onEmpty:g}){return({ast:v,args:w,receiver:x})=>({ast:v,functionDesc:d,receiver:x,arg:w[0],evaluate:h,typeCheck:y,onHasValue:p,onEmpty:g})}const l="optional.orValue() receiver",u="optional.or(optional) receiver",f="optional.or(optional) argument";e.registerFunctionOverload("optional.or(ast): optional<dyn>",c({functionDesc:"optional.or(optional)",evaluate:s,typeCheck(d,h,y){const p=a(d,h.receiver,y,u),g=a(d,h.arg,y,f);h.receiver.maybeAsync||h.arg.maybeAsync||h.ast.setMeta("async",!1);const v=p.unify(d.registry,g);if(v)return v;throw d.createError("incompatible_argument_type",`${h.functionDesc} argument must be compatible type, got '${p}' and '${g}'`,h.arg)},onHasValue:d=>d,onEmpty(d,h,y){const p=h.arg,g=d.eval(p,y);return g instanceof Promise?g.then(v=>i(v,p,f)):i(g,p,f)}})),e.registerFunctionOverload("optional.orValue(ast): dyn",c({functionDesc:"optional.orValue(value)",onHasValue:d=>d.value(),onEmpty(d,h,y){return d.eval(h.arg,y)},evaluate:s,typeCheck(d,h,y){const p=a(d,h.receiver,y,l).valueType,g=d.check(h.arg,y);h.receiver.maybeAsync||h.arg.maybeAsync||h.ast.setMeta("async",!1);const v=p.unify(d.registry,g);if(v)return v;throw d.createError("incompatible_argument_type",`${h.functionDesc} argument must be compatible type, got '${p}' and '${g}'`,h.arg)}}))}const Od=Object.hasOwn,$t=Object.keys,bn=Object.freeze,JN=Object.entries,is=Array.isArray,cp=Array.from,Hi=0n,HN=18446744073709551615n,tv=9223372036854775807n,nv=-9223372036854775808n;function Id(e,t){return e?.[Symbol.toStringTag]==="AsyncFunction"?!0:typeof t=="boolean"?t:!0}const aa=new Set(["as","break","const","continue","else","for","function","if","import","let","loop","package","namespace","return","var","void","while","__proto__","prototype"]);class Pt{#e;constructor(t){this.verify(typeof t=="bigint"?t:BigInt(t))}get value(){return this.#e}valueOf(){return this.#e}toString(){return`${this.#e}`}verify(t){if(t<Hi||t>HN)throw ie("numeric_overflow","Unsigned integer overflow");this.#e=t}get[Symbol.toStringTag](){return`value = ${this.#e}`}[Symbol.for("nodejs.util.inspect.custom")](){return`UnsignedInteger { value: ${this.#e} }`}}const Or=1e9,Wr=1000000000n,GN={h:3600000000000n,m:60000000000n,s:Wr,ms:1000000n,us:1000n,µs:1000n,ns:1n};class Ln{#e;#t;constructor(t,n=0){this.#e=BigInt(t),this.#t=n}get seconds(){return this.#e}get nanos(){return this.#t}valueOf(){return Number(this.#e)*1e3+this.#t/1e6}static fromMilliseconds(t){const n=BigInt(Math.trunc(t*1e6)),r=n/Wr,i=Number(n%Wr);return new Ln(r,i)}addDuration(t){const n=this.#t+t.nanos;return new Ln(this.#e+t.seconds+BigInt(Math.floor(n/Or)),n%Or)}subtractDuration(t){const n=this.#t-t.nanos;return new Ln(this.#e-t.seconds+BigInt(Math.floor(n/Or)),(n+Or)%Or)}extendTimestamp(t){return new Date(t.getTime()+Number(this.#e)*1e3+Math.floor(this.#t/1e6))}subtractTimestamp(t){return new Date(t.getTime()-Number(this.#e)*1e3-Math.floor(this.#t/1e6))}toString(){const t=this.#t?(this.#t/Or).toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:9}).slice(1):"";return`${this.#e}${t}s`}getHours(){return this.#e/3600n}getMinutes(){return this.#e/60n}getSeconds(){return this.#e}getMilliseconds(){return this.#e*1000n+BigInt(Math.floor(this.#t/1e6))}get[Symbol.toStringTag](){return"google.protobuf.Duration"}[Symbol.for("nodejs.util.inspect.custom")](){return`google.protobuf.Duration { seconds: ${this.#e}, nanos: ${this.#t} }`}}function YN(e){const t={async:!1},n=(p,g)=>e.registerFunctionOverload(p,g,t),r=p=>p;n("dyn(dyn): dyn",r);for(const p in In){const g=In[p];g instanceof et&&n(`type(${g.name}): type`,()=>g)}n("bool(bool): bool",r),n("bool(string): bool",p=>{switch(p){case"1":case"t":case"true":case"TRUE":case"True":return!0;case"0":case"f":case"false":case"FALSE":case"False":return!1;default:throw ie("bool_conversion_error",`bool() conversion error: invalid string value "${p}"`)}}),n("size(string): int",p=>BigInt(lp(p))),n("size(bytes): int",p=>BigInt(p.length)),n("size(list): int",p=>BigInt(p.length??p.size)),n("size(map): int",p=>BigInt(p instanceof Map?p.size:$t(p).length)),n("string.size(): int",p=>BigInt(lp(p))),n("bytes.size(): int",p=>BigInt(p.length)),n("list.size(): int",p=>BigInt(p.length??p.size)),n("map.size(): int",p=>BigInt(p instanceof Map?p.size:$t(p).length)),n("bytes(string): bytes",p=>o.fromString(p)),n("bytes(bytes): bytes",r),n("double(double): double",r),n("double(int): double",p=>Number(p)),n("double(uint): double",p=>Number(p)),n("double(string): double",p=>{if(!p||p!==p.trim())throw ie("double_conversion_error","double() type error: cannot convert to double");switch(p.toLowerCase()){case"inf":case"+inf":case"infinity":case"+infinity":return Number.POSITIVE_INFINITY;case"-inf":case"-infinity":return Number.NEGATIVE_INFINITY;case"nan":return Number.NaN;default:{const v=Number(p);if(!Number.isNaN(v))return v;throw ie("double_conversion_error","double() type error: cannot convert to double")}}}),n("int(int): int",r),n("int(double): int",p=>{if(Number.isFinite(p))return BigInt(Math.trunc(p));throw ie("numeric_overflow","int() type error: integer overflow")}),n("int(string): int",p=>{if(p!==p.trim()||p.length>20||p.includes("0x"))throw ie("int_conversion_error","int() type error: cannot convert to int");try{const g=BigInt(p);if(g<=tv&&g>=nv)return g}catch{}throw ie("int_conversion_error","int() type error: cannot convert to int")}),n("uint(uint): uint",r),n("uint(int): uint",p=>{try{return new Pt(p)}catch{throw ie("uint_conversion_error","uint() type error: cannot convert to uint")}}),n("uint(double): uint",p=>{try{return new Pt(Math.trunc(p))}catch{throw ie("numeric_overflow","uint() type error: unsigned integer overflow")}}),n("uint(string): uint",p=>{if(p!==p.trim()||p.length>20||p.includes("0x"))throw ie("uint_conversion_error","uint() type error: cannot convert to uint");try{return new Pt(p)}catch{throw ie("uint_conversion_error","uint() type error: cannot convert to uint")}}),n("string(string): string",r),n("string(bool): string",p=>`${p}`),n("string(int): string",p=>`${p}`),n("string(uint): string",p=>`${p}`),n("string(bytes): string",p=>o.toUtf8(p)),n("string(double): string",p=>p===1/0?"+Inf":p===-1/0?"-Inf":`${p}`),n("string.startsWith(string): bool",(p,g)=>p.startsWith(g)),n("string.endsWith(string): bool",(p,g)=>p.endsWith(g)),n("string.contains(string): bool",(p,g)=>p.includes(g)),n("string.lowerAscii(): string",p=>p.toLowerCase()),n("string.upperAscii(): string",p=>p.toUpperCase()),n("string.trim(): string",p=>p.trim()),n("string.indexOf(string): int",(p,g)=>BigInt(p.indexOf(g))),n("string.indexOf(string, int): int",(p,g,v)=>{if(g==="")return v;if(v=Number(v),v<0||v>=p.length)throw ie("index_out_of_range","string.indexOf(search, fromIndex): fromIndex out of range");return BigInt(p.indexOf(g,v))}),n("string.lastIndexOf(string): int",(p,g)=>BigInt(p.lastIndexOf(g))),n("string.lastIndexOf(string, int): int",(p,g,v)=>{if(g==="")return v;if(v=Number(v),v<0||v>=p.length)throw ie("index_out_of_range","string.lastIndexOf(search, fromIndex): fromIndex out of range");return BigInt(p.lastIndexOf(g,v))}),n("string.substring(int): string",(p,g)=>{if(g=Number(g),g<0||g>p.length)throw ie("index_out_of_range","string.substring(start, end): start index out of range");return p.substring(g)}),n("string.substring(int, int): string",(p,g,v)=>{if(g=Number(g),g<0||g>p.length)throw ie("index_out_of_range","string.substring(start, end): start index out of range");if(v=Number(v),v<g||v>p.length)throw ie("index_out_of_range","string.substring(start, end): end index out of range");return p.substring(g,v)}),n("string.matches(string): bool",(p,g)=>{try{return new RegExp(g).test(p)}catch{throw ie("invalid_regular_expression",`Invalid regular expression: ${g}`)}}),n("string.split(string): list<string>",(p,g)=>p.split(g)),n("string.split(string, int): list<string>",(p,g,v)=>{if(v=Number(v),v===0)return[];const w=p.split(g);if(v<0||w.length<=v)return w;const x=w.slice(0,v-1);return x.push(w.slice(v-1).join(g)),x}),n("list<string>.join(): string",p=>{for(let g=0;g<p.length;g++)if(typeof p[g]!="string")throw ie("invalid_list_element_type","string.join(): list must contain only strings");return p.join("")}),n("list<string>.join(string): string",(p,g)=>{for(let v=0;v<p.length;v++)if(typeof p[v]!="string")throw ie("invalid_list_element_type","string.join(separator): list must contain only strings");return p.join(g)});const i=new TextEncoder("utf8"),s=new TextDecoder("utf8"),o=typeof Buffer<"u"?{byteLength:p=>Buffer.byteLength(p),fromString:p=>Buffer.from(p,"utf8"),toHex:p=>Buffer.prototype.hexSlice.call(p,0,p.length),toBase64:p=>Buffer.prototype.base64Slice.call(p,0,p.length),toUtf8:p=>Buffer.prototype.utf8Slice.call(p,0,p.length),jsonParse:p=>JSON.parse(p)}:{textEncoder:new TextEncoder("utf8"),byteLength:p=>i.encode(p).length,fromString:p=>i.encode(p),toHex:Uint8Array.prototype.toHex?p=>p.toHex():p=>cp(p,g=>g.toString(16).padStart(2,"0")).join(""),toBase64:Uint8Array.prototype.toBase64?p=>p.toBase64():p=>btoa(cp(p,g=>String.fromCodePoint(g)).join("")),toUtf8:p=>s.decode(p),jsonParse:p=>JSON.parse(i.decode(p))};n("bytes.json(): map",o.jsonParse),n("bytes.hex(): string",o.toHex),n("bytes.string(): string",o.toUtf8),n("bytes.base64(): string",o.toBase64),n("bytes.at(int): int",(p,g)=>{if(g<0||g>=p.length)throw ie("index_out_of_range","Bytes index out of range");return BigInt(p[g])});const a="google.protobuf.Timestamp",c="google.protobuf.Duration",l=e.registerType(a,Date).typeType,u=e.registerType(c,Ln).typeType;e.registerConstant("google","map<string, map<string, type>>",{protobuf:{Duration:u,Timestamp:l}});function f(p,g){return new Date(p.toLocaleString("en-US",{timeZone:g}))}function d(p,g){const v=g?f(p,g):new Date(p.getUTCFullYear(),p.getUTCMonth(),p.getUTCDate()),w=new Date(v.getFullYear(),0,0);return BigInt(Math.floor((v-w)/864e5)-1)}n(`timestamp(string): ${a}`,p=>{if(p.length<20||p.length>30)throw ie("invalid_timestamp","timestamp() requires a string in ISO 8601 format");const g=new Date(p);if(g<=0xe677d21fdbff&&g>=-621355968e5)return g;throw ie("invalid_timestamp","timestamp() requires a string in ISO 8601 format")}),n(`timestamp(int): ${a}`,p=>{if(p=Number(p)*1e3,p<=0xe677d21fdbff&&p>=-621355968e5)return new Date(p);throw ie("invalid_timestamp","timestamp() requires a valid integer unix timestamp")}),n(`${a}.getDate(): int`,p=>BigInt(p.getUTCDate())),n(`${a}.getDate(string): int`,(p,g)=>BigInt(f(p,g).getDate())),n(`${a}.getDayOfMonth(): int`,p=>BigInt(p.getUTCDate()-1)),n(`${a}.getDayOfMonth(string): int`,(p,g)=>BigInt(f(p,g).getDate()-1)),n(`${a}.getDayOfWeek(): int`,p=>BigInt(p.getUTCDay())),n(`${a}.getDayOfWeek(string): int`,(p,g)=>BigInt(f(p,g).getDay())),n(`${a}.getDayOfYear(): int`,d),n(`${a}.getDayOfYear(string): int`,d),n(`${a}.getFullYear(): int`,p=>BigInt(p.getUTCFullYear())),n(`${a}.getFullYear(string): int`,(p,g)=>BigInt(f(p,g).getFullYear())),n(`${a}.getHours(): int`,p=>BigInt(p.getUTCHours())),n(`${a}.getHours(string): int`,(p,g)=>BigInt(f(p,g).getHours())),n(`${a}.getMilliseconds(): int`,p=>BigInt(p.getUTCMilliseconds())),n(`${a}.getMilliseconds(string): int`,p=>BigInt(p.getUTCMilliseconds())),n(`${a}.getMinutes(): int`,p=>BigInt(p.getUTCMinutes())),n(`${a}.getMinutes(string): int`,(p,g)=>BigInt(f(p,g).getMinutes())),n(`${a}.getMonth(): int`,p=>BigInt(p.getUTCMonth())),n(`${a}.getMonth(string): int`,(p,g)=>BigInt(f(p,g).getMonth())),n(`${a}.getSeconds(): int`,p=>BigInt(p.getUTCSeconds())),n(`${a}.getSeconds(string): int`,(p,g)=>BigInt(f(p,g).getSeconds()));const h=/(\d*\.?\d*)(ns|us|µs|ms|s|m|h)/;function y(p){if(!p)throw ie("invalid_duration","Invalid duration string: ''");const g=p[0]==="-";(p[0]==="-"||p[0]==="+")&&(p=p.slice(1));let v=BigInt(0);for(;;){const _=h.exec(p);if(!_)throw ie("invalid_duration",`Invalid duration string: ${p}`);if(_.index!==0)throw ie("invalid_duration",`Invalid duration string: ${p}`);p=p.slice(_[0].length);const k=GN[_[2]],[T="0",I=""]=_[1].split("."),N=BigInt(T)*k,S=I?BigInt(I.slice(0,13).padEnd(13,"0"))*k/10000000000000n:0n;if(v+=N+S,p==="")break}const w=v>=Wr?v/Wr:0n,x=Number(v%Wr);return g?new Ln(-w,-x):new Ln(w,x)}n("duration(string): google.protobuf.Duration",p=>y(p)),n("google.protobuf.Duration.getHours(): int",p=>p.getHours()),n("google.protobuf.Duration.getMinutes(): int",p=>p.getMinutes()),n("google.protobuf.Duration.getSeconds(): int",p=>p.getSeconds()),n("google.protobuf.Duration.getMilliseconds(): int",p=>p.getMilliseconds()),WN(e)}function lp(e){let t=0;for(const n of e)t++;return t}class et{#e;constructor(t){this.#e=t,bn(this)}get name(){return this.#e}get[Symbol.toStringTag](){return`Type<${this.#e}>`}toString(){return`Type<${this.#e}>`}}const In={string:new et("string"),bool:new et("bool"),int:new et("int"),uint:new et("uint"),double:new et("double"),map:new et("map"),list:new et("list"),bytes:new et("bytes"),null_type:new et("null"),type:new et("type")},XN=new et("optional"),ca={dyn(e,t){switch(typeof e){case"string":case"bigint":case"number":case"boolean":return!0;case"object":switch(e&&e.constructor){case null:case void 0:case Object:case Map:case Array:case Set:return!0;default:if(t.objectTypesByConstructor.get(e.constructor))return!0}}return!!t.debugType(e)},string(e){return typeof e=="string"},int(e){return typeof e=="bigint"},double(e){return typeof e=="number"},bool(e){return typeof e=="boolean"},null(e){return e===null},bytes(e){return e instanceof Uint8Array},uint(e){return e instanceof Pt},type(e){return e instanceof et},list(e){switch(e?.constructor){case Array:case Set:return!0;default:return!1}},map(e){switch(typeof e=="object"&&e?e.constructor:null){case void 0:case Object:case Map:return!0;default:return!1}},optional(e){return e instanceof Rt},message(e,t){return this===t.debugType(e)}};ca.param=ca.dyn;class mn{#e=new WeakMap;constructor({kind:t,type:n,name:r,keyType:i,valueType:s}){this.kind=t,this.type=n,this.name=r,this.keyType=i,this.valueType=s,this.unwrappedType=t==="dyn"&&s?s.unwrappedType:this,this.wrappedType=t==="dyn"?this:rv(this.unwrappedType),this.hasDynType=this.kind==="dyn"||this.valueType?.hasDynType||this.keyType?.hasDynType||!1,this.hasPlaceholderType=this.kind==="param"||this.keyType?.hasPlaceholderType||this.valueType?.hasPlaceholderType||!1,t==="list"?this.fieldLazy=this.#o:t==="map"?this.fieldLazy=this.#i:t==="message"?this.fieldLazy=this.#n:t==="optional"&&(this.fieldLazy=this.#t),this.matchesValueType=ca[r]||ca[t],bn(this)}isDynOrBool(){return this.type==="bool"||this.kind==="dyn"}isEmpty(){return this.valueType&&this.valueType.kind==="param"}unify(t,n){const r=this;if(r===n||r.kind==="dyn"||n.kind==="param")return r;if(n.kind==="dyn"||r.kind==="param")return n;if(r.kind!==n.kind||!(r.hasPlaceholderType||n.hasPlaceholderType||r.hasDynType||n.hasDynType))return null;const i=r.valueType.unify(t,n.valueType);if(!i)return null;switch(r.kind){case"optional":return t.getOptionalType(i);case"list":return t.getListType(i);case"map":const s=r.keyType.unify(t,n.keyType);return s?t.getMapType(s,i):null}}templated(t,n){if(!this.hasPlaceholderType)return this;switch(this.kind){case"dyn":return this.valueType.templated(t,n);case"param":return n?.get(this.name)||this;case"map":return t.getMapType(this.keyType.templated(t,n),this.valueType.templated(t,n));case"list":return t.getListType(this.valueType.templated(t,n));case"optional":return t.getOptionalType(this.valueType.templated(t,n));default:return this}}toString(){return this.name}#t(t,n,r,i){if(t=t instanceof Rt?t.orValue():t,t===void 0)return oa;const s=i.debugType(t);try{return Rt.of(s.fieldLazy(t,n,r,i))}catch(o){if(o instanceof Gl)return oa;throw o}}#n(t,n,r,i){const s=t?i.objectTypesByConstructor.get(t.constructor):void 0;if(!s)return;const o=s.fields?s.fields[n]:ut;if(!o)return;const a=t instanceof Map?t.get(n):t[n];if(a!==void 0){if(o.matchesValueType(a,i))return a;throw ie("field_type_mismatch",`Field '${n}' is not of type '${o}', got '${i.debugType(a)}'`,r)}}#i(t,n,r,i){const s=t instanceof Map?t.get(n):t&&Od(t,n)?t[n]:void 0;if(s!==void 0){if(this.valueType.matchesValueType(s,i))return s;throw ie("field_type_mismatch",`Field '${n}' is not of type '${this.valueType}', got '${i.debugType(s)}'`,r)}}#s(t,n){switch(t?.constructor){case Array:return t[n];case Set:{let r=0;for(const i of t)if(r++===n)return i}}}#o(t,n,r,i){if(typeof n=="bigint")n=Number(n);else if(typeof n!="number")return;const s=this.#s(t,n);if(s===void 0){if(!t)return;throw ie("index_out_of_bounds",`No such key: index out of bounds, index ${n} ${n<0?"< 0":`>= size ${t.length||t.size}`}`,r)}if(this.valueType.matchesValueType(s,i))return s;throw ie("list_item_type_mismatch",`List item with index '${n}' is not of type '${this.valueType}', got '${i.debugType(s)}'`,r)}fieldLazy(){}field(t,n,r,i){const s=this.fieldLazy(t,n,r,i);if(s!==void 0)return s;throw ie("no_such_key",`No such key: ${n}`,r)}matchesBoth(t){return this.matches(t)&&t.matches(this)}matches(t){const n=this.unwrappedType;return t=t.unwrappedType,n===t||n.kind==="dyn"||t.kind==="dyn"||t.kind==="param"?!0:this.#e.get(t)??this.#e.set(t,this.#r(n,t)).get(t)}#r(t,n){switch(t.kind){case"dyn":case"param":return!0;case"list":return n.kind==="list"&&t.valueType.matches(n.valueType);case"map":return n.kind==="map"&&t.keyType.matches(n.keyType)&&t.valueType.matches(n.valueType);case"optional":return n.kind==="optional"&&t.valueType.matches(n.valueType);default:return t.name===n.name}}}const QN="have a .callAst property or .evaluate(checker, macro, ctx) method.",eE="have a .callAst property or .typeCheck(checker, macro, ctx) method.";function tE(e,t){const n=`Macro '${e}' must`;return function(i){const s=t(i);if(!s||typeof s!="object")throw new Error(`${n} return an object.`);if(s.callAst)return s;if(!s.evaluate)throw new Error(`${n} ${QN}`);if(!s.typeCheck)throw new Error(`${n} ${eE}`);return s}}class Cd{constructor(t,n,r,i){this.name=t,this.type=n,this.description=r??null,this.constant=i!==void 0,this.value=i,bn(this)}}class nE{constructor({name:t,receiverType:n,returnType:r,handler:i,description:s,params:o,async:a}){if(typeof t!="string")throw new Error("name must be a string");if(typeof i!="function")throw new Error("handler must be a function");this.name=t,this.async=Id(i,a),this.receiverType=n??null,this.returnType=r,this.description=s??null,this.params=o,this.argTypes=o.map(l=>l.type),this.macro=this.argTypes.includes(sv);const c=n?`${n}.`:"";this.signature=`${c}${t}(${this.argTypes.join(", ")}): ${r}`,this.handler=this.macro?tE(this.signature,i):i,this.partitionKey=`${n?"rcall":"call"}:${t}:${o.length}`,this.hasPlaceholderType=this.returnType.hasPlaceholderType||this.receiverType?.hasPlaceholderType||this.argTypes.some(l=>l.hasPlaceholderType)||!1,bn(this)}matchesArgs(t){return t.length===this.argTypes.length&&this.argTypes.every((n,r)=>n.matches(t[r]))?this:null}}class Ei{constructor({op:t,leftType:n,rightType:r,handler:i,returnType:s,async:o}){this.operator=t,this.leftType=n,this.rightType=r||null,this.handler=i,this.async=Id(i,o),this.returnType=s,r?this.signature=`${n} ${t} ${r}: ${s}`:this.signature=`${t}${n}: ${s}`,this.hasPlaceholderType=this.leftType.hasPlaceholderType||this.rightType?.hasPlaceholderType||!1,bn(this)}equals(t){return this.operator===t.operator&&this.leftType===t.leftType&&this.rightType===t.rightType}}function Md(e){return new mn({kind:"list",name:`list<${e}>`,type:"list",valueType:e})}function sn(e){return new mn({kind:"primitive",name:e,type:e})}function rE(e){return new mn({kind:"message",name:e,type:e})}function rv(e){const t=e?`dyn<${e}>`:"dyn";return new mn({kind:"dyn",name:t,type:t,valueType:e})}function iv(e){const t=`optional<${e}>`;return new mn({kind:"optional",name:t,type:"optional",valueType:e})}function Pd(e,t){return new mn({kind:"map",name:`map<${e}, ${t}>`,type:"map",keyType:e,valueType:t})}function iE(e){return new mn({kind:"param",name:e,type:e})}const ut=rv(),sv=sn("ast"),up=Md(ut),dp=Pd(ut,ut),ge={string:sn("string"),bool:sn("bool"),int:sn("int"),uint:sn("uint"),double:sn("double"),bytes:sn("bytes"),dyn:ut,null:sn("null"),type:sn("type"),optional:iv(ut),list:up,"list<dyn>":up,map:dp,"map<dyn, dyn>":dp};for(const e of[ge.string,ge.double,ge.int]){const t=Md(e),n=Pd(ge.string,e);ge[t.name]=t,ge[n.name]=n}Object.freeze(ge);class sE{returnType=null;async=!1;macro=!1;#e=null;#t=null;declarations=[];constructor(t){this.registry=t}[Symbol.iterator](){return this.declarations[Symbol.iterator]()}add(t){this.returnType=(this.returnType||t.returnType).unify(this.registry,t.returnType)||ut,t.macro&&(this.macro=t),t.async&&!this.async&&(this.async=!0),this.declarations.push(t),this.#e?.clear(),this.#t?.clear()}findFunction(t,n=null){for(let r=0;r<this.declarations.length;r++){const i=this.#a(this.declarations[r],t,n);if(i)return i}return null}findUnaryOverload(t){const n=(this.#e??=new Map).get(t);if(n!==void 0)return n;let r=!1;for(const i of this.declarations)if(i.leftType===t){r=i;break}return this.#e.set(t,r),r}findBinaryOverload(t,n){return t.kind==="dyn"&&t.valueType?n=n.wrappedType:n.kind==="dyn"&&n.valueType&&(t=t.wrappedType),(this.#e??=new Map).get(t)?.get(n)??this.#n(this.#e,t,n,this.#i(t,n))}checkBinaryOverload(t,n){return(this.#t??=new Map).get(t)?.get(n)??this.#n(this.#t,t,n,this.#s(t,n))}#n(t,n,r,i){return(t.get(n)||t.set(n,new Map).get(n)).set(r,i),i}#i(t,n){const r=this.#o(t,n);if(r.length===0)return!1;if(r.length===1)return r[0];throw new Error(`Operator overload '${r[0].signature}' overlaps with '${r[1].signature}'.`)}#s(t,n){const r=this.#o(t,n);if(r.length===0)return!1;let i=r[0].returnType;for(let s=1;s<r.length;s++)i=i.unify(this.registry,r[s].returnType)||ut;return i}#o(t,n){const r=[];for(const i of this.declarations){if(i.leftType===t&&i.rightType===n)return[i];const s=this.#r(i,t,n);s&&r.push(s)}if(r.length===0){const i=this.declarations[0]?.operator;if((i==="=="||i==="!=")&&t.kind==="dyn")return cE[i]}return r}#r(t,n,r){const i=t.hasPlaceholderType?new Map:null,s=this.#c(t.leftType,n,i);if(!s)return;const o=this.#c(t.rightType,r,i);if(o)return(t.operator==="=="||t.operator==="!=")&&t.leftType.kind==="dyn"&&t.leftType.valueType&&n.kind!=="dyn"&&r.kind!=="dyn"?!1:t.hasPlaceholderType?{async:t.async,signature:t.signature,handler:t.handler,leftType:s,rightType:o,returnType:t.returnType.templated(this.registry,i)}:t}#a(t,n,r){if(t.hasPlaceholderType)return this.#u(t,n,r);if(!(r&&t.receiverType&&!r.matches(t.receiverType)))return t.matchesArgs(n)}#u(t,n,r){const i=new Map;if(r&&t.receiverType&&!this.#c(t.receiverType,r,i))return null;for(let s=0;s<n.length;s++)if(!this.#c(t.argTypes[s],n[s],i))return null;return{async:t.async,handler:t.handler,signature:t.signature,returnType:t.returnType.templated(this.registry,i)}}#c(t,n,r){if(!t.hasPlaceholderType)return n.matches(t)?n:null;const i=n.kind==="dyn";return this.#l(t,n,r,i)&&(i||n.matches(t.templated(this.registry,r)))?n:null}#l(t,n,r,i=!1){if(!t.hasPlaceholderType)return!0;if(!n)return!1;const s=i||n.kind==="dyn";switch(n=n.unwrappedType,t.kind){case"param":{const o=s?ut:n,a=r.get(t.name);return a?a.kind==="dyn"||o.kind==="dyn"?!0:a.matchesBoth(o):r.set(t.name,o)&&!0}case"list":return n.name==="dyn"&&(n=t),n.kind!=="list"?!1:this.#l(t.valueType,n.valueType,r,s);case"map":return n.name==="dyn"&&(n=t),n.kind!=="map"?!1:this.#l(t.keyType,n.keyType,r,s)&&this.#l(t.valueType,n.valueType,r,s);case"optional":return n.name==="dyn"&&(n=t),n.kind!=="optional"?!1:this.#l(t.valueType,n.valueType,r,s)}return!0}}function fp(e){const t=[];let n="",r=0;for(const i of e){if(i==="<")r++;else if(i===">")r--;else if(i===","&&r===0){t.push(n.trim()),n="";continue}n+=i}return n&&t.push(n.trim()),t}const ov=[[Pt,"uint",In.uint,ge.uint],[et,"type",In.type,ge.type],[Rt,"optional",XN,ge.optional],[Uint8Array,"bytes",In.bytes,ge.bytes],...typeof Buffer<"u"?[[Buffer,"bytes",In.bytes,ge.bytes]]:[]].map(([e,t,n,r])=>Object.freeze({name:t,typeType:n,type:r,ctor:e})),oE=ov.map(e=>[e.name,e]),aE=ov.map(e=>[e.ctor,e]),mo=e=>new Error(`Invalid variable declaration: ${e}`),go=e=>new Error(`Invalid type declaration: ${e}`),cE={"==":[{handler:(e,t)=>e===t,returnType:ge.bool}],"!=":[{handler:(e,t)=>e!==t,returnType:ge.bool}]};class la{#e=null;#t;#n=!0;#i=null;#s=null;#o=null;#r=null;#a=null;#u=null;#c=null;#l=null;#f=!1;constructor(t={}){this.enableOptionalTypes=t.enableOptionalTypes??!1,this.unlistedVariablesAreDyn=t.unlistedVariablesAreDyn??!1;const n=t.parent instanceof la?t.parent:null;if(n){this.#e=n;let r=n;for(;r&&!r.#i;)r=r.#e;let i=n;for(;i&&!i.#s;)i=i.#e;this.#o=n.#o,this.#r=n.#r,this.#l={operators:r.#i,functions:i.#s},this.objectTypes=new Map(n.objectTypes),this.objectTypesByConstructor=new Map(n.objectTypesByConstructor),this.variables=n.variables,this.#n=!1,this.#t=n.#t,this.#a=n.#a,this.#u=n.#u,this.#c=n.#c,(this.enableOptionalTypes!==n.enableOptionalTypes||this.unlistedVariablesAreDyn!==n.unlistedVariablesAreDyn)&&qN(this,this.enableOptionalTypes)}else{this.#i=[],this.#s=[],this.objectTypes=new Map(oE),this.objectTypesByConstructor=new Map(aE),this.#t=new Map(JN(ge)),this.#a=new Map,this.#u=new Map,this.#c=new Map,this.variables=new Map,this.variables.dyn=this.unlistedVariablesAreDyn;for(const r in In)this.registerConstant(r,"type",In[r])}}#w(){this.#n||(this.variables=new Map(this.variables),this.variables.dyn=this.unlistedVariablesAreDyn,this.#n=!0)}deleteVariable(t){this.#w(),this.variables.delete(t)}#g(t){this.#i||(this.#o=null),this.operatorCandidates(t.operator).add(t),this.#i.push(t)}#x(t){this.#s||(this.#r=null),this.#y(t.partitionKey).add(t),this.#s.push(t)}#h(t,n){return t.get(n)||t.set(n,new sE(this)).get(n)}#$(){return this.#i?this.#i:this.#i=[...this.#l.operators]}#b(){return this.#s?this.#s:this.#s=[...this.#l.functions]}operatorCandidates(t){if(this.#o)return this.#h(this.#o,t);const n=this.#o=new Map;for(const r of this.#$())this.#h(n,r.operator).add(r);return this.#h(n,t)}functionCandidates(t,n,r){return this.#y(`${t?"rcall":"call"}:${n}:${r}`)}#y(t){if(this.#r)return this.#h(this.#r,t);const n=this.#r=new Map;for(const r of this.#b())this.#h(n,r.partitionKey).add(r);return this.#h(n,t)}registerVariable(t,n,r){if(this.#f)throw new Error("Cannot modify frozen registry");let i=r?.description,s;if(typeof t=="string"&&typeof n=="object"&&!(n instanceof mn)?(i=n.description,s=n.value,n.schema?n=this.registerType({name:`$${t}`,schema:n.schema}).type:n=n.type):typeof t=="object"&&(t.schema?n=this.registerType({name:`$${t.name}`,schema:t.schema}).type:n=t.type,i=t.description,s=t.value,t=t.name),typeof t!="string"||!t)throw mo("name must be a string");if(aa.has(t))throw mo(`'${t}' is a reserved name`);if(this.variables.get(t)!==void 0)throw mo(`'${t}' is already registered`);if(typeof n=="string")n=this.getType(n);else if(!(n instanceof mn))throw mo("type is required");return this.#w(),this.variables.set(t,new Cd(t,n,i,s)),this}#S(t,n){const r=Object.create(null);for(const i of $t(n)){const s=n[i];if(typeof s=="object"&&s)r[i]=this.registerType({name:`${t}.${i}`,schema:s}).type.name;else if(typeof s=="string")r[i]=s;else throw new Error(`Invalid field definition for '${t}.${i}'`)}return r}registerConstant(t,n,r){return typeof t=="object"?this.registerVariable(t):this.registerVariable({name:t,type:n,value:r}),this}getType(t){return this.#d(t,!0)}getListType(t){return this.#a.get(t)||this.#a.set(t,this.#d(`list<${t}>`,!0)).get(t)}getMapType(t,n){return this.#u.get(t)?.get(n)||(this.#u.get(t)||this.#u.set(t,new Map).get(t)).set(n,this.#d(`map<${t}, ${n}>`,!0)).get(n)}getOptionalType(t){return this.#c.get(t)||this.#c.set(t,this.#d(`optional<${t}>`,!0)).get(t)}assertType(t,n,r){try{return this.#d(t,!0)}catch(i){throw i.message=`Invalid ${n} '${i.unknownType||t}' in '${r}'`,i}}getFunctionType(t){if(t==="ast")return sv;const n=this.#d(t,!0);if(n.kind==="dyn"&&n.valueType)throw new Error(`type '${n.name}' is not supported`);return n}registerType(t,n){if(this.#f)throw new Error("Cannot modify frozen registry");if(typeof t=="object"&&(n=t,t=n.fullName||n.name||n.ctor?.name),typeof t=="string"&&t[0]==="."&&(t=t.slice(1)),typeof t!="string"||t.length<2||aa.has(t))throw go(`name '${t}' is not valid`);if(this.objectTypes.has(t))throw go(`type '${t}' already registered`);const r=this.#d(t,!1);if(r.kind!=="message")throw go(`type '${t}' is not valid`);const i={name:t,typeType:new et(t),type:r,ctor:typeof n=="function"?n:n?.ctor,convert:typeof n=="function"?void 0:n?.convert,fields:typeof n?.schema=="object"?this.#k(t,this.#S(t,n.schema)):this.#k(t,typeof n=="function"?void 0:n?.fields)};if(typeof i.ctor!="function"){if(!i.fields)throw go(`type '${t}' requires a constructor or fields`);Object.assign(i,this.#N(t,i.fields))}return this.objectTypes.set(t,Object.freeze(i)),this.objectTypesByConstructor.set(i.ctor,i),this.registerFunctionOverload(`type(${t}): type`,()=>i.typeType,{async:!1}),i}#d(t,n=!0){let r=this.#t.get(t);if(r)return r;if(typeof t!="string"||!t.length)throw new Error("Invalid type: must be a string");if(r=t.match(/^[A-Z]$/),r)return this.#p(iE,t,t);if(r=t.match(/^(dyn|list|map|optional)<(.+)>$/),!r){if(n){const o=new Error(`Unknown type: ${t}`);throw o.unknownType=t,o}return this.#p(rE,t,t)}const i=r[1],s=r[2].trim();switch(i){case"dyn":{const o=this.#d(s,n).wrappedType;return this.#t.set(o.name,o),o}case"list":{const o=this.#d(s,n);return this.#p(Md,`list<${o}>`,o)}case"map":{const o=fp(s);if(o.length!==2)throw new Error(`Invalid map type: ${t}`);const a=this.#d(o[0],n),c=this.#d(o[1],n);return this.#p(Pd,`map<${a}, ${c}>`,a,c)}case"optional":{const o=this.#d(s,n);return this.#p(iv,`optional<${o}>`,o)}}}#p(t,n,...r){return this.#t.get(n)||this.#t.set(n,t(...r)).get(n)}findMacro(t,n,r){return this.functionCandidates(n,t,r).macro}findUnaryOverload(t,n){return this.operatorCandidates(t).findUnaryOverload(n)}findBinaryOverload(t,n,r){return this.operatorCandidates(t).findBinaryOverload(n,r)}#T(t){return typeof t=="string"?{type:t}:t.id?uE(t):t}#_(t,n,r,i=!1){try{const s=this.#T(n[r]);if(typeof s?.type!="string")throw new Error("unsupported declaration");return this.#d(s.type,i)}catch(s){throw s.message=`Field '${r}' in type '${t}' has unsupported declaration: ${JSON.stringify(n[r])}`,s}}#k(t,n){if(!n)return;const r=Object.create(null);for(const i of $t(n))r[i]=this.#_(t,n,i);return r}#N(t,n){const r=$t(n),i=Object.create(null);for(const o of r){const a=n[o],c=a.kind==="message"&&this.objectTypes.get(a.name);c===!1?i[o]=!1:i[o]=c.convert?c:!1}const s={[t]:class extends Map{#m;constructor(o){super(),this.#m=o}[Symbol.iterator](){if(this.size!==r.length)for(const o of r)this.get(o);return super[Symbol.iterator]()}get(o){let a=super.get(o);if(a!==void 0||this.has(o))return a;const c=i[o];if(c!==void 0){if(a=this.#m instanceof Map?this.#m.get(o):this.#m?.[o],c&&a&&typeof a=="object")switch(a.constructor){case void 0:case Object:case Map:a=c.convert(a)}return super.set(o,a),a}}}}[t];return{ctor:s,convert(o){if(o)return o.constructor===s?o:new s(o)}}}clone(t){return this.#f=!0,new la({parent:this,unlistedVariablesAreDyn:t.unlistedVariablesAreDyn,enableOptionalTypes:t.enableOptionalTypes})}getDefinitions(){const t=[],n=[];for(const[,r]of this.variables)r&&t.push({name:r.name,description:r.description||null,type:r.type.name});for(const r of this.#b())n.push({signature:r.signature,name:r.name,description:r.description,receiverType:r.receiverType?r.receiverType.name:null,returnType:r.returnType.name,params:r.params.map(i=>({name:i.name,type:i.type.name,description:i.description}))});return{variables:t,functions:n}}#E(t){if(typeof t!="string")throw new Error("Invalid signature: must be a string");const n=t.match(/^(?:([a-zA-Z0-9.<>]+)\.)?(\w+)\(([^)]*)\):(.*)$/);if(!n)throw new Error(`Invalid signature: ${t}`);const r=n[4].trim();if(!r)throw new Error(`Invalid signature: ${t}`);return{receiverType:n[1]||null,name:n[2],argTypes:fp(n[3]),returnType:r}}#A(t,n){return t.name!==n.name||t.argTypes.length!==n.argTypes.length||(t.receiverType||n.receiverType)&&(!t.receiverType||!n.receiverType)?!1:!(t.receiverType!==n.receiverType&&t.receiverType!==ut&&n.receiverType!==ut)&&(n.macro||t.macro||n.argTypes.every((i,s)=>{const o=t.argTypes[s];return i===o||i===ut||o===ut}))}#O(t){for(const n of this.#y(t.partitionKey))if(this.#A(n,t))throw new Error(`Function signature '${t.signature}' overlaps with existing overload '${n.signature}'.`)}#I(t,n,r){if(!r)return{type:this.getFunctionType(n),name:`arg${t}`,description:null};const i=r.type||n;if(!i)throw new Error(`params[${t}].type is required`);if(n&&i!==n)throw new Error(`params[${t}].type not equal to signature type`);return{name:r.name||`arg${t}`,type:this.getFunctionType(i),description:r.description??null}}registerFunctionOverload(t,n,r){if(this.#f)throw new Error("Cannot modify frozen registry");typeof t=="object"?r=t:typeof n=="object"?r=n:r||(r={});const i=typeof t=="string"?t:r.signature??void 0,s=i!==void 0?this.#E(i):void 0,o=s?.name||r.name,a=s?.receiverType||r.receiverType,c=s?.argTypes,l=s?.returnType||r.returnType,u=r.params;n=typeof n=="function"?n:r.handler;let f;try{if(!o)throw new Error("signature or name are required");if(!l)throw new Error("must have a returnType");if(u){if(c&&u.length!==c.length)throw new Error("mismatched length in params and args in signature")}else if(!c)throw new Error("signature or params are required");f=new nE({name:o,async:r?.async,receiverType:a?this.getType(a):null,returnType:this.getType(l),handler:n,description:r.description,params:(c||u).map((d,h)=>this.#I(h,c?.[h],u?.[h]))})}catch(d){throw typeof i=="string"?d.message=`Invalid function declaration '${i}': ${d.message}`:o?d.message=`Invalid function declaration '${o}': ${d.message}`:d.message=`Invalid function declaration: ${d.message}`,d}this.#O(f),this.#x(f)}registerOperatorOverload(t,n,r){const i=t.match(/^([-!])([\w.<>]+)(?::\s*([\w.<>]+))?$/);if(i){const[,u,f,d]=i;return this.unaryOverload(u,f,n,d,r?.async)}const s=t.match(/^([\w.<>]+) ([-+*%/]|==|!=|<|<=|>|>=|in) ([\w.<>]+)(?::\s*([\w.<>]+))?$/);if(!s)throw new Error(`Operator overload invalid: ${t}`);const[,o,a,c,l]=s;return this.binaryOverload(o,a,c,n,l)}unaryOverload(t,n,r,i,s){if(this.#f)throw new Error("Cannot modify frozen registry");const o=this.assertType(n,"type",`${t}${n}`),a=this.assertType(i||n,"return type",`${t}${n}: ${i||n}`),c=new Ei({op:`${t}_`,leftType:o,returnType:a,handler:r,async:s});this.#g(this.#v(c))}#C(t){for(const n of this.operatorCandidates(t.operator))if(t.equals(n))return!0;return!1}#v(t){if(!this.#C(t))return t;throw new Error(`Operator overload already registered: ${t.signature}`)}binaryOverload(t,n,r,i,s,o){if(this.#f)throw new Error("Cannot modify frozen registry");s??=hp.has(n)?"bool":t;const a=`${t} ${n} ${r}: ${s}`;let c=this.assertType(t,"left type",a),l=this.assertType(r,"right type",a);const u=this.assertType(s,"return type",a);if(c.kind==="dyn"&&c.valueType?l=l.wrappedType:l.kind==="dyn"&&l.valueType&&(c=c.wrappedType),hp.has(n)&&u.type!=="bool")throw new Error(`Comparison operator '${n}' must return 'bool', got '${u.type}'`);const f=new Ei({op:n,leftType:c,rightType:l,returnType:u,handler:i,async:o});if(f.hasPlaceholderType&&!(l.hasPlaceholderType&&c.hasPlaceholderType))throw new Error(`Operator overload with placeholders must use them in both left and right types: ${a}`);if(this.#v(f),n==="=="){const d=[new Ei({op:"!=",leftType:c,rightType:l,handler(h,y,p,g){return!i(h,y,p,g)},returnType:u,async:o})];c!==l&&d.push(new Ei({op:"==",leftType:l,rightType:c,handler(h,y,p,g){return i(y,h,p,g)},returnType:u,async:o}),new Ei({op:"!=",leftType:l,rightType:c,handler(h,y,p,g){return!i(y,h,p,g)},returnType:u,async:o}));for(const h of d)this.#v(h);for(const h of d)this.#g(h)}this.#g(f)}}const hp=new Set(["<","<=",">",">=","==","!=","in"]);function lE(e){return new la(e)}class Kc{#e;#t;#n;#i;constructor(t,n){if(this.#e=t.variables,n!=null){if(typeof n!="object")throw ie("invalid_context","Context must be an object");n instanceof Map?this.#n=n:this.#t=n}}getValue(t){return this.#i?.get(t)||(this.#t?this.#t[t]:this.#n?.get(t))}getVariable(t){return this.#e.get(t)??(this.#e.dyn&&!aa.has(t)?new Cd(t,ut):void 0)}getCheckedValue(t,n){const r=this.getValue(n.args);if(r===void 0)throw t.createError("unknown_variable",`Unknown variable: ${n.args}`,n);if(n.checkedType.matchesValueType(r,t))return r;const i=n.checkedType,s=t.debugType(r);if(i.kind==="message"&&s.kind==="map"){const o=t.objectTypes.get(i.name)?.convert?.(r);if(o)return(this.#i??=new Map).set(n.args,o),o}throw t.createError("variable_type_mismatch",`Variable '${n.args}' is not of type '${i}', got '${s}'`,n)}forkWithVariable(t,n){return new ua(this,t,n)}}class ua{#e;accuType;accuValue;iterValue;constructor(t,n,r){this.#e=t,this.iterVar=n,this.iterType=r}forkWithVariable(t,n){return new ua(this,t,n)}reuse(t){if(!this.async)return this.#e=t,this;const n=new ua(t,this.iterVar,this.iterType);return n.accuType=this.accuType,n}setIterValue(t,n){if(this.iterType.matchesValueType(t,n))return this.iterValue=t,this;const r=this.iterType,i=n.debugType(t);if(r.kind==="message"&&i.kind==="map"){const s=n.objectTypes.get(r.name)?.convert?.(t);if(s)return this.iterValue=s,this}throw n.createError("variable_type_mismatch",`Variable '${this.iterVar}' is not of type '${r}', got '${i}'`)}setAccuType(t){return this.accuType=t,this}setAccuValue(t){return this.accuValue=t,this}getValue(t){return this.iterVar===t?this.iterValue:this.#e.getValue(t)}getCheckedValue(t,n){return this.iterVar===n.args?this.iterValue:this.#e.getCheckedValue(t,n)}getVariable(t){return this.iterVar===t?new Cd(t,this.iterType):this.#e.getVariable(t)}}function uE(e){let t;if(e.map){const n=Vc(e.keyType,e.resolvedKeyType),r=Vc(e.type,e.resolvedType);t=`map<${n}, ${r}>`}else t=Vc(e.type,e.resolvedType);return{type:e.repeated?`list<${t}>`:t}}function Vc(e,t){switch(e){case"string":return"string";case"bytes":return"bytes";case"bool":return"bool";case"double":case"float":case"int32":case"int64":case"sint32":case"sint64":case"sfixed32":case"sfixed64":case"uint32":case"uint64":case"fixed32":case"fixed64":return"double";default:switch(t?.constructor.name){case"Type":return t.fullName.slice(1);case"Enum":return"int"}return e?.includes(".")?e:"dyn"}}const av=ge.dyn;class cv{dynType=ge.dyn;optionalType=ge.optional;stringType=ge.string;intType=ge.int;doubleType=ge.double;boolType=ge.bool;nullType=ge.null;listType=ge.list;mapType=ge.map;constructor(t){this.opts=t.opts,this.registry=t.registry,this.objectTypes=this.registry.objectTypes,this.objectTypesByConstructor=this.registry.objectTypesByConstructor}getType(t){return this.registry.getType(t)}debugType(t){switch(typeof t){case"string":return this.stringType;case"bigint":return this.intType;case"number":return this.doubleType;case"boolean":return this.boolType;case"object":if(t===null)return this.nullType;switch(t.constructor){case void 0:case Object:case Map:return this.mapType;case Array:case Set:return this.listType;default:return this.objectTypesByConstructor.get(t.constructor)?.type||Xl(this,t.constructor?.name||typeof t)}default:Xl(this,typeof t)}}}function Xl(e,t){throw e.createError("unsupported_type",`Unsupported type: ${t}`)}const pp=e=>Array.isArray(e)?e.some(t=>t.maybeAsync):!1;function qt(e,t,n){return t===!0||t&&(t?.maybeAsync||pp(t))?dE(n):e===!0||e&&(e?.maybeAsync||pp(e))?fE(n):n}function dE(e){return e.__asyncBoth??=function(n,r,i,s){return n instanceof Promise||r instanceof Promise?r instanceof Promise?n instanceof Promise?Promise.all([n,r]).then(o=>e(o[0],o[1],i,s)):r.then(o=>e(n,o,i,s)):n.then(o=>e(o,r,i,s)):e(n,r,i,s)}}function fE(e){return e.__asyncFirst??=function(n,r,i,s){return n instanceof Promise?n.then(o=>e(o,r,i,s)):e(n,r,i,s)}}function mp(e,t,n){t.right=t.args[1];const r=e.check(t.left=t.args[0],n);return t.op==="[]"&&e.check(t.right,n),t.handle=qt(t.left,t.op==="[]"?t.right:!1,r!==av?EE:OE),r.kind!=="optional"?e.checkAccessOnType(t,n,r):e.registry.getOptionalType(e.checkAccessOnType(t,n,r.valueType,!0))}function gp(e,t,n){t.right=t.args[1];const r=e.check(t.left=t.args[0],n);t.op==="[?]"&&e.check(t.right,n),t.handle=qt(t.left,t.op==="[?]"?t.right:!1,NE);const i=r.kind==="optional"?r.valueType:r;return e.registry.getOptionalType(e.checkAccessOnType(t,n,i,!0))}const hE={heterogeneous_list_element:"List elements must have the same type,",heterogeneous_map_key:"Map key uses wrong type,",heterogeneous_map_value:"Map value uses wrong type,"};function yp(e,t,n,r,i){const s=e.check(r,t);if(s===n||n.isEmpty())return s;if(s.isEmpty())return n;throw e.createError(i,`${hE[i]} expected type '${e.formatType(n)}' but found '${e.formatType(s)}'`,r)}function vp(e,t,n,r){return n.unify(e.registry,e.check(r,t))||av}function pE(e,t,n){const r=e.debugRuntimeType(t);return e.createError("invalid_condition_type",`${n.meta.label||"Ternary condition must be bool"}, got '${r}'`,n)}function mE(e,t,n,r){if(e===!0)return t.eval(n.left,r);if(e===!1)return t.eval(n.right,r);throw pE(t,e,n.condition)}function jd(e,t,n){const r=e.debugRuntimeType(t);return e.createError("invalid_logical_operand",`Logical operator requires bool operands, got '${r}'`,n)}function lv(e,t,n){return t instanceof Error?t:jd(e,t,n)}function Ir(e,t,n,r,i){if(i===e)return e;if(i===!e){if(r===i)return i;throw lv(t,r,n.left)}if(i instanceof Promise)return i.then(s=>gE(e,t,n,r,s));throw jd(t,i,n.left)}function gE(e,t,n,r,i){if(i===e)return e;if(typeof i!="boolean")throw jd(t,i,n.right);if(typeof r!="boolean")throw lv(t,r,n.left);return!e}function wp(e,t,n){const r=e.check(t.left=t.args[0],n),i=e.check(t.right=t.args[1],n);if(!r.isDynOrBool())throw e.createError("invalid_logical_operand",`Logical operator requires bool operands, got '${e.formatType(r)}'`,t);if(!i.isDynOrBool())throw e.createError("invalid_logical_operand",`Logical operator requires bool operands, got '${e.formatType(i)}'`,t);return e.boolType}function bp(e,t,n){const r=t.op,i=e.check(t.args,n);if(t.candidates=e.registry.operatorCandidates(r),i.kind==="dyn")return t.handle=qt(t.args,!1,yE),t.candidates.returnType;const s=t.candidates.findUnaryOverload(i);if(!s)throw e.createError("no_such_overload",`no such overload: ${r[0]}${e.formatType(i)}`,t);return t.handle=qt(t.args,!1,s.handler),s.returnType}function yE(e,t,n){const r=n.debugRuntimeType(e,t.args.checkedType),i=t.candidates.findUnaryOverload(r);if(i)return i.handler(e);throw n.createError("no_such_overload",`no such overload: ${t.op[0]}${r}`,t)}function kp(e,t,n){return t.handle(e.eval(t.args,n),t,e)}function vE(e,t,n){const r=t.op,i=e.check(t.left=t.args[0],n),s=e.check(t.right=t.args[1],n);t.candidates=e.registry.operatorCandidates(r);const o=i.hasDynType||s.hasDynType?void 0:t.candidates.findBinaryOverload(i,s);if(t.handle=qt(t.left,t.right,o?.handler||wE),o)return o.returnType;const a=t.candidates.checkBinaryOverload(i,s);if(i.hasDynType||(t.leftStaticType=i),s.hasDynType||(t.rightStaticType=s),a)return a;throw e.createError("no_such_overload",`no such overload: ${e.formatType(i)} ${r} ${e.formatType(s)}`,t)}function Ql(e,t,n){return t.handle(e.eval(t.left,n),e.eval(t.right,n),t,e)}function xp(e,t,n){return t.handle(e.eval(t.left,n),t.right,t,e)}function wE(e,t,n,r){const i=n.leftStaticType||r.debugTypeDeep(e).wrappedType,s=n.rightStaticType||r.debugTypeDeep(t).wrappedType,o=n.candidates.findBinaryOverload(i,s);if(o)return o.handler(e,t,n,r);throw r.createError("no_such_overload",`no such overload: ${i} ${n.op} ${s}`,n)}function da(e,t,n,r){try{const i=e.apply(t,n);return i instanceof Promise?i.catch(s=>{throw Yl(s,r)}):i}catch(i){throw Yl(i,r)}}function bE(e,t,n){const r=t.args[1],i=t.argTypes;let s=r.length;for(;s--;)i[s]=n.debugRuntimeType(e[s],r[s].checkedType);const o=t.candidates.findFunction(i);if(o)return da(o.handler,n,e,t);throw n.createError("no_matching_overload",`found no matching overload for '${t.args[0]}(${i.map(a=>a.unwrappedType).join(", ")})'`,t)}function kE(e,t,n){const[,r,i]=n.args,s=n.argTypes;for(let c=0;c<s.length;c++)s[c]=t.debugRuntimeType(e[c+1],i[c].checkedType);const o=t.debugRuntimeType(e[0],r.checkedType),a=n.candidates.findFunction(s,o);if(a)return da(a.handler,t,e,n);throw t.createError("no_matching_overload",`found no matching overload for '${o.type}.${n.args[0]}(${s.map(c=>c.unwrappedType).join(", ")})'`,n)}function Zc(e,t,n,r=t.length){if(r===0)return[];let i;const s=new Array(r);for(;r--;)(s[r]=e.eval(t[r],n))instanceof Promise&&(i??=!0);return i?Promise.all(s):s}function $p(e){const t={};for(let n=0;n<e.length;n++){const[r,i]=e[n];r==="__proto__"||r==="constructor"||r==="prototype"||(t[r]=i)}return t}function xE(e,t,n){const r=e.check(t,n);if(r.kind==="dyn")return r;if(r.kind==="list")return r.valueType;if(r.kind==="map")return r.keyType;throw e.createError("invalid_comprehension_range",`Expression of type '${e.formatType(r)}' cannot be range of a comprehension (must be list, map, or dynamic).`,t)}function uv(e,t,n){if(n instanceof Set)return[...n];if(n instanceof Map)return[...n.keys()];if(n&&typeof n=="object")return $t(n);throw e.createError("invalid_comprehension_range",`Expression of type '${e.debugType(n)}' cannot be range of a comprehension (must be list, map, or dynamic).`,t.iterable)}function $E(e,t,n,r){is(e)||(e=uv(n,t,e));const i=n.eval(t.init,r=t.iterCtx.reuse(r));return r.accuValue=i,r===t.iterCtx?_E(n,r,t,e,i,0):fv(n,r,t,e,i,0)}function SE(e,t,n,r){is(e)||(e=uv(n,t,e));const i=n.eval(t.init,r=t.iterCtx.reuse(r));return r.accuValue=i,r===t.iterCtx?TE(n,r,t,e,i,0):dv(n,r,t,e,i,0)}function TE(e,t,n,r,i,s){const o=n.condition,a=n.step,c=r.length;for(;s<c&&!(o&&!o(i));)if(i=e.eval(a,t.setIterValue(r[s++],e)),i instanceof Promise)return dv(e,t,n,r,i,s);return n.result(i)}async function dv(e,t,n,r,i,s){t===n.iterCtx&&(t.async=!0);const o=n.condition,a=n.step,c=r.length;for(i=await i;s<c;){if(o&&!o(i))return n.result(i);i=e.eval(a,t.setIterValue(r[s++],e)),i instanceof Promise&&(i=await i)}return n.result(i)}function _E(e,t,n,r,i,s,o,a){const c=n.condition,l=n.step,u=r.length;for(;s<u;){if(!c(i))return n.result(i);if(a=e.tryEval(l,t.setIterValue(r[s++],e)),a instanceof Promise)return fv(e,t,n,r,i,s,o,a);a instanceof Error&&(o??=a)||(i=a)}if(o&&c(i))throw o;return n.result(i)}async function fv(e,t,n,r,i,s,o,a){t===n.iterCtx&&(t.async=!0);const c=n.condition,l=n.step,u=r.length;for(a=await a,a instanceof Error?o??=a:i=a;s<u;){if(!c(i))return n.result(i);a=e.tryEval(l,t.setIterValue(r[s++],e)),a instanceof Promise&&(a=await a),!(a instanceof Error&&(o??=a))&&(i=a)}if(o&&c(i))throw o;return n.result(i)}function NE(e,t,n,r){return r.optionalType.field(e,t,n,r)}function EE(e,t,n,r){return n.left.checkedType.field(e,t,n,r)}const AE=Object.create(null);function OE(e,t,n,r){switch(e?.constructor){case void 0:case Object:{const s=Od(e||AE,t)?e[t]:void 0;if(s!==void 0)return r.debugType(s),s;break}case Map:{const s=e.get(t);if(s!==void 0)return r.debugType(s),s;break}case Array:case Set:return r.listType.field(e,t,n,r);default:const i=r.objectTypesByConstructor.get(e.constructor);if(i)return i.type.field(e,t,n,r);typeof e=="object"&&Xl(r,e.constructor.name)}throw r.createError("no_such_key",`No such key: ${t}`,n)}const IE=()=>[],CE=()=>({}),B={value:{check(e,t){return e.debugType(t.args)},evaluate(e,t){return t.args}},id:{check(e,t,n){const r=n.getVariable(t.args);if(!r)throw e.createError("unknown_variable",`Unknown variable: ${t.args}`,t);if(r.constant){const i=t.clone(B.value,r.value);return t.setMeta("alternate",i),e.check(i,n)}return r.type},evaluate(e,t,n){return n.getCheckedValue(e,t)}},".":{alias:"fieldAccess",check:mp,evaluate:xp},".?":{alias:"optionalFieldAccess",check:gp,evaluate:xp},"[]":{alias:"bracketAccess",check:mp,evaluate:Ql},"[?]":{alias:"optionalBracketAccess",check:gp,evaluate:Ql},call:{check(e,t,n){const[r,i]=t.args,s=t.candidates=e.registry.functionCandidates(!1,r,i.length),o=t.argTypes=i.map(l=>e.check(l,n)),a=s.findFunction(o);if(!a)throw e.createError("no_matching_overload",`found no matching overload for '${r}(${e.formatTypeList(o)})'`,t);const c=o.some(l=>l.hasDynType)?bE:a.handler.__handle??=(l,u,f)=>da(a.handler,f,l,u);return t.handle=qt(i,!1,c),a.returnType},evaluate(e,t,n){return t.handle(Zc(e,t.args[1],n),t,e)}},rcall:{check(e,t,n){const[r,i,s]=t.args,o=e.check(i,n),a=t.candidates=e.registry.functionCandidates(!0,r,s.length),c=t.argTypes=s.map(u=>e.check(u,n));if(t.receiverWithArgs=[i,...s],t.handle=qt(t.receiverWithArgs,!1,kE),o.kind==="dyn"&&a.returnType)return a.returnType;const l=a.findFunction(c,o);if(!l)throw e.createError("no_matching_overload",`found no matching overload for '${o.type}.${r}(${e.formatTypeList(c)})'`,t);if(!o.hasPlaceholderType&&!c.some(u=>u.hasDynType)){const u=l.handler,f=u.__handle??=(d,h,y)=>da(u,h,d,y);t.handle=qt(t.receiverWithArgs,!1,f)}return l.returnType},evaluate(e,t,n){return t.handle(Zc(e,t.receiverWithArgs,n),e,t)}},list:{check(e,t,n){const r=t.args,i=r.length;if(i===0)return t.setMeta("evaluate",IE)&&e.getType("list<T>");let s=e.check(r[0],n);const o=e.opts.homogeneousAggregateLiterals?yp:vp;for(let a=1;a<i;a++)s=o(e,n,s,r[a],"heterogeneous_list_element");return e.registry.getListType(s)},evaluate(e,t,n){return Zc(e,t.args,n)}},map:{check(e,t,n){const r=t.args,i=r.length;if(i===0)return t.setMeta("evaluate",CE)&&e.getType("map<K, V>");const s=e.opts.homogeneousAggregateLiterals?yp:vp;let o=e.check(r[0][0],n),a=e.check(r[0][1],n);for(let c=1;c<i;c++){const l=r[c];o=s(e,n,o,l[0],"heterogeneous_map_key"),a=s(e,n,a,l[1],"heterogeneous_map_value")}return e.registry.getMapType(o,a)},evaluate(e,t,n){const r=t.args,i=r.length,s=new Array(i);let o;for(let a=0;a<i;a++){const c=r[a],l=e.eval(c[0],n),u=e.eval(c[1],n);l instanceof Promise||u instanceof Promise?(s[a]=Promise.all([l,u]),o??=!0):s[a]=[l,u]}return o?Promise.all(s).then($p):$p(s)}},comprehension:{check(e,t,n){const r=t.args;r.iterCtx=n.forkWithVariable(r.iterVarName,xE(e,r.iterable,n)).setAccuType(e.check(r.init,n));const i=e.check(r.step,r.iterCtx),s=r.errorsAreFatal?SE:$E;return t.handle=qt(r.iterable,!1,s),r.kind==="quantifier"?e.boolType:i},evaluate(e,t,n){return t.handle(e.eval(t.args.iterable,n),t.args,e,n)}},accuValue:{check(e,t,n){return n.accuType},evaluate(e,t,n){return n.accuValue}},accuInc:{check(e,t,n){return n.accuType},evaluate(e,t,n){return n.accuValue+=1}},accuPush:{check(e,t,n){const r=n.accuType,i=e.check(t.args,n);return t.args.maybeAsync||t.setMeta("evaluate",B.accuPush.evaluateSync),r.kind==="list"&&r.valueType.kind!=="param"?r:e.registry.getListType(i)},evaluateSync(e,t,n){return n.accuValue.push(e.eval(t.args,n)),n.accuValue},evaluate(e,t,n){const r=n.accuValue,i=e.eval(t.args,n);return i instanceof Promise?i.then(s=>r.push(s)&&r):(r.push(i),r)}},"?:":{alias:"ternary",check(e,t,n){const r=t.condition=t.args[0],i=t.left=t.args[1],s=t.right=t.args[2],o=e.check(r,n);if(!o.isDynOrBool())throw e.createError("invalid_condition_type",`${r.meta.label||"Ternary condition must be bool"}, got '${e.formatType(o)}'`,r);const a=e.check(i,n),c=e.check(s,n),l=a.unify(e.registry,c);if(t.handle=qt(r,!1,mE),l)return l;throw e.createError("incompatible_ternary_branches",`Ternary branches must have the same type, got '${e.formatType(a)}' and '${e.formatType(c)}'`,t)},evaluate(e,t,n){return t.handle(e.eval(t.condition,n),e,t,n)}},"||":{check:wp,evaluate(e,t,n){const r=e.tryEval(t.left,n);if(r===!0)return!0;if(r===!1){const i=e.eval(t.right,n);return typeof i=="boolean"?i:Ir(!0,e,t,r,i)}return r instanceof Promise?r.then(i=>i===!0?i:Ir(!0,e,t,i,e.eval(t.right,n))):Ir(!0,e,t,r,e.eval(t.right,n))}},"&&":{check:wp,evaluate(e,t,n){const r=e.tryEval(t.left,n);if(r===!1)return!1;if(r===!0){const i=e.eval(t.right,n);return typeof i=="boolean"?i:Ir(!1,e,t,r,i)}return r instanceof Promise?r.then(i=>i===!1?i:Ir(!1,e,t,i,e.eval(t.right,n))):Ir(!1,e,t,r,e.eval(t.right,n))}},"!_":{alias:"unaryNot",check:bp,evaluate:kp},"-_":{alias:"unaryMinus",check:bp,evaluate:kp}},ME=["!=","==","in","+","-","*","/","%","<","<=",">",">="];for(const e of ME)B[e]={check:vE,evaluate:Ql};for(const e of $t(B)){const t=B[e];t.name=e,t.alias&&(B[t.alias]=t)}const rc=e=>e;function ic(e,t){if(e.op==="id")return e.args;throw nt("invalid_macro_argument",t,e)}function Sp(e){const t=e?"map(var, filter, transform)":"map(var, transform)",n=`${t} invalid predicate iteration variable`,r=`${t} filter predicate must return bool`;return({args:i,receiver:s,ast:o})=>{const[a,c,l]=e?i:[i[0],null,i[1]];let u=l.clone(B.accuPush,l);if(c){const f=c.clone(B.accuValue);u=c.clone(B.ternary,[c.setMeta("label",r),u,f])}return{callAst:o.clone(B.comprehension,{errorsAreFatal:!0,iterable:s,iterVarName:ic(a,n),init:o.clone(B.list,[]),step:u,result:rc})}}}function PE(){const e="filter(var, predicate)",t=`${e} invalid predicate iteration variable`,n=`${e} predicate must return bool`;return({args:r,receiver:i,ast:s})=>{const o=ic(r[0],t),a=s.clone(B.accuValue),c=r[1].setMeta("label",n),l=s.clone(B.accuPush,s.clone(B.id,o)),u=c.clone(B.ternary,[c,l,a]);return{callAst:s.clone(B.comprehension,{errorsAreFatal:!0,iterable:i,iterVarName:o,init:s.clone(B.list,[]),step:u,result:rc})}}}function qc(e){const t=`${e.name}(var, predicate) invalid predicate iteration variable`,n=`${e.name}(var, predicate) predicate must return bool`;return({args:r,receiver:i,ast:s})=>{const o=r[1].setMeta("label",n),a=e.transform({args:r,ast:s,predicate:o,opts:e});return{callAst:s.clone(B.comprehension,{kind:"quantifier",errorsAreFatal:e.errorsAreFatal||!1,iterable:i,iterVarName:ic(r[0],t),init:a.init,condition:a.condition,step:a.step,result:a.result||rc})}}}function jE(){const e="has() invalid argument";function t(r,i,s){const o=i.macroHasProps;let a=o.length,c=r.eval(o[--a],s),l;for(;a--;){const u=o[a];if(u.op===".?"&&(l??=!0),c=r.debugType(c).fieldLazy(c,u.args[1],u,r),c===void 0){if(!(!l&&a&&u.op==="."))break;throw ie("no_such_key",`No such key: ${u.args[1]}`,u)}}return c!==void 0}function n(r,i,s){let o=i.args[0];if(o.op!==".")throw r.createError("invalid_macro_argument",e,o);if(!i.macroHasProps){const a=[];for(;o.op==="."||o.op===".?";)o=a.push(o)&&o.args[0];if(o.op!=="id")throw r.createError("invalid_macro_argument",e,o);r.check(o,s),a.push(o),i.macroHasProps=a}return r.getType("bool")}return function({args:r}){return{args:r,evaluate:t,typeCheck:n,async:!1}}}function RE(e){const t=(c,l)=>e.registerFunctionOverload(c,l);t("has(ast): bool",jE()),t("list.all(ast, ast): bool",qc({name:"all",transform({ast:c,predicate:l,opts:u}){return{init:c.clone(B.value,!0),condition:rc,step:l.clone(B.ternary,[l,l.clone(B.value,!0),l.clone(B.value,!1)])}}})),t("list.exists(ast, ast): bool",qc({name:"exists",condition(c){return!c},transform({ast:c,predicate:l,opts:u}){return{init:c.clone(B.value,!1),condition:u.condition,step:l.clone(B.ternary,[l,l.clone(B.value,!0),l.clone(B.value,!1)])}}})),t("list.exists_one(ast, ast): bool",qc({name:"exists_one",errorsAreFatal:!0,result(c){return c===1},transform({ast:c,predicate:l,opts:u}){const f=c.clone(B.accuValue);return{init:c.clone(B.value,0),step:l.clone(B.ternary,[l,c.clone(B.accuInc),f]),result:u.result}}})),t("list.map(ast, ast): list<dyn>",Sp(!1)),t("list.map(ast, ast, ast): list<dyn>",Sp(!0)),t("list.filter(ast, ast): list<dyn>",PE());class n{}const r=new n;e.registerType("CelNamespace",n),e.registerConstant("cel","CelNamespace",r);function i(c,l,u){l.bindCtx=u.forkWithVariable(l.var,c.check(l.val,u));const f=c.check(l.exp,l.bindCtx);return l.val.maybeAsync||l.exp.maybeAsync||(l.ast.setMeta("async",!1),l.evaluate=a),f}function s(c,l,u,f,d){const h=c.eval(l,f=u.reuse(f).setIterValue(d,c));return h instanceof Promise&&f===u&&(f.async=!0),h}function o(c,{val:l,exp:u,bindCtx:f},d){const h=c.eval(l,d);return h instanceof Promise?h.then(y=>s(c,u,f,d,y)):s(c,u,f,d,h)}function a(c,{val:l,exp:u,bindCtx:f},d){return c.eval(u,f.reuse(d).setIterValue(c.eval(l,d),c))}t("CelNamespace.bind(ast, dyn, ast): dyn",({ast:c,args:l})=>({ast:c,var:ic(l[0],"invalid variable argument"),val:l[1],exp:l[2],bindCtx:void 0,typeCheck:i,evaluate:o}))}function zE(e){const t=(f,d,h,y)=>e.unaryOverload(f,d,h,y,!1),n=(f,d,h,y,p)=>e.binaryOverload(f,d,h,y,p,!1);function r(f,d){if(f<=tv&&f>=nv)return f;throw ie("numeric_overflow",`integer overflow: ${f}`,d)}function i(f){throw ie("division_by_zero","division by zero",f)}function s(f){throw ie("modulo_by_zero","modulo by zero",f)}t("!","bool",f=>!f),t("-","int",f=>-f),n("dyn<int>","==","double",(f,d)=>f==d),n("dyn<int>","==","uint",(f,d)=>f==d.valueOf()),n("int","*","int",(f,d,h)=>r(f*d,h)),n("int","+","int",(f,d,h)=>r(f+d,h)),n("int","-","int",(f,d,h)=>r(f-d,h)),n("int","/","int",(f,d,h)=>d===Hi?i(h):f/d),n("int","%","int",(f,d,h)=>d===Hi?s(h):f%d),t("-","double",f=>-f),n("double","*","double",(f,d)=>f*d),n("double","+","double",(f,d)=>f+d),n("double","-","double",(f,d)=>f-d),n("double","/","double",(f,d)=>f/d),n("string","+","string",(f,d)=>f+d),n("list<V>","+","list<V>",(f,d)=>[...f,...d]),n("bytes","+","bytes",(f,d)=>{if(!f.length)return d;if(!d.length)return f;const h=new Uint8Array(f.length+d.length);return h.set(f,0),h.set(d,f.length),h});const o="google.protobuf.Duration";n(o,"+",o,(f,d)=>f.addDuration(d)),n(o,"-",o,(f,d)=>f.subtractDuration(d)),n(o,"==",o,(f,d)=>f.seconds===d.seconds&&f.nanos===d.nanos);const a="google.protobuf.Timestamp";n(a,"==",a,(f,d)=>f.getTime()===d.getTime()),n(a,"-",a,(f,d)=>Ln.fromMilliseconds(f.getTime()-d.getTime()),o),n(a,"-",o,(f,d)=>d.subtractTimestamp(f)),n(a,"+",o,(f,d)=>d.extendTimestamp(f)),n(o,"+",a,(f,d)=>f.extendTimestamp(d));function c(f,d,h,y){if(d instanceof Set&&d.has(f))return!0;for(const p of d)if(Ai(f,p,h,y))return!0;return!1}function l(f,d){return d instanceof Map?d.get(f)!==void 0:Od(d,f)?d[f]!==void 0:!1}function u(f,d,h,y){return c(f,d,h,y)}n("V","in","list<V>",u),n("K","in","map<K, V>",l);for(const f of["type","null","bool","string","int","double"])n(f,"==",f,(d,h)=>d===h);n("bytes","==","bytes",(f,d)=>{if(f===d)return!0;let h=f.length;if(h!==d.length)return!1;for(;h--;)if(f[h]!==d[h])return!1;return!0}),n("list<V>","==","list<V>",(f,d,h,y)=>{if(f===d)return!0;if(is(f)&&is(d)){const v=f.length;if(v!==d.length)return!1;for(let w=0;w<v;w++)if(!Ai(f[w],d[w],h,y))return!1;return!0}if(f instanceof Set&&d instanceof Set){if(f.size!==d.size)return!1;for(const v of f)if(!d.has(v))return!1;return!0}const p=f instanceof Set?d:f,g=f instanceof Set?f:d;if(!is(p)||p.length!==g?.size)return!1;for(let v=0;v<p.length;v++)if(!g.has(p[v]))return!1;return!0}),n("map<K, V>","==","map<K, V>",(f,d,h,y)=>{if(f===d)return!0;if(f instanceof Map&&d instanceof Map){if(f.size!==d.size)return!1;for(const[v,w]of f)if(!(d.has(v)&&Ai(w,d.get(v),h,y)))return!1;return!0}if(f instanceof Map||d instanceof Map){const v=f instanceof Map?d:f,w=f instanceof Map?f:d,x=$t(v);if(w.size!==x.length)return!1;for(const[_,k]of w)if(!(_ in v&&Ai(k,v[_],h,y)))return!1;return!0}const p=$t(f),g=$t(d);if(p.length!==g.length)return!1;for(let v=0;v<p.length;v++){const w=p[v];if(!(w in d&&Ai(f[w],d[w],h,y)))return!1}return!0}),n("uint","==","uint",(f,d)=>f.valueOf()===d.valueOf()),n("dyn<uint>","==","double",(f,d)=>f.valueOf()==d),n("uint","+","uint",(f,d)=>new Pt(f.valueOf()+d.valueOf())),n("uint","-","uint",(f,d)=>new Pt(f.valueOf()-d.valueOf())),n("uint","*","uint",(f,d)=>new Pt(f.valueOf()*d.valueOf())),n("uint","/","uint",(f,d,h)=>d.valueOf()===Hi?i(h):new Pt(f.valueOf()/d.valueOf())),n("uint","%","uint",(f,d,h)=>d.valueOf()===Hi?s(h):new Pt(f.valueOf()%d.valueOf()));for(const[f,d]of[["bool","bool"],["int","int"],["uint","uint"],["double","double"],["string","string"],["google.protobuf.Timestamp","google.protobuf.Timestamp"],["google.protobuf.Duration","google.protobuf.Duration"],["int","uint"],["int","double"],["double","int"],["double","uint"],["uint","int"],["uint","double"]])n(f,"<",d,(h,y)=>h<y),n(f,"<=",d,(h,y)=>h<=y),n(f,">",d,(h,y)=>h>y),n(f,">=",d,(h,y)=>h>=y)}function Ai(e,t,n,r){if(e===t)return!0;switch(typeof e){case"undefined":case"string":case"boolean":return!1;case"bigint":return typeof t=="number"?e==t:!1;case"number":return typeof t=="bigint"?e==t:!1;case"object":if(typeof t!="object")return!1;const i=r.debugType(e),s=r.debugType(t);if(i!==s)return!1;const o=r.registry.findBinaryOverload("==",i,s);return o?o.handler(e,t,n,r):!1}throw ie("invalid_comparison_type",`Cannot compare values of type ${typeof e}`,n)}const DE=new Map().set("A","dyn").set("T","dyn").set("K","dyn").set("V","dyn");class Tp extends cv{constructor(t,n){super(t),this.createError=n?ie:ZN}check(t,n){try{return t.checkedType??=t.check(this,t,n)}catch(r){throw Yl(r,t)}}checkAccessOnType(t,n,r,i=!1){if(r===this.dynType)return r;const s=(t.op==="[]"||t.op==="[?]"?this.check(t.args[1],n):this.stringType).type;if(r.kind==="list"){if(s==="int"||s==="dyn")return r.valueType;throw this.createError("invalid_index_type",`List index must be int, got '${s}'`,t)}if(r.kind==="map")return r.valueType;const o=this.objectTypes.get(r.name);if(o){if(!(s==="string"||s==="dyn"))throw this.createError("invalid_index_type",`Cannot index type '${r.name}' with type '${s}'`,t);if(o.fields){let a;if(t.op==="."||t.op===".?"?a=t.args[1]:t.args[1].op==="value"&&(a=t.args[1].args),typeof a=="string"){const c=o.fields[a];if(c)return c;if(i)return this.dynType;throw this.createError("no_such_key",`No such key: ${a}`,t)}}return this.dynType}throw this.createError("cannot_index_type",`Cannot index type '${this.formatType(r)}'`,t)}formatType(t){return t.hasPlaceholderType?t.templated(this.registry,DE).name:t.name}formatTypeList(t){return t.map(n=>this.formatType(n)).join(", ")}}const C={EOF:0,NUMBER:1,STRING:2,BOOLEAN:3,NULL:4,IDENTIFIER:5,PLUS:6,MINUS:7,MULTIPLY:8,DIVIDE:9,MODULO:10,EQ:11,NE:12,LT:13,LE:14,GT:15,GE:16,AND:17,OR:18,NOT:19,IN:20,LPAREN:21,RPAREN:22,LBRACKET:23,RBRACKET:24,LBRACE:25,RBRACE:26,DOT:27,COMMA:28,COLON:29,QUESTION:30,BYTES:31},yo={[C.EQ]:B["=="],[C.PLUS]:B["+"],[C.MINUS]:B["-"],[C.MULTIPLY]:B["*"],[C.DIVIDE]:B["/"],[C.MODULO]:B["%"],[C.LE]:B["<="],[C.LT]:B["<"],[C.GE]:B[">="],[C.GT]:B[">"],[C.NE]:B["!="],[C.IN]:B.in},jo={};for(const e in C)jo[C[e]]=e;const hv=new Uint8Array(128);for(const e of"0123456789abcdefABCDEF")hv[e.charCodeAt(0)]=1;const LE={bytes_unicode_escape:e=>`\\${e} not allowed in bytes literals`,invalid_unicode_escape:e=>`Invalid Unicode escape: \\${e}`,invalid_unicode_surrogate:e=>`Invalid Unicode surrogate: \\${e}`,invalid_hex_escape:e=>`Invalid hex escape: \\${e}`,invalid_octal_escape:()=>"Octal escape must be 3 digits",octal_escape_out_of_range:e=>`Octal escape out of range: \\${e}`,invalid_escape_sequence:e=>`Invalid escape sequence: \\${e}`},_p={"\\":"\\","?":"?",'"':'"',"'":"'","`":"`",a:"\x07",b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v"};class fa{#e;#t;constructor(t,n,r,i,s,o){this.#e={check:s.check,evaluate:s.evaluate},this.#t=t,this.op=s.name,this.args=o,this.pos=n,this.start=r,this.end=i}clone(t,n){return new fa(this.#t,this.pos,this.start,this.end,t,n)}get meta(){return this.#e}get input(){return this.#t}#n(){const t=this.#e.alternate??this;switch(t.op){case"value":case"id":case"accuValue":case"accuInc":return!1;case"accuPush":return t.args.maybeAsync;case"!_":case"-_":return t.candidates?.async!==!1?!0:t.args.maybeAsync;case"!=":case"==":case"in":case"+":case"-":case"*":case"/":case"%":case"<":case"<=":case">":case">=":return t.candidates?.async!==!1?!0:t.args.some(n=>n.maybeAsync);case"call":case"rcall":return t.candidates?.async!==!1?!0:(t.receiverWithArgs||t.args[1]).some(n=>n.maybeAsync);case"comprehension":return t.args.iterable.maybeAsync||t.args.step.maybeAsync;case".":case".?":return t.args[0].maybeAsync;case"?:":case"list":case"[]":case"[?]":return t.args.some(n=>n.maybeAsync);case"||":case"&&":return t.args.some(n=>n.maybeAsync);case"map":return t.args.some(n=>n[0].maybeAsync||n[1].maybeAsync);default:return!0}}get maybeAsync(){return this.#e.async??=this.#n()}check(t,n,r){const i=this.#e;return i.alternate?t.check(i.alternate,r):i.macro?i.macro.typeCheck(t,i.macro,r):i.check(t,n,r)}evaluate(t,n,r){const i=this.#e;return i.alternate?this.evaluate=this.#i:i.macro?this.evaluate=this.#s:this.evaluate=i.evaluate,this.evaluate(t,n,r)}#i(t,n,r){return(n=this.#e.alternate).evaluate(t,n,r)}#s(t,n,r){return(n=this.#e.macro).evaluate(t,n,r)}setMeta(t,n){return this.#e[t]=n,this}get range(){return{start:this.start,end:this.end}}toOldStructure(){const t=Array.isArray(this.args)?this.args:[this.args];return[this.op,...t.map(n=>n instanceof fa?n.toOldStructure():n)]}}class FE{input;pos;length;tokenPos;tokenType;tokenValue;reset(t){return this.pos=0,this.input=t,this.length=t.length,t}token(t,n,r){return this.tokenPos=t,this.tokenType=n,this.tokenValue=r,this}nextToken(){for(;;){const{pos:t,input:n,length:r}=this;if(t>=r)return this.token(t,C.EOF);const i=n[t];switch(i){case" ":case"	":case`
`:case"\r":this.pos++;continue;case"=":if(n[t+1]!=="=")break;return this.token((this.pos+=2)-2,C.EQ);case"&":if(n[t+1]!=="&")break;return this.token((this.pos+=2)-2,C.AND);case"|":if(n[t+1]!=="|")break;return this.token((this.pos+=2)-2,C.OR);case"+":return this.token(this.pos++,C.PLUS);case"-":return this.token(this.pos++,C.MINUS);case"*":return this.token(this.pos++,C.MULTIPLY);case"/":if(n[t+1]==="/"){for(;this.pos<r&&this.input[this.pos]!==`
`;)this.pos++;continue}return this.token(this.pos++,C.DIVIDE);case"%":return this.token(this.pos++,C.MODULO);case"<":return n[t+1]==="="?this.token((this.pos+=2)-2,C.LE):this.token(this.pos++,C.LT);case">":return n[t+1]==="="?this.token((this.pos+=2)-2,C.GE):this.token(this.pos++,C.GT);case"!":return n[t+1]==="="?this.token((this.pos+=2)-2,C.NE):this.token(this.pos++,C.NOT);case"(":return this.token(this.pos++,C.LPAREN);case")":return this.token(this.pos++,C.RPAREN);case"[":return this.token(this.pos++,C.LBRACKET);case"]":return this.token(this.pos++,C.RBRACKET);case"{":return this.token(this.pos++,C.LBRACE);case"}":return this.token(this.pos++,C.RBRACE);case".":return this.token(this.pos++,C.DOT);case",":return this.token(this.pos++,C.COMMA);case":":return this.token(this.pos++,C.COLON);case"?":return this.token(this.pos++,C.QUESTION);case'"':case"'":return this.readString(i);case"b":case"B":case"r":case"R":{const s=n[t+1];return s==='"'||s==="'"?++this.pos&&this.readString(s,i):this.readIdentifier()}default:{const s=i.charCodeAt(0);if(s<=57&&s>=48)return this.readNumber();if(this._isIdentifierCharCode(s))return this.readIdentifier()}}throw nt("unexpected_character",`Unexpected character: ${i}`,{pos:t,start:t,end:t+1,input:n})}}_isIdentifierCharCode(t){return t<48||t>122?!1:t>=97||t>=65&&t<=90||t<=57||t===95}_parseAsDouble(t,n){const r=Number(this.input.substring(t,n));if(Number.isFinite(r))return this.token(t,C.NUMBER,r);throw nt("invalid_number",`Invalid number: ${r}`,{pos:t,start:t,end:n,input:this.input})}_parseAsBigInt(t,n,r,i){const s=this.input.substring(t,n);if(i==="u"||i==="U"){this.pos++;try{return this.token(t,C.NUMBER,new Pt(s))}catch{}}else try{return this.token(t,C.NUMBER,BigInt(s))}catch{}throw nt(r?"invalid_hex_integer":"invalid_integer",r?`Invalid hex integer: ${s}`:`Invalid integer: ${s}`,{pos:t,start:t,end:this.pos,input:this.input})}_readDigits(t,n,r,i){for(;r<n&&(i=t.charCodeAt(r))&&!(i>57||i<48);)r++;return r}_readExponent(t,n,r){let i=r<n&&t[r];if(i==="e"||i==="E"){i=++r<n&&t[r],(i==="-"||i==="+")&&r++;const s=r;if(r=this._readDigits(t,n,r),s===r)throw nt("invalid_exponent","Invalid exponent",{pos:r,start:r,end:Math.min(r+1,t.length),input:t})}return r}readNumber(){const{input:t,length:n,pos:r}=this;let i=r;if(t[i]==="0"&&(t[i+1]==="x"||t[i+1]==="X")){for(i+=2;i<n&&hv[t[i].charCodeAt(0)];)i++;return this._parseAsBigInt(r,this.pos=i,!0,t[i])}if(i=this._readDigits(t,n,i),i+1<n){let s=!1,o=t[i]==="."?this._readDigits(t,n,i+1):i+1;if(o!==i+1&&(s=!0)&&(i=o),o=this._readExponent(t,n,i),o!==i&&(s=!0)&&(i=o),s)return this._parseAsDouble(r,this.pos=i)}return this._parseAsBigInt(r,this.pos=i,!1,t[i])}readString(t,n){const{input:r,pos:i}=this;return r[i+1]===t&&r[i+2]===t?this.readTripleQuotedString(t,n):this.readSingleQuotedString(t,n)}_closeQuotedString(t,n,r,i){switch(r){case"b":case"B":{const s=this.processEscapes(t,n,!0),o=new Uint8Array(s.length);for(let a=0;a<s.length;a++)o[a]=s.charCodeAt(a)&255;return this.token(i-1,C.BYTES,o)}case"r":case"R":return this.token(i-1,C.STRING,n);default:{const s=this.processEscapes(t,n,!1);return this.token(i,C.STRING,s)}}}readSingleQuotedString(t,n){const{input:r,length:i,pos:s}=this;let o,a=this.pos+1;for(;a<i&&(o=r[a]);){switch(o){case t:const c=s+1,l=r.slice(c,a);return this.pos=++a,this._closeQuotedString(c,l,n,s);case`
`:case"\r":throw nt("newline_in_string","Newlines not allowed in single-quoted strings",{pos:a,start:a,end:a+1,input:r});case"\\":a++}a++}throw nt("unterminated_string","Unterminated string",{pos:s,start:s,end:r.length,input:r})}readTripleQuotedString(t,n){const{input:r,length:i,pos:s}=this;let o,a=this.pos+3;for(;a<i&&(o=r[a]);){switch(o){case t:if(r[a+1]===t&&r[a+2]===t){const c=s+3,l=r.slice(c,a);return this.pos=a+3,this._closeQuotedString(c,l,n,s)}break;case"\\":a++}a++}throw nt("unterminated_triple_quoted_string","Unterminated triple-quoted string",{pos:s,start:s,end:r.length,input:r})}#e(t,n,r,i,s,o){const a=n+i;return nt(t,LE[t](o),{input:this.input,pos:a,start:a,end:Math.min(a+s,n+r)})}processEscapes(t,n,r){if(!n.includes("\\"))return n;const i=n.length;let s="",o=0;for(;o<i;){if(n[o]!=="\\"||o+1>=i){s+=n[o++];continue}const a=n[o+1];if(_p[a])s+=_p[a],o+=2;else if(a==="u"||a==="U"){if(r)throw this.#e("bytes_unicode_escape",t,i,o,2,a);const c=a==="u"?4:8,l=n.substring(o+2,o+2+c),u=Number.parseInt(l,16);if(l.length!==c||!/^[0-9a-fA-F]+$/.test(l)||u>1114111)throw this.#e("invalid_unicode_escape",t,i,o,2+c,a+l);if(u>=55296&&u<=57343)throw this.#e("invalid_unicode_surrogate",t,i,o,2+c,a+l);s+=String.fromCodePoint(u),o+=2+c}else if(a==="x"||a==="X"){const c=n.substring(o+2,o+4);if(!/^[0-9a-fA-F]{2}$/.test(c))throw this.#e("invalid_hex_escape",t,i,o,4,a+c);s+=String.fromCharCode(Number.parseInt(c,16)),o+=4}else if(a>="0"&&a<="7"){const c=n.substring(o+1,o+4);if(!/^[0-7]{3}$/.test(c))throw this.#e("invalid_octal_escape",t,i,o,4);const l=Number.parseInt(c,8);if(l>255)throw this.#e("octal_escape_out_of_range",t,i,o,4,c);s+=String.fromCharCode(l),o+=4}else throw this.#e("invalid_escape_sequence",t,i,o,2,a)}return s}readIdentifier(){const{pos:t,input:n,length:r}=this;let i=t;for(;i<r&&this._isIdentifierCharCode(n[i].charCodeAt(0));)i++;const s=n.substring(t,this.pos=i);switch(s){case"true":return this.token(t,C.BOOLEAN,!0);case"false":return this.token(t,C.BOOLEAN,!1);case"null":return this.token(t,C.NULL,null);case"in":return this.token(t,C.IN);default:return this.token(t,C.IDENTIFIER,s)}}}const BE=new FE;class UE{lexer=BE;input=null;maxDepthRemaining=null;astNodesRemaining=null;type=null;pos=null;constructor(t,n){this.limits=t,this.registry=n}#e(t,n=this.pos){throw nt("limit_exceeded",`Exceeded ${t} (${this.limits[t]})`,{pos:n,start:n,end:n,input:this.input})}#t(t,n,r,i,s=t){const o=new fa(this.input,s,t,n,r,i);return this.astNodesRemaining--||this.#e("maxAstNodes",s),o}#n(t,n,r){return this.#t(n.start,r.end,t,[n,r])}#i(t,n,r){return this.#t(t.start,r.end,B.ternary,[t,n,r])}#s(t,n,r){return this.#t(t,r.end,n,r)}#o(t,n,r,i,s=n.start){return this.#t(n.start,i,t,[n,r],s)}#r(t=this.pos){const n=this.lexer.nextToken();return this.pos=n.tokenPos,this.type=n.tokenType,t}get value(){return this.lexer.tokenValue}consume(t){if(this.type===t)return this.#r();throw nt("expected_token",`Expected ${jo[t]}, got ${jo[this.type]}`,{pos:this.pos,start:this.pos,end:this.lexer.pos,input:this.input})}match(t){return this.type===t}parse(t){if(typeof t!="string")throw nt("expression_must_be_string","Expression must be a string");this.input=this.lexer.reset(t),this.#r(),this.maxDepthRemaining=this.limits.maxDepth,this.astNodesRemaining=this.limits.maxAstNodes;const n=this.parseExpression();if(this.match(C.EOF))return n;throw nt("unexpected_character",`Unexpected character: '${this.input[this.lexer.pos-1]}'`,{pos:this.pos,start:this.pos,end:this.lexer.pos,input:this.input})}#a(t,n,r,i){const s=i[0],o=r===B.rcall?i[1]:null,a=r===B.rcall?i[2]:i[1],c=this.registry.findMacro(s,!!o,a.length),l=this.#t(t,n,r,i);if(!c)return l;const u=c.handler({ast:l,args:a,receiver:o,methodName:s,parser:this});return u.callAst?l.setMeta("alternate",u.callAst):l.setMeta("macro",u).setMeta("async",Id(u.evaluate,u.async))}parseExpression(){this.maxDepthRemaining--||this.#e("maxDepth");const t=this.parseLogicalOr();if(!this.match(C.QUESTION))return++this.maxDepthRemaining&&t;this.#r();const n=this.parseExpression();this.consume(C.COLON);const r=this.parseExpression();return this.maxDepthRemaining++,this.#i(t,n,r)}parseLogicalOr(){let t=this.parseLogicalAnd();for(;this.match(C.OR);)this.#r(),t=this.#n(B["||"],t,this.parseLogicalAnd());return t}parseLogicalAnd(){let t=this.parseEquality();for(;this.match(C.AND);)this.#r(),t=this.#n(B["&&"],t,this.parseEquality());return t}parseEquality(){let t=this.parseRelational();for(;this.match(C.EQ)||this.match(C.NE);){const n=yo[this.type];this.#r(),t=this.#n(n,t,this.parseRelational())}return t}parseRelational(){let t=this.parseAdditive();for(;this.match(C.LT)||this.match(C.LE)||this.match(C.GT)||this.match(C.GE)||this.match(C.IN);){const n=yo[this.type];this.#r(),t=this.#n(n,t,this.parseAdditive())}return t}parseAdditive(){let t=this.parseMultiplicative();for(;this.match(C.PLUS)||this.match(C.MINUS);){const n=yo[this.type];this.#r(),t=this.#n(n,t,this.parseMultiplicative())}return t}parseMultiplicative(){let t=this.parseUnary();for(;this.match(C.MULTIPLY)||this.match(C.DIVIDE)||this.match(C.MODULO);){const n=yo[this.type];this.#r(),t=this.#n(n,t,this.parseUnary())}return t}parseUnary(){return this.type===C.NOT?this.#s(this.#r(),B.unaryNot,this.parseUnary()):this.type===C.MINUS?this.#s(this.#r(),B.unaryMinus,this.parseUnary()):this.parsePostfix()}parsePostfix(){let t=this.parsePrimary();const n=this.maxDepthRemaining;for(;;){if(this.match(C.DOT)){const r=this.#r();this.maxDepthRemaining--||this.#e("maxDepth",r);const i=this.match(C.QUESTION)&&this.registry.enableOptionalTypes&&this.#r()?B.optionalFieldAccess:B.fieldAccess,s=this.value,o=this.pos,a=this.lexer.pos;if(this.consume(C.IDENTIFIER),i===B.fieldAccess&&this.match(C.LPAREN)&&this.#r()){const c=this.parseArgumentList(),l=this.lexer.pos;this.consume(C.RPAREN),t=this.#a(t.start,l,B.rcall,[s,t,c])}else t=this.#o(i,t,s,a,o);continue}if(this.match(C.LBRACKET)){const r=this.#r();this.maxDepthRemaining--||this.#e("maxDepth",r);const i=this.match(C.QUESTION)&&this.registry.enableOptionalTypes&&this.#r()?B.optionalBracketAccess:B.bracketAccess,s=this.parseExpression(),o=this.lexer.pos;this.consume(C.RBRACKET),t=this.#o(i,t,s,o);continue}break}return this.maxDepthRemaining=n,t}parsePrimary(){switch(this.type){case C.NUMBER:case C.STRING:case C.BYTES:case C.BOOLEAN:case C.NULL:return this.#u();case C.IDENTIFIER:return this.#c();case C.LPAREN:return this.#l();case C.LBRACKET:return this.parseList();case C.LBRACE:return this.parseMap()}throw nt("unexpected_token",`Unexpected token: ${jo[this.type]}`,{pos:this.pos,start:this.pos,end:this.lexer.pos,input:this.input})}#u(){return this.#r(this.#t(this.pos,this.lexer.pos,B.value,this.value))}#c(){const t=this.value,n=this.lexer.pos,r=this.consume(C.IDENTIFIER);if(aa.has(t))throw nt("reserved_identifier",`Reserved identifier: ${t}`,{pos:r,start:r,end:n,input:this.input});if(!this.match(C.LPAREN))return this.#t(r,n,B.id,t);this.#r();const i=this.parseArgumentList(),s=this.lexer.pos;return this.consume(C.RPAREN),this.#a(r,s,B.call,[t,i])}#l(){this.consume(C.LPAREN);const t=this.parseExpression();return this.consume(C.RPAREN),t}parseList(){const t=this.consume(C.LBRACKET),n=[];let r=this.limits.maxListElements;if(!this.match(C.RBRACKET))for(n.push(this.parseExpression()),r--||this.#e("maxListElements",n.at(-1).pos);this.match(C.COMMA)&&(this.#r(),!this.match(C.RBRACKET));)n.push(this.parseExpression()),r--||this.#e("maxListElements",n.at(-1).pos);const i=this.lexer.pos;return this.consume(C.RBRACKET),this.#t(t,i,B.list,n)}parseMap(){const t=this.consume(C.LBRACE),n=[];let r=this.limits.maxMapEntries;if(!this.match(C.RBRACE))for(n.push(this.parseProperty()),r--||this.#e("maxMapEntries",n.at(-1)[0].pos);this.match(C.COMMA)&&(this.#r(),!this.match(C.RBRACE));)n.push(this.parseProperty()),r--||this.#e("maxMapEntries",n.at(-1)[0].pos);const i=this.lexer.pos;return this.consume(C.RBRACE),this.#t(t,i,B.map,n)}parseProperty(){return[this.parseExpression(),(this.consume(C.COLON),this.parseExpression())]}parseArgumentList(){const t=[];let n=this.limits.maxCallArguments;if(!this.match(C.RPAREN))for(t.push(this.parseExpression()),n--||this.#e("maxCallArguments",t.at(-1).pos);this.match(C.COMMA)&&(this.#r(),!this.match(C.RPAREN));)t.push(this.parseExpression()),n--||this.#e("maxCallArguments",t.at(-1).pos);return t}}const Rd=bn({maxAstNodes:1e5,maxDepth:250,maxListElements:1e3,maxMapEntries:1e3,maxCallArguments:32}),KE=new Set($t(Rd));function VE(e,t=Rd){const n=e?$t(e):void 0;if(!n?.length)return t;const r={...t};for(const i of n){if(!KE.has(i))throw new TypeError(`Unknown limits option: ${i}`);const s=e[i];typeof s=="number"&&(r[i]=s)}return bn(r)}const ZE=bn({unlistedVariablesAreDyn:!1,homogeneousAggregateLiterals:!0,enableOptionalTypes:!1,limits:Rd});function Wc(e,t,n){const r=e?.[n]??t?.[n];if(typeof r!="boolean")throw new TypeError(`Invalid option: ${n}`);return r}function qE(e,t=ZE){return e?bn({unlistedVariablesAreDyn:Wc(e,t,"unlistedVariablesAreDyn"),homogeneousAggregateLiterals:Wc(e,t,"homogeneousAggregateLiterals"),enableOptionalTypes:Wc(e,t,"enableOptionalTypes"),limits:VE(e.limits,t.limits)}):t}const sc=lE({enableOptionalTypes:!1});YN(sc);zE(sc);RE(sc);class ha{#e;#t;#n;#i;#s;constructor(t,n){this.opts=qE(t,n?.opts),this.#e=(n instanceof ha?n.#e:sc).clone(this.opts);const r={registry:this.#e,opts:this.opts};this.#n=new Tp(r),this.#i=new Tp(r,!0),this.#t=new WE(r),this.#s=new UE(this.opts.limits,this.#e),Object.freeze(this)}clone(t){return new ha(t,this)}registerFunction(t,n,r){return this.#e.registerFunctionOverload(t,n,r),this}registerOperator(t,n,r){return this.#e.registerOperatorOverload(t,n,r),this}registerType(t,n){return this.#e.registerType(t,n),this}registerVariable(t,n,r){return this.#e.registerVariable(t,n,r),this}registerConstant(t,n,r){return this.#e.registerConstant(t,n,r),this}hasVariable(t){return this.#e.variables.has(t)}getDefinitions(){return this.#e.getDefinitions()}check(t){try{return this.#o(this.#s.parse(t))}catch(n){return{valid:!1,error:n}}}#o(t){try{const n=this.#n.check(t,new Kc(this.#e));return{valid:!0,type:this.#r(n)}}catch(n){return{valid:!1,error:n}}}#r(t){return t.name==="list<dyn>"?"list":t.name==="map<dyn, dyn>"?"map":t.name}parse(t){const n=this.#s.parse(t),r=this.#a.bind(this,n);return r.check=this.#o.bind(this,n),r.ast=n,r}evaluate(t,n){return this.#a(this.#s.parse(t),n)}#a(t,n){return t.checkedType?t.evaluate(this.#t,t,new Kc(this.#e,n)):(this.#i.check(t,n=new Kc(this.#e,n)),t.evaluate(this.#t,t,n))}}class WE extends cv{constructor(t){super(t),this.createError=ie}#e(t){if(t instanceof Map)return t.entries().next().value;for(const n in t)return[n,t[n]]}debugRuntimeType(t,n){return n?.hasDynType===!1?n:this.debugTypeDeep(t)}debugTypeDeep(t){const n=this.debugType(t);switch(n.kind){case"list":{const r=t instanceof Array?t[0]:t.values().next().value;return r===void 0?n:this.registry.getListType(this.debugTypeDeep(r))}case"map":{const r=this.#e(t);return r?this.registry.getMapType(n.keyType.hasDynType?this.debugTypeDeep(r[0]):n.keyType,n.valueType.hasDynType?this.debugTypeDeep(r[1]):n.valueType):n}default:return n}}tryEval(t,n){try{const r=this.eval(t,n);return r instanceof Promise?r.catch(i=>i):r}catch(r){return r}}eval(t,n){return t.evaluate(this,t,n)}}const pv=new ha({unlistedVariablesAreDyn:!0});function Us(e){return pv.parse(e)}function JE(e,t){return pv.evaluate(e,t)}function ss(e,t){const n=typeof e;if(n!==typeof t)return!1;if(Array.isArray(e)){if(!Array.isArray(t))return!1;const r=e.length;if(r!==t.length)return!1;for(let i=0;i<r;i++)if(!ss(e[i],t[i]))return!1;return!0}if(n==="object"){if(!e||!t)return e===t;const r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(const o of r)if(!ss(e[o],t[o]))return!1;return!0}return e===t}function Mt(e){return encodeURI(HE(e))}function HE(e){return e.replace(/~/g,"~0").replace(/\//g,"~1")}const GE={prefixItems:!0,items:!0,allOf:!0,anyOf:!0,oneOf:!0},YE={$defs:!0,definitions:!0,properties:!0,patternProperties:!0,dependentSchemas:!0},XE={id:!0,$id:!0,$ref:!0,$schema:!0,$anchor:!0,$vocabulary:!0,$comment:!0,default:!0,enum:!0,const:!0,required:!0,type:!0,maximum:!0,minimum:!0,exclusiveMaximum:!0,exclusiveMinimum:!0,multipleOf:!0,maxLength:!0,minLength:!0,pattern:!0,format:!0,maxItems:!0,minItems:!0,uniqueItems:!0,maxProperties:!0,minProperties:!0};let QE=typeof self<"u"&&self.location&&self.location.origin!=="null"?new URL(self.location.origin+self.location.pathname+location.search):new URL("https://github.com/cfworker");function ir(e,t=Object.create(null),n=QE,r=""){if(e&&typeof e=="object"&&!Array.isArray(e)){const s=e.$id||e.id;if(s){const o=new URL(s,n.href);o.hash.length>1?t[o.href]=e:(o.hash="",r===""?n=o:ir(e,t,n))}}else if(e!==!0&&e!==!1)return t;const i=n.href+(r?"#"+r:"");if(t[i]!==void 0)throw new Error(`Duplicate schema URI "${i}".`);if(t[i]=e,e===!0||e===!1)return t;if(e.__absolute_uri__===void 0&&Object.defineProperty(e,"__absolute_uri__",{enumerable:!1,value:i}),e.$ref&&e.__absolute_ref__===void 0){const s=new URL(e.$ref,n.href);s.hash=s.hash,Object.defineProperty(e,"__absolute_ref__",{enumerable:!1,value:s.href})}if(e.$recursiveRef&&e.__absolute_recursive_ref__===void 0){const s=new URL(e.$recursiveRef,n.href);s.hash=s.hash,Object.defineProperty(e,"__absolute_recursive_ref__",{enumerable:!1,value:s.href})}if(e.$anchor){const s=new URL("#"+e.$anchor,n.href);t[s.href]=e}for(let s in e){if(XE[s])continue;const o=`${r}/${Mt(s)}`,a=e[s];if(Array.isArray(a)){if(GE[s]){const c=a.length;for(let l=0;l<c;l++)ir(a[l],t,n,`${o}/${l}`)}}else if(YE[s])for(let c in a)ir(a[c],t,n,`${o}/${Mt(c)}`);else ir(a,t,n,o)}return t}const eA=/^(\d\d\d\d)-(\d\d)-(\d\d)$/,tA=[0,31,28,31,30,31,30,31,31,30,31,30,31],nA=/^(\d\d):(\d\d):(\d\d)(\.\d+)?(z|[+-]\d\d(?::?\d\d)?)?$/i,rA=/^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,iA=/^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,sA=/^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,oA=/^(?:(?:https?|ftp):\/\/)(?:\S+(?::\S*)?@)?(?:(?!10(?:\.\d{1,3}){3})(?!127(?:\.\d{1,3}){3})(?!169\.254(?:\.\d{1,3}){2})(?!192\.168(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u{00a1}-\u{ffff}0-9]+-?)*[a-z\u{00a1}-\u{ffff}0-9]+)(?:\.(?:[a-z\u{00a1}-\u{ffff}0-9]+-?)*[a-z\u{00a1}-\u{ffff}0-9]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,aA=/^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,cA=/^(?:\/(?:[^~/]|~0|~1)*)*$/,lA=/^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,uA=/^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,dA=e=>{if(e[0]==='"')return!1;const[t,n,...r]=e.split("@");return!t||!n||r.length!==0||t.length>64||n.length>253||t[0]==="."||t.endsWith(".")||t.includes("..")||!/^[a-z0-9.-]+$/i.test(n)||!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(t)?!1:n.split(".").every(i=>/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i.test(i))},fA=/^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/,hA=/^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,pA=e=>e.length>1&&e.length<80&&(/^P\d+([.,]\d+)?W$/.test(e)||/^P[\dYMDTHS]*(\d[.,]\d+)?[YMDHS]$/.test(e)&&/^P([.,\d]+Y)?([.,\d]+M)?([.,\d]+D)?(T([.,\d]+H)?([.,\d]+M)?([.,\d]+S)?)?$/.test(e));function Vt(e){return e.test.bind(e)}const pa={date:mv,time:gv.bind(void 0,!1),"date-time":yA,duration:pA,uri:bA,"uri-reference":Vt(iA),"uri-template":Vt(sA),url:Vt(oA),email:dA,hostname:Vt(rA),ipv4:Vt(fA),ipv6:Vt(hA),regex:xA,uuid:Vt(aA),"json-pointer":Vt(cA),"json-pointer-uri-fragment":Vt(lA),"relative-json-pointer":Vt(uA)};function mA(e){return e%4===0&&(e%100!==0||e%400===0)}function mv(e){const t=e.match(eA);if(!t)return!1;const n=+t[1],r=+t[2],i=+t[3];return r>=1&&r<=12&&i>=1&&i<=(r==2&&mA(n)?29:tA[r])}function gv(e,t){const n=t.match(nA);if(!n)return!1;const r=+n[1],i=+n[2],s=+n[3],o=!!n[5];return(r<=23&&i<=59&&s<=59||r==23&&i==59&&s==60)&&(!e||o)}const gA=/t|\s/i;function yA(e){const t=e.split(gA);return t.length==2&&mv(t[0])&&gv(!0,t[1])}const vA=/\/|:/,wA=/^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;function bA(e){return vA.test(e)&&wA.test(e)}const kA=/[^\\]\\Z/;function xA(e){if(kA.test(e))return!1;try{return new RegExp(e,"u"),!0}catch{return!1}}function $A(e){let t=0,n=e.length,r=0,i;for(;r<n;)t++,i=e.charCodeAt(r++),i>=55296&&i<=56319&&r<n&&(i=e.charCodeAt(r),(i&64512)==56320&&r++);return t}function Se(e,t,n="2019-09",r=ir(t),i=!0,s=null,o="#",a="#",c=Object.create(null)){if(t===!0)return{valid:!0,errors:[]};if(t===!1)return{valid:!1,errors:[{instanceLocation:o,keyword:"false",keywordLocation:o,error:"False boolean schema."}]};const l=typeof e;let u;switch(l){case"boolean":case"number":case"string":u=l;break;case"object":e===null?u="null":Array.isArray(e)?u="array":u="object";break;default:throw new Error(`Instances of "${l}" type are not supported.`)}const{$ref:f,$recursiveRef:d,$recursiveAnchor:h,type:y,const:p,enum:g,required:v,not:w,anyOf:x,allOf:_,oneOf:k,if:T,then:I,else:N,format:S,properties:O,patternProperties:M,additionalProperties:P,unevaluatedProperties:H,minProperties:oe,maxProperties:le,propertyNames:q,dependentRequired:he,dependentSchemas:Le,dependencies:Me,prefixItems:gt,items:rn,additionalItems:_r,unevaluatedItems:E,contains:V,minContains:G,maxContains:Ie,minItems:Fe,maxItems:Be,uniqueItems:Tn,minimum:Ue,maximum:He,exclusiveMinimum:Ft,exclusiveMaximum:yt,multipleOf:Bt,minLength:Yn,maxLength:Xn,pattern:Mf,__absolute_ref__:Xs,__absolute_recursive_ref__:h0}=t,L=[];if(h===!0&&s===null&&(s=t),d==="#"){const Y=s===null?r[h0]:s,Z=`${a}/$recursiveRef`,te=Se(e,s===null?t:s,n,r,i,Y,o,Z,c);te.valid||L.push({instanceLocation:o,keyword:"$recursiveRef",keywordLocation:Z,error:"A subschema had errors."},...te.errors)}if(f!==void 0){const Z=r[Xs||f];if(Z===void 0){let D=`Unresolved $ref "${f}".`;throw Xs&&Xs!==f&&(D+=`  Absolute URI "${Xs}".`),D+=`
Known schemas:
- ${Object.keys(r).join(`
- `)}`,new Error(D)}const te=`${a}/$ref`,F=Se(e,Z,n,r,i,s,o,te,c);if(F.valid||L.push({instanceLocation:o,keyword:"$ref",keywordLocation:te,error:"A subschema had errors."},...F.errors),n==="4"||n==="7")return{valid:L.length===0,errors:L}}if(Array.isArray(y)){let Y=y.length,Z=!1;for(let te=0;te<Y;te++)if(u===y[te]||y[te]==="integer"&&u==="number"&&e%1===0&&e===e){Z=!0;break}Z||L.push({instanceLocation:o,keyword:"type",keywordLocation:`${a}/type`,error:`Instance type "${u}" is invalid. Expected "${y.join('", "')}".`})}else y==="integer"?(u!=="number"||e%1||e!==e)&&L.push({instanceLocation:o,keyword:"type",keywordLocation:`${a}/type`,error:`Instance type "${u}" is invalid. Expected "${y}".`}):y!==void 0&&u!==y&&L.push({instanceLocation:o,keyword:"type",keywordLocation:`${a}/type`,error:`Instance type "${u}" is invalid. Expected "${y}".`});if(p!==void 0&&(u==="object"||u==="array"?ss(e,p)||L.push({instanceLocation:o,keyword:"const",keywordLocation:`${a}/const`,error:`Instance does not match ${JSON.stringify(p)}.`}):e!==p&&L.push({instanceLocation:o,keyword:"const",keywordLocation:`${a}/const`,error:`Instance does not match ${JSON.stringify(p)}.`})),g!==void 0&&(u==="object"||u==="array"?g.some(Y=>ss(e,Y))||L.push({instanceLocation:o,keyword:"enum",keywordLocation:`${a}/enum`,error:`Instance does not match any of ${JSON.stringify(g)}.`}):g.some(Y=>e===Y)||L.push({instanceLocation:o,keyword:"enum",keywordLocation:`${a}/enum`,error:`Instance does not match any of ${JSON.stringify(g)}.`})),w!==void 0){const Y=`${a}/not`;Se(e,w,n,r,i,s,o,Y).valid&&L.push({instanceLocation:o,keyword:"not",keywordLocation:Y,error:'Instance matched "not" schema.'})}let Qs=[];if(x!==void 0){const Y=`${a}/anyOf`,Z=L.length;let te=!1;for(let F=0;F<x.length;F++){const D=x[F],ee=Object.create(c),X=Se(e,D,n,r,i,h===!0?s:null,o,`${Y}/${F}`,ee);L.push(...X.errors),te=te||X.valid,X.valid&&Qs.push(ee)}te?L.length=Z:L.splice(Z,0,{instanceLocation:o,keyword:"anyOf",keywordLocation:Y,error:"Instance does not match any subschemas."})}if(_!==void 0){const Y=`${a}/allOf`,Z=L.length;let te=!0;for(let F=0;F<_.length;F++){const D=_[F],ee=Object.create(c),X=Se(e,D,n,r,i,h===!0?s:null,o,`${Y}/${F}`,ee);L.push(...X.errors),te=te&&X.valid,X.valid&&Qs.push(ee)}te?L.length=Z:L.splice(Z,0,{instanceLocation:o,keyword:"allOf",keywordLocation:Y,error:"Instance does not match every subschema."})}if(k!==void 0){const Y=`${a}/oneOf`,Z=L.length,te=k.filter((F,D)=>{const ee=Object.create(c),X=Se(e,F,n,r,i,h===!0?s:null,o,`${Y}/${D}`,ee);return L.push(...X.errors),X.valid&&Qs.push(ee),X.valid}).length;te===1?L.length=Z:L.splice(Z,0,{instanceLocation:o,keyword:"oneOf",keywordLocation:Y,error:`Instance does not match exactly one subschema (${te} matches).`})}if((u==="object"||u==="array")&&Object.assign(c,...Qs),T!==void 0){const Y=`${a}/if`;if(Se(e,T,n,r,i,s,o,Y,c).valid){if(I!==void 0){const te=Se(e,I,n,r,i,s,o,`${a}/then`,c);te.valid||L.push({instanceLocation:o,keyword:"if",keywordLocation:Y,error:'Instance does not match "then" schema.'},...te.errors)}}else if(N!==void 0){const te=Se(e,N,n,r,i,s,o,`${a}/else`,c);te.valid||L.push({instanceLocation:o,keyword:"if",keywordLocation:Y,error:'Instance does not match "else" schema.'},...te.errors)}}if(u==="object"){if(v!==void 0)for(const F of v)F in e||L.push({instanceLocation:o,keyword:"required",keywordLocation:`${a}/required`,error:`Instance does not have required property "${F}".`});const Y=Object.keys(e);if(oe!==void 0&&Y.length<oe&&L.push({instanceLocation:o,keyword:"minProperties",keywordLocation:`${a}/minProperties`,error:`Instance does not have at least ${oe} properties.`}),le!==void 0&&Y.length>le&&L.push({instanceLocation:o,keyword:"maxProperties",keywordLocation:`${a}/maxProperties`,error:`Instance does not have at least ${le} properties.`}),q!==void 0){const F=`${a}/propertyNames`;for(const D in e){const ee=`${o}/${Mt(D)}`,X=Se(D,q,n,r,i,s,ee,F);X.valid||L.push({instanceLocation:o,keyword:"propertyNames",keywordLocation:F,error:`Property name "${D}" does not match schema.`},...X.errors)}}if(he!==void 0){const F=`${a}/dependantRequired`;for(const D in he)if(D in e){const ee=he[D];for(const X of ee)X in e||L.push({instanceLocation:o,keyword:"dependentRequired",keywordLocation:F,error:`Instance has "${D}" but does not have "${X}".`})}}if(Le!==void 0)for(const F in Le){const D=`${a}/dependentSchemas`;if(F in e){const ee=Se(e,Le[F],n,r,i,s,o,`${D}/${Mt(F)}`,c);ee.valid||L.push({instanceLocation:o,keyword:"dependentSchemas",keywordLocation:D,error:`Instance has "${F}" but does not match dependant schema.`},...ee.errors)}}if(Me!==void 0){const F=`${a}/dependencies`;for(const D in Me)if(D in e){const ee=Me[D];if(Array.isArray(ee))for(const X of ee)X in e||L.push({instanceLocation:o,keyword:"dependencies",keywordLocation:F,error:`Instance has "${D}" but does not have "${X}".`});else{const X=Se(e,ee,n,r,i,s,o,`${F}/${Mt(D)}`);X.valid||L.push({instanceLocation:o,keyword:"dependencies",keywordLocation:F,error:`Instance has "${D}" but does not match dependant schema.`},...X.errors)}}}const Z=Object.create(null);let te=!1;if(O!==void 0){const F=`${a}/properties`;for(const D in O){if(!(D in e))continue;const ee=`${o}/${Mt(D)}`,X=Se(e[D],O[D],n,r,i,s,ee,`${F}/${Mt(D)}`);if(X.valid)c[D]=Z[D]=!0;else if(te=i,L.push({instanceLocation:o,keyword:"properties",keywordLocation:F,error:`Property "${D}" does not match schema.`},...X.errors),te)break}}if(!te&&M!==void 0){const F=`${a}/patternProperties`;for(const D in M){const ee=new RegExp(D,"u"),X=M[D];for(const at in e){if(!ee.test(at))continue;const Pf=`${o}/${Mt(at)}`,jf=Se(e[at],X,n,r,i,s,Pf,`${F}/${Mt(D)}`);jf.valid?c[at]=Z[at]=!0:(te=i,L.push({instanceLocation:o,keyword:"patternProperties",keywordLocation:F,error:`Property "${at}" matches pattern "${D}" but does not match associated schema.`},...jf.errors))}}}if(!te&&P!==void 0){const F=`${a}/additionalProperties`;for(const D in e){if(Z[D])continue;const ee=`${o}/${Mt(D)}`,X=Se(e[D],P,n,r,i,s,ee,F);X.valid?c[D]=!0:(te=i,L.push({instanceLocation:o,keyword:"additionalProperties",keywordLocation:F,error:`Property "${D}" does not match additional properties schema.`},...X.errors))}}else if(!te&&H!==void 0){const F=`${a}/unevaluatedProperties`;for(const D in e)if(!c[D]){const ee=`${o}/${Mt(D)}`,X=Se(e[D],H,n,r,i,s,ee,F);X.valid?c[D]=!0:L.push({instanceLocation:o,keyword:"unevaluatedProperties",keywordLocation:F,error:`Property "${D}" does not match unevaluated properties schema.`},...X.errors)}}}else if(u==="array"){Be!==void 0&&e.length>Be&&L.push({instanceLocation:o,keyword:"maxItems",keywordLocation:`${a}/maxItems`,error:`Array has too many items (${e.length} > ${Be}).`}),Fe!==void 0&&e.length<Fe&&L.push({instanceLocation:o,keyword:"minItems",keywordLocation:`${a}/minItems`,error:`Array has too few items (${e.length} < ${Fe}).`});const Y=e.length;let Z=0,te=!1;if(gt!==void 0){const F=`${a}/prefixItems`,D=Math.min(gt.length,Y);for(;Z<D;Z++){const ee=Se(e[Z],gt[Z],n,r,i,s,`${o}/${Z}`,`${F}/${Z}`);if(c[Z]=!0,!ee.valid&&(te=i,L.push({instanceLocation:o,keyword:"prefixItems",keywordLocation:F,error:"Items did not match schema."},...ee.errors),te))break}}if(rn!==void 0){const F=`${a}/items`;if(Array.isArray(rn)){const D=Math.min(rn.length,Y);for(;Z<D;Z++){const ee=Se(e[Z],rn[Z],n,r,i,s,`${o}/${Z}`,`${F}/${Z}`);if(c[Z]=!0,!ee.valid&&(te=i,L.push({instanceLocation:o,keyword:"items",keywordLocation:F,error:"Items did not match schema."},...ee.errors),te))break}}else for(;Z<Y;Z++){const D=Se(e[Z],rn,n,r,i,s,`${o}/${Z}`,F);if(c[Z]=!0,!D.valid&&(te=i,L.push({instanceLocation:o,keyword:"items",keywordLocation:F,error:"Items did not match schema."},...D.errors),te))break}if(!te&&_r!==void 0){const D=`${a}/additionalItems`;for(;Z<Y;Z++){const ee=Se(e[Z],_r,n,r,i,s,`${o}/${Z}`,D);c[Z]=!0,ee.valid||(te=i,L.push({instanceLocation:o,keyword:"additionalItems",keywordLocation:D,error:"Items did not match additional items schema."},...ee.errors))}}}if(V!==void 0)if(Y===0&&G===void 0)L.push({instanceLocation:o,keyword:"contains",keywordLocation:`${a}/contains`,error:"Array is empty. It must contain at least one item matching the schema."});else if(G!==void 0&&Y<G)L.push({instanceLocation:o,keyword:"minContains",keywordLocation:`${a}/minContains`,error:`Array has less items (${Y}) than minContains (${G}).`});else{const F=`${a}/contains`,D=L.length;let ee=0;for(let X=0;X<Y;X++){const at=Se(e[X],V,n,r,i,s,`${o}/${X}`,F);at.valid?(c[X]=!0,ee++):L.push(...at.errors)}ee>=(G||0)&&(L.length=D),G===void 0&&Ie===void 0&&ee===0?L.splice(D,0,{instanceLocation:o,keyword:"contains",keywordLocation:F,error:"Array does not contain item matching schema."}):G!==void 0&&ee<G?L.push({instanceLocation:o,keyword:"minContains",keywordLocation:`${a}/minContains`,error:`Array must contain at least ${G} items matching schema. Only ${ee} items were found.`}):Ie!==void 0&&ee>Ie&&L.push({instanceLocation:o,keyword:"maxContains",keywordLocation:`${a}/maxContains`,error:`Array may contain at most ${Ie} items matching schema. ${ee} items were found.`})}if(!te&&E!==void 0){const F=`${a}/unevaluatedItems`;for(Z;Z<Y;Z++){if(c[Z])continue;const D=Se(e[Z],E,n,r,i,s,`${o}/${Z}`,F);c[Z]=!0,D.valid||L.push({instanceLocation:o,keyword:"unevaluatedItems",keywordLocation:F,error:"Items did not match unevaluated items schema."},...D.errors)}}if(Tn)for(let F=0;F<Y;F++){const D=e[F],ee=typeof D=="object"&&D!==null;for(let X=0;X<Y;X++){if(F===X)continue;const at=e[X];(D===at||ee&&(typeof at=="object"&&at!==null)&&ss(D,at))&&(L.push({instanceLocation:o,keyword:"uniqueItems",keywordLocation:`${a}/uniqueItems`,error:`Duplicate items at indexes ${F} and ${X}.`}),F=Number.MAX_SAFE_INTEGER,X=Number.MAX_SAFE_INTEGER)}}}else if(u==="number"){if(n==="4"?(Ue!==void 0&&(Ft===!0&&e<=Ue||e<Ue)&&L.push({instanceLocation:o,keyword:"minimum",keywordLocation:`${a}/minimum`,error:`${e} is less than ${Ft?"or equal to ":""} ${Ue}.`}),He!==void 0&&(yt===!0&&e>=He||e>He)&&L.push({instanceLocation:o,keyword:"maximum",keywordLocation:`${a}/maximum`,error:`${e} is greater than ${yt?"or equal to ":""} ${He}.`})):(Ue!==void 0&&e<Ue&&L.push({instanceLocation:o,keyword:"minimum",keywordLocation:`${a}/minimum`,error:`${e} is less than ${Ue}.`}),He!==void 0&&e>He&&L.push({instanceLocation:o,keyword:"maximum",keywordLocation:`${a}/maximum`,error:`${e} is greater than ${He}.`}),Ft!==void 0&&e<=Ft&&L.push({instanceLocation:o,keyword:"exclusiveMinimum",keywordLocation:`${a}/exclusiveMinimum`,error:`${e} is less than ${Ft}.`}),yt!==void 0&&e>=yt&&L.push({instanceLocation:o,keyword:"exclusiveMaximum",keywordLocation:`${a}/exclusiveMaximum`,error:`${e} is greater than or equal to ${yt}.`})),Bt!==void 0){const Y=e%Bt;Math.abs(0-Y)>=11920929e-14&&Math.abs(Bt-Y)>=11920929e-14&&L.push({instanceLocation:o,keyword:"multipleOf",keywordLocation:`${a}/multipleOf`,error:`${e} is not a multiple of ${Bt}.`})}}else if(u==="string"){const Y=Yn===void 0&&Xn===void 0?0:$A(e);Yn!==void 0&&Y<Yn&&L.push({instanceLocation:o,keyword:"minLength",keywordLocation:`${a}/minLength`,error:`String is too short (${Y} < ${Yn}).`}),Xn!==void 0&&Y>Xn&&L.push({instanceLocation:o,keyword:"maxLength",keywordLocation:`${a}/maxLength`,error:`String is too long (${Y} > ${Xn}).`}),Mf!==void 0&&!new RegExp(Mf,"u").test(e)&&L.push({instanceLocation:o,keyword:"pattern",keywordLocation:`${a}/pattern`,error:"String does not match pattern."}),S!==void 0&&pa[S]&&!pa[S](e)&&L.push({instanceLocation:o,keyword:"format",keywordLocation:`${a}/format`,error:`String does not match format "${S}".`})}return{valid:L.length===0,errors:L}}class SA{schema;draft;shortCircuit;lookup;constructor(t,n="2019-09",r=!0){this.schema=t,this.draft=n,this.shortCircuit=r,this.lookup=ir(t)}validate(t){return Se(t,this.schema,this.draft,this.lookup,this.shortCircuit)}addSchema(t,n){n&&(t={...t,$id:n}),ir(t,this.lookup)}}const Np="https://json-schema.org/draft/2020-12/schema",ii={$schema:"dialect",$id:"string",$ref:"string",$anchor:"string",$dynamicRef:"string",$dynamicAnchor:"string",$vocabulary:"any",$comment:"string",$defs:"schema-map",prefixItems:"schema-array",items:"schema",contains:"schema",additionalProperties:"schema",properties:"schema-map",patternProperties:"schema-map",dependentSchemas:"schema-map",propertyNames:"schema",if:"schema",then:"schema",else:"schema",allOf:"schema-array",anyOf:"schema-array",oneOf:"schema-array",not:"schema",unevaluatedItems:"schema",unevaluatedProperties:"schema",type:"type",const:"any",enum:"array",multipleOf:"positive-number",maximum:"number",exclusiveMaximum:"number",minimum:"number",exclusiveMinimum:"number",maxLength:"non-negative-integer",minLength:"non-negative-integer",pattern:"pattern",maxItems:"non-negative-integer",minItems:"non-negative-integer",uniqueItems:"boolean",maxContains:"non-negative-integer",minContains:"non-negative-integer",maxProperties:"non-negative-integer",minProperties:"non-negative-integer",required:"string-array",dependentRequired:"string-array-map",title:"string",description:"string",default:"any",deprecated:"boolean",readOnly:"boolean",writeOnly:"boolean",examples:"array",format:"format",contentEncoding:"string",contentMediaType:"string",contentSchema:"schema"},Ep=new Set(["null","boolean","object","array","number","integer","string"]);function si(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Jc(e){return Array.isArray(e)&&e.every(t=>typeof t=="string")}function yv(e){const t=[];if(os(e,[],t),t.length===0&&AA(e,t),t.length===0&&si(e)){const n=OA(e);n!==null&&t.push({path:[],message:n})}return t}const TA=["$id","$ref","$dynamicRef","$anchor","$dynamicAnchor","$defs"];function _A(e){const t=[];if(os(e,[],t),t.length>0)return t;for(const{schema:n,path:r}of as(e))for(const i of TA)Object.hasOwn(n,i)&&t.push({path:[...r,i],message:`${i} is not supported in a field schema; write the schema in place`});return t.length>0?t:yv(e)}function os(e,t,n){if(typeof e!="boolean"){if(!si(e)){n.push({path:t,message:"a schema must be an object or a boolean"});return}for(const[r,i]of Object.entries(e)){const s=[...t,r],o=Object.hasOwn(ii,r)?ii[r]:void 0;if(o===void 0){r.startsWith("x-")||n.push({path:s,message:`unknown JSON Schema keyword '${r}' (draft 2020-12; prefix custom keywords with 'x-')`});continue}NA(o,i,s,n)}}}function NA(e,t,n,r){const i=s=>{r.push({path:n,message:s})};switch(e){case"schema":os(t,n,r);return;case"schema-map":if(!si(t))return i("must be an object of schemas");for(const[s,o]of Object.entries(t))os(o,[...n,s],r);return;case"schema-array":if(!Array.isArray(t)||t.length===0)return i("must be a non-empty array of schemas");t.forEach((s,o)=>os(s,[...n,o],r));return;case"string":typeof t!="string"&&i("must be a string");return;case"string-array":Jc(t)||i("must be an array of strings");return;case"string-array-map":(!si(t)||!Object.values(t).every(Jc))&&i("must be an object whose values are arrays of strings");return;case"non-negative-integer":(!Number.isInteger(t)||t<0)&&i("must be a non-negative integer");return;case"positive-number":(typeof t!="number"||t<=0)&&i("must be a number greater than 0");return;case"number":typeof t!="number"&&i("must be a number");return;case"boolean":typeof t!="boolean"&&i("must be a boolean");return;case"array":Array.isArray(t)||i("must be an array");return;case"type":{const s=typeof t=="string"?[t]:t;(!Jc(s)||s.length===0||!s.every(o=>Ep.has(o)))&&i(`must be one of ${[...Ep].join(", ")}, or an array of them`);return}case"pattern":if(typeof t!="string")return i("must be a string");try{new RegExp(t,"u")}catch(s){i(`is not a valid regular expression: ${bv(s)}`)}return;case"format":if(typeof t!="string")return i("must be a string");Object.hasOwn(pa,t)||i(`unknown format '${t}' (known: ${Object.keys(pa).join(", ")})`);return;case"dialect":t!==Np&&i(`only draft 2020-12 is supported ('${Np}')`);return;case"any":return}}function as(e,t=[]){if(!si(e))return[];const n=[{schema:e,path:t}];for(const[r,i]of Object.entries(e)){const s=[...t,r];if(Object.hasOwn(ii,r))switch(ii[r]){case"schema":n.push(...as(i,s));break;case"schema-map":for(const[o,a]of Object.entries(i))n.push(...as(a,[...s,o]));break;case"schema-array":i.forEach((o,a)=>n.push(...as(o,[...s,a])));break}}return n}function EA(e,t){let n=e,r;try{r=decodeURIComponent(t.slice(1))}catch{return!1}if(r==="")return!0;for(const i of r.slice(1).split("/")){const s=i.replaceAll("~1","/").replaceAll("~0","~");if(Array.isArray(n)&&/^\d+$/.test(s))n=n[Number(s)];else if(si(n)&&Object.hasOwn(n,s))n=n[s];else return!1}return n!==void 0}function AA(e,t){const n=as(e),r=new Set;for(const{schema:i,path:s}of n){s.length>0&&i.$id!==void 0&&t.push({path:[...s,"$id"],message:"$id is only supported on the root schema"});for(const o of["$anchor","$dynamicAnchor"])typeof i[o]=="string"&&r.add(i[o])}for(const{schema:i,path:s}of n)for(const o of["$ref","$dynamicRef"]){const a=i[o];if(typeof a!="string")continue;const c=[...s,o];a.startsWith("#")?a==="#"||a.startsWith("#/")?EA(e,a)||t.push({path:c,message:`'${a}' does not resolve`}):r.has(a.slice(1))||t.push({path:c,message:`no anchor named '${a.slice(1)}'`}):t.push({path:c,message:`'${a}' is not a local reference; only '#/...' pointers and '#anchor's within the schema are supported, and nothing is fetched`})}}function OA(e){try{return zd(e).validate(null),null}catch(t){return`schema cannot be used: ${bv(t).split(`
`)[0]}`}}function zd(e){return new SA(structuredClone(e),"2020-12",!1)}const IA=new Set(["properties","patternProperties","items","prefixItems","allOf","$ref","$dynamicRef","dependentSchemas","propertyNames","if","then","else","false"]),CA=new Set(["additionalProperties","unevaluatedProperties"]),MA=new Set(["anyOf","oneOf","not"]);function vv(e,t){const n=e.filter(a=>MA.has(a.keyword)).map(a=>`${a.keywordLocation}/`),r=e.filter(a=>!IA.has(a.keyword)&&!n.some(c=>a.keywordLocation.startsWith(c))),i=a=>r.some(c=>c.instanceLocation===a||c.instanceLocation.startsWith(`${a}/`)),o=r.filter(a=>{if(!CA.has(a.keyword))return!0;const c=/^Property "(.*)" does not match/.exec(a.error)?.[1];if(c===void 0)return!0;const l=c.replaceAll("~","~0").replaceAll("/","~1");return!i(`${a.instanceLocation}/${l}`)}).map(a=>`${PA(a.instanceLocation,t)}: ${a.error}`);return[...new Set(o)]}function PA(e,t){const n=e.replace(/^#/,"");if(n===""||n==="/")return t??"(root)";const r=n.slice(1).split("/").map(i=>i.replaceAll("~1","/").replaceAll("~0","~")).join(".");return t===void 0?r:`${t}.${r}`}function bs(e,t){const n=zd(e).validate(t);if(n.valid)return null;const r=vv(n.errors);return r.length>0?r:["(root): does not match the schema"]}function jA(e,t,n){const r=zd(e).validate(n);if(r.valid)return null;const i=vv(r.errors,t);return i.length>0?i:[`${t}: does not match the schema`]}const wv=["critical","high","medium","low"],gr={type:"object",required:["findings"],properties:{findings:{type:"array",items:{type:"object",required:["id","severity","description"],additionalProperties:!1,properties:{id:{type:"string",minLength:1},severity:{enum:[...wv]},description:{type:"string",minLength:1},category:{type:"string"},resolved:{type:"boolean"},resolutionNote:{type:"string"}}}}}},ma={type:"object",required:["status","runId"],properties:{status:{enum:["succeeded","failed"]},runId:{type:"string",minLength:1},outputs:{type:"object"}}};function RA(e,t){const n=[];return e.kind==="findings"&&n.push(...bs(gr,t)??[]),e.schema!==void 0&&n.push(...bs(e.schema,t)??[]),n.length>0?[...new Set(n)]:null}function zA(e){return e.kind!=="findings"?e.schema??{}:e.schema===void 0?gr:{allOf:[gr,e.schema]}}function Ap(e,t){return e?.schema??(t?ma:{})}function Hc(e){const t=n=>{if(typeof n!="object"||n===null||Array.isArray(n))return n;const r={};for(const[i,s]of Object.entries(n)){if(i==="description"||i==="$comment")continue;const o=Object.hasOwn(ii,i)?ii[i]:void 0;o==="schema"?r[i]=t(s):o==="schema-array"&&Array.isArray(s)?r[i]=s.map(t):o==="schema-map"&&typeof s=="object"&&s!==null?r[i]=Object.fromEntries(Object.entries(s).map(([a,c])=>[a,t(c)])):r[i]=s}return r};return t(e)}function bv(e){return e instanceof Error?e.message:String(e)}function st(e){return e!==null&&typeof e=="object"&&"op"in e&&"args"in e}function ga(e){return e==="artifacts"||e==="validations.artifacts"?"artifact":"evidence"}function Dd(e){const t=[];return ks(e,t),t}function kv(e){if(e.op!=="."&&e.op!=="[]")return null;const[t,n]=e.args;return e.op==="."&&typeof n=="string"?{target:t,key:n}:e.op==="[]"&&st(n)&&n.op==="value"&&typeof n.args=="string"?{target:t,key:n.args}:null}function Gc(e,t){return st(e)&&e.op==="id"&&e.args===t}function Ld(e){if(Gc(e,"artifacts"))return"artifacts";if(Gc(e,"evidence"))return"evidence";if(!st(e))return null;const t=kv(e);return t===null||!Gc(t.target,"validations")?null:t.key==="artifacts"?"validations.artifacts":t.key==="evidence"?"validations.evidence":null}function Fd(e){const t=kv(e);if(t===null)return null;const n=Ld(t.target);return n===null?null:{map:n,name:t.key}}function ks(e,t){if(Array.isArray(e)){for(const r of e)ks(r,t);return}if(!st(e)||e.op==="id"||e.op==="value")return;const n=Fd(e);if(n!==null){t.push({...n,use:"read"});return}if(e.op==="in"){const[r,i]=e.args,s=Ld(i);if(s!==null&&st(r)&&r.op==="value"&&typeof r.args=="string"){t.push({map:s,name:r.args,use:"test"});return}}if(e.op==="call"){const[r,i]=e.args;if(r==="has"&&i.length===1){DA(i[0],t);return}}ks(e.args,t)}function DA(e,t){let n=e;for(;st(n)&&(n.op==="."||n.op==="[]");){const r=Fd(n);if(r!==null){t.push({...r,use:"test"});return}const[i,s]=n.args;n.op==="[]"&&ks(s,t),n=i}ks(n,t)}const LA=/^[a-z][a-z0-9-]*$/,xv=$().regex(LA,"a tracker's name is lowercase letters, digits and '-', starting with a letter"),FA="builtin";We({tracker:$(),contract:J().int()});const BA={builtin:"@swamp/stagecraft/tracker"},UA="open",$v=z({instance:$().min(1),kind:xv});We({workItem:$(),issue:$(),journalVersion:J().int().nonnegative(),status:$().nullable(),statusFailed:We({status:$(),detail:$()}).optional(),at:$()});const Wt=/^[A-Za-z_][A-Za-z0-9_]*$/,KA=/\\\{\{|(?<!\{)\{\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*\}\}/g;function oc(e){const t=[];let n="",r=0;for(const i of e.matchAll(KA)){if(n+=e.slice(r,i.index),r=i.index+i[0].length,i[1]===void 0){n+="{{";continue}n!==""&&t.push({kind:"text",text:n}),n="",t.push({kind:"placeholder",name:i[1]})}return n+=e.slice(r),n!==""&&t.push({kind:"text",text:n}),t}function VA(e,t){const n=new Set(t),r=oc(e).flatMap(i=>i.kind==="placeholder"?[i.name]:[]).filter(i=>!n.has(i));return[...new Set(r)]}function ZA(e,t){const n=[];let r="";for(const i of oc(e)){if(i.kind==="text"){r+=i.text;continue}const s=Object.hasOwn(t,i.name)?t[i.name]:void 0;s==null?n.includes(i.name)||n.push(i.name):typeof s=="string"?r+=s:typeof s=="object"?r+=JSON.stringify(dn(s),null,2):r+=String(s)}return n.length>0?{ok:!1,missing:n}:{ok:!0,text:r}}function Sv(e,t){const n=[];let r="";for(const i of oc(e)){if(i.kind==="text"){r+=i.text;continue}const s=Object.hasOwn(t,i.name)?t[i.name]:void 0;typeof s=="string"&&s!==""?r+=s:n.some(o=>o.name===i.name)||n.push({name:i.name,value:s})}return n.length>0?{ok:!1,problems:n}:{ok:!0,text:r}}function Tv(e){return oc(e).some(t=>t.kind==="placeholder")}const qA=/\\\{\{|(?<!\{)\{\{(?=\s*[A-Za-z_][A-Za-z0-9_]*\s*\}\})/g;function WA(e){return e.replace(qA,t=>`\\${t}`)}const JA=/\\\{\{|(?<!\{)\{\{\s*([^{}]*?)\s*\}\}/g,HA=/^[a-z][a-z0-9_-]*$/,GA=/^count\s+(\S+)(?:\s+([^=\s]+)=(\S+))?$/;function YA(e){const t=[],n=[];let r="",i=0;const s=()=>{r!==""&&t.push({kind:"text",text:r}),r=""};for(const o of e.matchAll(JA)){r+=e.slice(i,o.index),i=o.index+o[0].length;const a=o[1];if(a===void 0){r+="{{";continue}const c=XA(a);c===null?r+=o[0]:typeof c=="string"?(n.push(c),r+=o[0]):(s(),t.push(c))}return r+=e.slice(i),s(),{parts:t,errors:n}}function XA(e){if(Wt.test(e))return{kind:"field",name:e};if(e.startsWith("$")){if(e==="$cycle")return{kind:"cycle"};if(e==="$version")return{kind:"version"};if(e.startsWith("$version.")){const t=e.slice(9);return HA.test(t)?{kind:"version",product:t}:`{{${e}}}: '${t}' is not a product name`}if(e.startsWith("$input.")){const t=e.slice(7);return Wt.test(t)?{kind:"input",name:t}:`{{${e}}}: '${t}' is not a let or input name`}return`{{${e}}} is not a summary value; there is $cycle, $version, $version.<product> and $input.<name> (write \\{{ for a literal {{)`}if(/^count\s/.test(e)){const t=GA.exec(e);return t===null||!Wt.test(t[1])||t[2]!==void 0&&!Wt.test(t[2])?`{{${e}}}: a count is {{count <field>}} or {{count <field> <key>=<value>}}, with field and key identifiers (write \\{{ for a literal {{)`:{kind:"count",field:t[1],...t[2]===void 0?{}:{where:{key:t[2],value:QA(t[3])}}}}return null}function QA(e){return e==="true"?!0:e==="false"?!1:/^-?\d+(\.\d+)?$/.test(e)?Number(e):e}const zr=5,eO=/^[a-z][a-z0-9_-]*$/,ue=$().regex(eO,"must be lowercase alphanumeric with '-'/'_' separators, starting with a letter"),Bd=5,Ud=2,Kd=3,Vd=1;function j(e,t){return e.meta({...t})}const tO=Ve(wv),nO=ye($(),mt()).superRefine((e,t)=>{for(const n of yv(e))t.addIssue({code:"custom",path:n.path,message:n.message})}),Zd=nO.refine(e=>e.type==="object","must declare type: object (payloads are JSON objects)"),_v="${{",Op=["item","stage","artifacts","evidence","validations"],rO=new Set(["all","exists","exists_one","existsOne","map","filter","transformList","transformMap","transformMapEntry"]);function eu(e,t=[]){if(Array.isArray(e)){for(const n of e)eu(n,t);return t}if(!st(e))return t;if(e.op==="rcall"){const[n,r,i]=e.args;let s=[];if(n==="bind")st(r)&&r.op==="id"&&r.args==="cel"&&(s=i.slice(0,1));else if(rO.has(n)){const o=n==="map"||n==="filter"?1:2;s=i.slice(0,Math.min(o,i.length-1))}for(const o of s)st(o)&&o.op==="id"&&typeof o.args=="string"&&t.push(o.args)}return e.op!=="id"&&e.op!=="value"&&eu(e.args,t),t}const qd=$().min(1).superRefine((e,t)=>{if(e.includes(_v)){t.addIssue({code:"custom",message:"write bare CEL without ${{ }}: the definition is data, and swamp would evaluate ${{ }} before each method runs"});return}let n;try{n=Us(e).ast}catch(i){t.addIssue({code:"custom",message:`not valid CEL: ${i instanceof Error?i.message:String(i)}`});return}const r=Op;for(const i of new Set(eu(n)))r.includes(i)&&t.addIssue({code:"custom",message:`'${i}' is a name the CEL context defines (${Op.join(", ")}); a macro or cel.bind variable may not reuse it`})}),kn=j($().optional(),{description:"Why the gate is there, for the definition's authors. Shown in the studio; never sent to whoever does the work.",kind:"prose"}),xn=e=>j(be(e),{description:"The kind of gate, which decides what its config holds."}),$n=e=>j(e,{description:"The gate's settings, which depend on its type."}),iO=z({type:xn("artifact-exists"),description:kn,config:$n(z({artifact:j(ue,{description:"The artifact that must have been recorded, in any stage or cycle."})}))}).meta({description:"Passes once the artifact has been recorded at least once."}),sO=z({type:xn("artifact-fresh"),description:kn,config:$n(z({artifact:j(ue,{description:"The review artifact that must be current. It declares reviews, and must have been recorded against the latest version of the artifact it reviews."}),recordedThisCycle:j(Xt().optional(),{description:"Also require the artifact to have been recorded in this entry into the stage, not an earlier one.",default:!1})}))}).meta({description:"Passes when a review artifact was recorded against the current version of the artifact it reviews."}),Nv=e=>j(ce(tO).min(1),{description:`The severities that ${e}. An unresolved finding at any other severity is ignored.`}),Ev=j(ue,{description:"The findings artifact (kind: findings) to read."}),oO=z({type:xn("findings-clear"),description:kn,config:$n(z({artifact:Ev,blocking:Nv("keep the gate closed")}))}).meta({description:"Passes when the findings artifact has no unresolved finding at a blocking severity."}),aO=z({type:xn("findings-open"),description:kn,config:$n(z({artifact:Ev,blocking:Nv("open the gate")}))}).meta({description:"The mirror of findings-clear: passes while the findings artifact has an unresolved finding at a blocking severity, for a rework exit."}),cO=z({type:xn("human-approval"),description:kn,config:$n(z({id:j(ue,{description:"The approval's name: a person approves it by this id, and tracker entries and duplicates refer to it."}),minApprovals:j(J().int().positive().optional(),{description:"How many people must approve before the gate passes.",default:Vd}),when:j(qd.optional(),{description:"A CEL condition over run data. While it is false the gate passes and no one is asked. Absent: a person is always asked.",kind:"cel"})}))}).meta({description:"A person's decision: passes once enough people approve."}),lO=mt().superRefine((e,t)=>{e!==null&&typeof e=="object"&&Object.hasOwn(e,"__proto__")&&t.addIssue({code:"custom",message:"requireField cannot name '__proto__'"})}).pipe(ye($(),mt())),uO=mt().superRefine((e,t)=>{if(!(e===null||typeof e!="object"||Array.isArray(e))){if(Object.hasOwn(e,"__proto__")){t.addIssue({code:"custom",message:"match cannot name '__proto__'"});return}for(const[n,r]of Object.entries(e))for(const i of _A(r))t.addIssue({code:"custom",path:[n,...i.path],message:i.message})}}).pipe(ye($(),Jn([Xt(),ye($(),mt())]))),dO=z({type:xn("evidence-recorded"),description:kn,config:$n(z({name:j(ue,{description:"The evidence that must have been recorded."}),requireField:j(lO.optional(),{description:"Field paths to the exact values the evidence payload must hold, such as status: succeeded. Absent: any payload passes."}),match:j(uO.optional(),{description:"Field paths to JSON Schema fragments the payload's value there must satisfy, for checks an exact value can't express."}),message:j($().optional(),{description:"Shown, with the detail, when a field's value does not qualify."})}))}).meta({description:"Passes once the evidence is recorded and its payload holds the required values."}),fO=z({type:xn("cooldown"),description:kn,config:$n(z({afterEvidence:j(ue.optional(),{description:"The evidence whose latest record starts the wait. Give this or afterArtifact, not both."}),afterArtifact:j(ue.optional(),{description:"The artifact whose latest record starts the wait. Give this or afterEvidence, not both."}),seconds:j(J().positive(),{description:"How long to wait after that record before the gate passes."})}).refine(e=>e.afterEvidence===void 0!=(e.afterArtifact===void 0),"exactly one of afterEvidence or afterArtifact is required"))}).meta({description:"Passes once enough time has gone by since a product was recorded."}),hO=z({type:xn("max-cycles"),description:kn,config:$n(z({stage:j(ue,{description:"The stage whose entries are counted."}),limit:j(J().int().positive(),{description:"The gate passes while that stage has been entered fewer times than this."}),invert:j(Xt().optional(),{description:"Pass at the limit or past it instead, for the route taken once the loop has run out.",default:!1})}))}).meta({description:"Passes while a stage has been entered fewer times than a limit, or, inverted, once it has reached it."}),pO=z({type:xn("cel"),description:kn,config:$n(z({expr:j(qd,{description:"A CEL condition over run data; the gate passes while it is true.",kind:"cel"}),message:j($().optional(),{description:"Shown when the condition is false. Absent: the expression itself is shown."})}))}).meta({description:"Passes while a CEL condition over run data is true."}),Av=sd("type",[iO,sO,oO,aO,cO,dO,fO,hO,pO]),Ov=j(ce($().min(1)).refine(e=>new Set(e).size===e.length,"each name may appear once").optional(),{description:"The let values sent as inputs, under their own names and with their types kept. A let value not listed is never sent."}),Iv=j(ye($(),mt()).optional(),{description:"Literal inputs sent with the call, beside the let values passAsInputs lists. A name may not be both."}),mO=z({name:j($().min(1),{description:"The swamp workflow to run. May use {{name}} placeholders for let values.",kind:"template"}),inputs:Iv,passAsInputs:Ov}),gO=z({behaviorIdOrName:j($().min(1),{description:"The swamp behavior to call, by id or name. May use {{name}} placeholders for let values.",kind:"template"}),methodName:j($().min(1),{description:"The behavior's method to run."}),inputs:Iv,passAsInputs:Ov},{error:e=>e.code==="unrecognized_keys"&&e.keys.includes("modelIdOrName")?"modelIdOrName became behaviorIdOrName in schemaVersion 5":void 0}),yO=z({inject:j(ce(ue).optional(),{description:"Artifacts and evidence handed to whoever does the work. A required one that is missing stops the work."}),optional:j(ce(ue).optional(),{description:"The injected products a route to this stage may leave unrecorded. The work is told which are absent instead of failing. Only names inject lists."})}),vO=Jn([$().min(1),z({file:j($().min(1),{description:"The repo file the skill is read from, as { file: <path> } names it."}),text:j($(),{description:"The file's text, filled in when a work item starts; never written by hand."})})]);function Cv(e){return typeof e=="string"?e:e.file}const Mv=["interactive","dispatch","workflow","behavior"],wO=z({mode:j(Ve(Mv),{description:"Who does the work. interactive: an agent with a person in the session. dispatch: a fresh agent with a packet, alone. workflow: a swamp workflow runs. behavior: a swamp behavior's method runs.",group:"work"}),description:j($().optional(),{description:"What the work is and why, for the definition's authors. Shown in the studio; never sent to whoever does the work.",group:"work",kind:"prose"}),skills:j(ce(vO).optional(),{description:"Skills whoever does the work follows: a name, which the agent finds where its skills are installed, or { file: <path> }, a skill read from a repo file and sent as instructions. A dispatch stage runs one subagent per skill, or one reviewer when none are listed.",group:"work"}),systemPrompt:j($().optional(),{description:"Prose for whoever does the work: the role and how to approach it. May use {{name}} placeholders for let values. Or { file: <path> }: a repo file whose text is read in when a work item starts.",group:"prompts",kind:"prose"}),command:j($().optional(),{description:"What to do now, for whoever does the work. May use {{name}} placeholders for let values. Or { file: <path> }: a repo file whose text is read in when a work item starts.",group:"prompts",kind:"prose"}),constraints:j($().optional(),{description:"Rules whoever does the work must keep to, sent with the prompt and command. Or { file: <path> }: a repo file whose text is read in when a work item starts.",group:"prompts",kind:"prose"}),context:j(yO.optional(),{description:"The products handed to whoever does the work. Absent: none are injected.",group:"work"}),workflow:j(mO.optional(),{description:"The swamp workflow a workflow stage runs.",group:"work",modes:["workflow"],requiredInModes:!0}),behavior:j(gO.optional(),{description:"The swamp behavior method a behavior stage runs.",group:"work",modes:["behavior"],requiredInModes:!0}),let:j(ye($(),qd).optional(),{description:"Named values resolved from run data at dispatch, each a CEL expression. They fill {{name}} placeholders; interactive and dispatch stages hand them all to the agent, and a call sends the ones passAsInputs lists.",group:"work",kind:"cel"}),inputsSchema:j(Zd.optional(),{description:"A JSON Schema the call's merged inputs must satisfy before it runs. Absent: the inputs are not checked here.",group:"work",kind:"schema",modes:["workflow","behavior"]}),resultEvidence:j(ue.optional(),{description:"The evidence that records the stage's run outcome: its status and run id, unless an evidence entry of the same name gives another schema. Exits usually gate on it.",group:"work"})},{error:e=>{if(e.code==="unrecognized_keys")return e.keys.includes("bindings")?"bindings became let and passAsInputs in schemaVersion 2: name the values under let, and list the ones a workflow or behavior call sends under its passAsInputs":e.keys.includes("method")?"the method block became behavior in schemaVersion 5: write mode behavior and a behavior block":void 0}}).superRefine((e,t)=>{const n=(o,a)=>t.addIssue({code:"custom",path:Array.isArray(o)?o:[o],message:a}),r=e.mode==="workflow"||e.mode==="behavior";e.mode==="workflow"&&e.workflow===void 0&&n("workflow","mode 'workflow' requires a workflow block"),e.mode==="behavior"&&e.behavior===void 0&&n("behavior","mode 'behavior' requires a behavior block"),e.mode!=="workflow"&&e.workflow!==void 0&&n("workflow",`a workflow block needs mode 'workflow' (not '${e.mode}')`),e.mode!=="behavior"&&e.behavior!==void 0&&n("behavior",`a behavior block needs mode 'behavior' (not '${e.mode}')`),!r&&e.inputsSchema!==void 0&&n("inputsSchema","inputsSchema only applies to mode 'workflow' or 'behavior' (the modes with call inputs)");for(const o of Object.keys(e.let??{}))Wt.test(o)||n(["let",o],"a let name is an identifier (letters, digits, '_'; not starting with a digit), so it can be used as {{name}}");const i=Object.keys(e.let??{}).filter(o=>Wt.test(o)),s=(o,a)=>{if(a!==void 0)for(const c of VA(a,i))n(o,`{{${c}}} is not a declared let value; declare it under let, or write \\{{ for a literal {{`)};s(["systemPrompt"],e.systemPrompt),s(["command"],e.command),s(["workflow","name"],e.workflow?.name),s(["behavior","behaviorIdOrName"],e.behavior?.behaviorIdOrName);for(const o of["workflow","behavior"]){const a=e[o];if(a===void 0)continue;const c=a.inputs??{};(a.passAsInputs??[]).forEach((l,u)=>{const f=[o,"passAsInputs",u];i.includes(l)?Object.hasOwn(c,l)&&n(f,`'${l}' is both a literal input and passed; keep one`):n(f,`'${l}' is not a declared let value; declare it under let`)})}}),Pv=j($().optional(),{description:"What the product is, for the definition's authors. Shown in the studio.",kind:"prose"}),bO=z({name:j(ue,{description:"The artifact's name, unique among the definition's artifacts and evidence."}),description:Pv,kind:j(be("findings").optional(),{description:"findings: the artifact is a list of review findings, with the built-in findings contract, which findings gates read."}),reviews:j(ue.optional(),{description:"The artifact this one reviews. Recording it pins that artifact's version, for artifact-fresh gates."}),schema:j(Zd.optional(),{description:"The JSON Schema its payload must satisfy. Required unless kind is findings.",kind:"schema"})}).superRefine((e,t)=>{e.kind!=="findings"&&e.schema===void 0&&t.addIssue({code:"custom",path:["schema"],message:"every artifact declares a payload schema (or is kind: findings), e.g. schema: { type: object, required: [summary], properties: { summary: { type: string } } }"});const n=e.schema?.properties;e.kind==="findings"&&e.schema?.additionalProperties===!1&&!(typeof n=="object"&&n!==null&&Object.hasOwn(n,"findings"))&&t.addIssue({code:"custom",path:["schema"],message:"a kind: findings artifact whose schema sets additionalProperties: false must declare the findings property, or it rejects its own findings"})}),kO=z({name:j(ue,{description:"The evidence's name, unique among the definition's artifacts and evidence."}),description:Pv,schema:j(Zd.optional(),{description:"The JSON Schema its payload must satisfy. Required, except on the entry that restates the stage's resultEvidence, which otherwise uses the built-in outcome contract.",kind:"schema"}),recordedBy:j(be("person").optional(),{description:"person: a person records it, such as their feedback, so the work is not asked for it. Absent: the stage's work records it.",defaultText:"the stage's work"})}),jv=z({name:j(ue,{description:"The exit's name, which advance takes and tracker entries refer to."}),to:j(ue,{description:"The stage the exit leads to."}),description:j($().optional(),{description:"When and why to take the exit, for the definition's authors. Shown in the studio.",kind:"prose"}),manual:j(Xt().optional(),{description:"Wait for a person to say go even when every gate passes.",default:!1}),gates:j(ce(Av).optional(),{description:"Conditions that must all pass before the exit opens. Absent: the exit is open as soon as it is tried."})}),xO=Jn([be("enter"),be("dispatch"),z({record:j(ue,{description:"A product the stage declares: the entry is written when it is recorded."})}),z({approve:j(ue,{description:"A human-approval gate id on the stage's exits: the entry is written when a person approves it."})}),z({transition:j(ue,{description:"An exit: the entry is written when the work item leaves the stage by it."})})]),$O=z({on:j(xO,{description:"The event that writes the entry: enter (entering the stage, including starting in it), dispatch (the stage's first dispatch in a cycle), or record, approve or transition with a name."}),match:j(ye($().regex(Wt),Jn([$(),J(),Xt()])).optional(),{description:"Top-level payload fields the recorded product must hold, by equality, for the entry to be written."}),cycle:j(Ve(["first","later"]).optional(),{description:"first: only in the stage's first cycle. later: only in a cycle after it.",defaultText:"every cycle"}),step:j($().regex(/^[a-z][a-z0-9_]*$/).max(100),{description:"The entry's step in the ticket's history, such as classified."}),emoji:j($().min(1).max(32),{description:"The emoji shown beside the entry."}),summary:j($().min(1).max(2e3),{description:"The entry's text. {{field}} is a field of the recorded payload; {{$cycle}}, {{$version}} and {{$input.<name>}} come from the event, and {{count ...}} counts a list's items.",kind:"template"}),status:j(ue.optional(),{description:"The status key that labels the entry.",defaultText:"the stage's status"}),verbose:j(Xt().optional(),{description:"Show the entry only in the ticket's verbose history.",default:!1}),setsType:j($().regex(Wt).optional(),{description:"A payload field holding the ticket type to set before the entry is written."}),linkPr:j($().regex(Wt).optional(),{description:"A payload field holding a pull request url to link on the ticket before the entry, where the tracker links pull requests."})}),SO=z({on:j(z({approve:j(ue,{description:"The human-approval gate id whose approval marks the duplicate."})}),{description:"The approval that marks the ticket a duplicate."}),record:j(ue,{description:"The product that names the primary ticket."}),field:j($().regex(Wt),{description:"The product's top-level payload field holding the primary's stable id."})});function Ip(e){return e==="enter"||e==="dispatch"?e:"record"in e?`record:${e.record}`:"approve"in e?`approve:${e.approve}`:`transition:${e.transition}`}const Rv=z({id:j(ue,{description:"The stage's name, unique in the definition. Exits and max-cycles gates refer to it.",group:"identity"}),description:j($().optional(),{description:"What the stage is for, for the definition's authors. Shown in the studio; never sent to whoever does the work.",group:"identity",kind:"prose"}),initial:j(Xt().optional(),{description:"Work items start here. Exactly one stage is initial.",group:"identity",default:!1}),terminal:j(Xt().optional(),{description:"The work item ends here: the stage has no exits, and global transitions don't apply. At least one stage is terminal.",group:"identity",default:!1}),maxCycles:j(J().int().positive().optional(),{description:"How many times a work item may enter the stage before the next entry parks it for a person. Never unlimited.",group:"limits",default:Bd}),maxDispatchesPerCycle:j(J().int().positive().optional(),{description:"Dispatches allowed per entry into the stage: one run and one retry by default. The next one parks the work item for a person.",group:"limits",default:Ud}),maxInterruptionsPerCycle:j(J().int().positive().optional(),{description:"Interrupted dispatches allowed per entry. They don't count as dispatches, but past this many the next dispatch parks the work item for a person too.",group:"limits",default:Kd}),work:j(wO.optional(),{description:"What is done in the stage and who does it. Absent: nothing is done; a person or an exit moves the work item on.",group:"work"}),artifacts:j(ce(bO).optional(),{description:"Documents the stage records, such as a plan or a review, each with a payload schema.",group:"products"}),evidence:j(ce(kO).optional(),{description:"Facts the stage records, such as a run's outcome or a person's feedback, that exits gate on.",group:"products"}),transitions:j(ce(jv).optional(),{description:"The stage's exits: where a work item can go next, and the gates that must pass first.",group:"exits"}),tracker:j(z({status:j(ue.optional(),{description:"The status key the ticket moves to when a work item enters the stage; the tracker maps it to its own status. Absent: the ticket's status is left alone."}),entries:j(ce($O).optional(),{description:"The stage's events that become entries in the ticket's history. A definition that declares any is published as entries, not comments."}),duplicate:j(SO.optional(),{description:"The approval that marks the ticket a duplicate of a primary ticket, and closes it."})}).optional(),{description:"How the work item's ticket shows the stage. Absent: the stage doesn't change the ticket.",group:"ticket"})}),Wd=z({schemaVersion:be(zr,{error:e=>typeof e.input=="number"&&e.input>zr?`schemaVersion ${e.input} is newer than this stagecraft reads (up to ${zr}): it needs a newer @swamp/stagecraft`:`schemaVersion must be a version this stagecraft reads (up to ${zr})`}),description:$().optional(),tracker:z({kind:xv}).optional(),stages:ce(Rv).min(1),globalTransitions:ce(jv).optional()}).superRefine((e,t)=>_O(e,t));function TO(e){return e.tracker?.kind??FA}function _O(e,t){const n=(d,h)=>t.addIssue({code:"custom",path:d,message:h}),r=new Set;e.stages.forEach((d,h)=>{r.has(d.id)&&n(["stages",h,"id"],`duplicate stage id '${d.id}'`),r.add(d.id),d.initial===!0&&d.terminal===!0&&n(["stages",h],`stage '${d.id}' cannot be both initial and terminal`)});const i=e.stages.filter(d=>d.initial===!0).length;i!==1&&n(["stages"],`exactly one stage must declare initial: true (found ${i})`),e.stages.some(d=>d.terminal===!0)||n(["stages"],"at least one stage must declare terminal: true");const s=new Map,o=new Set;e.stages.forEach((d,h)=>{(d.artifacts??[]).forEach((g,v)=>{s.has(g.name)&&n(["stages",h,"artifacts",v,"name"],`artifact '${g.name}' is declared more than once; artifact names are unique across the definition`),s.set(g.name,g)});const y=new Set;(d.evidence??[]).forEach((g,v)=>{(o.has(g.name)||y.has(g.name))&&n(["stages",h,"evidence",v,"name"],`evidence '${g.name}' is declared more than once; evidence names are unique across the definition`),y.add(g.name),g.schema===void 0&&g.name!==d.work?.resultEvidence&&n(["stages",h,"evidence",v,"schema"],"every evidence declares a payload schema (only the stage's own resultEvidence may omit it, to use the built-in outcome contract)"),g.recordedBy==="person"&&g.name===d.work?.resultEvidence&&n(["stages",h,"evidence",v,"recordedBy"],`evidence '${g.name}' is the stage's resultEvidence, which its work records; it cannot be recordedBy: person`)});const p=d.work?.resultEvidence;p!==void 0&&!y.has(p)&&(o.has(p)&&n(["stages",h,"work","resultEvidence"],`evidence '${p}' is declared more than once; evidence names are unique across the definition`),y.add(p));for(const g of y)o.add(g)});const a=(d,h)=>n(h,`'${d}' names both an artifact and evidence; use a different name for one of them (context.inject refers to a product by name alone)`);e.stages.forEach((d,h)=>{const y=d.evidence??[];y.forEach((g,v)=>{s.has(g.name)&&a(g.name,["stages",h,"evidence",v,"name"])});const p=d.work?.resultEvidence;p!==void 0&&!y.some(g=>g.name===p)&&s.has(p)&&a(p,["stages",h,"work","resultEvidence"])}),e.stages.forEach((d,h)=>{(d.artifacts??[]).forEach((y,p)=>{if(y.reviews===void 0)return;const g=["stages",h,"artifacts",p,"reviews"];if(!s.has(y.reviews)){n(g,`reviews undeclared artifact '${y.reviews}'`);return}const v=new Set([y.name]);let w=y.reviews;for(;w!==void 0;){if(v.has(w)){n(g,`reviews chain from '${y.name}' loops through '${w}'`);return}v.add(w),w=s.get(w)?.reviews}})}),e.stages.forEach((d,h)=>{(d.work?.context?.inject??[]).forEach((y,p)=>{!s.has(y)&&!o.has(y)&&n(["stages",h,"work","context","inject",p],`injects '${y}', which is not a declared artifact or evidence`)}),(d.work?.context?.optional??[]).forEach((y,p)=>{(d.work?.context?.inject??[]).includes(y)||n(["stages",h,"work","context","optional",p],`'${y}' is optional, but the stage does not inject it`)})});for(const{path:d,expr:h}of IO(e)){let y;try{y=Us(h).ast}catch{continue}const p=new Set;for(const g of Dd(y)){const v=`${g.map}:${g.name}`;if(p.has(v))continue;p.add(v);const w=ga(g.map);if((w==="artifact"?s:o).has(g.name))continue;const _=w==="artifact"?o:s,k=g.use==="read"?"reads":"tests for";n(d,_.has(g.name)?`${k} '${g.name}' in ${g.map}, but '${g.name}' is ${w==="artifact"?"evidence, not an artifact":"an artifact, not evidence"}`:`${k} '${g.name}' in ${g.map}, which is not ${w==="artifact"?"a declared artifact":"declared evidence"}`)}}const c=new Set((e.globalTransitions??[]).map(d=>d.name)),l=(d,h)=>{const y=[...h,"config"],p=(g,v)=>{if(!s.has(g)){n([...y,v],`${d.type} references undeclared artifact '${g}'`);return}return s.get(g)};switch(d.type){case"artifact-exists":p(d.config.artifact,"artifact");return;case"artifact-fresh":{const g=p(d.config.artifact,"artifact");g!==void 0&&g.reviews===void 0&&n([...y,"artifact"],`artifact-fresh on '${d.config.artifact}' requires that artifact to declare reviews: <subject>`);return}case"findings-clear":case"findings-open":{const g=p(d.config.artifact,"artifact");g!==void 0&&g.kind!=="findings"&&n([...y,"artifact"],`${d.type} on '${d.config.artifact}' requires that artifact to be kind: findings`);return}case"evidence-recorded":o.has(d.config.name)||n([...y,"name"],`evidence-recorded references undeclared evidence '${d.config.name}'`);return;case"cooldown":d.config.afterEvidence!==void 0&&!o.has(d.config.afterEvidence)&&n([...y,"afterEvidence"],`cooldown references undeclared evidence '${d.config.afterEvidence}'`),d.config.afterArtifact!==void 0&&p(d.config.afterArtifact,"afterArtifact");return;case"max-cycles":r.has(d.config.stage)||n([...y,"stage"],`max-cycles references unknown stage '${d.config.stage}'`);return;case"human-approval":case"cel":return}},u=(d,h,y)=>{const p=new Set;d.forEach((g,v)=>{const w=[...h,v];p.has(g.name)&&n([...w,"name"],`duplicate transition '${g.name}'`),p.add(g.name),!y&&c.has(g.name)&&n([...w,"name"],`transition '${g.name}' has the same name as a global transition`),r.has(g.to)||n([...w,"to"],`targets unknown stage '${g.to}'`),(g.gates??[]).forEach((x,_)=>l(x,[...w,"gates",_]))})};e.stages.forEach((d,h)=>{const y=d.transitions??[];u(y,["stages",h,"transitions"],!1),d.terminal===!0&&y.length>0&&n(["stages",h,"transitions"],`terminal stage '${d.id}' cannot have transitions`),d.terminal!==!0&&y.length===0&&c.size===0&&n(["stages",h],`non-terminal stage '${d.id}' has no way out (no transitions, and no global transitions)`)}),u(e.globalTransitions??[],["globalTransitions"],!0);const f={products:new Set([...s.keys(),...o,...e.stages.flatMap(d=>d.work?.resultEvidence===void 0?[]:[d.work.resultEvidence])]),globalTransitions:c};e.stages.forEach((d,h)=>{AO(d,["stages",h,"tracker","entries"],n,f),EO(d,["stages",h,"tracker","duplicate"],n)}),tu(e,[],d=>n(d,"contains ${{ }}, which swamp evaluates before each method runs; declare runtime values in work.let as bare CEL and refer to them as {{name}}"))}function NO(e){return e.kind!=="findings"?e.schema:{...gr,properties:{...e.schema?.properties,...gr.properties}}}function zv(e){const t=new Map;for(const r of e.artifacts??[])t.set(r.name,NO(r));for(const r of e.evidence??[])t.set(r.name,r.schema);const n=e.work?.resultEvidence;return n!==void 0&&!t.has(n)&&t.set(n,void 0),t}function Dv(e){return new Set((e.transitions??[]).flatMap(t=>(t.gates??[]).flatMap(n=>n.type==="human-approval"?[n.config.id]:[])))}function EO(e,t,n){const r=e.tracker?.duplicate;if(r===void 0)return;Dv(e).has(r.on.approve)||n([...t,"on","approve"],`'${r.on.approve}' is not a human-approval gate on stage '${e.id}'`);const i=zv(e);if(!i.has(r.record)){n([...t,"record"],`'${r.record}' is not a product stage '${e.id}' declares`);return}const s=i.get(r.record)?.properties;typeof s!="object"||s===null||Object.hasOwn(s,r.field)||n([...t,"field"],`'${r.field}' is not a field of '${r.record}'`)}function AO(e,t,n,r){const i=e.tracker?.entries??[],s=zv(e),o=Dv(e),a=new Set([...(e.transitions??[]).map(f=>f.name),...r.globalTransitions]),c=e.work,l=c?.workflow??c?.behavior,u=new Set(l!==void 0?[...Object.keys(l.inputs??{}),...l.passAsInputs??[]]:Object.keys(c?.let??{}));i.forEach((f,d)=>{const h=[...t,d],y=f.on,p=YA(f.summary);for(const S of p.errors)n([...h,"summary"],S);const g=p.parts;g.some(S=>S.kind==="text"&&S.text.trim()!=="")||n([...h,"summary"],"a summary needs some text besides its {{...}} placeholders, since an absent value fills as empty");const v=typeof y=="object"&&"record"in y,w=[],x=[];for(const S of g)switch(S.kind){case"field":w.push(S.name);break;case"count":x.push({field:S.field,key:S.where?.key});break;case"version":S.product===void 0&&!v&&n([...h,"summary"],"{{$version}} is the recorded product's version, so only an entry on a recorded product has it; name the product, {{$version.<product>}}"),S.product!==void 0&&!r.products.has(S.product)&&n([...h,"summary"],`{{$version.${S.product}}}: '${S.product}' is not a product the factory definition declares`);break;case"input":y!=="dispatch"?n([...h,"summary"],`{{$input.${S.name}}}: only an entry on dispatch has resolved inputs`):u.has(S.name)||n([...h,"summary"],`{{$input.${S.name}}}: '${S.name}' is not an input the dispatch of stage '${e.id}' records (a call's literal inputs and passAsInputs, or an interactive or dispatch stage's let values)`);break}if(!v){typeof y=="object"&&"approve"in y&&!o.has(y.approve)&&n([...h,"on","approve"],`'${y.approve}' is not a human-approval gate on stage '${e.id}'`),typeof y=="object"&&"transition"in y&&!a.has(y.transition)&&n([...h,"on","transition"],`'${y.transition}' is not a transition out of stage '${e.id}', nor a global one`),y==="dispatch"&&c===void 0&&n([...h,"on"],`stage '${e.id}' has no work to dispatch`);const S=[["match",f.match!==void 0],["setsType",f.setsType!==void 0],["linkPr",f.linkPr!==void 0],["summary",w.length>0||x.length>0]];for(const[O,M]of S)M&&n([...h,O],`only an entry on a recorded product has payload fields (${O==="summary"?"{{field}} and {{count ...}}":O})`);return}if(!s.has(y.record)){n([...h,"on","record"],`'${y.record}' is not a product stage '${e.id}' declares`);return}const _=s.get(y.record)?.properties;if(typeof _!="object"||_===null)return;const k=S=>Object.hasOwn(_,S),T=S=>k(S)?_[S]?.type:void 0,I=[...w.map(S=>[[...h,"summary"],S]),...x.map(S=>[[...h,"summary"],S.field]),...Object.keys(f.match??{}).map(S=>[[...h,"match",S],S]),...f.setsType===void 0?[]:[[[...h,"setsType"],f.setsType]],...f.linkPr===void 0?[]:[[[...h,"linkPr"],f.linkPr]]];for(const[S,O]of I)k(O)||n(S,`'${O}' is not a field of '${y.record}'`);for(const S of w){const O=T(S);(O==="object"||O==="array")&&n([...h,"summary"],`{{${S}}} is an ${O} field of '${y.record}'; a summary placeholder needs a string, number or boolean field`)}for(const S of x){if(!k(S.field))continue;const O=T(S.field);if(O!==void 0&&O!=="array"){n([...h,"summary"],`{{count ${S.field}}}: '${S.field}' is a ${JSON.stringify(O)} field of '${y.record}'; a count needs an array field`);continue}const P=_[S.field]?.items?.properties;S.key!==void 0&&typeof P=="object"&&P!==null&&!Object.hasOwn(P,S.key)&&n([...h,"summary"],`{{count ${S.field} ${S.key}=...}}: '${S.key}' is not a field of the items of '${S.field}'`)}const N=f.linkPr!==void 0?T(f.linkPr):void 0;N!==void 0&&N!=="string"&&n([...h,"linkPr"],`'${f.linkPr}' is a ${JSON.stringify(N)} field of '${y.record}'; linkPr needs a string field holding the pull request url`)}),i.forEach((f,d)=>{i.slice(d+1).forEach((h,y)=>{if(Ip(f.on)!==Ip(h.on))return;const p=f.cycle!==void 0&&h.cycle!==void 0&&f.cycle!==h.cycle,g=Object.entries(f.match??{}).some(([v,w])=>Object.hasOwn(h.match??{},v)&&h.match[v]!==w);!p&&!g&&n([...t,d+1+y],`entries '${f.step}' and '${h.step}' can both answer the same event; give them different cycles or different match values`)})})}const OO=[["stages","#","work","let"],["stages","#","transitions","#","gates","#","config","expr"],["globalTransitions","#","gates","#","config","expr"],["stages","#","transitions","#","gates","#","config","when"],["globalTransitions","#","gates","#","config","when"]];function Lv(e){return OO.some(t=>t.length===e.length&&t.every((n,r)=>n==="#"?typeof e[r]=="number":n===e[r]))}function IO(e){const t=[],n=(r,i)=>{if(Lv(i)){if(typeof r=="string")t.push({path:i,expr:r});else if(r!==null&&typeof r=="object")for(const[s,o]of Object.entries(r))typeof o=="string"&&t.push({path:[...i,s],expr:o});return}if(Array.isArray(r))r.forEach((s,o)=>n(s,[...i,o]));else if(r!==null&&typeof r=="object")for(const[s,o]of Object.entries(r))n(o,[...i,s])};return n(e,[]),t}function tu(e,t,n){if(!Lv(t)){if(typeof e=="string"){e.includes(_v)&&n(t);return}if(Array.isArray(e)){e.forEach((r,i)=>tu(r,[...t,i],n));return}if(e!==null&&typeof e=="object")for(const[r,i]of Object.entries(e))tu(i,[...t,r],n)}}function Jd(e){return e.issues.map(t=>`${t.path.length>0?t.path.join("."):"(root)"}: ${t.message}`)}function CO(e){const t=Wd.safeParse(e);return t.success?{ok:!0,value:t.data}:{ok:!1,errors:Jd(t.error)}}function De(e,t){return e.stages.find(n=>n.id===t)}function nu(e){return e.maxCycles??Bd}function MO(e){return e.maxDispatchesPerCycle??Ud}function PO(e){return e.maxInterruptionsPerCycle??Kd}function $i(e,t){return t.terminal===!0?[]:[...t.transitions??[],...e.globalTransitions??[]]}const jO=32;let RO=0;function Jr(e){if(Array.isArray(e)){const n=e.map(Jr);return n.some(r=>r===null)?null:`[${n.join(",")}]`}if(typeof e=="string")return JSON.stringify(e);if(!st(e))return null;if(e.op==="value")return zO(e.args);if(e.op==="id")return typeof e.args=="string"?`id:${e.args}`:null;if(e.op==="."||e.op==="[]"){const[n,r]=e.args,i=e.op==="."&&typeof r=="string"?r:st(r)&&r.op==="value"&&typeof r.args=="string"?r.args:null;if(i!==null){const s=Jr(n);return s===null?null:`.(${s},${JSON.stringify(i)})`}}const t=Jr(Array.isArray(e.args)||st(e.args)||typeof e.args=="string"?e.args:void 0);return t===null?null:`${e.op}(${t})`}function zO(e){if(e===null)return"null";switch(typeof e){case"bigint":return`int:${e}`;case"number":return`double:${e}`;case"string":return`string:${JSON.stringify(e)}`;case"boolean":return`bool:${e}`;default:return null}}function Fv(){return`unmatched#${RO++}`}function Cr(e,t,n){const r=Jr(t),i=Jr(n);if(r===null||i===null)return{kind:"expr",key:Fv()};const[s,o]=e==="eq"&&i<r?[i,r]:[r,i];return{kind:e,left:s,right:o,key:`${e}(${s},${o})`}}function DO(e){const t=e.args;switch(e.op){case"==":return{atom:Cr("eq",t[0],t[1]),negated:!1};case"!=":return{atom:Cr("eq",t[0],t[1]),negated:!0};case"<":return{atom:Cr("lt",t[0],t[1]),negated:!1};case">":return{atom:Cr("lt",t[1],t[0]),negated:!1};case"<=":return{atom:Cr("le",t[0],t[1]),negated:!1};case">=":return{atom:Cr("le",t[1],t[0]),negated:!1};case"in":{const[r,i]=t,s=Ld(i);if(s!==null&&st(r)&&r.op==="value"&&typeof r.args=="string")return{atom:Cp(s,r.args),negated:!1};break}case"call":{const[r,i]=t;if(r==="has"&&i.length===1&&st(i[0])){const s=Fd(i[0]);if(s!==null)return{atom:Cp(s.map,s.name),negated:!1}}break}}const n=Jr(e);return{atom:{kind:"expr",key:n===null?Fv():`expr(${n})`},negated:!1}}function Cp(e,t){return{kind:"exists",key:`exists(${e},${JSON.stringify(t)})`}}function LO(e,t){return e.length===0||t.length===0?[]:e.length*t.length>jO?[]:e.flatMap(n=>t.map(r=>[...n,...r]))}function ru(e,t){if(!st(e))return[];if(e.op==="!_")return ru(e.args,!t);if(e.op==="&&"||e.op==="||"){if(!Array.isArray(e.args)||e.args.length===0)return[];const i=e.args.map(s=>ru(s,t));return e.op==="&&"===t?i.flat():i.reduce(LO)}const{atom:n,negated:r}=DO(e);return[[{atom:n,value:t!==r}]]}function Mp(e){try{return ru(Us(e).ast,!0)}catch{return[]}}function Pp(e){switch(e.type){case"cel":return Mp(e.config.expr);case"evidence-recorded":{const t=`evidence[${JSON.stringify(e.config.name)}]`;return Mp(`${JSON.stringify(e.config.name)} in evidence && ${t}.stage == stage.id && ${t}.cycle == stage.cycle`)}default:return[]}}function FO(e,t){if(e.atom.key===t.atom.key)return e.value!==t.value;if(!e.value||!t.value)return!1;const[n,r]=[e.atom,t.atom];return n.kind==="lt"&&r.kind==="le"||n.kind==="le"&&r.kind==="lt"?n.left===r.right&&n.right===r.left:!1}function jp(e,t){const n=t.filter(r=>r.length===1).map(r=>r[0]);return e.some(r=>r.length>0&&r.every(i=>n.some(s=>FO(i,s))))}function BO(e,t){const n=e.flatMap(Pp),r=t.flatMap(Pp);return jp(n,r)||jp(r,n)}const ya=64,UO=/^[a-z0-9][a-z0-9_-]*$/,KO=/^[a-z0-9][a-z0-9-]*$/,VO=/^@[a-z0-9_-]+\/[a-z0-9_-]+(\/[a-z0-9_-]+)*$/;function Bv(e,t){if(t==="")return`${e} name must not be empty.`;if(t.includes("..")||t.includes("\\")||t.includes("\0")||t.includes("/")&&!VO.test(t))return`${e} name must not contain '..', '\\', or null bytes (path traversal). '/' is only allowed in scoped @collective/name patterns.`}function Uv(e){const t=Bv("Definition",e);if(t!==void 0)return t;if(!e.includes("/")&&!UO.test(e))return"Definition name must be lowercase alphanumeric with hyphens or underscores (e.g. 'my-server'). Must start with a letter or number.";if(e.length>ya)return`Definition name must be at most ${ya} characters.`}function Kv(e){const t=Bv("Workflow",e);if(t!==void 0||e.includes("/"))return t;if(!KO.test(e))return"Workflow name must be lowercase alphanumeric with hyphens (e.g. 'deploy-pipeline'). Must start with a letter or number.";if(e.length>ya)return`Workflow name must be at most ${ya} characters.`}const ZO=1e5;function qO(e){const t=new Map,n=new Map,r=new Map,i=new Map,s=new Map,o=(f,d,h)=>f.set(d,(f.get(d)??new Set).add(h));e.stages.forEach((f,d)=>{t.set(f.id,f),n.set(f.id,d);for(const h of f.artifacts??[])o(r,h.name,f.id),h.reviews!==void 0&&s.set(h.name,h.reviews);for(const h of f.evidence??[])o(i,h.name,f.id);f.work?.resultEvidence!==void 0&&o(i,f.work.resultEvidence,f.id)});const a=e.globalTransitions??[],c=[],l=new Map;e.stages.forEach((f,d)=>{const h=[];if(f.terminal!==!0){const y=(p,g,v)=>{const w={id:c.length,from:f.id,transition:p,path:g,global:v,to:p.to,contradiction:YO(p)};c.push(w),h.push(w)};(f.transitions??[]).forEach((p,g)=>y(p,["stages",d,"transitions",g],!1)),a.forEach((p,g)=>y(p,["globalTransitions",g],!0))}l.set(f.id,h)});const u=e.stages.find(f=>f.initial===!0);if(u===void 0)throw new Error("the document has no initial stage (it was not parsed)");return{stages:t,stageIndex:n,initial:u.id,edges:c,outgoing:l,artifactProducers:r,evidenceProducers:i,reviews:s}}function iu(e,t,n,r){const i=t==="artifact"?e.artifactProducers:e.evidenceProducers;for(const s of i.get(n)??[])if(r.has(s))return!0;return!1}function Rp(e,t,n,r){return(t==="artifact"?e.artifactProducers:e.evidenceProducers).get(n)?.has(r)===!0}function Vv(e,t){switch(t.type){case"artifact-exists":case"findings-clear":case"findings-open":return[["artifact",t.config.artifact]];case"artifact-fresh":{const n=e.reviews.get(t.config.artifact),r=[["artifact",t.config.artifact]];return n!==void 0&&r.push(["artifact",n]),r}case"cooldown":return t.config.afterEvidence!==void 0?[["evidence",t.config.afterEvidence]]:t.config.afterArtifact!==void 0?[["artifact",t.config.afterArtifact]]:[];default:return[]}}function zp(e){let t;try{t=Us(e).ast}catch{return[]}const n=Dd(t).map(s=>({key:`${ga(s.map)}:${s.name}`,kind:ga(s.map),name:s.name,use:s.use})),r=new Set(n.filter(s=>s.use==="test").map(s=>s.key)),i=new Map;for(const s of n)s.use==="read"&&!r.has(s.key)&&!i.has(s.key)&&i.set(s.key,[s.kind,s.name]);return[...i.values()]}function WO(e,t,n,r){if(t.type==="evidence-recorded"&&!Rp(e,"evidence",t.config.name,n))return`evidence-recorded on '${t.config.name}', which stage '${n}' does not record (the gate only accepts evidence from the current stage and cycle)`;if(t.type==="artifact-fresh"&&t.config.recordedThisCycle===!0&&!Rp(e,"artifact",t.config.artifact,n))return`artifact-fresh with recordedThisCycle on '${t.config.artifact}', which stage '${n}' does not declare`;for(const[i,s]of Vv(e,t))if(!iu(e,i,s,r))return`${t.type} needs ${i} '${s}', which no stage entered before this point produces`;return null}function Zv(e,t,n){const r=(t.transition.gates??[]).flatMap(i=>{const s=WO(e,i,t.from,n);return s===null?[]:[s]});return t.contradiction===null?r:[t.contradiction,...r]}function su(e){const t=[];for(const[n,r]of Object.entries(e.requireField??{}))t.push({path:n.split("."),kind:"in",values:[r],text:`'${n}' to be ${JSON.stringify(r)}`});for(const[n,r]of Object.entries(e.match??{})){const i=JO(r);i!==null&&t.push({path:n.split("."),...i,text:`'${n}' to match ${JSON.stringify(r)}`})}return t}function JO(e){if(e===!1)return{kind:"in",values:[]};if(e===!0)return null;const t=Dp(e);if(t!==null)return{kind:"in",values:t};const n=e.not;if(n!==null&&typeof n=="object"&&!Array.isArray(n)&&Object.keys(n).every(r=>r==="const"||r==="enum"||HO.has(r)||r.startsWith("x-"))){const r=Dp(n);if(r!==null)return{kind:"not-in",values:r}}return null}const HO=new Set(["title","description","$comment","default","examples","deprecated","readOnly","writeOnly"]);function Dp(e){let t=null;if(Object.hasOwn(e,"const")&&(t=[e.const]),Array.isArray(e.enum)){const n=new Set(e.enum.map(r=>Jt(r)));t=(t??e.enum).filter(r=>n.has(Jt(r)))}return t}function qv(e,t){for(const n of e)for(const r of t)if(GO(n,r))return`${n.text} and ${r.text}`;return null}function GO(e,t){const[n,r]=e.path.length<=t.path.length?[e,t]:[t,e];if(!n.path.every((l,u)=>r.path[u]===l))return!1;const i=r.path.slice(n.path.length).join(".");let s=n;if(i!==""){if(n.kind!=="in")return!1;s={...n,values:n.values.flatMap(l=>{const u=Rl(l,i);return u===void 0?[]:[u]})}}const[o,a]=s.kind==="in"?[s,r]:[r,s];if(o.kind!=="in")return!1;const c=new Set(a.values.map(Jt));return a.kind==="in"?!o.values.some(l=>c.has(Jt(l))):o.values.every(l=>c.has(Jt(l)))}function YO(e){const t=new Map;for(const n of e.gates??[]){if(n.type!=="evidence-recorded")continue;const r=t.get(n.config.name)??[];r.push(...su(n.config)),t.set(n.config.name,r)}for(const[n,r]of t)for(let i=0;i<r.length;i++){const s=qv([r[i]],r.slice(i));if(s!==null)return`evidence-recorded on '${n}' requires ${s}, which no payload can hold`}return null}function XO(e,t){const n=[];for(let r=t;r>=0;r=e[r].parent)n.push(e[r].stage);return n.reverse()}function QO(e,t){const n=[],r=new Set,i=[...e.stages.keys()],s=(f,d)=>`${f}|${i.map(h=>d.has(h)?"1":"0").join("")}`,o=new Map,a=new Map,c=new Map;let l=!1;const u=(f,d,h)=>{const y=s(f,d);if(!r.has(y)){if(n.length>=t){l=!0;return}r.add(y),n.push({stage:f,state:d,parent:h}),o.has(f)||o.set(f,n.length-1)}};u(e.initial,new Set([e.initial]),-1);for(let f=0;f<n.length;f++){const{stage:d,state:h}=n[f];for(const y of e.outgoing.get(d)??[]){const p=Zv(e,y,h);if(p.length>0){const g=c.get(y.id);(g===void 0||n[g.node].state.size<h.size)&&c.set(y.id,{node:f,reasons:p});continue}a.has(y.id)||a.set(y.id,f),u(y.to,new Set([...h,y.to]),f)}}return{nodes:n,truncated:l,reached:o,live:a,blocked:c}}function e2(e,t,n){const r=[...e.stages.keys()],i=new Map(r.map((p,g)=>[p,g])),s=new Set;for(const p of e.edges)for(const g of p.transition.gates??[])g.type==="max-cycles"&&g.config.invert===!0&&s.add(i.get(g.config.stage));const o=[],a=new Set,c=new Map,l=new Set,u=new Map,f=new Set;let d=!1;const h=(p,g)=>{const v=`${p}|${g.join(",")}`;if(a.has(v))return;const w=`${p}|${g.map((_,k)=>s.has(k)?`=${_}`:_>0?"1":"0").join(",")}`,x=c.get(w)??[];if(!(n&&x.some(_=>_.every((k,T)=>k<=g[T])))){if(a.size>=t){d=!0;return}a.add(v),x.push(g),c.set(w,x),f.add(p),o.push({stage:p,counts:g})}},y=r.map(p=>p===e.initial?1:0);h(e.initial,y);for(let p=0;p<o.length;p++){const{stage:g,counts:v}=o[p],w=new Set(r.filter((x,_)=>v[_]>0));for(const x of e.outgoing.get(g)??[]){if(Zv(e,x,w).length>0)continue;const _=t2(e,x,v,i);if(_!==null){const T=v.reduce((S,O)=>S+O,0),I=`${g}|${v.join(",")}`,N=u.get(x.id);(N===void 0||T<N.total||T===N.total&&I<N.key)&&u.set(x.id,{total:T,key:I,reason:_});continue}l.add(x.id);const k=[...v];k[i.get(x.to)]++,h(x.to,k)}}return{states:a.size,truncated:d,reached:f,enabled:l,refused:new Map([...u].map(([p,g])=>[p,g.reason]))}}function t2(e,t,n,r){for(const s of t.transition.gates??[]){if(s.type!=="max-cycles")continue;if(n[r.get(s.config.stage)]<s.config.limit!==(s.config.invert!==!0))return`max-cycles on '${s.config.stage}' (limit ${s.config.limit}${s.config.invert===!0?", inverted":""}) never passes within the stages' cycle limits`}if(t.global)return null;const i=e.stages.get(t.to);return n[r.get(t.to)]+1>nu(i)?`stage '${t.to}' is always at its cycle limit (${nu(i)}) by the time this transition could be taken`:null}function n2(e){return e.length>0?e.join("."):"(root)"}function r2(e,t){for(let n=0;n<Math.min(e.length,t.length);n++){const r=e[n],i=t[n];if(r!==i)return typeof r=="number"&&typeof i=="number"?r-i:String(r)<String(i)?-1:1}return e.length-t.length}function Oi(e){return`${e.global?"global transition":"transition"} '${e.transition.name}' (to '${e.to}')`}function i2(e){return e.manual===!0||(e.gates??[]).some(t=>t.type==="human-approval"&&t.config.when===void 0)}function s2(e,t){if(BO(e.gates??[],t.gates??[]))return!0;for(const n of e.gates??[])for(const r of t.gates??[]){if(n.type==="evidence-recorded"&&r.type==="evidence-recorded"&&n.config.name===r.config.name&&qv(su(n.config),su(r.config))!==null)return!0;for(const[i,s]of[[n,r],[r,n]])if(i.type==="findings-clear"&&s.type==="findings-open"&&i.config.artifact===s.config.artifact&&s.config.blocking.every(o=>i.config.blocking.includes(o)))return!0;if(n.type==="max-cycles"&&r.type==="max-cycles"&&n.config.stage===r.config.stage&&n.config.limit===r.config.limit&&n.config.invert===!0!=(r.config.invert===!0))return!0}return!1}function o2(e,t){for(const[n,r]of[[e,t],[t,e]])for(const i of n.gates??[])if(i.type==="findings-clear"){for(const s of r.gates??[])if(s.type==="findings-open"&&s.config.artifact===i.config.artifact&&!s.config.blocking.every(o=>i.config.blocking.includes(o)))return i.config.artifact}}function a2(e,t){const n=new Map,r=new Map,i=new Set,s=[],o=[];let a=0;const c=l=>{n.set(l,a),r.set(l,a),a++,s.push(l),i.add(l);for(const u of t(l))n.has(u)?i.has(u)&&r.set(l,Math.min(r.get(l),n.get(u))):(c(u),r.set(l,Math.min(r.get(l),r.get(u))));if(r.get(l)===n.get(l)){const u=[];let f;do f=s.pop(),i.delete(f),u.push(f);while(f!==l);o.push(u)}};for(const l of e)n.has(l)||c(l);return o}function Wv(e,t={}){const n=t.maxStates??ZO,r=qO(e),i=QO(r,n),s=e2(r,n,t.pruneCounts!==!1),o=[],a=[],c=i.truncated?" (the exploration was incomplete, so this may be wrong)":"",l=i.truncated?a:o,u=(S,O,M,P,H={})=>S.push({path:M,finding:{code:O,path:n2(M),...H,message:P}}),f=S=>XO(i.nodes,S),d=S=>["stages",r.stageIndex.get(S)],h=S=>f(i.reached.get(S)),y=r.edges.filter(S=>i.live.has(S.id)),p=(S,O)=>y.filter(M=>M.from===S&&!M.global).map(M=>M.to),g=S=>{const O=new Set;for(const[P,H]of r.stages)H.terminal===!0&&O.add(P);let M=!0;for(;M;){M=!1;for(const P of y)(S||!P.global)&&O.has(P.to)&&!O.has(P.from)&&(O.add(P.from),M=!0)}return O},v=g(!0),w=g(!1);for(const[S,O]of r.stages){if(!i.reached.has(S)){u(l,"unreachable-stage",d(S),`stage '${S}' can never be entered from initial stage '${r.initial}'${c}`,{stage:S});continue}O.terminal!==!0&&!v.has(S)&&u(l,"dead-end",d(S),`no transition that can pass leads from stage '${S}' to a terminal stage${c}`,{stage:S,trace:h(S)})}for(const S of r.edges){if(!i.reached.has(S.from)||i.live.has(S.id))continue;const O=i.blocked.get(S.id),M=O?.reasons??[];u(l,"gate-never-passes",S.path,`${Oi(S)} can never pass from stage '${S.from}': ${M.join("; ")}${c}`,{stage:S.from,...O!==void 0?{trace:f(O.node)}:{}})}for(const[S]of r.stages){if(!i.reached.has(S))continue;const O=(r.outgoing.get(S)??[]).filter(M=>i.live.has(M.id)&&!i2(M.transition));for(let M=0;M<O.length;M++)for(let P=M+1;P<O.length;P++){const H=O[M],oe=O[P];if(H.to===oe.to||s2(H.transition,oe.transition))continue;const le=[H,oe].some(he=>(he.transition.gates??[]).some(Le=>Le.type==="cel")),q=o2(H.transition,oe.transition);u(a,"ambiguous-exit",H.path,`${Oi(H)} and ${Oi(oe)} from stage '${S}' can both pass with no person choosing between them`+(le?"; their cel gates could not be compared (the propulsion rule in stagecraft's DESIGN.md lists the forms compared)":"")+(q!==void 0?`; findings-open on '${q}' counts severities its findings-clear does not block on, so both can pass`:"")+"; make one manual, give it a human-approval gate without when, or make their gates exclusive",{stage:S,trace:h(S)})}}const x=[...r.stages.keys()].filter(S=>i.reached.has(S)),_=new Set,k=new Map;for(const S of a2(x,O=>p(O))){const O=new Set(S),M=S.sort((q,he)=>r.stageIndex.get(q)-r.stageIndex.get(he)),P=M[0],H=M.map(q=>`'${q}'`).join(", "),oe=y.filter(q=>!q.global&&O.has(q.from)&&O.has(q.to));if(oe.length===0)continue;for(const q of M)_.add(q),k.set(q,O);M.every(q=>v.has(q))&&!M.some(q=>w.has(q))&&u(a,"escape-only",d(P),`the loop through ${H} reaches a terminal stage only through a global transition`,{stage:P,trace:h(P)}),M.some(q=>r.stages.get(q)?.maxCycles!==void 0)||oe.some(q=>(q.transition.gates??[]).some(he=>he.type==="max-cycles"))||u(a,"default-cycle-bound",d(P),`the loop through ${H} is bounded only by the default cycle limit; set maxCycles on one of its stages or gate it with max-cycles`,{stage:P,trace:h(P)});for(const q of oe)r.stageIndex.get(q.to)>r.stageIndex.get(q.from)||(q.transition.description??"").trim()!==""||u(a,"undescribed-way-back",q.path,`${Oi(q)} from stage '${q.from}' goes back with no description; give it a description saying why it goes back`,{stage:q.from,trace:h(q.from)})}for(const S of x)r.stages.get(S).terminal===!0||w.has(S)||!v.has(S)||_.has(S)||u(a,"escape-only",d(S),`stage '${S}' reaches a terminal stage only through a global transition`,{stage:S,trace:h(S)});const T=(S,O,M)=>{const P=k.get(S),H=(O==="artifact"?r.artifactProducers:r.evidenceProducers).get(M);return P!==void 0&&H!==void 0&&[...H].every(oe=>P.has(oe))},I=S=>{const O=r.stages.get(S),M=r.stageIndex.get(S),P=[];(O.work?.context?.inject??[]).forEach((H,oe)=>{const le=r.artifactProducers.has(H)?"artifact":"evidence";P.push({path:["stages",M,"work","context","inject",oe],kind:le,name:H,what:"injects",source:"inject",optional:O.work?.context?.optional?.includes(H)===!0,onEntry:!1})});for(const[H,oe]of Object.entries(O.work?.let??{}))for(const[le,q]of zp(oe))P.push({path:["stages",M,"work","let",H],kind:le,name:q,what:`let '${H}' reads`,source:"cel",onEntry:!0});return(O.transitions??[]).forEach((H,oe)=>(H.gates??[]).forEach((le,q)=>{const he=["stages",M,"transitions",oe,"gates",q];for(const[Me,gt]of Vv(r,le))P.push({path:he,kind:Me,name:gt,what:`transition '${H.name}' (${le.type}) needs`,source:"gate",onEntry:!1});const Le=le.type==="cel"?{field:"expr",expr:le.config.expr}:le.type==="human-approval"&&le.config.when!==void 0?{field:"when",expr:le.config.when}:null;if(Le!==null)for(const[Me,gt]of zp(Le.expr))P.push({path:[...he,"config",Le.field],kind:Me,name:gt,what:`transition '${H.name}' (${le.type} ${Le.field}) reads`,source:"cel",onEntry:!1})})),P};for(const S of x){const O=i.nodes.flatMap((M,P)=>M.stage===S?[P]:[]);for(const M of I(S)){const P=le=>{const q=i.nodes[le].state;if(!M.onEntry)return iu(r,M.kind,M.name,q);const he=new Set(q);return he.delete(S),iu(r,M.kind,M.name,he)},H=O.find(le=>!P(le));if(H===void 0)continue;const oe=O.some(P);M.source==="gate"&&!oe||M.source==="inject"&&oe&&(M.optional===!0||T(S,M.kind,M.name))||u(a,"product-missing-on-path",M.path,`stage '${S}' ${M.what} ${M.kind} '${M.name}', which ${oe?"this path to it does not":"no path to it"} produce${oe?"":"s"}`,{stage:S,trace:f(H)})}}if(s.truncated)u(a,"exploration-truncated",[],`the count pass stopped at ${n} states, so transitions that need a cycle override were not checked`);else for(const S of r.edges)!i.live.has(S.id)||s.enabled.has(S.id)||!s.reached.has(S.from)||u(a,"needs-cycle-override",S.path,`${Oi(S)} from stage '${S.from}' can be taken only after a person grants a cycle override: ${s.refused.get(S.id)??"the cycle limits close it"}`,{stage:S.from});i.truncated&&u(a,"exploration-truncated",[],`the structural pass stopped at ${n} states; its findings are warnings, not errors`),e.stages.forEach((S,O)=>{const M=S.work,P=[...M?.workflow!==void 0?[{field:"workflow",key:"name",name:M.workflow.name,violation:Kv}]:[],...M?.behavior!==void 0?[{field:"behavior",key:"behaviorIdOrName",name:M.behavior.behaviorIdOrName,violation:Uv}]:[]];for(const{field:H,key:oe,name:le,violation:q}of P){if(Tv(le))continue;const he=Sv(le,{}),Le=he.ok?he.text:le,Me=q(Le);Me!==void 0&&u(a,"target-name",["stages",O,"work",H,oe],`stage '${S.id}' calls '${Le}', a name swamp would not create today (${Me}); if it is an older ${H==="workflow"?"workflow":"behavior"}, it still works, otherwise fix the name`,{stage:S.id})}});const N=S=>S.sort((O,M)=>r2(O.path,M.path)||(O.finding.stage??"").localeCompare(M.finding.stage??"")||O.finding.code.localeCompare(M.finding.code)).map(O=>O.finding);return{errors:N(o),warnings:N(a),statesExplored:{structural:i.nodes.length,counts:s.states},truncated:i.truncated||s.truncated}}function Lp(e){return e.map(t=>`'${t}'`).join(", ")}function c2(e){const t=(n,r=!1)=>{const i={type:e.type,text:n,human:r};return e.description!==void 0&&(i.description=e.description),i};switch(e.type){case"artifact-exists":return t(`artifact '${e.config.artifact}' is recorded`);case"artifact-fresh":return t(`artifact '${e.config.artifact}' reviews the current version of its subject`+(e.config.recordedThisCycle===!0?", and was recorded this cycle":""));case"findings-clear":return t(`artifact '${e.config.artifact}' has no ${e.config.blocking.join("/")} findings`);case"findings-open":return t(`artifact '${e.config.artifact}' has an open ${e.config.blocking.join("/")} finding`);case"human-approval":{const n=e.config.minApprovals??Vd,r=t(`${n} human approval${n===1?"":"s"} ('${e.config.id}')`,!0);return e.config.when!==void 0&&(r.when=e.config.when),r}case"evidence-recorded":{const n=[`evidence '${e.config.name}' is recorded`],r=Object.keys(e.config.requireField??{});r.length>0&&n.push(`with ${Lp(r)} set`);const i=Object.keys(e.config.match??{});return i.length>0&&n.push(`with ${Lp(i)} matching a schema`),t(n.join(" "))}case"cooldown":{const n=e.config.afterEvidence!==void 0?`evidence '${e.config.afterEvidence}'`:`artifact '${e.config.afterArtifact}'`;return t(`${e.config.seconds}s have passed since ${n}`)}case"max-cycles":return t(`stage '${e.config.stage}' entered ${e.config.invert===!0?"at least":"fewer than"} ${e.config.limit} time(s)`);case"cel":return t(`cel: ${e.config.expr}`+(e.config.message!==void 0?` (${e.config.message})`:""))}}function Fp(e,t){const n=(e.gates??[]).map(c2),r=e.manual===!0,i={name:e.name,path:t,to:e.to,manual:r,gates:n,humanStop:r||n.some(s=>s.human&&s.when===void 0),conditionalHumanStop:n.some(s=>s.human&&s.when!==void 0),loop:!1};return e.description!==void 0&&(i.description=e.description),i}function l2(e){const t=new Map(e.stages.map((a,c)=>[a.id,c])),n=new Set,r=new Set,i=new Set,s=a=>{i.add(a),(e.stages[a].transitions??[]).forEach((c,l)=>{const u=t.get(c.to);u!==void 0&&(i.has(u)?n.add(`stages.${a}.transitions.${l}`):r.has(u)||s(u))}),i.delete(a),r.add(a)},o=e.stages.findIndex(a=>a.initial===!0);return o>=0&&s(o),e.stages.forEach((a,c)=>{r.has(c)||s(c)}),n}function Jv(e,t,n,r,i=[]){const s=l2(t),o=t.stages.map((u,f)=>{const d={id:u.id,initial:u.initial===!0,terminal:u.terminal===!0,maxCycles:u.maxCycles??Bd,maxDispatchesPerCycle:u.maxDispatchesPerCycle??Ud,maxInterruptionsPerCycle:u.maxInterruptionsPerCycle??Kd,products:[...(u.artifacts??[]).map(h=>{const y={kind:"artifact",name:h.name};return h.description!==void 0&&(y.description=h.description),h.kind==="findings"&&(y.findings=!0),h.reviews!==void 0&&(y.reviews=h.reviews),y}),...(u.evidence??[]).map(h=>{const y={kind:"evidence",name:h.name};return h.description!==void 0&&(y.description=h.description),y})],transitions:(u.transitions??[]).map((h,y)=>{const p=Fp(h,`stages.${f}.transitions.${y}`);return p.loop=s.has(p.path),p})};if(u.description!==void 0&&(d.description=u.description),u.tracker?.status!==void 0&&(d.trackerStatus=u.tracker.status),u.work!==void 0){const h=u.work,y={mode:h.mode,skills:(h.skills??[]).map(Cv),let:Object.keys(h.let??{}),passAsInputs:(h.workflow??h.behavior)?.passAsInputs??[],inject:h.context?.inject??[],optional:h.context?.optional??[]};h.workflow!==void 0&&(y.call=h.workflow.name),h.behavior!==void 0&&(y.call=`${h.behavior.behaviorIdOrName}.${h.behavior.methodName}`),h.resultEvidence!==void 0&&(y.resultEvidence=h.resultEvidence),h.description!==void 0&&(y.description=h.description),h.systemPrompt!==void 0&&(y.systemPrompt=h.systemPrompt),h.command!==void 0&&(y.command=h.command),h.constraints!==void 0&&(y.constraints=h.constraints);const p=(h.skills??[]).filter(v=>typeof v!="string");p.length>0&&(y.skillTexts=Object.fromEntries(p.map(v=>[v.file,v.text])));const g=i.filter(v=>v.at.startsWith(`stages.${f}.work.`)&&v.field!=="skills");g.length>0&&(y.includes=Object.fromEntries(g.map(v=>[v.field,v.path]))),d.work=y}return d}),a=(t.globalTransitions??[]).map((u,f)=>Fp(u,`globalTransitions.${f}`)),c=[...n.errors.map(u=>({...u,severity:"error"})),...n.warnings.map(u=>({...u,severity:"warning"}))],l={name:e,digest:r,stages:o,globalTransitions:a,findings:c};return t.description!==void 0&&(l.description=t.description),l}const Hd=["systemPrompt","command","constraints"],u2=/^[A-Za-z0-9_@-][A-Za-z0-9._@/-]*\.[A-Za-z0-9]{1,10}$/,xs=256*1024,Gd=[".git",".swamp"],Ks=e=>e.some(t=>Gd.includes(t.toLowerCase()));function Hv(e){const t=e.trim().replace(/^\.\//,"");if(t.length===0||t.length>300||!u2.test(t))return null;const n=t.split("/");return n.some(r=>r===""||r==="."||r==="..")||Ks(n)?null:t}const d2=/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/,Gv=e=>d2.test(e)&&!e.includes("..");function f2(e,t){if(!Gv(e))return[];const n=t.filter(r=>r.startsWith(".")&&!Ks([r])).sort();return[`skills/${e}/SKILL.md`,...n.map(r=>`${r}/skills/${e}/SKILL.md`)]}function h2(e){const t=$s(e);if(t==="")return"the path is empty";if(t.includes("\0"))return"the path has a NUL character";if(t.includes("\\"))return"write the path with forward slashes";if(t.startsWith("/")||/^[A-Za-z]:/.test(t))return"the path must be relative to the repository, not absolute";const n=t.split("/");return n.some(r=>r===""||r==="."||r==="..")?"the path may not have an empty, '.' or '..' segment, so it stays inside the repository":Ks(n)?`the path may not go through ${Gd.join(" or ")}`:null}function $s(e){return e.trim().replace(/^(\.\/)+/,"")}function p2(e,t){const n=e.split(t)[0];return e===""||n===".."||/^([A-Za-z]:|[\\/])/.test(e)?"it resolves outside the repository (through a symlink)":Ks(e.split(t))?`it resolves into ${Gd.join(" or ")}`:null}const cs=e=>typeof e=="object"&&e!==null&&!Array.isArray(e);function va(e){return cs(e)&&typeof e.file=="string"&&Object.keys(e).length===1}function Bp(e){return cs(e)&&"file"in e}function Yv(e){const t=[];return Xv(e,(n,r,i)=>{for(const s of Hd){const o=n[s];va(o)&&t.push({at:`stages.${r}.work.${s}`,stage:i,field:s,path:$s(o.file)})}Array.isArray(n.skills)&&n.skills.forEach((s,o)=>{va(s)&&t.push({at:`stages.${r}.work.skills.${o}`,stage:i,field:"skills",skill:o,path:$s(s.file)})})}),t}function Xv(e,t){const n=cs(e)?e.stages:void 0;Array.isArray(n)&&n.forEach((r,i)=>{if(!cs(r)||!cs(r.work))return;const s=typeof r.id=="string"?r.id:`#${i}`;t(r.work,i,s)})}function m2(e){const t=e.skill===void 0?e.field:`skills[${e.skill}]`;return`stage '${e.stage}' ${t} (${e.at}) includes ${e.path}`}function g2(e){if(e.length>xs)return{ok:!1,problem:`it is larger than ${xs/1024} KB`};let t;try{t=new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{return{ok:!1,problem:"it is not UTF-8 text"}}return ou(t)}function ou(e){return e.includes("\0")?{ok:!1,problem:"it is not a text file"}:e.trim()===""?{ok:!1,problem:"it is empty"}:{ok:!0,text:e,sha256:y2(e)}}function y2(e){return`sha256:${Array.from(Gg(new TextEncoder().encode(e)),t=>t.toString(16).padStart(2,"0")).join("")}`}function v2(e,t){const n=structuredClone(e),r=[],i=[],s=[],o=(l,u,f)=>{i.push(u),s.push({at:l,message:f})},a=(l,u,f)=>{const d=Object.keys(f).filter(y=>y!=="file"),h=typeof f.file!="string"?"file must be a path, written { file: <path> }":d.includes("text")?"text is filled in from the file when a work item starts; write { file: <path> } only":`an include is { file: <path> } and nothing else (not ${d.join(", ")})`;o(l,`stage '${u}' (${l}): ${h}`,h)},c=l=>{const u=h=>o(l.at,`${m2(l)}: ${h}`,`${l.path}: ${h}`),f=h2(l.path);if(f!==null)return u(f),null;const d=t.get(l.path);return d===void 0?(u("the file was not read"),null):d.ok?(r.push({...l,sha256:d.sha256}),d.text):(u(d.problem),null)};return Xv(n,(l,u,f)=>{for(const d of Hd){const h=l[d];if(va(h)){const y=c({at:`stages.${u}.work.${d}`,stage:f,field:d,path:$s(h.file)});y!==null&&(l[d]=y)}else Bp(h)&&a(`stages.${u}.work.${d}`,f,h)}Array.isArray(l.skills)&&(l.skills=l.skills.map((d,h)=>{const y=`stages.${u}.work.skills.${h}`;if(va(d)){const p=$s(d.file),g=c({at:y,stage:f,field:"skills",skill:h,path:p});return g===null?d:{file:p,text:g}}return Bp(d)&&a(y,f,d),d}))}),{definition:n,sources:r,problems:i,issues:s}}function w2(e,t){return e.map(n=>{const r=t.find(i=>n.startsWith(`${i.at}:`)||n.startsWith(`${i.at}.`));return r===void 0?n:`${n} (in ${r.path})`})}const b2=[["workflow","name"],["method","modelIdOrName"]],k2={from:1,description:"bindings become let, and a call passes each as an input",upgrade(e){const t=Array.isArray(e.stages)?e.stages.map(n=>{if(!cn(n)||!cn(n.work))return n;const{bindings:r,...i}=n.work,s=r===void 0?{...i}:{...i,let:r};let o=r!==void 0;for(const[a,c]of b2){const l=i[a];if(!cn(l))continue;const u={...l},f=l[c];typeof f=="string"&&(u[c]=WA(f)),i.mode===a&&cn(r)&&(u.passAsInputs=Object.keys(r)),(u[c]!==f||u.passAsInputs!==void 0)&&(s[a]=u,o=!0)}return o?{...n,work:s}:n}):e.stages;return{...e,schemaVersion:2,...t===void 0?{}:{stages:t}}}},x2={from:2,description:"a tracker kind may name any tracker",upgrade(e){return{...e,schemaVersion:3}}},$2={from:3,description:"a stage may mark injected products optional",upgrade(e){return{...e,schemaVersion:4}}};function Qv(e){const t={...e};if(t.mode==="method"&&(t.mode="behavior"),"method"in t&&!("behavior"in t)){const{method:n,...r}=t;if(cn(n)&&!("behaviorIdOrName"in n)){const{modelIdOrName:i,...s}=n;return{...r,behavior:i===void 0?s:{...s,behaviorIdOrName:i}}}return{...r,behavior:n}}return t}const S2={from:4,description:"work mode method becomes behavior",upgrade(e){const t=Array.isArray(e.stages)?e.stages.map(n=>cn(n)&&cn(n.work)?{...n,work:Qv(n.work)}:n):e.stages;return{...e,schemaVersion:5,...t===void 0?{}:{stages:t}}}},T2=[k2,x2,$2,S2],ac=ew({current:zr,steps:T2});function wa(e){return e.current-e.steps.length}function ew(e){const t=wa(e);for(const[n,r]of e.steps.entries())if(r.from!==t+n)throw new Error(`upgrade step ${n} reads schemaVersion ${r.from}, but the chain needs ${t+n} there to reach ${e.current}`);return e}class Dr extends Error{constructor(t,n){super(t),this.path=n,this.name="UpgradeError"}}const cn=e=>e!==null&&typeof e=="object"&&!Array.isArray(e);function tw(e){if(!cn(e))return null;const t=e.schemaVersion;return typeof t=="number"&&Number.isInteger(t)?t:null}function Yd(e,t=ac){const n=tw(e);if(n===null||n===t.current)return{definition:e,from:n,applied:[]};if(n>t.current)throw new Dr(`this definition is schemaVersion ${n}, newer than this stagecraft reads (up to ${t.current}): it needs a newer @swamp/stagecraft`,"schemaVersion");const r=wa(t);if(n<r)throw new Dr(`this definition is schemaVersion ${n}, older than any this stagecraft can upgrade (${r} to ${t.current})`,"schemaVersion");const i=t.steps.slice(n-r);let s=structuredClone(e);for(const o of i){try{s=o.upgrade(s)}catch(a){throw new Dr(`${au(o)} failed on this definition: ${nw(a)}`,"(root)")}if(s.schemaVersion!==o.from+1)throw new Dr(`${au(o)} did not give schemaVersion ${o.from+1}`,"(root)")}return{definition:s,from:n,applied:i}}function _2(e,t=ac){let n;try{n=Yd(e,t)}catch(r){return{ok:!1,errors:[r instanceof Error?r.message:String(r)]}}return CO(n.definition)}function N2(e,t=ac){if(e.definition===void 0||e.definition===null)return e;const n=Yd(e.definition,t);if(n.applied.length===0)return e;let r=e.scenarios;if(Array.isArray(r)){r=structuredClone(r);for(const i of n.applied)if(i.upgradeScenarios!==void 0)try{r=i.upgradeScenarios(r)}catch(s){throw new Dr(`${au(i)} failed on the saved scenarios: ${nw(s)}`,"scenarios")}}return{...e,definition:n.definition,...r===void 0?{}:{scenarios:r}}}function au(e){return`the upgrade step from schemaVersion ${e.from} (${e.description})`}function nw(e){return e instanceof Error?e.message:String(e)}const ba="globalArguments.definition",rw="globalArguments.scenarios";function Ss(e){return e===""||e==="(root)"?[]:e.split(".").map(t=>/^\d+$/.test(t)?Number(t):t)}function Xd(e){const t=[0];for(let n=0;n<e.length;n++)e[n]===`
`&&t.push(n+1);return t}function Qd(e,t){let n=0,r=e.length-1;for(;n<r;){const i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function E2(e,t,n=""){const r=Xd(t),i=Ss(n);return s=>{const o=[...i,...Ss(s)];for(let a=o.length;a>=0;a--){const c=a===0?e.contents:e.getIn(o.slice(0,a),!0);if(!Ne(c)||c.range===void 0||c.range===null)continue;const[l,u,f]=c.range,d=Qd(r,l),h=(r[d+1]??t.length+1)-1,y=Ce(c)?h:Math.min(Math.max(u,l+1),h);return{line:d,from:l,to:Math.max(y,l+1),end:Math.max(f,y)}}return null}}function Up(e){return e instanceof Error?e.message:String(e)}function A2(e,t,n){const r=t?.globalArguments?.scenarios;if(!Array.isArray(r))return[];const i=Xd(n);return r.map((s,o)=>{const a=s?.scenario,c=`${rw}.${o}`,l=e.getIn(Ss(c),!0);let u="";if(Ne(l)&&l.range){const f=i[Qd(i,l.range[0])];u=n.slice(f,l.range[2]).trimEnd()}return{name:typeof a=="string"?a:`#${o}`,path:c,text:u,value:s}})}function O2(e,t){const n=new Map;if(t===void 0){for(const r of Yv(e))n.set(r.path,ou(`(${r.path} is read where the repository is; this studio reads a remote serve, which does not send it)
`));return n}for(const r of t)n.set(r.path,r.text!==void 0?ou(r.text):{ok:!1,problem:r.problem??"the file was not read"});return n}async function I2(e,t,n){const r=VN(t),i=E2(r,t,ba),s={file:e,text:t,rangeOf:i,scenarios:[],upgradedFrom:null},o=w=>({...s,ok:!1,problems:w});let a;try{a=Za(t)}catch(w){const x=r.errors[0]?.pos,_=Xd(t),k=x?.[0]??0,T=Qd(_,k);return o([{path:"(root)",message:`not valid YAML: ${Up(w).split(`
`)[0]}`,range:x===void 0?null:{line:T,from:k,to:Math.max(x[1],k+1),end:x[1]}}])}if(a==null)return o([{path:"(root)",message:"the file is empty",range:null}]);s.scenarios=A2(r,a,t);const c=a.globalArguments?.definition;if(c==null)return o([{path:"(root)",message:`no definition yet: write one under ${ba}`,range:null}]);let l;try{l=N2(a.globalArguments)}catch(w){const x=w instanceof Dr?w.path:"(root)";return o([{path:x==="scenarios"?rw:x,message:Up(w),range:x==="schemaVersion"?i(x):null}])}if(l.definition!==c){s.upgradedFrom=tw(c);const w=l.scenarios;s.scenarios=s.scenarios.map((x,_)=>({...x,value:Array.isArray(w)?w[_]:x.value}))}const u=w=>s.upgradedFrom===null?i(w):null,f=v2(l.definition,O2(l.definition,n));if(f.issues.length>0)return o(f.issues.map(({at:w,message:x})=>({path:w,message:x,range:u(w)})));const d=f.sources,h=Wd.safeParse(f.definition);if(!h.success)return o(h.error.issues.map(w=>{const x=w.path.length>0?w.path.map(String).join("."):"(root)",[_]=w2([`${x}: ${w.message}`],d);return{path:x,message:_.slice(x.length+2),range:u(x)}}));const y=h.data,p=Wv(y),g=a.name,v=Jv(typeof g=="string"?g:"",y,p,await wn(y),d);return{...s,ok:!0,definition:y,view:v,findings:v.findings.map(w=>({...w,range:u(w.path)}))}}function yr(e){if(typeof e!="string")throw new TypeError(`Path must be a string, received "${JSON.stringify(e)}"`)}function C2(e){if(e=e instanceof URL?e:new URL(e),e.protocol!=="file:")throw new TypeError(`URL must be a file URL: received "${e.protocol}"`);return e}function ef(e){return e=C2(e),decodeURIComponent(e.pathname.replace(/%(?![0-9A-Fa-f]{2})/g,"%25"))}function M2(e,t){if(e.length<=1)return e;let n=e.length;for(let r=e.length-1;r>0&&t(e.charCodeAt(r));r--)n=r;return e.slice(0,n)}const Yc=46,iw=47;function Ge(e){return e===iw}const tf="/";function P2(e){if(yr(e),e.length===0)return"."}function j2(e){e instanceof URL&&(e=ef(e)),P2(e);let t=-1,n=!1;for(let r=e.length-1;r>=1;--r)if(Ge(e.charCodeAt(r))){if(n){t=r;break}}else n=!0;return t===-1?Ge(e.charCodeAt(0))?"/":".":M2(e.slice(0,t),Ge)}function nf(e){return yr(e),e.length>0&&Ge(e.charCodeAt(0))}function R2(e){if(yr(e),e.length===0)return"."}function sw(e,t,n,r){let i="",s=0,o=-1,a=0,c;for(let l=0;l<=e.length;++l){if(l<e.length)c=e.charCodeAt(l);else{if(r(c))break;c=iw}if(r(c)){if(!(o===l-1||a===1))if(o!==l-1&&a===2){if(i.length<2||s!==2||i.charCodeAt(i.length-1)!==Yc||i.charCodeAt(i.length-2)!==Yc){if(i.length>2){const u=i.lastIndexOf(n);u===-1?(i="",s=0):(i=i.slice(0,u),s=i.length-1-i.lastIndexOf(n)),o=l,a=0;continue}else if(i.length===2||i.length===1){i="",s=0,o=l,a=0;continue}}t&&(i.length>0?i+=`${n}..`:i="..",s=2)}else i.length>0?i+=n+e.slice(o+1,l):i=e.slice(o+1,l),s=l-o-1;o=l,a=0}else c===Yc&&a!==-1?++a:a=-1}return i}function ow(e){e instanceof URL&&(e=ef(e)),R2(e);const t=Ge(e.charCodeAt(0)),n=Ge(e.charCodeAt(e.length-1));return e=sw(e,!t,"/",Ge),e.length===0&&!t&&(e="."),e.length>0&&n&&(e+="/"),t?`/${e}`:e}function rf(e,...t){if(e===void 0)return".";e instanceof URL&&(e=ef(e)),t=e?[e,...t]:t,t.forEach(r=>yr(r));const n=t.filter(r=>r.length>0).join("/");return n===""?".":ow(n)}function Kp(...e){let t="",n=!1;for(let r=e.length-1;r>=-1&&!n;r--){let i;if(r>=0)i=e[r];else{const{Deno:s}=globalThis;if(typeof s?.cwd!="function")throw new TypeError("Resolved a relative path without a current working directory (CWD)");i=s.cwd()}yr(i),i.length!==0&&(t=`${i}/${t}`,n=Ge(i.charCodeAt(0)))}return t=sw(t,!n,"/",Ge),n?t.length>0?`/${t}`:"/":t.length>0?t:"."}function z2(e,t){if(yr(e),yr(t),e===t)return""}function cc(e,t){if(z2(e,t),e=Kp(e),t=Kp(t),e===t)return"";let n=1;const r=e.length;for(;n<r&&Ge(e.charCodeAt(n));++n);const i=r-n;let s=1;const o=t.length;for(;s<o&&Ge(t.charCodeAt(s));++s);const a=o-s,c=i<a?i:a;let l=-1,u=0;for(;u<=c;++u){if(u===c){if(a>c){if(Ge(t.charCodeAt(s+u)))return t.slice(s+u+1);if(u===0)return t.slice(s+u)}else i>c&&(Ge(e.charCodeAt(n+u))?l=u:u===0&&(l=0));break}const d=e.charCodeAt(n+u),h=t.charCodeAt(s+u);if(d!==h)break;Ge(d)&&(l=u)}let f="";for(u=n+l+1;u<=r;++u)(u===r||Ge(e.charCodeAt(u)))&&(f.length===0?f+="..":f+="/..");return f.length>0?f+t.slice(s+l):(s+=l,Ge(t.charCodeAt(s))&&++s,t.slice(s))}class rt extends Error{constructor(t,n){super(n),this.status=t}}const Lr=e=>typeof e=="object"&&e!==null&&!Array.isArray(e);function aw(e){let t;try{t=Za(e)}catch{throw new rt(422,"the model definition file is not valid YAML")}const n=Lr(t)&&Lr(t.globalArguments)?t.globalArguments.definition:void 0,r=Lr(n)?n.stages:void 0;return Array.isArray(r)?r.filter(Lr):[]}async function cu(e,t,n,r,i){let s,o;try{s=await e.realPath(t),o=await e.realPath(rf(t,n))}catch{return null}const a=cc(s,o),c=a.split(tf);if(a===""||nf(a)||c[0]===".."||Ks(c))throw new rt(403,`${n} is not a file in this repo`);const l=await e.lstat(o);if(l?.isFile!==!0)return null;if(l.size>r)throw new rt(413,`${n} is larger than ${r/1024} KB; ${i}`);return o}async function cw(e,t,n){const r=await cu(e,t,n,xs,"open it in an editor");if(r===null)return null;const i=await e.readTextFile(r);if(i.includes("\0"))throw new rt(415,`${n} is not a text file`);return{path:n,text:i}}async function D2(e,t,n,r,i){if(!Hd.includes(i))throw new rt(404,`${i} is not a prompt field`);const s=aw(n).find(l=>l.id===r);if(s===void 0)throw new rt(404,`no stage named '${r}'`);const o=Lr(s.work)?s.work[i]:void 0,a=typeof o=="string"?Hv(o):null;if(a===null)throw new rt(404,`${r}'s ${i} does not name a file`);const c=await cw(e,t,a);if(c===null)throw new rt(404,`there is no file at ${a} in this repo`);return c}async function L2(e,t,n,r){if(!aw(n).some(u=>Lr(u.work)&&Array.isArray(u.work.skills)&&u.work.skills.includes(r))||!Gv(r))throw new rt(404,`the factory lists no skill named '${r}'`);let s;try{s=await e.readDir(t)}catch(u){throw new rt(500,`could not list the repo's folders to find skill '${r}': ${u instanceof Error?u.message:String(u)}`)}const o=f2(r,s),a=[];for(const u of o){const f=await cw(e,t,u).catch(()=>null);f!==null&&a.push(f)}if(a.length===0)throw new rt(404,`no skills/${r}/SKILL.md in this repo; the agent finds the skill where its skills are installed`);const[c,...l]=a;return l.length>0?{...c,also:l.map(u=>u.path)}:c}const Q=(e,t,n)=>({name:e,kind:"colour",group:t,description:n}),vt=(e,t,n)=>[Q(`--${e}`,t,`${n}: borders, strokes and glows (3:1)`),Q(`--${e}-ink`,t,`${n}: text (4.5:1)`)],F2=[Q("--ground","Surfaces and text","The page behind everything"),Q("--canvas","Surfaces and text","The graph's canvas and code blocks"),Q("--panel","Surfaces and text","Panels, columns and buttons"),Q("--panel-2","Surfaces and text","Cards and raised rows on a panel"),Q("--rule","Surfaces and text","Light dividers"),Q("--rule-2","Surfaces and text","Card and chip borders"),Q("--text","Surfaces and text","Body text"),Q("--text-2","Surfaces and text","Secondary text"),Q("--muted","Surfaces and text","Quiet text: unselected tabs, hints"),Q("--faint","Surfaces and text","The quietest text: tags, counts"),Q("--hi","Surfaces and text","Emphasis brighter than text"),Q("--on-accent","Surfaces and text","Text on a filled accent"),Q("--control","Surfaces and text","A control's only edge: input and button borders (3:1)"),Q("--bar-1","Surfaces and text","The header bar's top"),Q("--bar-2","Surfaces and text","The header bar's bottom"),Q("--dock-1","Surfaces and text","The docked panel's top"),Q("--dock-2","Surfaces and text","The docked panel's bottom"),Q("--brand","Surfaces and text","The wordmark's first word"),Q("--brand-2","Surfaces and text","The wordmark's second word"),...vt("accent","Meaning","The choice in effect (view, tab, toggle)"),Q("--accent-2","Meaning","A progress bar's darker stop"),...vt("highlight","Meaning","Focus, hover, selection, links, changes"),...vt("success","Meaning","A good state: ready, passed, all clear"),...vt("warning","Meaning","Warnings, stale notes, parked cards"),...vt("danger","Meaning","Errors, blocked exits, refusals"),Q("--danger-text","Meaning","Text in an error box"),...vt("person","Meaning","Where a person decides: human gates, waits"),Q("--person-wash","Meaning","The background of a person's notice"),Q("--person-text","Meaning","Text on the person wash"),...vt("loop","Meaning","Loops back, overrides, stale pins"),...vt("mode-interactive","Work modes","Interactive stages"),...vt("mode-dispatch","Work modes","Dispatch stages"),...vt("mode-workflow","Work modes","Workflow stages"),...vt("mode-behavior","Work modes","Behavior stages"),...vt("default-tag","Work modes","The DEFAULT tag on a field"),Q("--tick","Journal ticks","A plain journal tick"),Q("--tick-record","Journal ticks","A recorded product"),Q("--tick-override","Journal ticks","An override"),Q("--tick-move","Journal ticks","A move between stages"),Q("--tick-wait","Journal ticks","A wait"),Q("--tick-refused","Journal ticks","A refused move"),{name:"--glow",kind:"number",group:"Effects",description:"How far glows spread: 0 for none, 1 for full",max:1},{name:"--font-display",kind:"font",group:"Fonts",description:"Headings, tabs and the wordmark"},{name:"--font-body",kind:"font",group:"Fonts",description:"Body text"},{name:"--font-mono",kind:"font",group:"Fonts",description:"Code, data, keys and buttons"},{name:"--radius",kind:"length",group:"Shape",description:"Corners of panels, cards, columns and floating boxes",max:32},{name:"--control-radius",kind:"length",group:"Shape",description:"Corners of buttons, inputs, switches and tabs (999px: pill)",max:999},{name:"--chip-radius",kind:"length",group:"Shape",description:"Corners of chips, tags and badges (999px: pill; Board badges, which wrap, round at most 6px)",max:999},{name:"--control-border-width",kind:"length",group:"Shape",description:"The border of buttons, inputs and switches",max:3},{name:"--panel-shadow",kind:"shadow",group:"Shape",description:"Cards and columns: none is flat"},{name:"--heading-font",kind:"font-role",group:"Headings and labels",description:"Section headings' font: var(--font-display), body or mono"},{name:"--heading-case",kind:"case",group:"Headings and labels",description:"Section headings: uppercase, none, lowercase or capitalize"},{name:"--heading-tracking",kind:"number",group:"Headings and labels",description:"Section headings' letter spacing, times the built-in",max:3},{name:"--label-case",kind:"case",group:"Headings and labels",description:"Small labels (field tags, journal kinds, facts)"},{name:"--label-tracking",kind:"number",group:"Headings and labels",description:"Small labels' letter spacing, times the built-in",max:3},{name:"--tab-font",kind:"font-role",group:"Tabs",description:"Tabs and the view switch: var(--font-display), body or mono"},{name:"--tab-weight",kind:"weight",group:"Tabs",description:"Tab labels' weight"},{name:"--tab-case",kind:"case",group:"Tabs",description:"Tab labels: uppercase, none, lowercase or capitalize"},{name:"--tab-tracking",kind:"number",group:"Tabs",description:"Tab labels' letter spacing, times the built-in",max:3},Q("--tab-text","Tabs","An unselected tab's text"),Q("--tab-on-text","Tabs","The selected tab's text"),Q("--tab-on-fill","Tabs","The selected tab's fill"),{name:"--tab-indicator",kind:"length",group:"Tabs",description:"The selected tab's underline: 0 for none",max:4},Q("--tab-indicator-color","Tabs","The selected tab's underline"),{name:"--button-font",kind:"font-role",group:"Buttons and switches",description:"Buttons' font: var(--font-mono), body or display"},{name:"--button-weight",kind:"weight",group:"Buttons and switches",description:"Buttons' weight"},{name:"--button-case",kind:"case",group:"Buttons and switches",description:"Buttons: none, uppercase, lowercase or capitalize"},Q("--button-fill","Buttons and switches","A button's fill"),Q("--button-fill-2","Buttons and switches","A row button's fill (actions, scenarios, the factory list)"),Q("--button-text","Buttons and switches","A button's text"),Q("--button-border","Buttons and switches","A button's border"),{name:"--button-shadow",kind:"shadow",group:"Buttons and switches",description:"Buttons: none is flat"},Q("--button-hover-border","Buttons and switches","A button's border under the pointer"),Q("--button-hover-text","Buttons and switches","A button's text under the pointer"),Q("--button-on-fill","Buttons and switches","A pressed button's or picked option's fill"),Q("--button-on-text","Buttons and switches","A pressed button's or picked option's text"),Q("--button-on-border","Buttons and switches","A pressed button's border"),Q("--input-fill","Inputs","A text field's fill"),Q("--input-text","Inputs","A text field's text"),Q("--input-border","Inputs","A text field's border")],Vs=new Map(F2.map(e=>[e.name,e]));function B2(e){const t=e.replace(/\/\*[\s\S]*?\*\//g,""),n=t.search(/(^|\n):root\s*\{/);if(n<0)throw new Error("the studio stylesheet has no :root block");const r=t.indexOf("{",n),i=t.indexOf("}",r),s=new Map;for(const o of t.slice(r+1,i).split(";")){const a=o.indexOf(":");if(a<0)continue;const c=o.slice(0,a).trim();c.startsWith("--")&&s.set(c,o.slice(a+1).trim().replace(/\s+/g," "))}return s}function Vp(e,t){const r=e.replace(/\/\*[\s\S]*?\*\//g,"").match(new RegExp(`:root\\[data-theme="${t}"\\]\\s*\\{([^}]*)\\}`)),i=new Map;for(const s of(r?.[1]??"").split(";")){const o=s.indexOf(":");if(o<0)continue;const a=s.slice(0,o).trim();a.startsWith("--")&&i.set(a,s.slice(o+1).trim())}return i}const Zp=["Chakra Petch","JetBrains Mono","Orbitron"],lw=["serif","sans-serif","monospace","cursive","system-ui","ui-serif","ui-sans-serif","ui-monospace","ui-rounded"],U2=64*1024,K2=2*1024*1024,qp=6,Wp=16;class W extends Error{}const V2=/^[A-Za-z0-9 \t\n#%.,()\-_/"'+]*$/;function Z2(e){if(!V2.test(e))throw new W("holds a character a theme value may not use");const t=[];let n=0;for(;n<e.length;){const r=e[n];if(/\s/.test(r)){n++;continue}if(r==="("||r===")"||r===","||r==="/"){t.push(r==="("?{k:"(",v:"("}:{k:r}),n++;continue}if(r==='"'||r==="'"){const o=e.indexOf(r,n+1);if(o<0)throw new W("has an unclosed quote");t.push({k:"str",v:e.slice(n+1,o)}),n=o+1;continue}if(r==="#"){const o=/^#([0-9a-fA-F]+)/.exec(e.slice(n));if(!o)throw new W("has a # that is not a hex colour");t.push({k:"hash",v:o[1].toLowerCase()}),n+=o[0].length;continue}const i=/^[+-]?(\d+\.?\d*|\.\d+)([a-zA-Z%]*)/.exec(e.slice(n));if(i){t.push({k:"num",n:Number(i[1])*(i[0][0]==="-"?-1:1),unit:i[2].toLowerCase()}),n+=i[0].length;continue}const s=/^-{0,2}[A-Za-z_][A-Za-z0-9_-]*/.exec(e.slice(n));if(s){n+=s[0].length,e[n]==="("?(t.push({k:"fn",v:s[0].toLowerCase()}),n++):t.push({k:"word",v:s[0]});continue}throw new W(`cannot read '${e.slice(n,n+10)}'`)}return t}function Fr(e){const t=Z2(e);let n=0,r=0;function i(){const a=[[]];for(;n<t.length;){const c=t[n];if(c.k===")")return n++,a;if(c.k===","){n++,a.push([]);continue}a[a.length-1].push(s())}throw new W("has an unclosed (")}function s(){const a=t[n++];switch(a.k){case"num":return{t:"num",n:a.n,unit:a.unit};case"word":return{t:"word",v:a.v};case"hash":return{t:"hash",v:a.v};case"str":return{t:"str",v:a.v};case"/":return{t:"word",v:"/"};case"fn":if(++r>qp)throw new W(`nests functions deeper than ${qp}`);try{return{t:"fn",name:a.v,args:i()}}finally{r--}default:throw new W("has a stray bracket")}}const o=[[]];for(;n<t.length;){if(t[n].k===","){n++,o.push([]);continue}if(t[n].k===")")throw new W("has a stray )");o[o.length-1].push(s())}return o}const wt=e=>Math.min(1,Math.max(0,e));function On(e,t){if(e?.t!=="num")throw new W(`needs a number for ${t}`);return e}function Xc(e,t,n){const r=On(e,n);if(r.unit==="%")return r.n/100;if(r.unit!=="")throw new W(`${n} takes no unit`);return r.n/t}function Qc(e){if(e===void 0)return 1;const t=On(e,"alpha");if(t.unit==="%")return wt(t.n/100);if(t.unit!=="")throw new W("alpha takes no unit");return wt(t.n)}function el(e,t){const n=e.length===1?e[0]:e.map(i=>{if(i.length!==1)throw new W("has a malformed colour");return i[0]}),r=n.findIndex(i=>i.t==="word"&&i.v==="/");if(r>=0){if(r!==t||n.length!==t+2)throw new W("has a malformed colour");return[n.slice(0,t),n[t+1]]}if(n.length===t)return[n,void 0];if(n.length===t+1)return[n.slice(0,t),n[t]];throw new W("has a malformed colour")}function q2(e,t,n){const r=o=>(o+e/30)%12,i=t*Math.min(n,1-n),s=o=>n-i*Math.max(-1,Math.min(r(o)-3,Math.min(9-r(o),1)));return[s(0),s(8),s(4)]}function W2(e,t,n){const r=n*Math.PI/180,i=t*Math.cos(r),s=t*Math.sin(r),o=(e+.3963377774*i+.2158037573*s)**3,a=(e-.1055613458*i-.0638541728*s)**3,c=(e-.0894841775*i-1.291485548*s)**3,l=[4.0767416621*o-3.3077115913*a+.2309699292*c,-1.2684380046*o+2.6097574011*a-.3413193965*c,-.0041960863*o-.7034186147*a+1.707614701*c],u=f=>f<=.0031308?12.92*f:1.055*Math.pow(f,1/2.4)-.055;return l.map(f=>wt(u(wt(f))))}function ln(e,t,n=new Set){const r=(i,s,o,a=1)=>({r:wt(i),g:wt(s),b:wt(o),a:wt(a)});if(e.t==="hash"){const i=e.v;if(![3,4,6,8].includes(i.length))throw new W(`#${i} is not a hex colour`);const s=i.length<=4?[...i].map(a=>a+a).join(""):i,o=a=>parseInt(s.slice(a,a+2),16)/255;return r(o(0),o(2),o(4),s.length===8?o(6):1)}if(e.t==="word"){if(e.v==="transparent")return r(0,0,0,0);throw new W(`'${e.v}' is not a colour this theme reads`)}if(e.t!=="fn")throw new W("is not a colour");switch(e.name){case"rgb":case"rgba":{const[i,s]=el(e.args,3);return r(Xc(i[0],255,"red"),Xc(i[1],255,"green"),Xc(i[2],255,"blue"),Qc(s))}case"hsl":case"hsla":{const[i,s]=el(e.args,3),o=On(i[0],"hue");if(o.unit!==""&&o.unit!=="deg")throw new W("hue is in degrees");const a=On(i[1],"saturation"),c=On(i[2],"lightness");if(a.unit!=="%"||c.unit!=="%")throw new W("saturation and lightness are percentages");const[l,u,f]=q2((o.n%360+360)%360,wt(a.n/100),wt(c.n/100));return r(l,u,f,Qc(s))}case"oklch":{const[i,s]=el(e.args,3),o=On(i[0],"lightness"),a=On(i[1],"chroma"),c=On(i[2],"hue"),l=o.unit==="%"?o.n/100:o.unit===""?o.n:NaN,u=a.unit==="%"?a.n/100*.4:a.unit===""?a.n:NaN;if(!Number.isFinite(l)||!Number.isFinite(u)||c.unit!==""&&c.unit!=="deg")throw new W("is not an oklch() colour");const[f,d,h]=W2(wt(l),Math.max(0,u),c.n);return r(f,d,h,Qc(s))}case"var":{const i=e.args.length===1&&e.args[0].length===1?e.args[0][0]:void 0,s=i?.t==="word"?i.v:"";if(Vs.get(s)?.kind!=="colour")throw new W("var() may name only a colour token");if(t===null)return r(0,0,0,0);if(n.has(s))throw new W(`refers back to itself through ${s}`);const o=t.lookup(s);if(o===void 0)throw new W(`${s} has no value`);return ln(o,t,new Set([...n,s]))}case"color-mix":{const[i,s,o]=e.args;if(e.args.length!==3||i.length!==2||i[0].t!=="word"||i[0].v!=="in"||i[1].t!=="word"||i[1].v!=="srgb")throw new W("color-mix() takes 'in srgb' and two colours");const a=x=>{const _=x.find(T=>T.t==="num"&&T.unit==="%"),k=x.filter(T=>T!==_);if(k.length!==1)throw new W("color-mix() takes a colour and a percentage");return[ln(k[0],t,n),_===void 0?null:wt(_.n/100)]},[c,l]=a(s),[u,f]=a(o),d=l??(f===null?.5:1-f),h=f??1-d,y=d+h;if(y===0)throw new W("color-mix() weights sum to 0");const p=d/y,g=h/y,v=c.a*p+u.a*g,w=(x,_)=>v===0?0:(x*c.a*p+_*u.a*g)/v;return r(w(c.r,u.r),w(c.g,u.g),w(c.b,u.b),v*Math.min(1,y))}case"light-dark":{if(e.args.length!==2||e.args.some(o=>o.length!==1))throw new W("light-dark() takes two colours");const i=ln(e.args[0][0],t,n),s=ln(e.args[1][0],t,n);return t?.mode==="dark"?s:i}default:throw new W(`${e.name}() is not a colour this theme reads`)}}function J2(e){return String(Math.round(e*1e4)/1e4)}function Cn(e){switch(e.t){case"num":return J2(e.n)+e.unit;case"word":return e.v;case"hash":return`#${e.v}`;case"str":return JSON.stringify(e.v);case"fn":return`${e.name}(${e.args.map(t=>t.map(Cn).join(" ")).join(", ")})`;case"list":return e.items.map(Cn).join(", ")}}const Jp=["none","uppercase","lowercase","capitalize"],Hp=["--font-display","--font-body","--font-mono"],uw=/^[A-Za-z0-9][A-Za-z0-9 _-]{0,62}$/;function Zt(e){if(e.length!==1)throw new W("takes one value, not a list");return e[0]}function H2(e,t){if(e.t!=="num")throw new W("is not a length");const n=e.unit==="px"?e.n:e.unit==="rem"?e.n*16:e.unit===""&&e.n===0?0:NaN;if(Number.isNaN(n))throw new W("is a length in px or rem");if(n<0||n>(t.max??1/0))throw new W(`is outside 0 to ${t.max}px`);return e.unit===""?{t:"num",n:0,unit:"px"}:e}function G2(e){if(e.length===1&&e[0].length===1&&e[0][0].t==="word"&&e[0][0].v==="none")return e[0][0];if(e.length>2)throw new W("takes at most two shadows");return{t:"list",items:e.map(n=>{const r=[];let i=n;i[0]?.t==="word"&&i[0].v==="inset"&&(r.push(i[0]),i=i.slice(1));const s=i.filter(a=>a.t==="num"),o=i.filter(a=>a.t!=="num");if(s.length<2||s.length>4||o.length!==1)throw new W("is a shadow: [inset] x y [blur [spread]] colour");for(const a of s){const c=a;if(c.unit!=="px"&&!(c.unit===""&&c.n===0)||Math.abs(c.n)>40)throw new W("shadow lengths are px from -40 to 40");r.push(c.unit===""?{t:"num",n:0,unit:"px"}:c)}return ln(o[0],null),r.push(o[0]),r}).map(n=>({t:"word",v:n.map(Cn).join(" ")}))}}function Y2(e,t,n,r){if(/!\s*important/i.test(t))throw new W("may not use !important");if(/\burl\s*\(/i.test(t))throw new W("may not load a url(); a theme loads only its own @font-face files");const i=Fr(t);switch(e.kind){case"colour":{const s=Zt(i);if(s.length!==1)throw new W("is one colour");if(s[0].t==="fn"&&s[0].name==="light-dark"&&!r)throw new W("light-dark() belongs in :root, not a light or dark block");return ln(s[0],null),s[0]}case"length":{const s=Zt(i);if(s.length!==1)throw new W("is one length");return H2(s[0],e)}case"number":{const s=Zt(i);if(s.length!==1||s[0].t!=="num"||s[0].unit!=="")throw new W("is a plain number");const o=e.min??0;if(s[0].n<o||s[0].n>(e.max??1/0))throw new W(`is outside ${o} to ${e.max}`);return s[0]}case"weight":{const s=Zt(i);if(s.length===1&&s[0].t==="word"&&["normal","bold"].includes(s[0].v))return s[0];if(s.length!==1||s[0].t!=="num"||s[0].unit!==""||s[0].n<100||s[0].n>900||s[0].n%100!==0)throw new W("is a weight: 100 to 900 in hundreds, normal or bold");return s[0]}case"case":{const s=Zt(i);if(s.length!==1||s[0].t!=="word"||!Jp.includes(s[0].v))throw new W(`is one of ${Jp.join(", ")}`);return s[0]}case"font-role":{const s=Zt(i),o=s.length===1&&s[0].t==="fn"&&s[0].name==="var"&&s[0].args.length===1&&s[0].args[0].length===1?s[0].args[0][0]:void 0;if(o?.t!=="word"||!Hp.includes(o.v))throw new W(`is ${Hp.map(a=>`var(${a})`).join(", ")}`);return s[0]}case"font":{const s=[];for(const o of i){const a=o.length===1&&o[0].t==="str"?o[0].v:o.every(c=>c.t==="word")?o.map(c=>c.v).join(" "):null;if(a===null||!uw.test(a))throw new W("is a list of font family names");if(lw.includes(a))s.push({t:"word",v:a});else if(Zp.includes(a))s.push({t:"str",v:a});else if(n.has(a))s.push({t:"str",v:sf(a)});else throw new W(`names '${a}', which is neither a bundled face (${Zp.join(", ")}), a generic family, nor an @font-face in the theme`)}if(s.length===0||s.length>6)throw new W("is one to six font family names");return{t:"list",items:s}}case"shadow":return G2(i)}}function sf(e){return`theme ${e}`}function X2(e){return e.replace(/\/\*[\s\S]*?(\*\/|$)/g,t=>t.replace(/[^\n]/g," "))}const tl=new Map;function ka(e,t){let n=tl.get(e);if(n===void 0){n=[0];for(let s=0;s<e.length;s++)e[s]===`
`&&n.push(s+1);tl.clear(),tl.set(e,n)}let r=0,i=n.length-1;for(;r<i;){const s=r+i+1>>1;n[s]<=t?r=s:i=s-1}return r+1}function dw(e,t){const n=[];let r=0,i=null,s=0;for(let o=0;o<=e.length;o++){const a=e[o];if(i!==null){a===i&&(i=null);continue}if(a==='"'||a==="'")i=a;else if(a==="(")r++;else if(a===")")r--;else if(a===";"&&r===0||o===e.length){const c=e.slice(s,o);c.trim()!==""&&n.push({text:c,at:t+s+(c.length-c.trimStart().length)}),s=o+1}}return n}const Gp={":root":"both",':root[data-theme="light"]':"light",':root[data-theme="dark"]':"dark"};function Q2(e){const t=e.trim().replace(/\s+/g," ").replace(/'/g,'"').replace(/\[data-theme=(light|dark)\]/,'[data-theme="$1"]');return Object.hasOwn(Gp,t)?Gp[t]:null}function eI(e){const t=X2(e),n=[],r=new Map,i=[],s=[];let o=0;for(;o<t.length;){if(/\s/.test(t[o])){o++;continue}const c=t.indexOf("{",o),l=t.indexOf(";",o),u=ka(t,o);if(c<0||l>=0&&l<c){const v=l<0?t.length:l+1,w=t.slice(o,v).trim().split(/\s+/)[0];n.push({line:u,message:w.startsWith("@")?`${w} is ignored: a theme holds :root blocks and @font-face only`:`'${t.slice(o,v).trim().slice(0,40)}' is ignored: it is not inside a rule`}),o=v;continue}let f=0,d=c;for(;d<t.length;d++)if(t[d]==="{")f++;else if(t[d]==="}"&&--f===0)break;const h=t.slice(o,c),y=t.slice(c+1,d),p=c+1;if(o=d+1,d>=t.length){n.push({line:u,message:"a rule is not closed with }; it is ignored"});break}if(y.includes("{")){n.push({line:u,message:`'${h.trim().slice(0,40)}' is ignored: a theme's rules hold declarations only, not nested rules`});continue}if(t.slice(c,d).includes("\\")||h.includes("\\")){n.push({line:u,message:"a rule with a backslash escape is ignored"});continue}if(h.trim()==="@font-face"){const v=tI(y,p,t,n);v!==null&&(i.length>=Wp?n.push({line:u,message:`more than ${Wp} @font-face rules; this one is ignored`}):i.push(v));continue}const g=Q2(h);if(g===null){n.push({line:u,message:`'${h.trim().slice(0,60)}' is ignored: a theme sets tokens on :root, :root[data-theme="light"] or :root[data-theme="dark"] only`});continue}s.push({scope:g,body:y,at:p})}const a=new Set(i.map(c=>c.family));for(const{scope:c,body:l,at:u}of s)for(const f of dw(l,u)){const d=ka(t,f.at),h=f.text.indexOf(":"),y=(h<0?f.text:f.text.slice(0,h)).trim();if(h<0){n.push({line:d,message:`'${y.slice(0,40)}' is not a declaration`});continue}const p=Vs.get(y);if(p===void 0){n.push({line:d,message:y.startsWith("--")?`${y} is not a theme token; REFERENCE.md lists them`:`${y} is ignored: a theme sets theme tokens (--name), not CSS properties`});continue}try{const g=Y2(p,f.text.slice(h+1),a,c==="both"),v=r.get(y)??{};v[c]={value:g,line:d},r.set(y,v)}catch(g){if(!(g instanceof W))throw g;n.push({line:d,message:`${y} ${g.message}; the built-in value stays`})}}return{values:r,faces:i,problems:n}}function tI(e,t,n,r){const i=ka(n,t),s=new Map;for(const f of dw(e,t)){const d=f.text.indexOf(":"),h=f.text.slice(0,d).trim().toLowerCase();if(d<0||!["font-family","src","font-weight","font-style","font-display"].includes(h)){r.push({line:ka(n,f.at),message:`@font-face: '${f.text.trim().slice(0,40)}' is ignored`});continue}s.set(h,f.text.slice(d+1).trim())}const o=f=>(r.push({line:i,message:`@font-face is ignored: ${f}`}),null);let a,c,l="400",u="normal";try{const f=Zt(Fr(s.get("font-family")??""));if(a=f.length===1&&f[0].t==="str"?f[0].v:f.map(g=>g.t==="word"?g.v:"\0").join(" "),!uw.test(a))return o("font-family is a name of letters, digits, spaces, - and _");if(lw.includes(a))return o(`font-family may not be the generic family ${a}`);const d=Fr(s.get("src")??"");if(d.length!==1)return o("src is one url(), a woff2 file in this repo");const[h,y]=d[0],p=h?.t==="fn"&&h.name==="url"&&h.args.length===1&&h.args[0].length===1?h.args[0][0]:void 0;if(p?.t!=="str")return o('src is url("<path>.woff2"), quoted, a file in this repo');if(y!==void 0){const g=y.t==="fn"&&y.name==="format"?y.args[0]?.[0]:void 0;if(g?.t!=="str"||g.v!=="woff2"||d[0].length>2)return o('src may add format("woff2") only')}if(c=p.v,/^[a-z][a-z0-9+.-]*:/i.test(c)||c.startsWith("/")||c.startsWith("//"))return o(`${c} is not a path in this repo; a theme loads nothing from another origin`);if(!/\.woff2$/i.test(c))return o(`${c} is not a .woff2 file`);if(s.has("font-weight")){const g=Zt(Fr(s.get("font-weight")));if(g.length<1||g.length>2||g.some(v=>v.t!=="num"||v.unit!==""||v.n<1||v.n>1e3))return o("font-weight is a number from 1 to 1000, or a range of two");l=g.map(Cn).join(" ")}if(s.has("font-style")){const g=Zt(Fr(s.get("font-style")));if(g.length!==1||g[0].t!=="word"||!["normal","italic"].includes(g[0].v))return o("font-style is normal or italic");u=g[0].v}}catch(f){if(!(f instanceof W))throw f;return o(f.message)}return{family:a,url:c,weight:l,style:u,line:i}}function nI(e){const t=B2(e),n={light:Vp(e,"light"),dark:Vp(e,"dark")},r=new Map,i=new Map;for(const[s,o]of t){if(Vs.get(s)?.kind!=="colour")continue;const c=Zt(Fr(o))[0];c.t==="fn"&&c.name==="light-dark"?(r.set(s,c.args[0][0]),i.set(s,c.args[1][0])):(r.set(s,c),i.set(s,c))}return{light:r,dark:i,text:t,modeText:n}}function xa(e,t){const n=e?.[t]?.value;if(n!==void 0)return n;const r=e?.both?.value;return r?.t==="fn"&&r.name==="light-dark"?r.args[t==="light"?0:1][0]:r}function $a(e,t,n){return{mode:n,lookup:r=>(e&&xa(e.values.get(r),n))??t[n].get(r)}}function rI(e,t){for(const n of["light","dark"])for(const[r,i]of e.values){if(Vs.get(r)?.kind!=="colour")continue;const s=xa(i,n);if(s!==void 0)try{ln(s,$a(e,t,n),new Set([r]))}catch(o){if(!(o instanceof W))throw o;const a=i[n]?.line??i.both?.line;e.problems.push({line:a,message:`${r} ${o.message}; the built-in value stays`}),e.values.delete(r)}}}function iI(e,t,n,r){const i=[`/* The studio theme from ${r.replace(/\*\//g,"* /")}, as the studio`,"   accepted it: only theme tokens and font faces, rewritten. */"];for(const{rule:c,index:l,digest:u}of t)i.push("@font-face {",`  font-family: ${JSON.stringify(sf(c.family))};`,`  src: url("theme-fonts/${l}.woff2?v=${u}") format("woff2");`,`  font-weight: ${c.weight};`,`  font-style: ${c.style};`,"  font-display: swap;","}");const s=[],o={light:[],dark:[]},a=[];for(const[c,l]of e.values){const u=Vs.get(c);if(u.kind==="colour"){const d=xa(l,"light")??n.light.get(c),h=xa(l,"dark")??n.dark.get(c),y=Cn(d),p=Cn(h);s.push(`  ${c}: ${y===p?y:`light-dark(${y}, ${p})`};`);continue}const f=d=>u.kind==="font"?`${Cn(d)}, ${n.text.get(c)}`:Cn(d);l.both!==void 0&&a.push(`  ${c}: ${f(l.both.value)};`);for(const d of["light","dark"]){const h=l[d];h!==void 0&&o[d].push(`  ${c}: ${f(h.value)};`)}}s.length>0&&i.push(":root {",...s,"}"),a.length>0&&i.push(`:root,
:root[data-theme="light"],
:root[data-theme="dark"] {`,...a,"}");for(const c of["light","dark"])o[c].length!==0&&i.push(`:root[data-theme="${c}"] {`,...o[c],"}",`@media (prefers-color-scheme: ${c}) {`,"  :root:not([data-theme]) {",...o[c].map(l=>`  ${l}`),"  }","}");return i.join(`
`)+`
`}function nl(e,t){const n=e.a+t.a*(1-e.a);if(n===0)return{r:0,g:0,b:0,a:0};const r=(i,s)=>(i*e.a+s*t.a*(1-e.a))/n;return{r:r(e.r,t.r),g:r(e.g,t.g),b:r(e.b,t.b),a:n}}function Yp(e){const t=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function sI(e,t){const n=Yp(e),r=Yp(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}const oI=["--panel","--panel-2","--canvas"],aI=["--text","--text-2","--muted","--faint"],cI=["--accent-ink","--highlight-ink","--success-ink","--warning-ink","--danger-ink","--person-ink","--loop-ink","--mode-interactive-ink","--mode-dispatch-ink","--mode-workflow-ink","--mode-behavior-ink","--default-tag-ink"],lI=["--accent","--highlight","--success","--warning","--danger","--person","--loop","--mode-interactive","--mode-dispatch","--mode-workflow","--mode-behavior","--control"],uI=["--tick","--tick-record","--tick-override","--tick-move","--tick-wait","--tick-refused"],dI=[...[...aI,...cI].flatMap(e=>oI.map(t=>({fg:e,bg:t,needs:4.5}))),...lI.flatMap(e=>["--panel","--canvas"].map(t=>({fg:e,bg:t,needs:3}))),{fg:"--person-text",bg:"--person-wash",needs:4.5},{fg:"--danger-text",bg:"--panel",needs:4.5},{fg:"--button-text",bg:"--button-fill",under:"--panel",needs:4.5},{fg:"--button-text",bg:"--button-fill-2",under:"--panel",needs:4.5},{fg:"--button-hover-text",bg:"--button-fill",under:"--panel",needs:4.5},{fg:"--button-on-text",bg:"--button-on-fill",under:"--button-fill",needs:4.5},{fg:"--button-border",bg:"--panel",needs:3},{fg:"--tab-text",bg:"--panel",needs:4.5},{fg:"--tab-on-text",bg:"--tab-on-fill",under:"--panel",needs:4.5},{fg:"--input-text",bg:"--input-fill",under:"--panel",needs:4.5},{fg:"--input-border",bg:"--panel",needs:3},...uI.flatMap(e=>["--dock-1","--dock-2"].map(t=>({fg:e,bg:t,under:"--canvas",needs:3})))];function fI(e,t,n=!0){const r=[];for(const i of["light","dark"]){const s=$a(e,t,i),o=$a(null,t,i),a=(l,u)=>ln(l.lookup(u),l,new Set([u])),c=(l,u)=>Math.abs(l.r-u.r)+Math.abs(l.g-u.g)+Math.abs(l.b-u.b)+Math.abs(l.a-u.a)<1e-6;for(const l of dI){const u=[l.fg,l.bg,...l.under?[l.under]:[]];if(n&&u.every(g=>c(a(s,g),a(o,g))))continue;const f=a(s,"--ground"),d=g=>nl(a(s,g),f),h=nl(a(s,l.bg),l.under?d(l.under):f),y=nl(a(s,l.fg),h),p=sI(y,h);if(p+1e-9<l.needs){const g=Math.floor(p*100)/100;r.push({mode:i,foreground:l.fg,background:l.bg,ratio:g,needs:l.needs,message:`${i}: ${l.fg} on ${l.bg} is ${g}:1; WCAG AA asks ${l.needs}:1 for ${l.needs===3?"lines and graphics":"text"}`})}}}return r}function hI(e,t){const n=e.values.get("--tab-indicator");for(const r of["light","dark"]){const i=n?.[r]??n?.both;if(i?.value.t!=="num"||i.value.n!==0)continue;const s=$a(e,t,r);if(!(ln(s.lookup("--tab-on-fill"),s,new Set(["--tab-on-fill"])).a>.05))return[{line:i.line,message:`${r}: --tab-indicator is 0 and --tab-on-fill is transparent, so the selected tab differs only by its colour (WCAG 1.4.1); give it an underline or a fill`}]}return[]}async function Xp(e){const t=await crypto.subtle.digest("SHA-256",e);return[...new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("").slice(0,16)}const pI=`/* No studio theme: the built-in look. */
`;function mI(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16)}function Ii(e,t){return{css:pI,fonts:[],report:{path:e,applied:!1,tokens:[],fonts:0,problems:t,warnings:[]},digest:`none-${mI(JSON.stringify({path:e,problems:t}))}`,sources:e===null?[]:[e]}}async function gI(e,t,n,r){if(n===void 0||n==="")return Ii(null,[]);let i;try{const h=await cu(e,t,n,U2,"a theme is tokens and font faces only");if(h===null)return Ii(n,[{message:`there is no theme file at ${n}; the built-in look shows`}]);i=await e.readTextFile(h)}catch(h){const y=h instanceof rt?h.message:`${n} could not be read: ${h instanceof Error?h.message:h}`;return Ii(n,[{message:`${y}; the built-in look shows`}])}if(i.includes("\0"))return Ii(n,[{message:`${n} is not a text file; the built-in look shows`}]);let s;try{s=nI(r)}catch(h){return Ii(n,[{message:`the studio could not read its own built-in values (${h instanceof Error?h.message:h}); the built-in look shows`}])}const o=eI(i);rI(o,s);const a=[],c=[],l=[n];for(const h of o.faces){const y=ow(rf(j2(n),h.url));!y.startsWith("..")&&!nf(y)&&l.push(y);try{const p=await cu(e,t,y,K2,"use a subset");if(p===null)throw new rt(404,`there is no font file at ${y}`);const g=await e.readFile(p);if(new TextDecoder().decode(g.slice(0,4))!=="wOF2")throw new rt(415,`${y} is not a woff2 font`);c.push({rule:h,index:a.length,digest:await Xp(g)}),a.push({family:h.family,weight:h.weight,style:h.style,bytes:g})}catch(p){o.problems.push({line:h.line,message:`@font-face '${h.family}': ${p instanceof Error?p.message:p}; the role's built-in face shows`})}}const u=iI(o,c,s,n),f=[...o.problems,...hI(o,s)].sort((h,y)=>(h.line??0)-(y.line??0)),d={path:n,applied:o.values.size>0||a.length>0,tokens:[...o.values.keys()].sort(),fonts:a.length,problems:f,warnings:fI(o,s)};return{css:u,fonts:a,report:d,digest:await Xp(new TextEncoder().encode(u+JSON.stringify(d))),sources:l}}let vo=null;function yI(e){return e.replace(/@font-face\s*\{[^}]*\}\s*/g,"")}let rl=[];function vI(e){if(!(typeof document>"u")){vo===null&&(vo=new CSSStyleSheet,document.adoptedStyleSheets=[...document.adoptedStyleSheets,vo]),vo.replaceSync(yI(e.css));for(const t of rl)document.fonts.delete(t);rl=[];for(const t of e.fonts)try{const n=new FontFace(sf(t.family),t.bytes,{weight:t.weight,style:t.style,display:"swap"});document.fonts.add(n),rl.push(n),n.load().catch(()=>{})}catch{}}}function lu(e){switch(e.type){case"artifact-exists":case"artifact-fresh":case"findings-clear":case"findings-open":return e.config.artifact;case"human-approval":return e.config.id;case"evidence-recorded":return e.config.name;case"cooldown":return e.config.afterEvidence??e.config.afterArtifact??null;case"max-cycles":return e.config.stage;case"cel":return e.config.expr}}function lc(e,t){const n=e[t],r=lu(n),i=e.slice(0,t).filter(s=>s.type===n.type&&lu(s)===r).length;return{type:n.type,key:r,nth:i}}function wI(e,t){let n=0;for(let r=0;r<e.length;r++)if(!(e[r].type!==t.type||lu(e[r])!==t.key)){if(n===t.nth)return r;n++}return-1}function bI(e,t){if(t===null)return{path:"globalTransitions",list:e.globalTransitions??[]};const n=e.stages.findIndex(r=>r.id===t);return n<0?null:{path:`stages.${n}.transitions`,list:e.stages[n].transitions??[]}}function Sa(e,t,n=[]){switch(t.kind){case"stage":{const r=e.stages.findIndex(i=>i.id===t.stage);return r<0?null:`stages.${r}`}case"any":return(e.globalTransitions??[]).length>0?"globalTransitions":null;case"exit":case"gate":{const r=bI(e,t.stage),i=r?.list.findIndex(a=>a.name===t.exit)??-1;if(r===null||i<0)return null;const s=`${r.path}.${i}`;if(t.kind==="exit")return s;const o=wI(r.list[i].gates??[],t.gate);return o<0?null:`${s}.gates.${o}`}case"finding":return of(n,t)?.path??null}}function of(e,t){const n=i=>i.code===t.code&&(i.stage??null)===t.stage,r=e.filter(i=>n(i)&&i.message===t.message);return r.find(i=>i.path===t.path)??r[0]??e.find(i=>n(i)&&i.path===t.path)}function uc(e){return{kind:"finding",code:e.code,stage:e.stage??null,message:e.message,path:e.path}}function fw(e,t){const[n,r,i,s,o,a]=Ss(t);let c,l;if(n==="stages"&&typeof r=="number"){const p=e.stages[r];if(p===void 0)return null;if(c=p.id,i!=="transitions"||typeof s!="number")return{kind:"stage",stage:c};l=s}else if(n==="globalTransitions"){if(c=null,typeof r!="number")return{kind:"any"};l=r}else return null;const f=(c===null?e.globalTransitions??[]:e.stages.find(p=>p.id===c)?.transitions??[])[l];if(f===void 0)return c===null?{kind:"any"}:{kind:"stage",stage:c};const[d,h]=c===null?[i,s]:[o,a],y=f.gates??[];return d==="gates"&&typeof h=="number"&&h<y.length?{kind:"gate",stage:c,exit:f.name,gate:lc(y,h)}:{kind:"exit",stage:c,exit:f.name}}function uu(e,t,n){if(n===null)return null;if(n.kind==="finding"){const r=of(t,n);return r===void 0?null:uc(r)}return Sa(e,n,t)!==null?n:n.kind==="gate"?uu(e,t,{kind:"exit",stage:n.stage,exit:n.exit}):n.kind==="exit"?uu(e,t,n.stage===null?{kind:"any"}:{kind:"stage",stage:n.stage}):null}function xe(e){return e===null?"":JSON.stringify(e)}const kI={ArrowUp:"ArrowLeft",ArrowDown:"ArrowRight",ArrowLeft:"ArrowUp",ArrowRight:"ArrowDown"};function xI(e,t){const n=[];for(const r of t.tiles.values()){const i=r.kind==="any"?null:r.id,s=i===null?e.globalTransitions??[]:e.stages.find(o=>o.id===i)?.transitions??[];n.push({target:r.id===Tt?{kind:"any"}:{kind:"stage",stage:r.id},lane:r.lane,col:r.col,exits:s.map(o=>({target:{kind:"exit",stage:i,exit:o.name},to:{kind:"stage",stage:o.to},gates:(o.gates??[]).map((a,c,l)=>({kind:"gate",stage:i,exit:o.name,gate:lc(l,c)}))}))})}return n.sort((r,i)=>r.lane-i.lane||r.col-i.col),{tiles:n,down:t.orientation==="down"}}function $I(e){return e.tiles.flatMap(t=>[t.target,...t.exits.flatMap(n=>[n.target,...n.gates])])}function SI(e,t){const n=xe(t);for(let r=0;r<e.tiles.length;r++){const i=e.tiles[r];if(xe(i.target)===n)return{ti:r,ei:-1,gi:-1};for(let s=0;s<i.exits.length;s++){const o=i.exits[s];if(xe(o.target)===n)return{ti:r,ei:s,gi:-1};const a=o.gates.findIndex(c=>xe(c)===n);if(a>=0)return{ti:r,ei:s,gi:a}}}return null}function TI(e,t,n){let r;for(const i of e.tiles)i.lane===t&&(r===void 0||Math.abs(i.col-n)<Math.abs(r.col-n))&&(r=i);return r}function _I(e,t,n){const r=e.tiles[0]?.target??null,i=t===null?null:SI(e,t);if(i===null)return["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End"].includes(n)?r:null;const s=e.tiles[i.ti];if(i.ei<0){const a=e.down?kI[n]??n:n;switch(a){case"ArrowLeft":case"ArrowRight":{const c=s.col+(a==="ArrowRight"?1:-1);return e.tiles.find(l=>l.lane===s.lane&&l.col===c)?.target??null}case"ArrowUp":case"ArrowDown":{const c=[...new Set(e.tiles.map(u=>u.lane))],l=c.indexOf(s.lane)+(a==="ArrowDown"?1:-1);return l<0||l>=c.length?null:TI(e,c[l],s.col)?.target??null}case"Home":return r;case"End":return e.tiles.at(-1)?.target??null;case"Enter":return s.exits[0]?.target??null}return null}const o=s.exits[i.ei];if(i.gi<0){switch(n){case"ArrowUp":return s.exits[i.ei-1]?.target??null;case"ArrowDown":return s.exits[i.ei+1]?.target??null;case"Home":return s.exits[0].target;case"End":return s.exits.at(-1).target;case"Enter":return o.to;case"ArrowRight":return o.gates[0]??null;case"Escape":case"ArrowLeft":return s.target}return null}switch(n){case"ArrowUp":return o.gates[i.gi-1]??null;case"ArrowDown":return o.gates[i.gi+1]??null;case"Home":return o.gates[0];case"End":return o.gates.at(-1);case"Enter":return o.to;case"Escape":case"ArrowLeft":return o.target}return null}const af=["design","simulate","board"];let Br="";function NI(e){Br=e}function hw(e){return`${Br}${e}`}function EI(e){try{return decodeURIComponent(e)}catch{return null}}function pw(e){e===Br?e="/":Br!==""&&e.startsWith(`${Br}/`)&&(e=e.slice(Br.length));const n=e.split("/").filter(o=>o!=="").map(EI);if(n.some(o=>o===null||o===""))return null;const[r,i,s]=n;return n.length===0?{view:"design",factory:null}:r==="f"&&n.length===4&&s==="ticket"?{view:"ticket",factory:i,id:n[3]}:r==="f"&&n.length===3?af.includes(s)?{view:s,factory:i}:null:r==="w"&&n.length===2?{view:"work-item",key:i}:null}function en(e){return hw(mw(e))}function mw(e){return e.view==="work-item"?`/w/${encodeURIComponent(e.key)}`:e.view==="ticket"?`/f/${encodeURIComponent(e.factory)}/ticket/${encodeURIComponent(e.id)}`:e.factory===null?"/":`/f/${encodeURIComponent(e.factory)}/${e.view}`}function AI(e,t){return en(e)===en(t)}const du={design:"Design",simulate:"Simulate",board:"Board"};function OI(e,t){return e.view==="work-item"||e.view==="ticket"?t==="board"?"true":void 0:e.view===t?"page":void 0}function II(e,t){return t===null?e==="design"?hw("/"):null:en({view:e,factory:t})}function CI(e,t){const n="Stagecraft Studio";if(e.view==="work-item")return[e.key,"Board",t,n].filter(i=>i!==null).join(" · ");if(e.view==="ticket")return[e.id,"Board",e.factory,n].join(" · ");const r=e.factory??t;return[du[e.view],r,n].filter(i=>i!==null).join(" · ")}function fu(e,t){switch(t.kind){case"stage":return`stage ${t.stage}`;case"any":return"global exits, from any stage";case"exit":case"gate":{const r=(t.stage===null?e.globalTransitions??[]:e.stages.find(o=>o.id===t.stage)?.transitions??[]).find(o=>o.name===t.exit)?.to??"?",i=t.stage===null?`global exit ${t.exit}: any stage → ${r}`:`exit ${t.exit}: ${t.stage} → ${r}`;if(t.kind==="exit")return i;const s=t.gate.key===null||t.gate.type==="cel"?"":` '${t.gate.key}'`;return`${t.gate.type} gate${s} on ${i}`}case"finding":return`${t.code} finding`}}function hu(e){return e===""||e==="(root)"?ba:`${ba}.${e}`}function MI(e,t,n,r=[]){if(n.kind==="finding"){const s=fw(t,n.path),o=s===null?"":` (${fu(t,s)})`,a=n.message.replace(/\s+/g," ").trim();return`${e} ${hu(n.path)}${o} ${n.code}: ${a}`}const i=Sa(t,n,r);return`${e} ${i===null?"(gone)":hu(i)} (${fu(t,n)})`}function gw(e,t,n){const r=e.title===e.key?"":` ('${e.title}')`,i=`work item ${e.key}${r} of factory ${e.factory}, at stage ${e.stage} cycle ${e.cycle}: swamp behavior run @swamp/stagecraft/work-item status ${e.key}`;return t===void 0||n===void 0?i:`${i} · on its pinned definition: ${fu(t,n)}`}const Zs=z({principal:$().min(1).nullable(),source:Ve(["platform","none"]),asserted:$().min(1).optional()});function PI(e){return e.trim().toLowerCase()}const jI=64,RI=/[`"\p{Cc}\p{Cf}\p{Zl}\p{Zp}\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000\u115F\u1160\u3164\uFFA0]/u,zI="a person named by the caller";function DI(e){const t=e.asserted===void 0?"":PI(e.asserted);return t===""?null:t.length<=jI&&!RI.test(t)?{shown:!0,name:t}:{shown:!1}}function cf(e,t,n=r=>r){const r=DI(e);if(r===null)return e.principal??t;const i=r.shown?n(r.name):zI;return e.principal===null?i:`${i} (via ${e.principal})`}const Qp=Ve(["artifact","evidence"]),LI=z({transition:$().min(1),to:$().min(1),manual:Xt(),gateIds:ce($().min(1)),readyAt:$().min(1).optional()}),FI=z({count:J().int().nonnegative(),limit:J().int().positive(),granted:J().int().nonnegative(),interruptions:z({count:J().int().nonnegative(),limit:J().int().positive()}).optional()}),yw=["succeeded","failed","interrupted"],lt={at:$().min(1),era:$().min(1),stage:$().min(1),cycle:J().int().positive(),actor:Zs},em=z({tracker:$v,refs:ye($(),$())}),BI=sd("type",[z({...lt,type:be("started"),factory:$(),definition:z({digest:$(),version:J().int().positive().optional()})}),z({...lt,type:be("dispatched"),dispatchId:J().int().positive()}),z({...lt,type:be("usage"),dispatchId:J().int().positive(),subagents:ce(J().int().positive()).optional()}),z({...lt,type:be("outcome"),dispatchId:J().int().positive(),outcome:Ve(yw),supersededBy:J().int().positive().optional()}),z({...lt,type:be("checkpoint"),dispatchId:J().int().positive(),version:J().int().positive()}),z({...lt,type:be("recorded"),kind:Qp,name:$().min(1),version:J().int().positive(),digest:$().min(1)}),z({...lt,type:be("rejected"),kind:Qp,name:$().min(1),errors:ce($()).min(1)}),z({...lt,type:be("approval"),approvalId:J().int().positive(),gateId:$().min(1),decision:Ve(["approve","decline"])}),z({...lt,type:be("advanced"),transition:$().min(1),to:$().min(1),toCycle:J().int().positive()}),z({...lt,type:be("override"),overrideId:J().int().positive(),kind:Ve(["cycle","dispatch"]),for:$().min(1)}),z({...lt,type:be("awaiting"),exits:ce(LI),dispatchOverride:FI.optional()}),z({...lt,type:be("reset"),previousEra:$().min(1),repinned:z({digest:$().min(1),version:J().int().positive().optional()}).optional()}),z({...lt,type:be("retargeted"),from:ye($(),$()),to:ye($(),$()),reason:$().min(1)}),z({...lt,type:be("rebound"),from:em,to:em,reason:$().min(1)})]),Ts=2,UI={from:1,description:"work mode method becomes behavior on each dispatch",upgrade(e){return{...e,schemaVersion:2,...Array.isArray(e.dispatches)?{dispatches:e.dispatches.map(t=>cn(t)?Qv(t):t)}:{}}}},il=ew({current:Ts,steps:[UI]}),tm=z({version:J().int().positive(),digest:$().min(1),stage:$().min(1),cycle:J().int().positive(),at:$().min(1),subject:z({name:$().min(1),version:J().int().positive(),digest:$().min(1)}).optional()}),nm=z({errors:ce($()).min(1),rejected:mt(),stage:$().min(1),cycle:J().int().positive(),at:$().min(1)}),vw={totalTokens:J().int().nonnegative().optional(),inputTokens:J().int().nonnegative().optional(),outputTokens:J().int().nonnegative().optional(),toolUses:J().int().nonnegative().optional(),durationMs:J().int().nonnegative().optional(),model:$().min(1).optional(),attested:be(!0)};function ww(e){return e.inputTokens===void 0==(e.outputTokens===void 0)&&(e.totalTokens!==void 0||e.inputTokens!==void 0)}const bw="usage needs totalTokens, or inputTokens and outputTokens together (or all three)",KI=z(vw).refine(ww,{message:bw}),VI=z({subagent:J().int().positive(),...vw}).refine(ww,{message:bw}),ZI=z({value:Ve(yw),at:$().min(1),actor:Zs,reason:$().min(1).optional(),supersededBy:J().int().positive().optional()}),qI=z({version:J().int().positive(),digest:$().min(1),at:$().min(1)}),WI=z({id:J().int().positive(),era:$().min(1),stage:$().min(1),cycle:J().int().positive(),at:$().min(1),actor:Zs,mode:Ve(Mv).optional(),inputs:ye($(),mt()),prompt:$().optional(),command:$().optional(),workflow:$().min(1).optional(),behavior:z({behaviorIdOrName:$().min(1),methodName:$().min(1)}).optional(),subagentPrompts:ce(z({skill:$().min(1).optional(),resultPaths:ye($(),$()),prompt:$()})).optional(),usage:KI.optional(),subagentUsage:ce(VI).optional(),driverId:$().min(1).optional(),supersedes:J().int().positive().optional(),outcome:ZI.optional(),checkpoint:qI.optional()}),rm=z({version:J().int().positive(),digest:$().min(1)}),JI=z({id:J().int().positive(),gateId:$().min(1),decision:Ve(["approve","decline"]),note:$().optional(),era:$().min(1),stage:$().min(1),cycle:J().int().positive(),at:$().min(1),actor:Zs,products:z({artifacts:ye($(),rm),evidence:ye($(),rm)})}),HI=z({id:J().int().positive(),kind:Ve(["cycle","dispatch"]),stage:$().min(1),cycle:J().int().positive().optional(),note:$().optional(),era:$().min(1),at:$().min(1),actor:Zs}),GI=z({schemaVersion:be(Ts),key:$().min(1),title:$().min(1).optional(),externalRefs:ye($(),$()),tracker:$v,factory:$().min(1),definition:z({digest:$().min(1),version:J().int().positive().optional()}),era:$().min(1),status:Ve(["active","terminal"]),stage:$().min(1),entries:ye($(),J().int().positive()),products:z({artifacts:ye($(),tm),evidence:ye($(),tm)}),validations:z({artifacts:ye($(),nm),evidence:ye($(),nm)}),dispatches:ce(WI),approvals:ce(JI),overrides:ce(HI).default([]),journal:ce(BI)});function dc(e){const t=e!==null&&typeof e=="object"?e.schemaVersion:void 0;if(typeof t!="number"||!Number.isInteger(t)||t<wa(il)||t>Ts)return{ok:!1,errors:[`run record schemaVersion ${JSON.stringify(t)} is not one this runtime reads (${wa(il)} to ${Ts})`]};const{definition:n}=Yd(e,il),r=GI.safeParse(n);return r.success?{ok:!0,value:r.data}:{ok:!1,errors:Jd(r.error)}}function we(e){return e.entries[e.stage]??1}async function lf(e,t){const n=async(r,i)=>{const s={};for(const[o,a]of Object.entries(i)){const c=await t.readPayload(r,o,a.version);if(c===null)throw new Error(`${r} '${o}' version ${a.version} is missing from storage; its retention may have pruned a version the run still references`);if(await wn(c)!==a.digest)throw new Error(`${r} '${o}' version ${a.version} does not match the digest the run recorded; it was changed outside the runtime`);s[o]={payload:dn(c),version:a.version,stage:a.stage,cycle:a.cycle}}return s};return{item:{key:e.key,externalRefs:{...e.externalRefs}},stage:{id:e.stage,cycle:we(e)},artifacts:await n("artifact",e.products.artifacts),evidence:await n("evidence",e.products.evidence),validations:{artifacts:dn(e.validations.artifacts),evidence:dn(e.validations.evidence)}}}function kw(e,t){return dn(JE(e,t))}function YI(e){return e.subagentPrompts?.length??0}function XI(e){return e.totalTokens??(e.inputTokens??0)+(e.outputTokens??0)}function QI(e){if(e.usage!==void 0)return{usage:e.usage,coverage:"complete",closed:!1,reported:0,expected:0,records:[e.usage]};const t=e.subagentUsage??[];if(t.length===0)return;const n=t.map(({subagent:d,...h})=>h),r=n.every(d=>d.inputTokens!==void 0&&d.outputTokens!==void 0),i=n.filter(d=>d.toolUses!==void 0),s=n.flatMap(d=>d.durationMs!==void 0?[d.durationMs]:[]),o=new Set(n.map(d=>d.model)),a=o.size===1?[...o][0]:void 0,c={totalTokens:n.reduce((d,h)=>d+XI(h),0),...r?{inputTokens:n.reduce((d,h)=>d+(h.inputTokens??0),0),outputTokens:n.reduce((d,h)=>d+(h.outputTokens??0),0)}:{},...i.length>0?{toolUses:i.reduce((d,h)=>d+(h.toolUses??0),0)}:{},...s.length>0?{durationMs:Math.max(...s)}:{},...a!==void 0?{model:a}:{},attested:!0},l=YI(e),u=new Set(t.map(d=>d.subagent)).size,f=u>=l?"complete":"partial";return{usage:c,coverage:f,closed:f==="partial"&&e.outcome!==void 0,reported:u,expected:l,records:n}}const xw={now:()=>new Date().toISOString(),newEra:()=>crypto.randomUUID()};function bt(e){return{ok:!1,reason:e}}function $r(e,t,n,r){return{...r,at:n.now(),era:e.era,stage:e.stage,cycle:we(e),actor:t}}function fc(e){return e.status==="active"?null:`the work item finished at stage '${e.stage}'`}function wo(e){return{stage:e.stage,cycle:we(e),era:e.era}}function hc(e,t){const n=we(e);return t.stage===e.stage&&t.cycle===n&&t.era===e.era?null:`stale: the work item is at stage '${e.stage}' cycle ${n} (era ${e.era}), not stage '${t.stage}' cycle ${t.cycle} (era ${t.era}); read its status and try again`}function pc(e,t){const n=De(e,t.stage);if(n===void 0)throw new Error(`run is at stage '${t.stage}', which its definition does not declare`);return n}function eC(e,t,n,r){const i=e.stages.find(o=>o.initial===!0);if(i===void 0)throw new Error("definition has no initial stage");const s={schemaVersion:Ts,key:t.key,...t.title!==void 0?{title:t.title}:{},externalRefs:t.externalRefs??{},tracker:{...t.tracker},factory:t.factory,definition:{digest:t.definitionDigest,...t.definitionVersion!==void 0?{version:t.definitionVersion}:{}},era:r.newEra(),status:"active",stage:i.id,entries:{[i.id]:1},products:{artifacts:{},evidence:{}},validations:{artifacts:{},evidence:{}},dispatches:[],approvals:[],overrides:[],journal:[]};return s.journal.push($r(s,n,r,{type:"started",factory:s.factory,definition:{...s.definition}})),s}const $w={artifact:"artifacts",evidence:"evidence"};function tC(e,t,n,r,i){const s=fc(e);if(s!==null)return{declared:!1,reason:s};const o=pc(t,e);if(n==="artifact"){const c=(o.artifacts??[]).find(l=>l.name===r);return c===void 0?{declared:!1,reason:`stage '${o.id}' does not declare artifact '${r}'`}:{declared:!0,errors:RA(c,i)}}const a=(o.evidence??[]).find(c=>c.name===r);return a?.schema!==void 0?{declared:!0,errors:bs(a.schema,i)}:o.work?.resultEvidence===r?{declared:!0,errors:bs(ma,i)}:a!==void 0?{declared:!1,reason:`evidence '${r}' on stage '${o.id}' has no payload schema`}:{declared:!1,reason:`stage '${o.id}' does not declare evidence '${r}'`}}function nC(e,t,n,r,i,s,o){const a=$w[t];return{...e,validations:{...e.validations,[a]:{...e.validations[a],[n]:{errors:i,rejected:dn(r),stage:e.stage,cycle:we(e),at:o.now()}}},journal:[...e.journal,$r(e,s,o,{type:"rejected",kind:t,name:n,errors:i})]}}function rC(e,t,n,r,i,s){const o=$w[t],a={...e.validations[o]};return delete a[n],{...e,products:{...e.products,[o]:{...e.products[o],[n]:{version:r.version,digest:r.digest,stage:e.stage,cycle:we(e),at:s.now(),...r.subject!==void 0?{subject:r.subject}:{}}}},validations:{...e.validations,[o]:a},journal:[...e.journal,$r(e,i,s,{type:"recorded",kind:t,name:n,version:r.version,digest:r.digest})]}}function iC(e){return e.dispatches.length+1}function sC(e,t,n,r,i,s,o){const a=[...e.dispatches],c=a[t].id;return a[t]={...a[t],outcome:{value:n,at:o.now(),actor:s}},{...e,dispatches:a,journal:[...e.journal,$r(e,s,o,{type:"outcome",dispatchId:c,outcome:n})]}}function oC(e){const t=we(e);for(let n=e.dispatches.length-1;n>=0;n--){const r=e.dispatches[n];if(!(r.era!==e.era||r.stage!==e.stage||r.cycle!==t)&&r.checkpoint!==void 0)return{dispatchId:r.id,checkpoint:r.checkpoint}}}function pu(e){const t=(e.artifacts??[]).map(r=>({kind:"artifact",name:r.name}));for(const r of e.evidence??[])r.recordedBy!=="person"&&t.push({kind:"evidence",name:r.name});const n=e.work?.resultEvidence;return n!==void 0&&!(e.evidence??[]).some(r=>r.name===n)&&t.push({kind:"evidence",name:n}),t}function aC(e){switch(e.type){case"artifact-exists":case"artifact-fresh":case"findings-clear":case"findings-open":return{kind:"artifact",name:e.config.artifact};case"evidence-recorded":return{kind:"evidence",name:e.config.name};default:return}}function cC(e){const t=new Set(pu(e).map(n=>`${n.kind}:${n.name}`));return(e.transitions??[]).flatMap(n=>{const r=new Set,i=(n.gates??[]).flatMap(s=>{const o=aC(s);if(o===void 0)return[];const a=`${o.kind}:${o.name}`;return!t.has(a)||r.has(a)?[]:(r.add(a),[o])});return i.length>0?[{exit:n.name,products:i}]:[]})}function lC(e,t,n,r,i){const s=De(t,e.stage);if(s===void 0||e.status!=="active")return e;const o=Sw(e),a=o.length===1?o[0]:void 0;if(a===void 0)return e;const c=e.journal.findIndex(g=>g.type==="dispatched"&&g.dispatchId===a.id);if(c===-1)return e;const l=new Set(e.journal.slice(c+1).flatMap(g=>g.type==="recorded"&&g.era===e.era&&g.stage===e.stage&&g.cycle===a.cycle?[`${g.kind}:${g.name}`]:[])),u=g=>g.length>0&&g.every(v=>l.has(`${v.kind}:${v.name}`)),f=cC(s).map(({products:g})=>g.map(v=>`${v.kind}:${v.name}`)),d=f.filter(g=>!f.some(v=>v.length>g.length&&g.every(w=>v.includes(w))));if(!(d.length>0?d.some(g=>g.every(v=>l.has(v))):u(pu(s))))return e;const y=new Set((a.subagentPrompts??[]).flatMap(g=>Object.keys(g.resultPaths)));if(y.size>0&&!pu(s).every(g=>!y.has(g.name)||l.has(`${g.kind}:${g.name}`)))return e;const p=e.dispatches.findIndex(g=>g.id===a.id);return sC(e,p,"succeeded",void 0,void 0,r,i)}function Sw(e,t){if(e.status!=="active")return[];const n=we(e);return e.dispatches.filter(r=>r.era===e.era&&r.stage===e.stage&&r.cycle===n&&r.outcome===void 0&&t===void 0)}function uC(e,t){const n=new Set;for(const r of $i(e,t))for(const i of r.gates??[])i.type==="human-approval"&&n.add(i.config.id);return n}function dC(e,t,n,r,i,s){const o=fc(e);if(o!==null)return bt(o);const a=hc(e,n);if(a!==null)return bt(a);const c=uC(t,pc(t,e));if(!c.has(r.gateId))return bt(`no human-approval gate '${r.gateId}' on the ways out of stage '${e.stage}'`+(c.size>0?` (there is: ${[...c].join(", ")})`:""));const l=d=>Object.fromEntries(Object.entries(d).map(([h,y])=>[h,{version:y.version,digest:y.digest}])),u=e.approvals.length+1,f={id:u,gateId:r.gateId,decision:r.decision,...r.note!==void 0?{note:r.note}:{},era:e.era,stage:e.stage,cycle:we(e),at:s.now(),actor:i,products:{artifacts:l(e.products.artifacts),evidence:l(e.products.evidence)}};return{ok:!0,value:u,run:{...e,approvals:[...e.approvals,f],journal:[...e.journal,$r(e,i,s,{type:"approval",approvalId:u,gateId:r.gateId,decision:r.decision})]}}}function fC(e,t,n){const r=De(t,n);if(r===void 0)throw new Error(`no stage '${n}'`);const i=e.entries[n]??0,s=nu(r),o=e.overrides.filter(a=>a.era===e.era&&a.kind==="cycle"&&a.stage===n).length;return{count:i,limit:s,granted:o,allowed:i+1<=s+o}}function qs(e,t,n){return(t.globalTransitions??[]).includes(n)?null:fC(e,t,n.to)}function Tw(e,t){return`stage '${e}' has been entered ${t.count} time(s) in this era, its limit is ${t.limit}`+(t.granted>0?` plus ${t.granted} granted`:"")+`; a person must grant a cycle override for '${e}' to enter it again`}function uf(e,t){const n=we(e),r=e.dispatches.filter(u=>u.era===e.era&&u.stage===e.stage&&u.cycle===n),i=r.filter(u=>u.outcome?.value==="interrupted").length,s=r.length-i,o=pc(t,e),a=MO(o),c=PO(o),l=e.overrides.filter(u=>u.era===e.era&&u.kind==="dispatch"&&u.stage===e.stage&&u.cycle===n).length;return{count:s,limit:a,granted:l,allowed:s+1<=a+l&&i<=c+l,interruptions:{count:i,limit:c}}}function df(e){const t=we(e);for(let n=e.journal.length-1;n>=0;n--){const r=e.journal[n];if(!(r.era!==e.era||r.stage!==e.stage||r.cycle!==t)&&r.type==="awaiting")return r}}function _w(e,t){const n=df(e)?.dispatchOverride;if(!(n===void 0||t.allowed||n.granted!==t.granted))return n}function hC(e,t,n,r,i,s){const o=fc(e);if(o!==null)return bt(o);const a=hc(e,n);if(a!==null)return bt(a);const c=r.kind==="cycle"?r.stage:e.stage;if(De(t,c)===void 0)return bt(`no stage '${c}' to grant a ${r.kind} override for`);const l=e.overrides.length+1,u={id:l,kind:r.kind,stage:c,...r.kind==="dispatch"?{cycle:we(e)}:{},...r.note!==void 0?{note:r.note}:{},era:e.era,at:s.now(),actor:i};return{ok:!0,value:l,run:{...e,overrides:[...e.overrides,u],journal:[...e.journal,$r(e,i,s,{type:"override",overrideId:l,kind:r.kind,for:c})]}}}async function pC(e,t,n,r,i,s,o){const a=fc(e);if(a!==null)return bt(a);const c=hc(e,n);if(c!==null)return bt(c);const l=$i(t,pc(t,e)),u=l.find(v=>v.name===r.transition);if(u===void 0)return bt(`stage '${e.stage}' has no transition '${r.transition}' (there is: ${l.map(v=>v.name).join(", ")||"none"})`);if(u.manual===!0&&r.manualConfirmed!==!0)return bt(`transition '${u.name}' is manual: a person must confirm it`);const f=qs(e,t,u);if(f!==null&&!f.allowed)return bt(Tw(u.to,f));const d=await i(e,u);if(!d.pass)return bt(`transition '${u.name}' is not ready: ${d.failures.join("; ")}`);const h=u.to,y=De(t,h);if(y===void 0)throw new Error(`no stage '${h}'`);const p=(e.entries[h]??0)+1,g=$r(e,s,o,{type:"advanced",transition:u.name,to:h,toCycle:p});return{ok:!0,value:h,run:{...e,stage:h,status:y.terminal===!0?"terminal":"active",entries:{...e.entries,[h]:p},journal:[...e.journal,g]}}}async function mc(e,t,n,r,i){const s=n.gates??[];if(s.length===0)return[];const o=await lf(e,r).catch(c=>c instanceof Error?c:new Error(String(c))),a={run:e,definition:t,context:o,now:new Date(i.now())};return s.map(c=>vC(c,a))}function mC(e,t,n){return async(r,i)=>{const s=await mc(r,e,i,t,n),o=Nw(s);return{pass:o.length===0,failures:o}}}function Nw(e){return[...new Set(e.flatMap(t=>t.pass?[]:[gC(t)]))]}function gC(e){return`${e.type}: ${e.reason}`}function yC(e){return e.cycleLimit!==null&&!e.cycleLimit.allowed?`cycle limit: ${Tw(e.to,e.cycleLimit)}`:void 0}async function Ew(e,t,n,r){if(e.status!=="active")return[];const i=De(t,e.stage);if(i===void 0)throw new Error(`no stage '${e.stage}'`);const s=[];for(const o of $i(t,i)){const a=await mc(e,t,o,n,r),c=qs(e,t,o),l=Nw(a),u=yC({to:o.to,cycleLimit:c});u!==void 0&&l.push(u),s.push({name:o.name,to:o.to,manual:o.manual===!0,global:(t.globalTransitions??[]).some(f=>f.name===o.name),gates:a,cycleLimit:c,ready:l.length===0,failures:l})}return s}function vC(e,t){const n=f=>({type:e.type,pass:!1,reason:f}),r=(f,d,h)=>({...n(h),needs:{kind:f,name:d}}),i={type:e.type,pass:!0},{run:s,definition:o,context:a,now:c}=t,l=we(s),u=()=>a instanceof Error?n(`run data could not be read: ${a.message}`):a;switch(e.type){case"artifact-exists":{const f=e.config.artifact;return s.products.artifacts[f]!==void 0?i:r("artifact",f,`artifact '${f}' has not been recorded`)}case"artifact-fresh":{const f=e.config.artifact,d=s.products.artifacts[f];if(d===void 0)return r("artifact",f,`artifact '${f}' has not been recorded`);const h=o.stages.flatMap(g=>g.artifacts??[]).find(g=>g.name===f)?.reviews;if(h===void 0)return n(`artifact '${f}' declares no reviews: subject`);const y=s.products.artifacts[h];if(y===void 0)return n(`'${f}' reviews '${h}', which has not been recorded`);const p=[];return(d.subject?.name!==h||d.subject.version!==y.version||d.subject.digest!==y.digest)&&p.push(`'${f}' reviews '${h}' version ${d.subject?.version??"(none)"}, but the current version is ${y.version}; record '${f}' again against it`),e.config.recordedThisCycle===!0&&(d.stage!==s.stage||d.cycle!==l)&&p.push(`'${f}' was recorded in stage '${d.stage}' cycle ${d.cycle}, not in this entry into '${s.stage}' (cycle ${l})`),p.length===0?i:n(p.join("; "))}case"findings-clear":{const f=u();if("pass"in f)return f;const d=e.config.artifact,h=f.artifacts[d];if(h===void 0)return r("artifact",d,`findings artifact '${d}' has not been recorded`);const y=sm(h.payload),p=new Set(e.config.blocking),g=y.filter(v=>v.resolved!==!0&&p.has(v.severity));return g.length===0?i:n(`${g.length} unresolved blocking finding(s) in '${d}': ${g.map(v=>`${v.id} (${v.severity})`).join(", ")}; resolve them (record '${d}' again with resolved: true) or rework`)}case"findings-open":{const f=u();if("pass"in f)return f;const d=e.config.artifact,h=f.artifacts[d];if(h===void 0)return r("artifact",d,`findings artifact '${d}' has not been recorded`);const y=new Set(e.config.blocking);return sm(h.payload).some(g=>g.resolved!==!0&&y.has(g.severity))?i:n(`'${d}' has no unresolved finding at a blocking severity (${e.config.blocking.join(", ")})`)}case"human-approval":{const f=e.config.id,d=e.config.when;if(d!==void 0){const h=u(),y="pass"in h?{error:h.reason??"run data could not be read"}:im(d,h);if("error"in y)return{...n(`when: ${y.error}`),gateId:f,required:!0,conditionError:!0};if(!y.value)return{...i,gateId:f,required:!1}}return{...wC(f,e.config.minApprovals??Vd,s,n,i),gateId:f,required:!0}}case"evidence-recorded":{const f=e.config.name,d=s.products.evidence[f];if(d===void 0)return r("evidence",f,`evidence '${f}' has not been recorded`);if(d.stage!==s.stage||d.cycle!==l)return n(`evidence '${f}' was recorded in stage '${d.stage}' cycle ${d.cycle}, not in this entry into '${s.stage}' (cycle ${l}); record it again`);const h=Object.entries(e.config.requireField??{}),y=Object.entries(e.config.match??{});if(h.length===0&&y.length===0)return i;const p=u();if("pass"in p)return p;const g=p.evidence[f]?.payload,v=h.flatMap(([k,T])=>{const I=Rl(g,k);return I!==void 0&&Jt(I)===Jt(T)?[]:[`field '${k}' is ${JSON.stringify(I)??"missing"}, expected ${JSON.stringify(T)}`]}),w=y.flatMap(([k,T])=>{const I=Rl(g,k);if(I===void 0)return[`field '${k}' is missing, expected to match ${JSON.stringify(T)}`];const N=jA(T,k,I);return N===null?[]:[`field '${k}' is ${JSON.stringify(I)}, expected to match ${JSON.stringify(T)} (${N.join("; ")})`]}),x=[...v,...w];if(x.length===0)return i;const _=x.join("; ");return n(e.config.message===void 0?`evidence '${f}': ${_}`:`${e.config.message} (evidence '${f}': ${_})`)}case"cooldown":{const{afterEvidence:f,afterArtifact:d}=e.config,h=f!==void 0?{what:`evidence '${f}'`,ref:s.products.evidence[f]}:d!==void 0?{what:`artifact '${d}'`,ref:s.products.artifacts[d]}:void 0;if(h===void 0)return n("names neither afterEvidence nor afterArtifact");const{what:y,ref:p}=h;if(p===void 0)return n(`${y} has not been recorded; nothing to cool down from`);const g=new Date(p.at).getTime();if(Number.isNaN(g))return n(`${y} has an unreadable record time '${p.at}'`);const v=(c.getTime()-g)/1e3;return v>=e.config.seconds?i:n(`${y} was recorded ${Math.floor(v)}s ago; wait ${Math.ceil(e.config.seconds-v)}s more (${e.config.seconds}s cooldown)`)}case"max-cycles":{const f=s.entries[e.config.stage]??0;return f<e.config.limit===(e.config.invert!==!0)?i:n(`stage '${e.config.stage}' has been entered ${f} time(s); `+(e.config.invert===!0?`this route needs at least ${e.config.limit}`:`this route needs fewer than ${e.config.limit}`))}case"cel":{const f=u();if("pass"in f)return f;const d=im(e.config.expr,f);return"error"in d?n(d.error):d.value?i:n(e.config.message??`${e.config.expr} is false`)}}}function im(e,t){let n;try{n=kw(e,t)}catch(r){return{error:`could not evaluate ${e}: ${r instanceof Error?r.message.split(`
`)[0]:String(r)}`}}return typeof n!="boolean"?{error:`${e} must be true or false, but was ${JSON.stringify(n)}`}:{value:n}}function wC(e,t,n,r,i){const s=we(n),o=n.approvals.filter(h=>h.gateId===e&&h.era===n.era&&h.stage===n.stage&&h.cycle===s),a=new Map;for(const h of o)a.set(bC(h),h);const c=[...a.values()].filter(h=>h.decision==="decline");if(c.length>0)return r(c.map(h=>`'${e}' was declined by ${kC(h)}`+(h.note!==void 0?`: ${h.note}`:"")).join("; ")+"; address it, then ask for approval again");const l=[...a.values()],u=l.filter(h=>sl(h,n).length===0);if(u.length>=t)return i;const f=l.filter(h=>sl(h,n).length>0),d=r(`awaiting approval '${e}' (${u.length}/${t}) for stage '${n.stage}' cycle ${s}`+(f.length>0?`; ${f.length} earlier approval(s) no longer count because ${[...new Set(f.flatMap(h=>sl(h,n)))].join(", ")} changed since`:"")+(t>1?"; each approver must be a distinct platform principal":""));return f.length===0&&t===1?{...d,needs:{kind:"approval",name:e}}:d}function bC(e){return e.actor.principal??"an unverified caller"}function kC(e){return cf(e.actor,"an unverified caller")}function sl(e,t){const n=[];for(const r of["artifacts","evidence"])for(const[i,s]of Object.entries(e.products[r]))t.products[r][i]?.digest!==s.digest&&n.push(i);return n}function sm(e){if(e===null||typeof e!="object"||Array.isArray(e))return[];const t=e.findings;return Array.isArray(t)?t.filter(n=>n!==null&&typeof n=="object"&&!Array.isArray(n)&&typeof n.id=="string"&&typeof n.severity=="string"):[]}const xC=1;function Aw(){return{succeeded:0,failed:0,interrupted:0,open:0,none:0}}function bo(e,t){return Date.parse(t)-Date.parse(e)}function Ow(){return{totalTokens:0,inputTokens:0,outputTokens:0,dispatches:0}}function om(){return{stages:{},rework:{reentries:0,reviewRounds:{},declines:0,rejections:0},waits:{count:0,open:0,timeMs:0},dispatches:{count:0,retries:0},dispatchOutcomes:Aw(),overrides:{cycle:0,dispatch:0},usage:{totalTokens:0,inputTokens:0,outputTokens:0,dispatchesWithSplit:0,toolUses:0,durationMs:0,byModel:{},dispatchesWithUsage:0,dispatchesPartial:0,dispatchesPartialEnded:0,subagentsReported:0,subagentsExpected:0,dispatchesWithoutUsage:0,withoutUsageByMode:{},attested:!0}}}function $C(e){const t=new Map;for(const n of e.stages)for(const r of n.artifacts??[])r.reviews!==void 0&&t.set(r.name,r.reviews);return t}function Iw(e,t){const n=$C(t),r=v=>De(t,v)?.terminal===!0,i=[];let s;const o=(v,w,x)=>{v.visit.terminal||v.visit.leftAt!==null||(v.visit.leftAt=w,v.visit.durationMs=bo(v.visit.enteredAt,w),v.visit.leftBy=x)},a=(v,w,x,_)=>{const k=v.open.get(w);k!==void 0&&(v.open.delete(w),l(v,k,x,_))},c=(v,w,x)=>{const _=v.parked;_!==null&&(v.parked=null,l(v,_,w,x))},l=(v,w,x,_)=>{Date.parse(x)<Date.parse(w.from)||(w.until=x,w.durationMs=bo(w.from,x),w.endedBy=_,v.metrics.waits.push(w))},u=v=>{const w={stage:v.stage,cycle:v.cycle,enteredAt:v.at,leftAt:null,durationMs:null,leftBy:null,terminal:r(v.stage)};s={metrics:{era:v.era,startedAt:v.at,endedAt:null,endedBy:null,durationMs:null,visits:[w],waits:[],dispatches:[],overrides:[],summary:om()},visit:w,open:new Map,parked:null,reviewRounds:new Map,declines:0,rejections:0},i.push(s)},f=(v,w,x)=>{v.metrics.endedAt===null&&(v.metrics.endedAt=w,v.metrics.endedBy=x,v.metrics.durationMs=bo(v.metrics.startedAt,w))};e.journal.forEach((v,w)=>{if(v.type==="started"){u(v);return}if(v.type==="reset"){if(s!==void 0){o(s,v.at,"reset");for(const _ of[...s.open.keys()])a(s,_,v.at,"reset");c(s,v.at,"reset"),f(s,v.at,"reset")}u(v);return}const x=s;if(x!==void 0)switch(v.type){case"advanced":{o(x,v.at,v.transition);for(const k of[...x.open.keys()])a(x,k,v.at,"advanced");c(x,v.at,"advanced");const _=r(v.to);x.visit={stage:v.to,cycle:v.toCycle,enteredAt:v.at,leftAt:null,durationMs:null,leftBy:null,terminal:_},x.metrics.visits.push(x.visit),_&&f(x,v.at,"terminal");return}case"awaiting":{const _=e.journal[w-1],k=new Map(v.exits.map(T=>[T.transition,T]));for(const[T,I]of[...x.open]){if(k.has(T))continue;const N=_?.type==="approval"&&I.gateIds.includes(_.gateId)?_.decision==="approve"?"approved":"declined":"cleared";a(x,T,v.at,N)}for(const T of v.exits){const I=x.open.get(T.transition);I!==void 0&&T.readyAt!==void 0&&T.readyAt!==I.from&&a(x,T.transition,v.at,"cleared"),!x.open.has(T.transition)&&x.open.set(T.transition,{kind:"exit",stage:v.stage,cycle:v.cycle,transition:T.transition,manual:T.manual,gateIds:T.gateIds,from:T.readyAt??v.at,until:null,durationMs:null,endedBy:null})}v.dispatchOverride===void 0?c(x,v.at,_?.type==="override"&&_.kind==="dispatch"?"overridden":"cleared"):x.parked===null&&(x.parked={kind:"dispatch-override",stage:v.stage,cycle:v.cycle,transition:null,manual:!1,gateIds:[],from:v.at,until:null,durationMs:null,endedBy:null});return}case"approval":v.decision==="decline"&&x.declines++;return;case"rejected":x.rejections++;return;case"recorded":{const _=v.kind==="artifact"?n.get(v.name):void 0;if(_===void 0)return;const k=x.reviewRounds.get(v.name)??{reviews:_,rounds:0};k.rounds++,x.reviewRounds.set(v.name,k);return}case"override":x.metrics.overrides.push({kind:v.kind,stage:v.for,at:v.at});return;default:return}});for(const v of i)v.metrics.waits.push(...[...v.open.values(),...v.parked!==null?[v.parked]:[]].sort((w,x)=>Date.parse(w.from)-Date.parse(x.from))),TC(v,e,t);const d=om();for(const v of i)_C(d,v.metrics.summary);const h=i[0]?.metrics,y=i[i.length-1]?.metrics,p=e.status==="terminal"?y?.endedAt??null:null,g=h?.startedAt??"";return{schemaVersion:xC,key:e.key,externalRefs:e.externalRefs,factory:e.factory,definition:e.definition,status:e.status,stage:e.stage,journalVersion:e.journal.length,startedAt:g,endedAt:p,durationMs:p===null?null:bo(g,p),eras:i.map(v=>v.metrics),summary:d}}function SC(e){const t=e.flatMap(i=>i.until===null?[]:[[Date.parse(i.from),Date.parse(i.until)]]).sort((i,s)=>i[0]-s[0]);let n=0,r=-1/0;for(const[i,s]of t)s<=r||(n+=s-Math.max(i,r),r=s);return n}function TC(e,t,n){const r=e.metrics,i=r.summary;for(const s of r.visits){const o=i.stages[s.stage]??{visits:0,reentries:0,timeMs:0,open:!1};o.visits++,o.reentries=o.visits-1,s.durationMs!==null&&(o.timeMs+=s.durationMs),!s.terminal&&s.leftAt===null&&(o.open=!0),i.stages[s.stage]=o}i.rework.reentries=Object.values(i.stages).reduce((s,o)=>s+o.reentries,0),i.rework.reviewRounds=Object.fromEntries(e.reviewRounds),i.rework.declines=e.declines,i.rework.rejections=e.rejections;for(const s of r.waits)i.waits.count++,s.durationMs===null&&i.waits.open++;i.waits.timeMs=SC(r.waits);for(const s of t.dispatches){if(s.era!==r.era)continue;let o=r.dispatches.find(f=>f.stage===s.stage&&f.cycle===s.cycle);o===void 0&&(o={stage:s.stage,cycle:s.cycle,dispatches:0,retries:0,outcomes:Aw()},r.dispatches.push(o)),o.dispatches++;const a=s.outcome?.value??(t.status==="active"&&s.era===t.era&&s.stage===t.stage&&s.cycle===we(t)?"open":"none");o.outcomes[a]++,i.dispatchOutcomes[a]++,o.retries=Math.max(0,o.dispatches-o.outcomes.interrupted-1),i.dispatches.count++;const c=QI(s);if(c===void 0){i.usage.dispatchesWithoutUsage++;const f=s.mode??De(n,s.stage)?.work?.mode??"interactive";i.usage.withoutUsageByMode[f]=(i.usage.withoutUsageByMode[f]??0)+1;continue}const l=c.usage;i.usage.dispatchesWithUsage++,c.coverage==="partial"&&(i.usage.dispatchesPartial++,c.closed&&i.usage.dispatchesPartialEnded++,i.usage.subagentsReported+=c.reported,i.usage.subagentsExpected+=c.expected),i.usage.totalTokens+=l.totalTokens??(l.inputTokens??0)+(l.outputTokens??0),l.inputTokens!==void 0&&l.outputTokens!==void 0&&(i.usage.dispatchesWithSplit++,i.usage.inputTokens+=l.inputTokens,i.usage.outputTokens+=l.outputTokens),i.usage.toolUses+=l.toolUses??0,i.usage.durationMs+=l.durationMs??0;const u=new Set;for(const f of c.records){const d=f.model??"unknown",h=i.usage.byModel[d]??Ow();h.totalTokens+=f.totalTokens??(f.inputTokens??0)+(f.outputTokens??0),f.inputTokens!==void 0&&f.outputTokens!==void 0&&(h.inputTokens+=f.inputTokens,h.outputTokens+=f.outputTokens),u.has(d)||h.dispatches++,u.add(d),i.usage.byModel[d]=h}}i.dispatches.retries=r.dispatches.reduce((s,o)=>s+o.retries,0);for(const s of r.overrides)i.overrides[s.kind]++}function _C(e,t){for(const[r,i]of Object.entries(t.stages)){const s=e.stages[r]??{visits:0,reentries:0,timeMs:0,open:!1};s.visits+=i.visits,s.reentries+=i.reentries,s.timeMs+=i.timeMs,s.open=s.open||i.open,e.stages[r]=s}e.rework.reentries+=t.rework.reentries;for(const[r,i]of Object.entries(t.rework.reviewRounds)){const s=e.rework.reviewRounds[r]??{reviews:i.reviews,rounds:0};s.rounds+=i.rounds,e.rework.reviewRounds[r]=s}e.rework.declines+=t.rework.declines,e.rework.rejections+=t.rework.rejections,e.waits.count+=t.waits.count,e.waits.open+=t.waits.open,e.waits.timeMs+=t.waits.timeMs,e.dispatches.count+=t.dispatches.count,e.dispatches.retries+=t.dispatches.retries;for(const r of Object.keys(e.dispatchOutcomes))e.dispatchOutcomes[r]+=t.dispatchOutcomes[r];e.overrides.cycle+=t.overrides.cycle,e.overrides.dispatch+=t.overrides.dispatch;const n=e.usage;n.totalTokens+=t.usage.totalTokens,n.inputTokens+=t.usage.inputTokens,n.outputTokens+=t.usage.outputTokens,n.dispatchesWithSplit+=t.usage.dispatchesWithSplit,n.toolUses+=t.usage.toolUses,n.durationMs+=t.usage.durationMs,n.dispatchesWithUsage+=t.usage.dispatchesWithUsage,n.dispatchesPartial+=t.usage.dispatchesPartial,n.dispatchesPartialEnded+=t.usage.dispatchesPartialEnded,n.subagentsReported+=t.usage.subagentsReported,n.subagentsExpected+=t.usage.subagentsExpected,n.dispatchesWithoutUsage+=t.usage.dispatchesWithoutUsage;for(const[r,i]of Object.entries(t.usage.withoutUsageByMode))n.withoutUsageByMode[r]=(n.withoutUsageByMode[r]??0)+i;for(const[r,i]of Object.entries(t.usage.byModel)){const s=n.byModel[r]??Ow();s.totalTokens+=i.totalTokens,s.inputTokens+=i.inputTokens,s.outputTokens+=i.outputTokens,s.dispatches+=i.dispatches,n.byModel[r]=s}}async function NC(e,t,n,r,i){if(e.status!=="active")return[];const s=De(t,e.stage);if(s===void 0)return[];const o=t.globalTransitions??[],a=[];for(const u of $i(t,s)){if(o.includes(u))continue;const f=qs(e,t,u);if(f!==null&&!f.allowed)continue;const d=await mc(e,t,u,n,r);a.push({transition:u,checks:d})}const c=a.some(({transition:u,checks:f})=>u.manual!==!0&&OC(e,s,u,f)),l=[];for(const{transition:u,checks:f}of a){const d=EC(e,t,u,f,c,i);d!==null&&l.push(d)}return l}function EC(e,t,n,r,i,s){const o=n.gates??[],a=[];let c=null,l=!1;for(const[d,h]of o.entries()){if(r[d].pass)continue;if(h.type==="human-approval"){if(r[d].conditionError===!0||CC(e,t,h.config.id))return null;a.push(h.config.id);continue}if(AC(t,e.stage,h)){l=!0;continue}const y=h.type==="cooldown"?Cw(h,e):null;if(y===null)return null;c=Math.max(c??y,y)}const u=n.manual===!0,f=u&&o.length>0&&!i&&!l;return a.length===0&&!f?null:{transition:n.name,to:n.to,manual:u,gateIds:a,...c!==null&&c>Date.parse(s)?{readyAt:new Date(c).toISOString()}:{}}}function AC(e,t,n){return n.type==="evidence-recorded"&&(De(e,t)?.evidence??[]).some(r=>r.name===n.config.name&&r.recordedBy==="person")}function OC(e,t,n,r){const i=(n.gates??[]).filter((s,o)=>!r[o].pass);return i.length===0||i.some(s=>IC(e,t,s))?!0:i.every(s=>s.type==="cooldown"&&Cw(s,e)!==null)}function IC(e,t,n){const r=o=>o!==void 0&&o.stage===e.stage&&o.cycle===we(e),i=o=>(t.artifacts??[]).some(a=>a.name===o),s=o=>(t.evidence??[]).some(a=>a.name===o&&a.recordedBy!=="person");switch(n.type){case"artifact-exists":case"artifact-fresh":return i(n.config.artifact);case"evidence-recorded":return s(n.config.name)&&!r(e.products.evidence[n.config.name]);case"cooldown":{const{afterEvidence:o,afterArtifact:a}=n.config;return o!==void 0?s(o)&&!r(e.products.evidence[o]):a!==void 0&&i(a)&&e.products.artifacts[a]===void 0}default:return!1}}function CC(e,t,n){const r=we(e),i=new Map;for(const l of e.approvals)l.gateId!==n||l.era!==e.era||l.stage!==e.stage||l.cycle!==r||i.set(l.actor.principal??"",{id:l.id,decline:l.decision==="decline"});const s=[...i.values()].filter(l=>l.decline);if(s.length===0)return!1;const o=Math.max(...s.map(l=>l.id)),a=e.journal.findIndex(l=>l.type==="approval"&&l.approvalId===o),c=new Set((De(t,e.stage)?.evidence??[]).flatMap(l=>l.recordedBy==="person"?[l.name]:[]));return!e.journal.slice(a+1).some(l=>l.type==="recorded"&&l.era===e.era&&l.stage===e.stage&&l.cycle===r&&!(l.kind==="evidence"&&c.has(l.name)))}function Cw(e,t){const{afterEvidence:n,afterArtifact:r,seconds:i}=e.config,s=n!==void 0?t.products.evidence[n]:r!==void 0?t.products.artifacts[r]:void 0;if(s===void 0)return null;const o=Date.parse(s.at);return Number.isNaN(o)?null:o+i*1e3}function am(e,t,n){const r=Date.parse(n);return JSON.stringify([t!==void 0,e.map(i=>[i.transition,i.manual,[...i.gateIds].sort(),i.readyAt!==void 0&&Date.parse(i.readyAt)>r?i.readyAt:null]).sort((i,s)=>String(i[0]).localeCompare(String(s[0])))])}function Mw(e,t){if(e.status==="active")return _w(e,uf(e,t))}async function MC(e,t,n,r){if(!await lf(e,n).then(()=>!0,()=>!1))return e;const s=r.now(),o=await NC(e,t,n,r,s),a=Mw(e,t),c=df(e);if(am(o,a,s)===am(c?.exits??[],c?.dispatchOverride,s))return e;const l=e.journal[e.journal.length-1],u={type:"awaiting",exits:o,...a!==void 0?{dispatchOverride:a}:{},at:s,era:e.era,stage:e.stage,cycle:we(e),actor:l?.actor??{principal:null,source:"none"}};return{...e,journal:[...e.journal,u]}}const Ws="run";function vr(e,t){return`${e}-${t}`}function PC(e){return`d${e}`}function jC(e,t,n,r){return{...e,writeRun:async i=>{const s=await e.writeRun(await MC(i,t,e,n));return await r?.(s),s}}}function RC(){const e=[],t=new Map;return{runVersions:e,payloads:t,readRun:()=>Promise.resolve(e.length===0?null:structuredClone(e[e.length-1])),writeRun:n=>(e.push(structuredClone(n)),Promise.resolve(n)),writePayload:(n,r,i)=>{const s=vr(n,r),o=t.get(s)??[];return o.push(structuredClone(i)),t.set(s,o),Promise.resolve(o.length)},readPayload:(n,r,i)=>{const s=t.get(vr(n,r))?.[i-1];return Promise.resolve(s===void 0?null:structuredClone(s))}}}function zC(e,t,n,r,i){return i.asserted===void 0||n==="evidence"&&(De(t,e.stage)?.evidence??[]).some(o=>o.name===r&&o.recordedBy==="person")?null:`onBehalfOf names a person, but ${n} '${r}' is the work's own: only evidence the stage declares recordedBy: person is recorded on a person's behalf. Record it without onBehalfOf`}async function DC(e,t,n,r,i){const s=await e.readPayload(t,n,r);return s===null?`the ${t} '${n}' payload version ${r} was written but could not be read back, so it was not recorded. Check the datastore, then record it again`:await wn(s)===i?null:`the ${t} '${n}' payload was not stored as received: swamp changed it on write, most likely redacting a secret that a vault expression in the input resolved to. Nothing was recorded. Record it again with --literal-inputs, so the text is stored as written, before going on`}async function gc(e){const t=await e.readRun();if(t===null)return null;const n=dc(t);if(!n.ok)throw new Error(`the run record cannot be read:
${n.errors.join(`
`)}`);return n.value}async function LC(e,t,n,r,i){const s=await gc(e);if(s!==null)return{ok:!1,reason:`work item '${s.key}' has already started; read its status to resume, or reset it`};const o=await e.writeRun(eC(t,n,r,i));return{ok:!0,run:o,value:o.era}}async function ol(e,t){const n=await gc(e);if(n===null)return{ok:!1,reason:"the work item has not started"};const r=await t(n);return r.ok?{...r,run:await e.writeRun(r.run)}:r}async function FC(e,t,n,r,i,s,o,a,c){const l=await gc(e);if(l===null)return{ok:!1,rejected:!1,reason:"the work item has not started"};const u=hc(l,n);if(u!==null)return{ok:!1,rejected:!1,reason:u};let f;try{f=await wn(s)}catch(k){return{ok:!1,rejected:!1,reason:`the ${r} payload cannot be stored: ${k instanceof Error?k.message:String(k)}`}}const d=tC(l,t,r,i,s);if(!d.declared)return{ok:!1,rejected:!1,reason:d.reason};const h=zC(l,t,r,i,o);if(h!==null)return{ok:!1,rejected:!1,reason:h};const y=k=>({ok:!0,run:k});if(d.errors!==null){const k=nC(l,r,i,s,d.errors,o,a);return{ok:!1,rejected:!0,run:await e.writeRun(k),errors:d.errors}}const p=y(l);if(!p.ok)return{ok:!1,rejected:!1,reason:p.reason};const g=await e.writePayload(r,i,dn(s)),v=await DC(e,r,i,g,f);if(v!==null)return{ok:!1,rejected:!1,reason:v};const w=rC(l,r,i,{version:g,digest:f,subject:BC(l,t,r,i)},o,a),x=y(w);if(!x.ok)return{ok:!1,rejected:!1,reason:x.reason};const _=lC(x.run,t,c?.dispatchId,o,a);return{ok:!0,run:await e.writeRun(_),version:g,digest:f}}function BC(e,t,n,r){if(n!=="artifact")return;const i=t.stages.flatMap(o=>o.artifacts??[]).find(o=>o.name===r)?.reviews;if(i===void 0)return;const s=e.products.artifacts[i];return s===void 0?void 0:{name:i,version:s.version,digest:s.digest}}const UC=z({refused:$()}),KC=z({stage:ue}),VC=z({artifact:ue.optional(),evidence:ue.optional()}).refine(e=>e.artifact===void 0!=(e.evidence===void 0),"name exactly one of artifact or evidence"),cm=["record","approve","decline","move","override","wait"],ZC=z({record:VC.optional(),payload:ye($(),mt()).optional(),approve:ue.optional(),decline:ue.optional(),move:ue.optional(),manual:Xt().optional(),override:z({stage:ue,note:$().min(1).optional()}).optional(),wait:J().int().nonnegative().optional(),expect:Jn([UC,KC]).optional(),note:$().min(1).optional()}).superRefine((e,t)=>{const n=cm.filter(s=>e[s]!==void 0),r=s=>t.addIssue({code:"custom",message:s});if(n.length>1){r(`a step has one verb, not ${n.join(" and ")}`);return}const i=n[0];i===void 0?(e.expect===void 0||!("stage"in e.expect))&&r(`a step needs a verb (${cm.join(", ")}) or a bare expect: { stage }`):e.expect!==void 0&&!("refused"in e.expect)&&r(`expect: { stage } is a step of its own, not part of a ${i}`),i==="wait"&&e.expect!==void 0&&r("a wait cannot be refused"),e.manual!==void 0&&i!=="move"&&r("manual belongs to a move"),e.payload!==void 0&&i!=="record"&&r("payload belongs to a record")}),Pw=z({scenario:ue,description:$().min(1).optional(),externalRefs:ye($(),$()).optional(),steps:ce(ZC).min(1)});ce(Pw).superRefine((e,t)=>{const n=new Set;e.forEach((r,i)=>{n.has(r.scenario)&&t.addIssue({code:"custom",path:[i,"scenario"],message:`another scenario is already named '${r.scenario}'`}),n.add(r.scenario)})});function qC(e){const t=Pw.safeParse(e);return t.success?{ok:!0,value:t.data}:{ok:!1,errors:Jd(t.error)}}const al={principal:"agent:scenario",source:"platform"},ko={principal:"user:scenario",source:"platform"},WC="2026-01-01T00:00:00.000Z";function xo(e,t){const n=e.expect!==void 0&&"refused"in e.expect?e.expect.refused:void 0;if(t.ok)return{refused:!1,asExpected:n===void 0,message:n===void 0?t.message:`expected a refusal${n===""?"":` mentioning "${n}"`}, but it went through: ${t.message}`};if(n===void 0)return{refused:!0,asExpected:!1,message:t.reason};const r=t.reason.includes(n);return{refused:!0,asExpected:r,message:r?t.reason:`expected a refusal mentioning "${n}", but it was refused for another reason: ${t.reason}`}}async function JC(e,t){let n=Date.parse(WC),r=0;const i={now:()=>new Date(n+=1e3).toISOString(),newEra:()=>`era-${++r}`},s={now:()=>new Date(n).toISOString(),newEra:i.newEra},o=jC(RC(),e,i),a=mC(e,o,i),c=[],l=[],u=async()=>{const h=await gc(o);if(h===null)throw new Error("the scenario's work item is missing");return h},f=async(h,y,p,g={})=>{const v=await u(),w=c.length;c.push({index:w,kind:h,label:y,...p,...g.note!==void 0?{note:g.note}:{},...g.moved!==void 0?{moved:g.moved}:{},run:structuredClone(v),readiness:await Ew(v,e,o,s),metrics:Iw(v,e),at:new Date(n).toISOString()}),p.asExpected||l.push({step:w,label:y,message:p.message})},d=await LC(o,e,{key:`scenario-${t.scenario}`,factory:"scenario",definitionDigest:await wn(e),externalRefs:t.externalRefs??{},tracker:{instance:"scenario",kind:TO(e)}},al,i);if(!d.ok)return l.push({step:0,label:"start",message:d.reason}),{frames:c,passed:!1,failures:l,store:o};await f("start","start",{asExpected:!0,refused:!1,message:`work item started at '${d.run.stage}'`});for(const h of t.steps){const y=h.note;if(h.record!==void 0){const p=h.record.artifact!==void 0?"artifact":"evidence",g=h.record.artifact??h.record.evidence,v=await u(),w=p==="evidence"&&(De(e,v.stage)?.evidence??[]).some(k=>k.name===g&&k.recordedBy==="person"),x=await FC(o,e,wo(v),p,g,h.payload??{},w?ko:al,i),_=x.ok?{ok:!0,message:`recorded ${p} '${g}' v${x.version}`}:{ok:!1,reason:x.rejected?`the ${p} '${g}' payload does not match its schema: ${x.errors.join("; ")}`:x.reason};await f("record",`record ${p} ${g}`,xo(h,_),{note:y})}else if(h.approve!==void 0||h.decline!==void 0){const p=h.approve!==void 0?"approve":"decline",g=h.approve??h.decline,v=await ol(o,w=>dC(w,e,wo(w),{gateId:g,decision:p},ko,i));await f(p,`${p} ${g}`,xo(h,v.ok?{ok:!0,message:`a person ${p}d '${g}'`}:v),{note:y})}else if(h.move!==void 0){const p=h.move,g=h.manual===!0,v=(await u()).stage,w=await ol(o,x=>pC(x,e,wo(x),{transition:p,manualConfirmed:g},a,g?ko:al,i));await f("move",`move ${p}`,xo(h,w.ok?{ok:!0,message:`${v} -> ${w.value} by '${p}'`}:w),{note:y,moved:{from:v,transition:p,...w.ok?{to:w.value}:{}}})}else if(h.override!==void 0){const{stage:p,note:g}=h.override,v=await ol(o,w=>hC(w,e,wo(w),{kind:"cycle",stage:p,...g!==void 0?{note:g}:{}},ko,i));await f("override",`override ${p}`,xo(h,v.ok?{ok:!0,message:`a person granted one more entry into '${p}'`}:v),{note:y})}else if(h.wait!==void 0)n+=h.wait*1e3,await f("wait",`wait ${h.wait}s`,{asExpected:!0,refused:!1,message:`${h.wait}s pass`},{note:y});else if(h.expect!==void 0&&"stage"in h.expect){const p=h.expect.stage,g=(await u()).stage;await f("expect",`expect stage ${p}`,{asExpected:g===p,refused:!1,message:g===p?`at '${g}', as expected`:`at '${g}', expected '${p}'`},{note:y})}}return{frames:c,passed:l.length===0,failures:l,store:o}}const HC=e=>e instanceof Error?e.message:String(e);async function yc(e,t){const{frames:n,passed:r,failures:i}=await JC(e,t);return{frames:n,passed:r,failures:i}}async function GC(e,t){const n=[];for(const r of t){const i=qC(r.value);if(!i.ok){n.push({name:r.name,path:r.path,ok:!1,error:i.errors.join("; ")});continue}try{n.push({name:r.name,path:r.path,ok:!0,scenario:i.value,played:await yc(e,i.value)})}catch(s){n.push({name:r.name,path:r.path,ok:!1,error:HC(s)})}}return n}function YC(e,t){return{base:e.scenario,branchAt:t,baseSteps:structuredClone(e.steps.slice(0,t)),...e.externalRefs!==void 0?{externalRefs:{...e.externalRefs}}:{},steps:[]}}function jw(e,t=[]){const n=`${e.base}-walk`;if(!t.includes(n))return n;let r=2;for(;t.includes(`${n}-${r}`);)r++;return`${n}-${r}`}function XC(e,t=[]){return{scenario:jw(e,t),...e.externalRefs!==void 0?{externalRefs:e.externalRefs}:{},steps:[...e.baseSteps,...e.steps]}}function Si(e){if(e.ready)return e.manual?"person":"ready";if(e.cycleLimit!==null&&!e.cycleLimit.allowed)return"blocked";const t=e.gates.filter(r=>!r.pass);return t.length>0&&t.every(r=>r.type==="human-approval"&&r.required!==!1&&r.conditionError!==!0)?"person":"blocked"}const _s={ready:"READY",person:"PERSON",blocked:"BLOCKED"},Ta=(e,t)=>`${e}:${t}`;function QC(e){const t=new Map,n=new Set;for(const r of e)if(r.ok)for(const i of r.scenario.steps){if(i.record===void 0)continue;const s=i.record.artifact!==void 0?"artifact":"evidence",o=Ta(s,i.record.artifact??i.record.evidence),a=i.payload??{},c=`${o} ${JSON.stringify(a)}`;n.has(c)||(n.add(c),t.set(o,[...t.get(o)??[],a]))}return t}const eM=[60,3600,86400];function Rw(e){if(e<60)return`${e}s`;const t=Math.round(e/60);if(t<60)return`${t}m`;if(e<86400){const s=Math.floor(t/60),o=t%60;return o===0?`${s}h`:`${s}h ${o}m`}const n=Math.round(e/3600),r=Math.floor(n/24),i=n%24;return i===0?`${r}d`:`${r}d ${i}h`}function tM(e){const t=JSON.stringify(e);return t.length>48?`${t.slice(0,47)}…`:t}const ff="one more pass";function nM(e){return e.steps.flatMap(t=>t.override?.note===ff?[t.override.stage]:[])}function rM(e,t,n){if(t.run.status!=="active")return[];const r=[];for(const c of t.readiness){const l=Si(c);r.push({key:`move:${c.name}`,group:"move",label:`${c.manual?"✋ ":""}${c.name} → ${c.to} · ${_s[l]}`,...c.failures.length>0?{hint:c.failures.join("; ")}:{},step:c.manual?{move:c.name,manual:!0}:{move:c.name}})}const i=new Set;for(const c of t.readiness)for(const l of c.gates)l.type!=="human-approval"||l.pass||l.gateId===void 0||i.has(l.gateId)||(i.add(l.gateId),r.push({key:`approve:${l.gateId}`,group:"decide",label:`approve ${l.gateId}`,step:{approve:l.gateId}},{key:`decline:${l.gateId}`,group:"decide",label:`decline ${l.gateId}`,step:{decline:l.gateId}}));const s=new Set;for(const c of t.readiness)c.cycleLimit===null||c.cycleLimit.allowed||s.has(c.to)||(s.add(c.to),r.push({key:`override:${c.to}`,group:"override",label:`override the cycle limit of ${c.to}`,step:{override:{stage:c.to,note:ff}}}));const o=De(e,t.run.stage),a=[...(o?.artifacts??[]).map(c=>["artifact",c.name]),...(o?.evidence??[]).map(c=>["evidence",c.name])];for(const[c,l]of a)(n.get(Ta(c,l))??[]).forEach((u,f)=>{r.push({key:`record:${c}:${l}:${f}`,group:"record",label:`record ${c} ${l} ${tM(u)}`,step:{record:c==="artifact"?{artifact:l}:{evidence:l},payload:structuredClone(u)}})});for(const c of eM)r.push({key:`wait:${c}`,group:"wait",label:`wait ${Rw(c)}`,step:{wait:c}});return r}function iM(e,t,n){if(t.run.status!=="active")return[];const r=De(e,t.run.stage);return[...(r?.artifacts??[]).map(i=>Ta("artifact",i.name)),...(r?.evidence??[]).map(i=>Ta("evidence",i.name))].filter(i=>!n.has(i)).map(i=>i.replace(":"," "))}function zw(e){switch(e.type){case"started":return`started in ${e.factory}`;case"recorded":return`${e.kind} ${e.name} v${e.version}`;case"rejected":return`${e.kind} ${e.name} rejected: ${e.errors[0]}`;case"approval":return`${e.gateId} ${e.decision}d by ${cf(e.actor,"an unidentified caller")}`;case"advanced":return`${e.transition} → ${e.to} (cycle ${e.toCycle})`;case"override":return`${e.kind} override for ${e.for}`;case"awaiting":{const t=[...e.dispatchOverride!==void 0?[e.dispatchOverride.interruptions!==void 0?"dispatch override (interruption limit)":"dispatch override"]:[],...e.exits.map(n=>n.gateIds.length>0?`${n.transition} (${n.gateIds.join(", ")})`:n.transition)];return t.length>0?`waiting on a person: ${t.join(", ")}`:"no longer waiting on a person"}case"reset":return"reset";case"dispatched":return`dispatch ${e.dispatchId}`;case"usage":return`usage for dispatch ${e.dispatchId}`+(e.subagents!==void 0?`, subagent ${e.subagents.join(", ")}`:"");case"outcome":return`dispatch ${e.dispatchId} ${e.outcome}`+(e.supersededBy!==void 0?` (superseded by ${e.supersededBy})`:"");case"checkpoint":return`checkpoint for dispatch ${e.dispatchId} v${e.version}`;case"retargeted":return`retargeted: ${e.reason}`;case"rebound":return`rebound from tracker ${e.from.tracker.instance} to ${e.to.tracker.instance}: ${e.reason}`}}function sM(e,t,n=[]){const r=e.baseSteps.length,i=[...structuredClone(e.baseSteps),...e.steps.map((o,a)=>{const c=t[r+a+1];return c?.refused===!0?{...structuredClone(o),expect:{refused:c.message}}:structuredClone(o)})],s=t[t.length-1];return s!==void 0&&i.push({expect:{stage:s.run.stage}}),{scenario:jw(e,n),description:`Branched from ${e.base} at step ${e.branchAt}.`,...e.externalRefs!==void 0?{externalRefs:e.externalRefs}:{},steps:i}}function mu(e){return gy([e],{lineWidth:-1}).replace(/\n$/,"").split(`
`).map(t=>t===""?"":`    ${t}`).join(`
`)+`
`}const Ns=(e,t)=>`${e}:${t}`;function oM(e,t){const n=e[t];if(n===void 0)return null;const r=new Map;for(const s of e.slice(1,t+1)){if(s.moved?.to===void 0)continue;const o=Ns(s.moved.from,s.moved.transition);r.set(o,(r.get(o)??0)+1)}const i=n.moved;return{current:n.run.stage,entries:{...n.run.entries},taken:r,moved:i?.to!==void 0?{from:i.from,transition:i.transition,to:i.to}:null,refused:i!==void 0&&n.refused?{from:i.from,transition:i.transition}:null,exits:new Map(n.readiness.map(s=>[s.name,{state:Si(s),failures:s.failures}]))}}function aM(e,t=1/0){const n=[];return{ticks:e.map((i,s)=>{const o=n[n.length-1];return o!==void 0&&o.stage===i.run.stage?o.to=s:n.push({stage:i.run.stage,from:s,to:s}),{index:s,kind:i.kind,label:i.label,refused:i.refused,asExpected:i.asExpected,walked:s>t}}),ribbon:n}}const vc=50,cM={waiting:!1,parked:!1,stalePin:!1,text:""};function lM(e,t){return[...e.tiles.values()].filter(n=>n.kind==="stage"&&n.id!==Tt).map(n=>({t:n,terminal:t(n.id)})).sort((n,r)=>Number(n.terminal)-Number(r.terminal)||n.t.flow-r.t.flow||n.t.lane-r.t.lane||n.t.index-r.t.index).map(({t:n,terminal:r})=>({id:n.id,terminal:r}))}function Dw(e,t){return t!==null&&e.pinnedDigest!==t}function uM(e){return{key:e.title===null?"":Lw(e.key,e.trackerRef),ref:dM(e.key,e.trackerRef)}}function dM(e,t){return t===null||t.toLowerCase()===e?null:t}function Lw(e,t){return t!==null&&t.toLowerCase()===e?t:e}function fM(e,t,n){if(t.waiting&&e.waiting===null||t.parked&&e.parked.length===0||t.stalePin&&!Dw(e,n))return!1;const r=t.text.trim().toLowerCase();return r===""?!0:e.key.toLowerCase().includes(r)||(e.title??"").toLowerCase().includes(r)}function $o(e){return e.enteredAt??"￿"}function hM(e,t,n){const r=new Map;for(const c of t)fM(c,n.filter,n.currentDigest)&&r.set(c.stage,[...r.get(c.stage)??[],c]);const i=new Set(e.map(c=>c.id)),s=[...r.keys()].filter(c=>!i.has(c)).sort(),o=e.length>0;return[...e.map(c=>({...c,known:!0})),...s.map(c=>({id:c,terminal:(r.get(c)??[]).every(l=>l.status==="terminal"),known:!o}))].map(c=>{const l=(r.get(c.id)??[]).sort((f,d)=>$o(f)<$o(d)?-1:$o(f)>$o(d)?1:0),u=c.terminal&&!n.showFinished;return{stage:c.id,terminal:c.terminal,known:c.known,total:l.length,cards:u?[]:l.slice(0,n.shown?.[c.id]??vc)}})}function _a(e){const t=Math.floor(Math.max(0,e)/6e4);if(t<1)return"<1m";const n=Math.floor(t/1440),r=Math.floor(t%1440/60),i=t%60;return n>0?r>0?`${n}d ${r}h`:`${n}d`:r>0?i>0?`${r}h ${i}m`:`${r}h`:`${i}m`}function gu(e,t){if(e===null)return null;const n=Date.parse(e);return Number.isNaN(n)?null:t-n}const pM="@not-started",Fw="@claimed";function mM(e,t){if(t.waiting||t.parked||t.stalePin)return!1;const n=t.text.trim().toLowerCase();return n===""?!0:[e.display,e.id,e.title].some(r=>r.toLowerCase().includes(n))}function gM(e,t){if(e===null||!e.supported)return[];const n=(i,s,o)=>{const a=o.filter(c=>mM(c,t.filter));return{id:i,name:s,total:a.length,cards:a.slice(0,t.shown?.[i]??vc)}},r=[n(pM,"Not started",e.notStarted)];return t.showClaimed&&r.push(n(Fw,"Claimed",e.claimed)),r}const yM={parent_of:["parent of","child of"],blocked_by:["blocked by","blocks"],duplicate_of:["duplicate of","duplicated by"],related_to:["related to","related to"]};function Bw(e){const[t,n]=yM[e.type]??[e.type,e.type];return e.direction==="outgoing"?t:n}function vM(e){return"key"in e}function wM(e,t,n){return["swamp workflow run @swamp/stagecraft/start-from-ticket",`--input tracker=${cl(e)}`,`--input issue=${cl(t)}`,`--input factory=${cl(n)}`].join(" ")}function cl(e){return/^[A-Za-z0-9._@%+=:,/-]+$/.test(e)?e:`'${e.replaceAll("'",`'"'"'`)}'`}function Uw(e,t){return e.cards.length===0&&!t.has(e.id)}function lm(e){return`stage:${e}`}function Kw(e){return`ticket:${e}`}function bM(e,t){const n=t.filter(i=>i.cards.length>0&&e.has(i.id));if(n.length===0)return e;const r=new Set(e);for(const i of n)r.delete(i.id);return r}function kM(e,t,n){const r=[],i=[];for(const s of e)s.start<t-1&&r.push(s.id),s.end>n+1&&i.push(s.id);return{before:r,after:i}}const xM=e=>e instanceof Error?e.message:String(e);function Vw(e){const t=Wd.safeParse(e.pinned.definition);if(!t.success)throw new Error(`the pinned definition does not pass the schema: ${t.error.issues[0]?.message??"unknown problem"}`);const n=t.data,r=Jv(e.pinned.factory,n,Wv(n),e.pinned.digest,e.pinned.sources??[]),i=e.run,s={index:0,kind:"start",label:`${hf(i)} now`,asExpected:!0,refused:!1,message:"",run:i,readiness:e.readiness,metrics:Iw(i,n),at:e.at};return{data:e,definition:n,view:r,frame:s}}function $M(e){return Object.entries(e.externalRefs).filter(([,t])=>t.toLowerCase()!==e.key)}function SM(e){return e.externalRefs[e.tracker.kind]!==void 0}function TM(e){if(e.kind==="entry"){const t=e.byStagecraft?" · posted by stagecraft":e.author!==void 0?` · by ${e.author}`:"";return{text:`lifecycle entry${e.step!==void 0?` ${e.step}`:""}${t}`,kind:"entry"}}return e.byStagecraft?{text:"comment posted by stagecraft",kind:"stagecraft"}:{text:e.author!==void 0?`comment by ${e.author}`:"comment",kind:"person"}}function hf(e){return e.title??e.key}function _M(e,t){return t!==null&&t!==e.data.pinned.digest}function pf(e){return e.journal.filter(t=>t.era===e.era)}function NM(e){const t=e.data.run,n=new Map;let r=null;for(const i of pf(t)){if(i.type!=="advanced")continue;const s=Ns(i.stage,i.transition);n.set(s,(n.get(s)??0)+1),r={from:i.stage,transition:i.transition,to:i.to}}return{current:t.stage,entries:{...t.entries},taken:n,moved:r,refused:null,exits:new Map(e.data.readiness.map(i=>[i.name,{state:Si(i),failures:i.failures}]))}}function Zw(e){const{run:t,status:n}=e.data,r=we(t),i=[],s=[],o=[];n.exits.forEach(l=>{const u=e.data.readiness.find(d=>d.name===l.name),f=u!==void 0?Si(u):l.ready?"ready":"blocked";f==="person"?i.push({exit:l.name,to:l.to,gates:l.humanGates,manual:l.manual}):f==="ready"?o.push({exit:l.name,to:l.to,manual:l.manual}):s.push({exit:l.name,to:l.to,failures:l.failures})});const a=pf(t);let c=a[0]?.at??e.data.at;for(const l of a)if((l.type==="advanced"&&l.to===t.stage&&l.toCycle===r||l.type==="started"||l.type==="reset")&&(c=l.at),l.type==="awaiting"&&l.stage===t.stage&&l.cycle===r){const u=l.exits.map(f=>f.readyAt??l.at).filter(f=>f<=e.data.at).sort();u.length>0?c=u[0]:(l.exits.length===0||l.dispatchOverride!==void 0)&&(c=l.at)}return{terminal:t.status==="terminal",stage:t.stage,cycle:r,person:i,personRecords:n.personRecords,dispatch:n.dispatch===null?null:{mode:n.dispatch.mode,ready:n.dispatch.ready,problems:n.dispatch.ready?[]:n.dispatch.problems},parkedAtDispatchCap:n.awaitingDispatchOverride,parkedOnInterruptions:n.parkedOn==="interruptions",open:n.openDispatches,blocked:s,ready:o,since:c}}function EM(e){return e.journal.map((t,n)=>({index:n,at:t.at,type:t.type,text:zw(t),stage:t.type==="advanced"?t.to:t.stage,actor:cf(t.actor,"")||null,earlier:t.era!==e.era}))}function AM(e,t,n){return n>t&&e===t-1?n-1:e}function qw(e){if(e===void 0)return!1;try{const{protocol:t}=new URL(e);return t==="https:"||t==="http:"}catch{return!1}}function yu(e){return{key:e.key,entries:e.journal.length}}function Ww(e,t){const n=yu(t),r=i=>i.key===n.key&&i.entries===n.entries;return r(e.asked)||r(e.made)}const OM=60;function IM(e,t){const{run:n}=e.data,r=e.definition,i=[],s=[],o=pf(n);o.length<n.journal.length&&i.push("only this era is copied: the run was reset, and a scenario starts from the initial stage");let a=0,c=0,l=0,u=0,f=null;const d=(y,p)=>[...De(r,y)?.transitions??[],...r.globalTransitions??[]].find(g=>g.name===p);for(const y of o){const p=Date.parse(y.at),g=v=>{if(f!==null){const w=Math.floor((p-f)/1e3);w>=OM&&s.push({wait:w})}f=p,s.push(v)};switch(y.type){case"recorded":{const v=t.find(w=>w.kind===y.kind&&w.name===y.name&&w.version===y.version);if(v?.payload==null){i.push(`${y.kind} ${y.name} v${y.version} is left out: its stored payload is not the one the journal recorded`);break}g({record:{[y.kind]:y.name},payload:v.payload});break}case"rejected":{const v=n.validations[y.kind==="artifact"?"artifacts":"evidence"][y.name],w=v?.rejected;if(v===void 0||v.at!==y.at||w===null||typeof w!="object"||Array.isArray(w)){i.push(`the rejected ${y.kind} ${y.name} at ${y.at} is left out: the run keeps only the latest rejected payload`);break}g({record:{[y.kind]:y.name},payload:w,expect:{refused:""}});break}case"approval":g(y.decision==="approve"?{approve:y.gateId}:{decline:y.gateId});break;case"advanced":{const v=d(y.stage,y.transition)?.manual===!0;g({move:y.transition,...v?{manual:!0}:{}});break}case"override":y.kind==="cycle"?g({override:{stage:y.for}}):c++;break;case"dispatched":a++;break;case"retargeted":l++;break;case"rebound":u++;break}}a>0&&i.push(`${a} dispatch(es) are left out: a scenario does not dispatch work`),c>0&&i.push(`${c} dispatch override(s) are left out: a scenario grants only cycle overrides, so where the run hit its dispatch cap the replay may go differently`),u>0&&i.push(`${u} rebind(s) are left out: a scenario runs with no tracker`),l>0&&i.push(`${l} retarget(s) are left out: a scenario keeps one set of externalRefs`),s.push({expect:{stage:n.stage}});const h=Object.keys(n.externalRefs).length>0?{externalRefs:{...n.externalRefs}}:{};return{entry:{scenario:`${n.key}-run`,description:`Copied from work item ${n.title===void 0?n.key:`'${n.title}' (${n.key})`} at stage ${n.stage}.`,...h,steps:s},notes:i}}async function CM(e,t){try{const n=await yc(e.definition,t),r=n.failures[0];return{passed:n.passed,problem:r===void 0?null:`step ${r.step} (${r.label}): ${r.message}`}}catch(n){return{passed:!1,problem:xM(n)}}}const Jw="stagecraft-studio.factory",Hw="stagecraft-studio.seen.",Vn=K([]),ae=K(null),Ye=K(null),ls=K(!1),vu=K(null),ve=K("design"),St=K(null),lr=K(null),Pe=K(null),Ro=K(null),us=K("now"),zo=K(null),Do=K(null),mf=K(null),ur=K(null),ds=K(null),dr=K(null),Na=K(cM),Ea=K(!1),oi=K(null),Es=K(null),wu=K(!1),Lo=K(null),Fo=K(null),Mn=K({}),Pn=K(new Set),ai=K(Date.now()),jn=K("inspect"),Bo=K("stage"),fs=K(null),pt=K(null),pe=K(null),tn=K(null),Rn=K(null),Js=K(null),fr=K(1),Nt=K(null),dt=K(null),Ze=K(0),sr=K(!1),Hr=K(1),hs=K("run"),fe=K(null),ci=K(null),gn=K(null),li=K(null),Zn=K(null),MM=qe(()=>pt.value?.scenarios??null),um=qe(()=>MM.value?.find(e=>e.name===dt.value)?.text??null),Hs=qe(()=>Nt.value?.find(e=>e.name===dt.value)??null),Sn=qe(()=>fe.value!==null&&pe.value!==null&&li.value!==fe.value),qn=qe(()=>{const e=Hs.value,t=e?.ok?e.played.frames:[];return fe.value===null?t:ci.value?.frames??(Sn.value?t:[])}),Sr=qe(()=>ve.value==="work-item"?Pe.value?.frame??null:qn.value[Ze.value]??null),dm=qe(()=>QC(Nt.value??[])),PM=qe(()=>{if(ve.value==="simulate")return oM(qn.value,Ze.value);const e=Pe.value;return ve.value==="work-item"&&e!==null?NM(e):null}),Tr=qe(()=>{if(ve.value!=="work-item")return pe.value;const e=Pe.value;return e===null?null:{file:`/w/${e.data.run.key}@${e.data.pinned.digest}`,definition:e.definition,view:e.view,findings:[]}}),Gw="stagecraft-studio.orientation";function jM(){const e=bc(Gw);return e==="across"||e==="down"?e:"auto"}const ui=K(jM()),bu=K("across"),Yw=qe(()=>ui.value==="auto"?bu.value:ui.value);function RM(e){ui.value=e,kc(Gw,e)}const Xw="stagecraft-studio.theme";function zM(){const e=bc(Xw);return e==="light"||e==="dark"?e:"system"}const Aa=K(zM()),Qw=globalThis.matchMedia?.("(prefers-color-scheme: light)"),eb=K(Qw?.matches??!1);Qw?.addEventListener("change",e=>{eb.value=e.matches});const Gs=K(null);function DM(e){Gs.value=e}const tb=qe(()=>Gs.value??(Aa.value==="system"?eb.value?"light":"dark":Aa.value));Ku(()=>{typeof document<"u"&&(document.documentElement.dataset.theme=tb.value)});function LM(e){Aa.value=e,kc(Xw,e)}const gf=qe(()=>{const e=Tr.value;return e===null?null:{across:Eh(e.definition,e.view),down:Eh(e.definition,e.view,"down")}});let fm=null;function hm(e){const t=gf.value;if(t===null||ui.value!=="auto"||e.width<=0||e.height<=0)return;const n=Tr.value?.file??null,r=fm===n?bu.value:"across";fm=n,bu.value=xT(t.across,t.down,e,r)}const wr=qe(()=>gf.value?.[Yw.value]??null),nb=qe(()=>{const e=Tr.value,t=wr.value;return e===null||t===null?null:xI(e.definition,t)}),FM=qe(()=>{const e=Pe.value,t=pe.value;return e!==null&&t!==null&&ae.value===e.data.run.factory&&_M(e,t.view.digest)}),rb=qe(()=>pe.value!==null&&(pt.value===null?Ye.value!==null:!pt.value.ok)),ib=qe(()=>pe.value===null?null:Yg(pe.value.definition)),wc=qe(()=>{const e=ib.value;return e===null?new Set:$T(Js.value,e)});function bc(e){try{return localStorage.getItem(e)}catch{return null}}function kc(e,t){try{localStorage.setItem(e,t)}catch{}}const BM=()=>bc(Jw);let ku=null;function UM(e){ku=e}function Oa(){if(ku===null)throw new Error("the studio has no source to read");return ku}async function Ht(e){const t=await Oa().get(e),n=await t.json().catch(()=>null);if(!t.ok)throw new Error(n?.error??`${t.status} ${t.statusText}`);if(n===null)throw new Error(`${e} did not answer with JSON`);return n}const yf=(...e)=>`/api/factories/${e.map(encodeURIComponent).join("/")}`,ot=e=>e instanceof Error?e.message:String(e);let pm;function Gt(e){vu.value=e,clearTimeout(pm),pm=setTimeout(()=>vu.value=null,4e3)}function sb(e){Js.value=e;const t=ae.value;t!==null&&kc(Hw+t,JSON.stringify(e))}function ob(e){const t=ib.value;t!==null&&sb(Xg(Js.value,t,e))}function KM(e){return e===null||e.kind==="finding"?null:e.kind==="any"||e.stage===null?Tt:e.stage}function hn(e){_e(()=>{tn.value=e,fs.value=null,e!==null&&e.kind!=="finding"&&jn.value==="findings"&&(jn.value="inspect"),e?.kind!=="finding"&&(Rn.value=null);const t=KM(e);t!==null&&wc.value.has(t)&&ob([t])})}async function VM(e,t){const n=pe.value;n!==null&&await As(`${n.file} ${hu(e)} (${t})`)}function ZM(e){_e(()=>{fs.value=e,Bo.value="file",jn.value="source"})}const xu=K(null);async function vf(e,t,n){try{await navigator.clipboard.writeText(e),Gt(n)}catch{xu.value={text:e,what:t}}}async function As(e){await vf(e,"Reference",`Copied: ${e}`)}async function ab(e){if(ve.value==="work-item"){const n=Pe.value;n!==null&&await As(gw(cb(n),n.definition,e));return}const t=pe.value;t!==null&&await As(MI(t.file,t.definition,e,t.view.findings))}function cb(e){const t=e.data.run;return{key:t.key,title:hf(t),factory:t.factory,stage:t.stage,cycle:we(t)}}let mm=0;async function qM(){const e=Pe.value;if(e===null)return;const t=ur.value;if(t!==null&&Ww(t,e.data.run))return;const n=yu(e.data.run),r=++mm,i=()=>r!==mm||Pe.value?.data.run.key!==n.key;let s,o;try{const f=await Ht(`/api/work-items/${encodeURIComponent(n.key)}?payloads=1`);s=f.payloads??[],o=Vw(f)}catch(f){i()||(ur.value={asked:n,made:n,text:"",notes:[],passed:!1,problem:`could not read the product payloads: ${ot(f)}`});return}if(i())return;const{entry:a,notes:c}=IM(o,s),{passed:l,problem:u}=await CM(o,a);i()||(ur.value={asked:n,made:yu(o.data.run),text:mu(a),notes:c,passed:l,problem:u})}async function WM(){const e=ur.value;e!==null&&await vf(e.text,"The run as a scenario entry","Copied the run as a scenario entry")}function gm(e){const t=Pe.value,n=t?.data.run.journal[e];if(n===void 0)return;mf.value=e;const r=n.type==="advanced"?n.to:n.stage;t.definition.stages.some(i=>i.id===r)&&hn({kind:"stage",stage:r})}async function JM(){const e=Pe.value;e!==null&&await As(gw(cb(e)))}async function lb(e=null){const t=await Ht("/api/factories");Vn.value=t.factories,e!==null&&!t.factories.some(i=>i.name===e)&&Gt(`no factory named '${e}'`);const n=ae.value??e??BM(),r=t.factories.find(i=>i.name===n)?.name??t.factories[0]?.name??null;return r===null&&(ae.value=null,pt.value=null,pe.value=null,Ye.value="No factories in this repo yet. Create one with swamp behavior create @swamp/stagecraft/factory <name> --global-arg tracker=<tracker>, then write its definition under globalArguments.definition in its model definition file."),r}let Ci=null,ll=!1;function $u(){return Ci!==null?(ll=!0,Ci):(Ci=(async()=>{do ll=!1,await HM()&&await rP();while(ll)})().finally(()=>Ci=null),Ci)}async function HM(){const e=ae.value;if(e===null)return!1;let t;try{t=await Ht(yf(e))}catch(r){return ae.value!==e||_e(()=>{Ye.value=ot(r),pt.value=null}),!1}let n;try{n=await I2(t.path,t.text,t.includes)}catch(r){return ae.value!==e||_e(()=>{Ye.value=`${t.path} could not be checked: ${ot(r)}`,pt.value=null}),!1}return ae.value!==e?!1:(_e(()=>{if(Ye.value=null,pt.value=n,!n.ok)return;pe.value=n,Js.value===null&&sb(Xg(ST(bc(Hw+e)),Yg(n.definition),[]));const r=tn.value,i=uu(n.definition,n.view.findings,r);xe(i)!==xe(r)&&(tn.value=i),(i===null||i.kind!=="finding")&&(Rn.value=null)}),n.ok)}function wf(){const e=ve.value;if(e==="ticket"){const t=lr.value;return{view:e,factory:t?.factory??"",id:t?.id??""}}return e==="work-item"?{view:e,key:St.value??""}:{view:e,factory:ae.value}}let ub=null;function GM(e){ub=e}function bf(e){if(typeof location>"u"||typeof history>"u")return;const t=wf(),n=en(t);n!==location.pathname&&(e==="push"?history.pushState(null,"",n):history.replaceState(null,"",n),ub?.(mw(t)))}async function Hn(e){AI(e,wf())||(await db(e),bf("push"))}async function db(e){if(e.view!=="simulate"&&nn(!1),_e(()=>{ve.value=e.view,St.value=e.view==="work-item"?e.key:null,lr.value=e.view==="ticket"?{factory:e.factory,id:e.id}:null}),e.view==="work-item"){Os();return}if(e.view==="ticket"){fi();return}if(e.factory!==null){if(e.factory===ae.value){e.view==="board"&&di();return}Vn.value.some(t=>t.name===e.factory)?await Ti(e.factory):Vn.value.length>0&&Gt(`no factory named '${e.factory}'`)}}function YM(){setInterval(()=>ai.value=Date.now(),30*1e3);const e=()=>{document.hidden||(ve.value==="board"&&di(),ve.value==="work-item"&&Os(),ve.value==="ticket"&&fi())};setInterval(e,120*1e3),document.addEventListener("visibilitychange",e)}function XM(){addEventListener("popstate",()=>{db(pw(location.pathname)??fb()).then(()=>bf("replace"))})}function QM(){const e=pw(location.pathname);e===null&&Gt(`no view at ${location.pathname}`);const t=e??fb();return _e(()=>{ve.value=t.view,St.value=t.view==="work-item"?t.key:null,lr.value=t.view==="ticket"?{factory:t.factory,id:t.id}:null}),t}function fb(){return{view:"design",factory:null}}async function Ti(e,t="replace"){_e(()=>{ae.value=e,pt.value=null,pe.value=null,tn.value=null,Rn.value=null,Js.value=null,fr.value=1,Nt.value=null,dt.value=null,Ze.value=0,fe.value=null,ci.value=null,gn.value=null,li.value=null,Zn.value=null,ds.value=null,dr.value=null,oi.value=null,Es.value=null,Mn.value={},Pn.value=new Set}),nn(!1),kc(Jw,e),ve.value!=="work-item"&&bf(t),ve.value==="board"&&di(),await $u()}let Mi=null,ul=!1;function Os(){return Mi!==null?(ul=!0,Mi):(Mi=(async()=>{do{ul=!1;const e=St.value;if(e===null)return;Pe.value?.data.run.key!==e&&_e(()=>{Pe.value=null,Ro.value=null,mf.value=null});let t;try{t=Vw(await Ht(`/api/work-items/${encodeURIComponent(e)}`))}catch(i){St.value===e&&_e(()=>{Pe.value?.data.run.key!==e&&(Pe.value=null),Ro.value=ot(i)});continue}if(St.value!==e)continue;const n=Pe.value?.data.run.key!==e;_e(()=>{Pe.value=t,Ro.value=null,n&&(us.value=SM(t.data.run)?"ticket":"now")});const r=t.data.run.factory;ae.value!==r&&Vn.value.some(i=>i.name===r)&&await Ti(r).catch(i=>{Ye.value=ot(i)})}while(ul)})().finally(()=>Mi=null),Mi)}let Pi=null,dl=!1;function ym(){return Pi!==null?(dl=!0,Pi):(Pi=(async()=>{do{dl=!1;const e=St.value;if(e===null)return;zo.value?.key!==e&&_e(()=>{zo.value=null,Do.value=null});try{const t=await Ht(`/api/work-items/${encodeURIComponent(e)}/ticket`);if(St.value!==e)continue;_e(()=>{zo.value={key:e,data:t,at:Date.now()},Do.value=null})}catch(t){St.value===e&&(Do.value=ot(t))}}while(dl)})().finally(()=>Pi=null),Pi)}let ji=null,fl=!1;function di(){return ji!==null?(fl=!0,ji):(ji=(async()=>{do{fl=!1;const e=ae.value;if(e===null)return;const t=`/api/work-items?factory=${encodeURIComponent(e)}`,n=Ht(`/api/tickets?factory=${encodeURIComponent(e)}`);if(n.catch(()=>{}),ds.value?.factory!==e){try{const s=await Ht(`${t}&parks=later`);ae.value===e&&_e(()=>{ds.value=s,dr.value=null,ai.value=Date.now()})}catch{}if(ae.value!==e)continue}const[r,i]=await Promise.allSettled([Ht(t),n]);ae.value===e&&_e(()=>{r.status==="fulfilled"?(ds.value=r.value,dr.value=null,ai.value=Date.now()):dr.value=ot(r.reason),i.status==="fulfilled"?(oi.value={factory:e,data:i.value},Es.value=null):Es.value=ot(i.reason)})}while(fl)})().finally(()=>ji=null),ji)}let Ri=null,hl=!1;function fi(){return Ri!==null?(hl=!0,Ri):(Ri=(async()=>{do{hl=!1;const e=lr.value;if(e===null)return;const t=n=>n!==null&&n.factory===e.factory&&n.id===e.id;t(Lo.value)||_e(()=>{Lo.value=null,Fo.value=null}),ae.value!==e.factory&&Vn.value.some(n=>n.name===e.factory)&&await Ti(e.factory).catch(n=>{Ye.value=ot(n)}),ae.value===e.factory&&di();try{const n=await Ht(`/api/tickets/${encodeURIComponent(e.factory)}/${encodeURIComponent(e.id)}`);if(!t(lr.value))continue;_e(()=>{Lo.value={...e,data:n},Fo.value=null})}catch(n){t(lr.value)&&(Fo.value=ot(n))}}while(hl)})().finally(()=>Ri=null),Ri)}async function vm(){const e=ae.value,t=Vn.value.find(i=>i.name===e)?.path;let n;try{n=await lb()}catch(i){Ye.value=ot(i);return}e!==null&&n!==e&&Gt(`factory '${e}' was removed`);const r=Vn.value.find(i=>i.name===n);n!==null&&(n!==e||r?.path!==t)&&await Ti(n)}let wm=0,pl=null;const hb=()=>pe.value?.scenarios.map(e=>e.name)??[];async function eP(e,t){try{return{played:await yc(e,XC(t,hb())),error:null}}catch(n){const r=`The walk could not run: ${ot(n)}`;return(pl?.walk!==t||pl.text!==r)&&(pl={walk:t,text:r},Gt(r)),{played:null,error:ot(n)}}}async function tP(e,t,n){if(n===null||t.steps.length===0)return null;const r=sM(t,n.frames,hb()),i=nM(r);try{const s=await yc(e,r);return{text:mu(r),passed:s.passed,failures:s.failures.map(o=>`step ${o.step}: ${o.label}: ${o.message}`),placeholders:i}}catch(s){return{text:mu(r),passed:!1,failures:[ot(s)],placeholders:i}}}function kf(){const e=qn.value.length;Ze.value=Math.max(0,Math.min(Ze.value,e-1))}let zi=null,So=!1;function pb(){return zi!==null?(So=!0,zi):(zi=(async()=>{try{do So=!1,await nP()||(So=!0);while(So)}finally{zi=null}})(),zi)}async function nP(){const e=pe.value,t=fe.value;if(e===null||t===null)return _e(()=>{ci.value=null,gn.value=null,li.value=null,Zn.value=null}),!0;const{played:n,error:r}=await eP(e.definition,t);if(pe.value!==e||fe.value!==t)return!1;_e(()=>{ci.value=n,gn.value=r,li.value=t,kf()});const i=await tP(e.definition,t,n);return pe.value!==e||fe.value!==t?!1:(Zn.value=i,!0)}async function rP(){const e=pt.value,t=pe.value,n=ae.value;if(e===null||!e.ok||t===null)return;const r=++wm,i=await GC(t.definition,e.scenarios);ae.value!==n||r!==wm||(_e(()=>{Nt.value=i,fe.value===null&&!i.some(s=>s.name===dt.value)&&(dt.value=i[0]?.name??null),kf()}),await pb())}let bm;function nn(e){e&&Sn.value||(clearInterval(bm),sr.value=e,e&&(Ze.value>=qn.value.length-1&&(Ze.value=0),bm=setInterval(()=>{Ze.value>=qn.value.length-1?nn(!1):Ze.value++},1100/Hr.value)))}function iP(e){Hr.value=e,sr.value&&nn(!0)}function En(e){Sn.value||(sr.value&&nn(!1),Ze.value=Math.max(0,Math.min(e,qn.value.length-1)))}function mb(e,t=sP){e===dt.value&&fe.value===null||fe.value!==null&&fe.value.steps.length>0&&!t()||(nn(!1),_e(()=>{fe.value=null,ci.value=null,gn.value=null,li.value=null,Zn.value=null,dt.value=e,Ze.value=0}))}const sP=()=>globalThis.confirm("Discard your walk? Copy it as a scenario first to keep it.");async function oP(e){if(Sn.value)return;const t=Ze.value,n=fe.value;let r;if(n===null){const i=Hs.value;if(i===null||!i.ok){Gt(i===null?"Pick a scenario to take a step from":`${i.name} could not run, so there is no frame to step from`);return}r=YC(i.scenario,t)}else t>=n.baseSteps.length?r={...n,steps:n.steps.slice(0,t-n.baseSteps.length)}:r={...n,branchAt:t,baseSteps:n.baseSteps.slice(0,t),steps:[]};r={...r,steps:[...r.steps,e]},nn(!1),_e(()=>{fe.value=r,Zn.value=null}),await pb(),fe.value===r&&(Ze.value=Math.max(0,qn.value.length-1))}function aP(){const e=fe.value;e!==null&&(nn(!1),_e(()=>{fe.value=null,ci.value=null,gn.value=null,li.value=null,Zn.value=null,Nt.value?.some(t=>t.name===dt.value)||(dt.value=Nt.value?.[0]?.name??null),Ze.value=e.branchAt,kf()}))}async function cP(){const e=Zn.value;e!==null&&await vf(e.text,"The walk as a scenario","Copied the walk as a scenario: paste it to the agent to save")}const gb=K(null);let km="",ml=0;async function Su(){const e=++ml;try{const t=await Oa().get("/api/theme");if(!t.ok||e!==ml)return;const n=await t.json();if(e!==ml)return;gb.value=n.report;const r=Oa().theme();n.digest!==km&&r!==null&&(vI(r),km=n.digest)}catch{}}let Tu=null;function yb(e){Tu===null?ls.value=e:Tu(e)}function lP(){const e=()=>{vm().then(()=>$u()).catch(n=>{Ye.value=ot(n)}),ve.value==="board"&&di(),ve.value==="work-item"&&Os(),ve.value==="ticket"&&fi(),Su()};let t=!1;Tu=n=>{if(ls.value=n,!n){t=!0;return}t&&(t=!1,e())},Oa().subscribe(n=>{if(n.kind==="readable"){e();return}if(n.kind==="theme"){Gt("theme reloaded"),Su();return}if(n.kind==="factories"){Gt("factories reloaded"),vm();return}if(n.kind==="work-item"){ve.value==="work-item"&&n.key===St.value&&Os();return}if(n.factory===ae.value){if(n.kind==="work-items"||n.kind==="tickets"){ve.value==="board"&&di(),ve.value==="ticket"&&fi();return}Gt("definition reloaded"),$u()}})}function uP(){R();const e=xu.value,t=Te(null),n=Te(null);if(Ke(()=>{if(e!==null)return n.current=document.activeElement,t.current?.focus(),t.current?.select(),()=>{const s=n.current;s instanceof HTMLElement&&s.isConnected&&s.focus()}},[e]),e===null)return null;const r=()=>xu.value=null,i=/Mac|iPhone|iPad/.test(globalThis.navigator?.platform??"");return b("div",{className:"copy-box",role:"dialog","aria-modal":"true","aria-labelledby":"copy-box-title",onKeyDown:s=>{s.key==="Escape"&&(s.preventDefault(),r())},children:[m("h2",{id:"copy-box-title",children:e.what}),b("p",{id:"copy-box-help",children:["This page may not write the clipboard. The text is selected: press"," ",m("kbd",{children:i?"⌘C":"Ctrl+C"})," to copy it."]}),m("textarea",{ref:t,readOnly:!0,value:e.text,"aria-describedby":"copy-box-help",rows:Math.min(12,Math.max(3,e.text.split(`
`).length+Math.ceil(e.text.length/64))),onFocus:s=>s.currentTarget.select()}),m("div",{className:"copy-box-actions",children:m("button",{type:"button",onClick:r,children:"Done"})})]})}const Ia={interactive:{label:"Interactive",glyph:"◈",cls:"m-int",blurb:"an agent works with a person in the session"},dispatch:{label:"Dispatch",glyph:"⇉",cls:"m-dis",blurb:"a fresh agent gets a packet and works alone"},workflow:{label:"Workflow",glyph:"⚙",cls:"m-wf",blurb:"a swamp workflow runs; no agent judgement"},behavior:{label:"Behavior",glyph:"ƒ",cls:"m-me",blurb:"a swamp behavior's method runs; no agent judgement"},none:{label:"No work",glyph:"○",cls:"m-none",blurb:"nothing is done here"}},Is=e=>Ia[e??"none"]??Ia.none,Cs="data-target";function xf(e){const t=n=>{if(n.key!=="ArrowRight"&&n.key!=="ArrowLeft")return;const r=e.tabs.findIndex(([a])=>a===e.value),i=e.tabs.length,s=e.tabs[(r+(n.key==="ArrowRight"?1:i-1))%i][0];n.preventDefault(),e.onChange(s);const o=n.currentTarget;requestAnimationFrame(()=>o.querySelector(`[data-tab="${s}"]`)?.focus())};return m("div",{className:e.class??"tabs",role:"tablist","aria-label":e.label,onKeyDown:t,children:e.tabs.map(([n,r],i)=>m("button",{type:"button",role:"tab","data-tab":n,id:`tab-${n}`,"aria-selected":e.value===n,"aria-controls":e.controls,tabIndex:e.value===n||i===0&&!e.tabs.some(([s])=>s===e.value)?0:-1,onClick:()=>e.onChange(n),children:r},n))})}function Ms({target:e,label:t}){return R(),m("button",{type:"button",className:"copy",title:"Copy a reference to paste to the agent (c)","aria-label":`Copy reference to ${t}`,onClick:n=>{n.stopPropagation(),ab(e)},children:"⧉ Copy reference"})}function $f(e,t){if(e.key!=="c"||e.ctrlKey||e.metaKey||e.altKey)return!1;const r=e.target.closest(`[${Cs}]`)?.getAttribute(Cs),i=r?JSON.parse(r):t??null;return i===null?!1:(e.preventDefault(),ab(i),!0)}function Sf(e,t,n=!1){if(e===null||t===null||t===void 0)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),s=(o,a,c,l)=>n?o-c-(l-a)/2:o<c?o-c:o+a>c+l?a>l?o-c:o+a-(c+l):0;e.scrollTop+=s(i.top,i.height,r.top,e.clientHeight),e.scrollLeft+=s(i.left,i.width,r.left,e.clientWidth)}function Tf(e){Ke(()=>{const t=e.current;if(t===null)return;let n=0;const r=()=>{n=0;const c=t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1||document.activeElement===t?"0":null;t.getAttribute("tabindex")!==c&&(c===null?t.removeAttribute("tabindex"):t.setAttribute("tabindex",c))},i=()=>{n===0&&(n=requestAnimationFrame(r))},s=new ResizeObserver(i);s.observe(t);const o=new MutationObserver(i);return o.observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0}),t.addEventListener("blur",i),document.fonts?.ready.then(i),r(),()=>{s.disconnect(),o.disconnect(),t.removeEventListener("blur",i),cancelAnimationFrame(n)}},[])}const dP=450;let gl;function fP(e){clearInterval(gl);const t=matchMedia("(prefers-reduced-motion: reduce)").matches;if(e.length===0){Rn.value=null;return}Rn.value={stages:e,step:t?e.length-1:0},!t&&(gl=setInterval(()=>{const n=Rn.value;if(n===null||n.stages!==e||n.step>=e.length-1){clearInterval(gl);return}Rn.value={stages:e,step:n.step+1}},dP))}function hP(e){hn(uc(e)),fP(e.trace??(e.stage?[e.stage]:[]))}function pP(e,t){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;const n=[...e.currentTarget.querySelectorAll(`button.${t}`)],r=n.indexOf(e.target);if(r<0)return;const i=n[r+(e.key==="ArrowDown"?1:-1)];i!==void 0&&(e.preventDefault(),i.focus())}function mP(){R();const e=pt.value?.upgradedFrom??null;return b(ne,{children:[e!==null&&m(gP,{from:e}),m(yP,{})]})}function gP({from:e}){return R(),b("p",{className:"desc upgraded",children:["This file is written at schemaVersion ",e,". It is shown upgraded to"," ",zr,", as validate and work items read it, so paths name the upgraded form and are not marked in the source. The factory's next validate writes the upgrade into the file."]})}function yP(){R();const e=pt.value;if(e!==null&&!e.ok)return m(vP,{problems:e.problems});const t=pe.value;if(t===null)return null;if(t.findings.length===0)return b("div",{className:"insp",children:[m("p",{className:"all-clear",children:"✓ No findings"}),m("p",{className:"desc",children:"Every stage is reachable, every loop is bounded, no two exits can be taken without a person choosing, and every product a stage injects is produced on every path into it."})]});const n=xe(tn.value),r=t.findings.filter(i=>i.severity==="error").length;return b("div",{onKeyDown:i=>{$f(i)||pP(i,"finding")},children:[b("p",{className:"summary",children:[r," error",r===1?"":"s",", ",t.findings.length-r," ","warning",t.findings.length-r===1?"":"s",". Errors are problems a work item will hit; warnings are designs worth a second look."]}),m("ul",{className:"findings",children:t.findings.map((i,s)=>{const o=uc(i),a=xe(o)===n;return b("li",{className:a?"sel":"",children:[b("button",{type:"button",className:`finding ${i.severity}`,"aria-pressed":a,[Cs]:JSON.stringify(o),onClick:()=>hP(i),children:[m("span",{className:"sev",children:i.severity==="error"?"✖ ERROR":"▲ WARNING"}),m("code",{className:"code-name",children:i.code}),m("span",{className:"msg",children:i.message}),b("span",{className:"where",children:[i.path,i.range!==null?` · line ${i.range.line+1}`:"",i.trace?` · trace of ${i.trace.length}`:""]})]}),a&&m(Ms,{target:o,label:`the ${i.code} finding`})]},`${s}:${i.code}:${i.path}`)})})]})}function vP({problems:e}){return R(),b("div",{className:"problems",role:"alert",children:[m("p",{className:"summary",children:"The file does not pass the schema, so it was not analysed. The graph shows the last version that passed. The agent's next edit reloads it."}),m("ul",{className:"findings",children:e.map((t,n)=>m("li",{children:b("div",{className:"finding error",children:[m("span",{className:"sev",children:"✖ SCHEMA"}),m("code",{className:"code-name",children:t.path}),m("span",{className:"msg",children:t.message}),t.range!==null&&b("span",{className:"where",children:["line ",t.range.line+1]})]})},n))})]})}const wP={before:[],after:[]},xm=12,bP=()=>globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;function vb(e,t){const n=e.getBoundingClientRect();return t==="x"?[n.left+e.clientLeft,n.left+e.clientLeft+e.clientWidth]:[n.top+e.clientTop,n.top+e.clientTop+e.clientHeight]}function kP(e,t){return[...e.querySelectorAll("[data-cue]")].map(n=>{const r=n.getBoundingClientRect(),i=n.getAttribute("data-cue");return{id:i,name:n.getAttribute("data-cue-name")??i,start:t==="x"?r.left:r.top,end:t==="x"?r.right:r.bottom}})}function wb(e,t){const n=Te(null);Ke(()=>{const r=e.current;n.current?.el!==r&&(n.current?.undo(),n.current=r===null?null:{el:r,undo:t(r)})}),Ke(()=>()=>n.current?.undo(),[])}function bb(e,t){const[n,r]=gi({}),i=Te(""),s=Te(0),o=()=>{cancelAnimationFrame(s.current),s.current=requestAnimationFrame(()=>{const a=e.current;if(a===null)return;const c={};for(const u of t){const[f,d]=vb(a,u),h=kP(a,u),y=new Map(h.map(w=>[w.id,w.name])),{before:p,after:g}=kM(h,f,d),v=w=>w.map(x=>({id:x,name:y.get(x)}));c[u]={before:v(p),after:v(g)}}const l=JSON.stringify(c);l!==i.current&&(i.current=l,r(c))})};return Ke(o),wb(e,a=>{a.addEventListener("scroll",o,{passive:!0});const c=new ResizeObserver(o);return c.observe(a),()=>{a.removeEventListener("scroll",o),c.disconnect(),cancelAnimationFrame(s.current)}}),n}function xP(e,t,n,r){const i=e.querySelector(`[data-cue="${CSS.escape(t)}"]`);if(i===null)return;const s=i.getBoundingClientRect(),[o,a]=vb(e,n),[c,l]=n==="x"?[s.left,s.right]:[s.top,s.bottom],u=r==="before"?c-o-xm:l-a+xm;e.scrollBy({[n==="x"?"left":"top"]:u,behavior:bP()?"instant":"smooth"})}const $P={x:{before:"◀",after:"▶"},y:{before:"▲",after:"▼"}},SP={x:{before:"to the left",after:"to the right"},y:{before:"above",after:"below"}};function _u(e){R();const{box:t,hidden:n,axis:r,side:i,noun:s}=e,o=n?.[i]??wP[i];if(o.length===0)return null;const a=i==="before"?o[o.length-1]:o[0],c=`${o.length} ${s}${o.length===1?"":"s"}`,l=`${c} ${SP[r][i]}: ${o.map(f=>f.name).join(", ")}. Show ${a.name}`,u=$P[r][i];return b("button",{type:"button",className:`edge-cue cue-${r} cue-${i}`,"aria-label":l,title:l,onClick:()=>t.current&&xP(t.current,a.id,r,i),children:[i==="before"&&m("span",{"aria-hidden":"true",children:u}),m("span",{"aria-hidden":"true",children:c}),i==="after"&&m("span",{"aria-hidden":"true",children:u})]})}const TP=17,_P=7.3,$m=(e,t=TP)=>e.length>t?`${e.slice(0,Math.max(1,t-1))}…`:e;function NP(){const e=nb.value,t=new Map;return e===null||$I(e).forEach((n,r)=>t.set(xe(n),`gt-${r}`)),t}function EP(e,t){if(t!==void 0)return t;const[n,r]=Ss(e);if(n==="globalTransitions")return Tt;if(n==="stages"&&typeof r=="number")return Tr.value?.view.stages[r]?.id}const kb=()=>globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;function AP(e,t){if(e===null||t===null)return;const n=e.getBoundingClientRect(),r=t.getBoundingClientRect();r.left>=n.left&&r.right<=n.right&&r.top>=n.top&&r.bottom<=n.bottom||e.scrollBy({left:r.left+r.width/2-(n.left+n.width/2),top:r.top+r.height/2-(n.top+n.height/2),behavior:kb()?"instant":"smooth"})}const Sm="http://www.w3.org/2000/svg";function OP(e,t,n){const r=document.createElementNS(Sm,"circle");r.setAttribute("r","6"),r.setAttribute("class","token");const i=document.createElementNS(Sm,"path");i.setAttribute("d",e.getAttribute("d")??""),i.setAttribute("class","token-trail"),t.append(i,r);const s=e.getTotalLength();i.style.strokeDasharray=`${s}`;const o=performance.now(),a=Math.min(900,380+s*.6)/n,c=l=>{const u=Math.min(1,(l-o)/a),f=1-Math.pow(1-u,3),d=e.getPointAtLength(f*s);if(r.setAttribute("cx",String(d.x)),r.setAttribute("cy",String(d.y)),i.style.strokeDashoffset=`${s*(1-f)}`,u<1){requestAnimationFrame(c);return}r.remove(),i.classList.add("fade"),setTimeout(()=>i.remove(),700)};requestAnimationFrame(c)}function xb(e,t,n,r){if(!r)return e.taken.get(Ns(t,n))??0;let i=0;for(const[s,o]of e.taken)s.endsWith(`:${n}`)&&(i+=o);return i}function $b(e,t){e===null||t===null||(fr.value=zl(t,e.getBoundingClientRect()))}const Tm=["x","y"];function _f(){R();const e=wr.value,t=Tr.value,n=Te(null),r=Te(null),i=Te(null),s=Te(null),o=NP(),a=tn.value,c=xe(a),l=o.get(c),u=PM.value,f=Ze.value,d=bb(n,Tm);if(Ke(()=>{n.current&&hm(n.current.getBoundingClientRect())},[gf.value,ui.value]),wb(n,k=>{const T=new ResizeObserver(()=>hm(k.getBoundingClientRect()));return T.observe(k),()=>T.disconnect()}),Ke(()=>{if(e===null||t===null)return;const k=`${t.file}:${e.orientation}`;r.current!==k&&(r.current=k,$b(n.current,e))},[e,t?.file]),Ke(()=>{l!==void 0&&Sf(n.current,document.getElementById(l))},[l]),Ke(()=>{if(u===null){s.current=null;return}const k=n.current?.querySelector(`[data-stage="${CSS.escape(u.current)}"]`);AP(n.current,k??null);const T=s.current!==null&&f===s.current+1;if(s.current=f,!T||u.moved===null||kb())return;const{from:I,transition:N}=u.moved,S=n.current?.querySelector(`path.edge[data-exit="${CSS.escape(Ns(I,N))}"]`)??n.current?.querySelector(`path.edge[data-exit="${CSS.escape(Ns(Tt,N))}"]`);S&&i.current&&OP(S,i.current,Hr.value)},[u,f]),e===null||t===null)return m("div",{className:"canvas empty-graph"});const h=e.orientation==="down",y=new Map;for(const k of t.findings){const T=EP(k.path,k.stage);if(T===void 0)continue;const I=y.get(T)??{e:0,w:0};k.severity==="error"?I.e++:I.w++,y.set(T,I)}const p=Rn.value,g=new Map,v=new Set;p!==null&&p.stages.slice(0,p.step+1).forEach((k,T)=>{g.has(k)||g.set(k,T+1),T>0&&v.add(`${p.stages[T-1]}>${k}`)});const w=a?.kind==="exit"||a?.kind==="gate"?`${a.stage??Tt}:${a.exit}`:null,x=k=>{const T=a?.kind==="finding"?null:a;if($f(k,T))return;const I=nb.value;if(I===null)return;const N=_I(I,T,k.key);N!==null&&(k.preventDefault(),hn(N))},_=k=>T=>{T.stopPropagation(),hn(k),n.current?.focus({preventScroll:!0})};return b("div",{className:"canvas-box",children:[m("div",{className:`canvas${rb.value?" stale":""}${ve.value==="work-item"?" on-item":""}`,ref:n,tabIndex:0,role:"tree","aria-label":"Stages by tracker status, with their exits and gates","aria-activedescendant":l,onKeyDown:x,onClick:()=>hn(null),children:b("svg",{className:"graph",viewBox:`0 0 ${e.width} ${e.height}`,width:Math.round(e.width*fr.value),height:Math.round(e.height*fr.value),xmlns:"http://www.w3.org/2000/svg",role:"presentation",children:[m("defs",{children:["forward","loop","global","hot"].map(k=>m("marker",{id:`arrow-${k}`,className:`arrow-${k}`,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"7",markerHeight:"7",orient:"auto-start-reverse",children:m("path",{d:"M0,1 L9,5 L0,9 z"})},k))}),m("g",{role:"presentation",children:e.lanes.map(k=>b("g",{className:"lane",children:[m("rect",{className:"lane-band",x:k.x,y:k.y,width:k.w,height:k.h}),m("rect",{className:"lane-tick",x:k.x,y:k.y,width:h?k.w:3,height:h?3:k.h})]},k.key))}),m("g",{role:"presentation",children:e.edges.map(k=>{const T=v.has(`${k.from}>${k.to}`),I=k.kind==="global"?t.view.globalTransitions.find(M=>M.path===k.path)?.name:t.view.stages.find(M=>M.id===k.from)?.transitions.find(M=>M.path===k.path)?.name,N=`${k.from}:${I}`,S=u!==null&&I!==void 0&&xb(u,k.from,I,k.kind==="global")>0,O=["edge",`k-${k.kind}`,k.humanStop?"human":"",T?"trace":"",N===w?"sel":"",S?"taken":""].filter(Boolean).join(" ");return m("path",{className:O,d:k.d,"data-exit":N,markerEnd:`url(#arrow-${T?"hot":k.kind})`},k.id)})}),m("g",{role:"presentation",children:e.lanes.map(k=>{const T=k.key?`status: ${k.key}`:"no tracker status";if(h)return b("g",{className:"lane",children:[m("rect",{className:"lane-label-bg",x:k.x+4,y:k.y+7,width:k.w-8,height:"34"}),m("text",{className:"lane-label",x:k.x+12,y:k.y+21,children:k.label}),m("text",{className:"lane-key",x:k.x+12,y:k.y+35,children:T})]},k.key);const I=k.label.length*10.2+T.length*6.1+34;return b("g",{className:"lane",children:[m("rect",{className:"lane-label-bg",x:"6",y:k.y+6,width:I,height:"20"}),b("text",{className:"lane-label",x:"14",y:k.y+20,children:[k.label,m("tspan",{className:"lane-key",dx:"12",children:T})]})]},k.key)})}),m("g",{role:"group",children:[...e.tiles.values()].map(k=>m(IP,{tile:k,ids:o,selKey:c,selExit:w,findings:y.get(k.id),traced:g.get(k.id),isChanged:ve.value!=="work-item"&&wc.value.has(k.id),sim:u,pick:_},k.id))}),m("g",{className:"fx",ref:i,role:"presentation"})]})}),["before","after"].flatMap(k=>Tm.map(T=>m(_u,{box:n,hidden:d[T],axis:T,side:k,noun:"stage"},`${T}-${k}`)))]})}function IP(e){R();const{tile:t,ids:n,selKey:r,pick:i,sim:s}=e,o=Tr.value,a=t.kind==="any",c=t.stage,l=Is(a?void 0:c.work?.mode),u=a?{kind:"any"}:{kind:"stage",stage:t.id},f=xe(u)===r,d=e.selExit?.startsWith(`${t.id}:`)??!1,{x:h,y,w:p,h:g}=t,v=s!==null&&s.current===t.id,w=s===null||a?0:s.entries[t.id]??0,x=["tile",l.cls,a?"any":"",c?.terminal?"terminal":"",f?"sel":"",d?"inside":"",e.isChanged?"changed":"",e.traced!==void 0?"traced":"",v?"sim-current":"",s!==null&&!a&&w===0?"sim-unvisited":""].filter(Boolean).join(" "),_=a?"Any stage":t.id,k=a?"Any stage: global exits, open from every stage but the last":`Stage ${t.id}, ${l.label}${c.initial?", entry":""}${c.terminal?", terminal":""}, ${c.transitions.length} exits${e.isChanged?", changed since you last looked":""}${e.findings?`, ${e.findings.e} errors, ${e.findings.w} warnings`:""}${v?", the work item is here":""}${w>0?`, entered ${w} time${w===1?"":"s"}`:""}`,T=[];c?.initial&&T.push({text:"Entry",cls:"c-entry"}),c?.terminal&&T.push({text:"End",cls:"c-end"}),e.findings?.e&&T.push({text:`${e.findings.e} err`,cls:"c-err"}),e.findings?.w&&T.push({text:`${e.findings.w} warn`,cls:"c-warn"}),e.isChanged&&T.push({text:"Changed",cls:"c-changed"});let I=h+p-8;const N=T.map(O=>{const M=O.text.length*6.4+10;I-=M;const P=I;return I-=4,{...O,x:P,w:M}}),S=a?o.definition.globalTransitions??[]:o.definition.stages.find(O=>O.id===t.id)?.transitions??[];return b("g",{className:x,id:n.get(xe(u)),"data-stage":a?void 0:t.id,"data-cue":a?void 0:t.id,role:"treeitem","aria-level":1,"aria-selected":f,"aria-label":k,onClick:i(u),children:[m("title",{children:a?"Any stage":t.id}),m("rect",{className:"frame",x:h,y,width:p,height:g}),m("clipPath",{id:`${n.get(xe(u))}-clip`,children:m("rect",{className:"frame-clip",x:h-.5,y:y-.5,width:p+1,height:g+1})}),m("rect",{className:"stripe",x:h,y,width:"3",height:g,clipPath:`url(#${n.get(xe(u))}-clip)`}),m("text",{className:a?"t-name t-any":"t-name",x:h+14,y:y+21,children:$m(_)}),m("text",{className:"t-mode",x:h+14,y:y+38,children:a?"✱ Global exits":`${l.glyph} ${l.label}${c.terminal?"":` · ⟳${c.maxCycles}`}`}),N.map(O=>b("g",{className:`chip ${O.cls}`,children:[m("rect",{x:O.x,y:y+8,width:O.w,height:"15",rx:"2"}),m("text",{x:O.x+O.w/2,y:y+19,children:O.text})]},O.text)),w>0&&b("g",{className:"entry-badge",children:[m("circle",{cx:h-2,cy:y-2,r:"10"}),m("text",{x:h-2,y:y+2,children:`×${w}`})]}),e.traced!==void 0&&b("g",{className:"trace-badge",children:[m("circle",{cx:h-2,cy:y-2,r:"10"}),m("text",{x:h-2,y:y+2,children:e.traced})]}),f&&m(MP,{x:h,y,w:p,h:g}),m("line",{className:"sep",x1:h+10,x2:h+p-10,y1:y+es-3,y2:y+es-3}),t.exits.length>0&&m("g",{role:"group",children:t.exits.map((O,M)=>{const P=O.t,H={kind:"exit",stage:a?null:t.id,exit:P.name},oe=y+es+M*Vr,le=xe(H)===r,q=s!==null&&(v||a&&O.global)?s.exits.get(P.name):void 0,he=s===null?0:xb(s,t.id,P.name,O.global),Le=s?.refused!==null&&s?.refused!==void 0&&s.refused.transition===P.name&&(O.global||s.refused.from===t.id),Me=["exit",P.humanStop?"human":"",P.conditionalHumanStop?"cond":"",P.loop?"loop":"",O.global?"global":"",le?"sel":"",q!==void 0?`st-${q.state}`:"",Le?"refused":""].filter(Boolean).join(" "),gt=`Exit ${P.name} to ${P.to}${P.humanStop?", a person decides":""}${P.conditionalHumanStop?", a person decides when a condition holds":""}${P.manual?", manual":""}${P.loop?", loops back":""}, ${P.gates.length} gate${P.gates.length===1?"":"s"}${q!==void 0?`, ${_s[q.state]}`:""}${he>0?`, taken ${he} time${he===1?"":"s"}`:""}${Le?", refused just now":""}`,rn=P.manual?"✋":P.loop?"↺":O.global?"⚠":"→",_r=S.find(Fe=>Fe.name===P.name)?.gates??[],E=Math.min(8,80/Math.max(1,P.gates.length)),V=h+p-16-E*P.gates.length,G=Math.floor((V-4-(h+28))/_P),Ie=P.gates.map((Fe,Be)=>({gate:Fe,k:Be,at:h+p-16-E*(P.gates.length-Be)}));return b("g",{className:Me,id:n.get(xe(H)),role:"treeitem","aria-level":2,"aria-selected":le,"aria-label":gt,onClick:i(H),children:[m("title",{children:`${P.name} → ${P.to}${q!==void 0?`
${_s[q.state]}${q.failures.map(Fe=>`
· ${Fe}`).join("")}`:""}`}),m("rect",{className:"row",x:h+4,y:oe+1,width:p-8,height:Vr-2}),m("text",{className:"e-lead",x:h+14,y:oe+16,children:rn}),m("text",{className:"e-name",x:h+28,y:oe+16,children:$m(P.name,G)}),he>0&&m("text",{className:"e-taken",x:h+p+8,y:oe+16,children:`×${he}`}),Ie.length>0&&m("g",{role:"group",children:Ie.map(({gate:Fe,k:Be,at:Tn})=>{const Ue={kind:"gate",stage:H.stage,exit:P.name,gate:lc(_r,Be)};return m(CP,{gate:Fe,x:Tn,y:oe,id:n.get(xe(Ue)),selected:xe(Ue)===r,onClick:i(Ue)},Be)})}),m("circle",{className:"port",cx:O.x,cy:O.y,r:"4.5"})]},P.path)})})]})}function CP(e){R();const{gate:t,x:n,y:r}=e,i=t.type==="human-approval",s=i&&t.when!==void 0;return b("g",{className:`gate${e.selected?" sel":""}`,id:e.id,role:"treeitem","aria-level":3,"aria-selected":e.selected,"aria-label":`Gate: ${t.text}${s?`, when ${t.when}`:""}`,onClick:e.onClick,children:[m("title",{children:t.text}),m("rect",{className:"pip-hit",x:n-1,y:r+2,width:"8",height:Vr-4}),i?m("path",{className:`pip ${s?"pip-cond":"pip-human"}`,d:`M${n+3},${r+8} l3.5,3.5 l-3.5,3.5 l-3.5,-3.5z`}):m("rect",{className:"pip",x:n,y:r+9,width:"6",height:"6"})]})}function MP({x:e,y:t,w:n,h:r}){R();const i=9,s=5;return b("g",{className:"brackets",children:[m("path",{d:`M${e-s},${t-s+i} V${t-s} H${e-s+i}`}),m("path",{d:`M${e+n+s-i},${t-s} H${e+n+s} V${t-s+i}`}),m("path",{d:`M${e-s},${t+r+s-i} V${t+r+s} H${e-s+i}`}),m("path",{d:`M${e+n+s-i},${t+r+s} H${e+n+s} V${t+r+s-i}`})]})}const PP=["x"],xc=new Map;function jP(e){const t=`${e.count} of ${e.limit}`+(e.granted>0?` + ${e.granted} granted`:"");return e.kind==="dispatch-cap"?`PARKED: dispatch cap, ${t}`:`PARKED: cycle limit on ${e.to} (${t}), exit ${e.transition}`}function RP(e){R();const{card:t,stage:n,row:r,stale:i,tabStop:s}=e,o=ai.value,a=gu(t.enteredAt,o),c=t.waiting===null?null:gu(t.waiting.since,o),l=uM(t),u=en({view:"work-item",key:t.key}),f=h=>{h.button!==0||h.metaKey||h.ctrlKey||h.shiftKey||h.altKey||(h.preventDefault(),Hn({view:"work-item",key:t.key}))},d=["card",t.waiting!==null?"waiting":"",t.parked.length>0?"parked":"",i?"stale":""].filter(h=>h!=="").join(" ");return m("li",{children:b("a",{className:d,href:u,"data-stage":n,"data-row":r,tabIndex:s?0:-1,onClick:f,onFocus:()=>xc.set(n,r),children:[m("span",{className:`card-title${t.title===null?" untitled":""}`,children:t.title??Lw(t.key,t.trackerRef)}),(l.key!==""||l.ref!==null)&&b("span",{className:"card-head",children:[m("span",{className:"card-key",title:l.key||void 0,children:l.key}),l.ref!==null&&m("span",{className:"card-ref",title:l.ref,children:l.ref})]}),b("span",{className:"card-meta",children:[a===null?"in stage: time unknown":`in stage ${_a(a)}`,t.cycle>1&&` · cycle ${t.cycle}`]}),t.waiting!==null&&b("span",{className:"badge b-wait",children:["WAITING ON A PERSON",c!==null&&` ${_a(c)}`,t.waiting.exits.length>0&&`: ${t.waiting.exits.map(h=>h.gateIds.length>0?`${h.transition} (${h.gateIds.join(", ")})`:h.transition).join("; ")}`]}),t.parked.map((h,y)=>m("span",{className:"badge b-park",children:jP(h)},y)),t.parksPending===!0&&m("span",{className:"card-pending",children:"whether a cycle limit parks it is still being worked out"}),i&&m("span",{className:"badge b-stale",children:"STALE PIN: an older definition than the factory's"}),t.problem!==void 0&&m("span",{className:"card-problem",children:t.problem})]})})}function zP(e){R();const{card:t,column:n,factory:r,row:i,tabStop:s}=e,o=gu(t.createdAt,ai.value),a={view:"ticket",factory:r,id:t.id},c=u=>{u.button!==0||u.metaKey||u.ctrlKey||u.shiftKey||u.altKey||(u.preventDefault(),Hn(a))},l=[t.type,o===null?null:`filed ${_a(o)} ago`].filter(u=>u!==null).join(" · ");return m("li",{children:b("a",{className:"card ticket-card",href:en(a),"data-stage":n,"data-row":i,tabIndex:s?0:-1,onClick:c,onFocus:()=>xc.set(n,i),children:[m("span",{className:"card-title",children:t.title}),m("span",{className:"card-head",children:m("span",{className:"card-key",title:t.display,children:t.display})}),l!==""&&m("span",{className:"card-meta",children:l}),t.relations.length>0&&m("span",{className:"card-rel",children:t.relations.map(u=>`${Bw(u)} ${u.display}`).join(" · ")}),vM(t)&&b("span",{className:"badge b-claim",children:["CLAIMED as ",t.key,t.factory!==r&&` for ${t.factory}`,": start not run"]}),t.previous!==null&&b("span",{className:"card-meta",children:["earlier: ",t.previous.key," (",t.previous.stage,")"]})]})})}function Sb(e,t){const n=new Set(Pn.value);t?n.add(e):n.delete(e),Pn.value=n,requestAnimationFrame(()=>document.querySelector(`[data-cue="${CSS.escape(e)}"] ${t?".rail-close":".rail-open"}`)?.focus())}function Tb(e){R();const{id:t,headingId:n,name:r,total:i,noun:s,note:o,terminal:a}=e,c=`${r}: ${i} ${s}${o?`, ${o}`:""}. Open`;return m("section",{className:`col rail${a?" terminal":""}`,"aria-labelledby":n,"data-cue":t,"data-cue-name":r,children:m("h2",{id:n,className:"rail-head",children:b("button",{type:"button",className:"rail-open","aria-expanded":"false","aria-label":c,title:c,onClick:()=>Sb(t,!0),children:[m("span",{className:"col-count",children:i}),m("span",{className:"rail-name",children:r})]})})})}function _b({id:e,name:t}){return R(),m("button",{type:"button",className:"rail-close","aria-expanded":"true","aria-label":`Close ${t} to a strip`,title:`Close ${t} to a strip`,onClick:()=>Sb(e,!1),children:"◂"})}function DP({col:e,factory:t}){R();const n=`tickets-${e.id.slice(1)}`,r=Kw(e.id);return Uw({id:r,cards:e.cards},Pn.value)?m(Tb,{id:r,headingId:n,name:e.name,total:e.total,noun:"ticket(s)"}):b("section",{className:"col tickets","aria-labelledby":n,"data-cue":r,"data-cue-name":e.name,children:[b("h2",{id:n,className:"col-head",children:[m("span",{className:"col-name",children:e.name}),b("span",{className:"col-count",children:[e.total,m("span",{className:"sr-only",children:" ticket(s)"})]}),e.cards.length===0&&m(_b,{id:r,name:e.name})]}),e.total===0&&m("p",{className:"col-note",children:e.id===Fw?"no ticket is claimed and waiting to start":"no tickets waiting"}),m("ul",{className:"col-cards",children:e.cards.map((i,s,o)=>m(zP,{card:i,column:e.id,factory:t,row:s,tabStop:s===Math.min(xc.get(e.id)??0,o.length-1)},i.id))}),e.cards.length<e.total&&b("button",{type:"button",className:"more",onClick:()=>Mn.value={...Mn.value,[e.id]:e.cards.length+vc},children:["Show more (",e.total-e.cards.length," more)"]})]})}function LP(e){const t=e.target.closest("a.card");if(t===null)return;const n=[...e.currentTarget.querySelectorAll(".col-cards")].filter(l=>l.querySelector("a.card")!==null),r=t.closest(".col-cards"),i=r===null?-1:n.indexOf(r);if(i<0)return;const s=l=>[...l.querySelectorAll("a.card")],o=s(n[i]),a=o.indexOf(t);let c;switch(e.key){case"ArrowDown":c=o[Math.min(a+1,o.length-1)];break;case"ArrowUp":c=o[Math.max(a-1,0)];break;case"Home":c=o[0];break;case"End":c=o.at(-1);break;case"ArrowRight":case"ArrowLeft":{const l=n[i+(e.key==="ArrowRight"?1:-1)];if(l===void 0)break;const u=s(l);c=u[Math.min(a,u.length-1)];break}default:return}e.preventDefault(),!(c===void 0||c===t)&&(t.tabIndex=-1,c.tabIndex=0,c.focus())}function FP(){R();const e=Na.value,t=r=>{Na.value={...e,...r},Mn.value={}},n=(r,i)=>b("label",{className:"filter",children:[m("input",{type:"checkbox",checked:e[r],onChange:s=>t({[r]:s.currentTarget.checked})}),i]});return b("div",{className:"board-tools",role:"group","aria-label":"Filter work items",children:[n("waiting","Waiting on a person"),n("parked","Parked"),n("stalePin","Stale pin"),b("label",{className:"filter search",children:[m("span",{children:"Search"}),m("input",{type:"search",value:e.text,placeholder:"key or title",onChange:r=>t({text:r.currentTarget.value})})]}),m("span",{className:"sep"}),oi.value?.data.supported&&b("label",{className:"filter",children:[m("input",{type:"checkbox",checked:wu.value,onChange:r=>wu.value=r.currentTarget.checked}),"Show claimed"]}),b("label",{className:"filter",children:[m("input",{type:"checkbox",checked:Ea.value,onChange:r=>Ea.value=r.currentTarget.checked}),"Show finished"]})]})}function BP(){R();const e=Te(null),t=bb(e,PP),n=ds.value,r=pe.value,i=wr.value,s=r?.view.digest??null,o=i===null||r===null?[]:lM(i,d=>r.definition.stages.find(h=>h.id===d)?.terminal===!0),a=n===null?[]:hM(o,n.items,{filter:Na.value,currentDigest:s,showFinished:Ea.value,shown:Mn.value}),c=n?.items.length??0,l=a.reduce((d,h)=>d+h.total,0),u=oi.value?.factory===ae.value?oi.value?.data??null:null,f=gM(u,{filter:Na.value,showClaimed:wu.value,shown:Mn.value});return Ke(()=>{const d=bM(Pn.value,[...f.map(h=>({id:Kw(h.id),cards:h.cards})),...a.map(h=>({id:lm(h.stage),cards:h.cards}))]);d!==Pn.value&&(Pn.value=d)}),b("section",{className:"board-mode",id:"mode-panel","aria-label":"Board",children:[m(FP,{}),Ye.value!==null&&m("div",{className:"problem",children:Ye.value}),dr.value!==null&&b("div",{className:"problem",children:["The work items could not be read: ",dr.value]}),n!==null&&n.problems.length>0&&b("div",{className:"problem",children:[n.problems.length," work item(s) could not be read in full:",m("ul",{children:n.problems.map(d=>b("li",{children:[m("code",{children:d.key}),": ",d.error]},d.key))})]}),Es.value!==null&&b("div",{className:"problem",children:["The tickets with no work item could not be read: ",Es.value]}),u!==null&&u.supported&&u.problems.length>0&&b("div",{className:"problem",children:[u.problems.length," ticket record(s) on ",u.tracker," ","could not be read:",m("ul",{children:u.problems.map(d=>b("li",{children:[m("code",{children:d.key}),": ",d.error]},d.key))})]}),b("div",{className:"board-head",children:[m(_u,{box:e,hidden:t.x,axis:"x",side:"before",noun:"column"}),m("p",{className:"board-count",role:"status","aria-live":"polite",children:n===null?ae.value===null||dr.value!==null?"":"Reading work items…":c===0?`No work items in ${n.factory} yet.`:l===c?`${c} work item(s)`:`${l} of ${c} work item(s) match`}),m(_u,{box:e,hidden:t.x,axis:"x",side:"after",noun:"column"})]}),b("div",{className:"board",ref:e,onKeyDown:LP,children:[ae.value!==null&&f.map(d=>m(DP,{col:d,factory:ae.value},d.id)),a.map(d=>{const h=`col-${d.stage}`,y=lm(d.stage),p=d.terminal&&!Ea.value,g=p&&d.total>0?"finished: Show finished lists them":void 0;return Uw({id:y,cards:d.cards},Pn.value)?m(Tb,{id:y,headingId:h,name:d.stage,total:d.total,noun:"work item(s)",note:g,terminal:d.terminal},d.stage):b("section",{className:`col${d.terminal?" terminal":""}${d.known?"":" unknown"}`,"aria-labelledby":h,"data-cue":y,"data-cue-name":d.stage,children:[b("h2",{id:h,className:"col-head",children:[m("span",{className:"col-name",children:d.stage}),b("span",{className:"col-count",children:[d.total,m("span",{className:"sr-only",children:" work item(s)"})]}),d.cards.length===0&&m(_b,{id:y,name:d.stage})]}),!d.known&&m("p",{className:"col-note",children:"not in the factory's current definition"}),g!==void 0&&m("p",{className:"col-note",children:g}),m("ul",{className:"col-cards",children:d.cards.map((v,w,x)=>m(RP,{card:v,stage:d.stage,row:w,tabStop:w===Math.min(xc.get(d.stage)??0,x.length-1),stale:Dw(v,s)},v.key))}),d.cards.length<d.total&&!p&&b("button",{type:"button",className:"more",onClick:()=>Mn.value={...Mn.value,[d.stage]:d.cards.length+vc},children:["Show more (",d.total-d.cards.length," more)"]})]},d.stage)})]})]})}const yn=e=>e._zod.def;function UP(e){let t=e;for(;t!==void 0;){const n=t.meta();if(n?.description!==void 0)return n;const r=yn(t);t=r.type==="optional"?r.innerType:void 0}}function hr(e){let t=e;for(;;){const n=yn(t);if(n.type==="optional")t=n.innerType;else if(n.type==="pipe")t=n.out;else return t}}function Nu(e){const t=yn(hr(e));return t.type==="enum"?Object.values(t.entries??{}):t.type==="literal"?t.values??[]:[]}function KP(e){const t=yn(hr(e));switch(t.type){case"string":return"text";case"number":return"number";case"boolean":return"boolean";case"enum":case"literal":return"choice";case"array":return"list";case"record":return"map";case"object":return"object";case"union":case"unknown":return"value";default:throw new Error(`field_docs: unhandled zod type '${t.type}'`)}}function Eu(e,t){const n=yn(e),r=[],i=[];for(const s of n.options??[]){const o=yn(hr(s));if(o.type==="literal"){r.push(...o.values??[]);continue}if(o.type!=="object")continue;const a=o.shape??{},c=n.discriminator!==void 0?String(Nu(a[n.discriminator])[0]):Object.keys(a).join(", "),l=n.discriminator===void 0?t:t.endsWith("[]")?`${t.slice(0,-2)}[${c}]`:`${t}[${c}]`;i.push({tag:c,description:s.meta()?.description,fields:Ca(s,l)})}return{values:r,variants:i}}function VP(e,t,n){const r=n===""?e:`${n}.${e}`,i=UP(t),s=yn(hr(t)),o={name:e,path:r,description:i?.description??"",required:!t._zod.optin,requiredInModes:i?.requiredInModes===!0,shape:KP(t)};i?.default!==void 0&&(o.default=i.default),i?.defaultText!==void 0&&(o.defaultText=i.defaultText),i?.group!==void 0&&(o.group=i.group),i?.kind!==void 0&&(o.kind=i.kind),i?.modes!==void 0&&(o.modes=i.modes);const a=Nu(t);if(a.length>0&&(o.values=a),s.type==="object"&&(o.fields=Ca(t,r)),s.type==="array"){const c=hr(s.element),l=yn(c),u=`${r}[]`;l.type==="object"&&(o.fields=Ca(c,u)),l.type==="union"&&(o.variants=Eu(c,u).variants);const f=Nu(c);f.length>0&&(o.values=f)}if(s.type==="union"){const{values:c,variants:l}=Eu(hr(t),r);c.length>0&&(o.values=c),l.length>0&&(o.variants=l)}return o}function Ca(e,t=""){const n=yn(hr(e));if(n.type!=="object")throw new Error(`field_docs: '${t}' is not an object (${n.type})`);return Object.entries(n.shape??{}).map(([r,i])=>VP(r,i,t))}const Nf=Ca(Rv);Nf.find(e=>e.name==="work").fields;const Nb=Eu(Av,"gates[]").variants;function ZP(e){return e.default!==void 0?String(e.default):e.defaultText}const Fn=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),qP=6,yl=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Au=e=>typeof e=="string"?e:JSON.stringify(e);function Ma(e){if(Array.isArray(e.enum))return`one of ${e.enum.map(Au).join(", ")}`;if("const"in e)return`exactly ${Au(e.const)}`;if(typeof e.$ref=="string")return`see ${e.$ref}`;for(const i of["oneOf","anyOf"]){const s=e[i];if(Array.isArray(s))return`${i==="oneOf"?"one of":"any of"}: ${s.map(a=>Fn(a)?Ma(a):"any").join(" | ")}`}const t=e.type,n=Array.isArray(t)?t.join(" or "):typeof t=="string"?t:Fn(e.properties)?"object":"any";if(n==="array"&&Fn(e.items))return`array of ${Ma(e.items)}`;const r=[];return typeof e.minimum=="number"&&r.push(`≥ ${e.minimum}`),typeof e.maximum=="number"&&r.push(`≤ ${e.maximum}`),r.length>0?`${n} ${r.join(" ")}`:n}function Eb(e){const t=[];return typeof e.format=="string"&&t.push(`format ${e.format}`),typeof e.pattern=="string"&&t.push(`matches ${e.pattern}`),typeof e.minLength=="number"&&e.minLength>0&&t.push(`at least ${yl(e.minLength,"character")}`),typeof e.maxLength=="number"&&t.push(`at most ${yl(e.maxLength,"character")}`),typeof e.minItems=="number"&&e.minItems>0&&t.push(`at least ${yl(e.minItems,"item")}`),e.uniqueItems===!0&&t.push("no repeats"),"default"in e&&t.push(`default ${Au(e.default)}`),(Fn(e.properties)||e.type==="object")&&e.additionalProperties===!1&&t.push("no other fields"),t}function Ab(e,t){if(t>=qP)return[];const n=e.type==="array"&&Fn(e.items)?e.items:e,r=n.properties;if(!Fn(r))return[];const i=new Set(Array.isArray(n.required)?n.required.map(String):[]);return Object.entries(r).map(([s,o])=>{const a=Fn(o)?o:{},c={name:s,type:o===!0?"any":o===!1?"never":Ma(a),required:i.has(s),notes:Eb(a),children:Ab(a,t+1)};return typeof a.description=="string"&&(c.description=a.description),c})}function Ob(e){const t=Fn(e)?e:{},n=Ab(t,0),r=Eb(t),i={summary:[Ma(t),...r].join(", "),fields:n};return typeof t.description=="string"&&(i.description=t.description),i}function Ou(e){const t=Ob(e),n=t.fields.length,r=t.summary.split(",")[0];return n===0?r:`${r} · ${n} field${n===1?"":"s"}`}function WP(e){switch(e.type){case"artifact-exists":case"artifact-fresh":case"findings-clear":case"findings-open":return["artifact",e.config.artifact];case"evidence-recorded":return["evidence",e.config.name];case"cooldown":return e.config.afterArtifact!==void 0?["artifact",e.config.afterArtifact]:e.config.afterEvidence!==void 0?["evidence",e.config.afterEvidence]:null;default:return null}}function Iu(e){let t;try{t=Us(e).ast}catch{return[]}const n=new Map;for(const r of Dd(t)){const i=ga(r.map);n.set(`${i}:${r.name}`,[i,r.name])}return[...n.values()]}function JP(e){const t=new Map,n=(a,c)=>{const l=`${a}:${c}`;let u=t.get(l);return u===void 0&&(u={kind:a,recordedBy:[],uses:[]},t.set(l,u)),u},r=a=>t.has(`artifact:${a}`)?"artifact":"evidence",i=(a,c,l)=>{const u=n(a,c);u.recordedBy.includes(l)||u.recordedBy.push(l)};for(const a of e.stages){for(const c of a.artifacts??[])i("artifact",c.name,a.id);for(const c of a.evidence??[])i("evidence",c.name,a.id);a.work?.resultEvidence!==void 0&&i("evidence",a.work.resultEvidence,a.id)}const s=(a,c,l)=>n(a,c).uses.push(l),o=(a,c)=>{for(const l of a)for(const u of l.gates??[]){const f=WP(u);f!==null&&s(f[0],f[1],{stage:c,exit:l.name,what:`${u.type} gate`});const d=u.type==="cel"?u.config.expr:u.type==="human-approval"?u.config.when:void 0;if(d===void 0)continue;const h=u.type==="cel"?"cel gate":"an approval's when";for(const[y,p]of Iu(d))s(y,p,{stage:c,exit:l.name,what:h})}};for(const a of e.stages){const c=a.work?.context;for(const u of c?.inject??[])s(r(u),u,{stage:a.id,what:c?.optional?.includes(u)?"injects, optional":"injects"});for(const[u,f]of Object.entries(a.work?.let??{}))for(const[d,h]of Iu(f))s(d,h,{stage:a.id,what:`let ${u}`});for(const u of a.artifacts??[])u.reviews!==void 0&&s("artifact",u.reviews,{stage:a.id,what:`reviewed by ${u.name}`});for(const u of a.tracker?.entries??[])typeof u.on=="object"&&"record"in u.on&&s(r(u.on.record),u.on.record,{stage:a.id,what:`ticket entry ${u.step}`});const l=a.tracker?.duplicate;l!==void 0&&s(r(l.record),l.record,{stage:a.id,what:"marks a duplicate"}),o(a.transitions??[],a.id)}return o(e.globalTransitions??[],null),t}function Ib(e,t){return e.get(`artifact:${t}`)?.recordedBy??e.get(`evidence:${t}`)?.recordedBy??[]}function HP(e,t,n){return e.get(`${t}:${n}`)}function GP(e,t){const n=new Map;for(const r of Object.values(e.work?.let??{}))for(const[,i]of Iu(r))n.has(i)||n.set(i,Ib(t,i));return[...n].map(([r,i])=>({name:r,from:i}))}function YP(e){const t=[];for(const n of e){let r=t.find(s=>s.stage===n.stage);r===void 0&&(r={stage:n.stage,uses:[]},t.push(r));const i=r.uses.find(s=>s.what===n.what);i===void 0?r.uses.push({what:n.what,exits:n.exit!==void 0?[n.exit]:[]}):n.exit!==void 0&&!i.exits.includes(n.exit)&&i.exits.push(n.exit)}return t}const _m="the built-in findings contract",XP="the built-in outcome contract";function QP(e,t,n,r){e.forEach((i,s)=>{const o=t[s],a=i.rows.find(c=>c.label==="schema");o===void 0||a===void 0||(!r&&o.kind==="findings"&&(o.schema===void 0?a.value={kind:"schema",schema:gr,summary:Ou(gr),builtIn:_m}:a.value.kind==="schema"&&(a.value.alsoBuiltIn=_m)),r&&o.schema===void 0&&o.name===n&&(a.value={kind:"schema",schema:ma,summary:Ou(ma),builtIn:XP}))})}const ej=160,tj=2,nj={identity:"Identity",work:"Work",prompts:"Prompts",products:"Products",exits:"Exits",limits:"Limits",ticket:"On the ticket"},rj={work:"No work: nothing is done here; a person or an exit moves the work item on.",prompts:"No prompts: whoever does the work gets no system prompt, command or constraints.",products:"No products: the stage records no artifacts or evidence.",exits:"No exits.",ticket:"Not on the ticket: entering the stage leaves the ticket alone."},hi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Cb=e=>e.replace(/[^A-Za-z0-9_-]+/g,"-");function To(e){if(typeof e=="string")return e;if(hi(e)&&typeof e.file=="string"&&"text"in e)return e.file;if(hi(e)){const t=Object.keys(e);if(t.length===1&&typeof e[t[0]]!="object")return`${t[0]} ${String(e[t[0]])}`}return JSON.stringify(e)}function ij(e,t){const n=e.replace(/\n+$/,"").split(`
`);return{kind:"prose",text:e,firstLine:n[0],lines:n.length,collapsed:n.length>tj||e.length>ej}}const sj={transitions:["exit","exits"],artifacts:["artifact","artifacts"],gates:["gate","gates"]},oj=(e,t)=>{const[n,r]=sj[e]??["entry","entries"];return`${t} ${t===1?n:r}`};function aj(e,t){if(t===void 0){const n=ZP(e);return n===void 0?{kind:"unset"}:{kind:"default",text:n,literal:e.default!==void 0}}if(e.kind==="prose"&&typeof t=="string"){const n=ij(t),r=e.group==="prompts"?Hv(t):null;return r!==null&&n.kind==="prose"&&(n.ref=r),n}return e.kind==="schema"?{kind:"schema",schema:t,summary:Ou(t)}:e.kind==="cel"&&hi(t)?{kind:"map",entries:Object.entries(t).map(([n,r])=>({key:n,value:{kind:"cel",text:String(r)}}))}:e.kind==="cel"?{kind:"cel",text:String(t)}:Array.isArray(t)?e.path==="work.skills"?{kind:"list",items:t.map(To),skills:!0}:e.fields!==void 0||e.variants!==void 0?{kind:"count",text:oj(e.name,t.length)}:{kind:"list",items:t.map(To)}:e.shape==="object"?{kind:"object"}:hi(t)?e.shape==="value"?{kind:"code",text:To(t)}:{kind:"map",entries:Object.entries(t).map(([n,r])=>({key:n,value:{kind:"code",text:To(r)}}))}:{kind:"code",text:String(t)}}function br(e,t,n,r={}){const{labelPrefix:i="",depth:s=0,skip:o=[],at:a}=r,c=[];for(const l of e){if(o.includes(l.name))continue;const u=t?.[l.name],f=`${i}${l.name}`,d={id:Cb(`${n}-${f}`),label:f,field:l,value:aj(l,u),depth:s},h=a===void 0?void 0:[...a,l.name];h!==void 0&&(d.path=h.join(".")),c.push(d),l.shape==="object"&&hi(u)&&l.fields&&c.push(...br(l.fields,u,n,{labelPrefix:`${f}.`,depth:s+1,...h!==void 0?{at:h}:{}})),l.shape==="list"&&l.fields!==void 0&&Array.isArray(u)&&(d.items=u.map((y,p)=>cj(l,y,`${d.id}-${p}`,h===void 0?void 0:[...h,p])))}return c}function cj(e,t,n,r){const i=hi(t)?t:{},s=typeof i.name=="string";return{title:s?String(i.name):typeof i.emoji=="string"&&typeof i.step=="string"?`${i.emoji} ${i.step}`:"entry",rows:br(e.fields,i,n,{skip:s?["name"]:[],...r!==void 0?{at:r}:{}})}}const Ef=e=>Nf.find(t=>t.name===e);function lj(e,t,n){const r=t.work?.resultEvidence;if(r===void 0||(t.evidence??[]).some(a=>a.name===r))return;const i=Ef("evidence"),s={title:r,rows:br(i.fields,{name:r},`${n}-result`,{skip:["name"]}),declaredBy:"work.resultEvidence"};e.items=[...e.items??[],s];const o=e.items.length;e.value={kind:"count",text:o===1?"1 entry, the stage's result":`${o} entries`}}function uj(e,t,n){for(const r of e)if(r.label==="work.context.inject"&&(r.inputs=(t.work?.context?.inject??[]).map(i=>({name:i,from:Ib(n,i)}))),r.label==="work.let"){const i=GP(t,n);i.length>0&&(r.inputs=i)}}function dj(e,t={}){const{at:n,flows:r,includes:i}=t,s=`f-${e.id}`,o=e,a=e.work,c=e.work?.mode,l=Ef("work"),u=c===void 0?[]:l.fields.filter(g=>g.modes!==void 0&&!g.modes.includes(c)).map(g=>g.name),f=new Map,d=(g,v)=>f.set(g,[...f.get(g)??[],...v]);for(const g of Nf){if(g===l){for(const w of l.fields){if(u.includes(w.name))continue;const x=br([w],a,s,{labelPrefix:"work.",...n!==void 0?{at:[...n,"work"]}:{}}),_=i?.[w.name];_!==void 0&&x[0]?.value.kind==="prose"&&(x[0].value.source=_),r!==void 0&&uj(x,e,r),d(w.group,x)}continue}const v=br([g],o,s,n?{at:n}:{});if(g.name==="transitions"&&delete v[0].items,g.name==="evidence"&&lj(v[0],e,s),g.name==="artifacts"||g.name==="evidence"){const w=(g.name==="artifacts"?e.artifacts:e.evidence)??[];if(QP(v[0].items??[],(v[0].items??[]).map(x=>w.find(_=>_.name===x.title)??{name:x.title}),e.work?.resultEvidence,g.name==="evidence"),r!==void 0){const x=g.name==="artifacts"?"artifact":"evidence";for(const _ of v[0].items??[]){const k=HP(r,x,_.title);k!==void 0&&(_.flow=k)}}}d(g.group,v)}const h=g=>g.some(v=>v.depth===0&&v.value.kind!=="unset"),y=[];for(const[g,v]of Object.entries(nj)){const w=f.get(g)??[],x={group:g,title:v,rows:w},_=g==="work"?a===void 0:!h(w),k=rj[g];_&&k!==void 0&&(x.emptyText=k),y.push(x)}const p={groups:y,notApplicable:u};return c!==void 0&&(p.mode=c),p}function fj(e,t,n){const r=Ef("transitions");return br(r.fields,e,`f-${t??"any"}-x-${e.name}`,{skip:["name","gates"],...n!==void 0?{at:n}:{}})}function hj(e,t,n){const r=Nb.find(s=>s.tag===e.type);if(r===void 0)return[];const i=r.fields.find(s=>s.name==="config");return br(i.fields,e.config,t,{labelPrefix:"config.",...n!==void 0?{at:[...n,"config"]}:{}})}function pj(e,t){const n=Nb.find(i=>i.tag===e),r=n?.fields.find(i=>i.name==="type");return{id:Cb(`${t}-type`),label:e,field:{...r??{name:"type",path:"type",required:!0,requiredInModes:!1,shape:"choice"},description:n?.description??r?.description??"",values:void 0},value:{kind:"code",text:e},depth:0,gateType:!0}}function mj(e){return{shown:e.filter(t=>t.value.kind!=="unset"),unset:e.filter(t=>t.value.kind==="unset")}}function Mb(e){const t=[];return e.value.kind==="default"&&t.push("default"),e.value.kind==="schema"&&e.value.builtIn&&t.push("built-in"),e.field.requiredInModes&&e.field.modes!==void 0?t.push(`required for ${e.field.modes.join(", ")}`):t.push(e.field.required?"required":"optional"),t}function gj(e,t){return e.length===0?void 0:`${e.length===1?e[0]:`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`} ${e.length===1?"doesn't":"don't"} apply to ${t} stages.`}function yj(e,t,n){if(n===0)return null;switch(e){case"ArrowDown":return Math.min(t+1,n-1);case"ArrowUp":return Math.max(t-1,0);case"Home":return 0;case"End":return n-1;default:return null}}function Pb(e){return e.kind==="prose"&&(e.collapsed||e.ref!==void 0)||e.kind==="schema"}const vj=420,wj=680,bj=280,Di=12,vl=16;function kj(e,t,n,r,i=vj){const s=n.height-2*Di,o=Math.min(r,s),a=Math.max(Di,Math.min(t.top-8,n.height-Di-o)),c=e.left-Di-vl;if(c>=bj){const u=Math.min(i,c);return{left:e.left-Di-u,top:a,width:u,maxHeight:s,side:"beside"}}const l=Math.min(i,n.width-2*vl);return{left:Math.max(vl,(n.width-l)/2),top:a,width:l,maxHeight:s,side:"over"}}const xj=new RegExp(["(`+)([^`]|[^`][\\s\\S]*?[^`])\\1(?!`)",'!\\[([^\\]]*)\\]\\(([^)\\s]+)(?:\\s+"[^"]*")?\\)','\\[([^\\]]+)\\]\\(([^)\\s]+)(?:\\s+"[^"]*")?\\)',"\\*\\*(?=\\S)([\\s\\S]*?\\S)\\*\\*","__(?=\\S)([\\s\\S]*?\\S)__","\\*(?=\\S)([\\s\\S]*?\\S)\\*","_(?=\\S)([\\s\\S]*?\\S)_",`(https?://[^\\s<>()]*[^\\s<>().,;:!?'"])`].join("|"));function wl(e,t,n){return qw(e)?m("a",{href:e,target:"_blank",rel:"noopener noreferrer",children:t},n):m("span",{children:t},n)}function or(e){const t=[];let n=e,r=0;for(;n!=="";){const i=xj.exec(n);if(i===null){t.push(n);break}const s=n.slice(0,i.index);if(i[0].startsWith("_")&&/\w$/.test(s)){t.push(s+"_"),n=n.slice(i.index+1);continue}s!==""&&t.push(s),n=n.slice(i.index+i[0].length),r++,i[2]!==void 0?t.push(m("code",{children:i[2].replace(/^ (.+) $/,"$1")},r)):i[4]!==void 0?t.push(wl(i[4],`image: ${i[3]||i[4]}`,r)):i[6]!==void 0?t.push(wl(i[6],or(i[5]),r)):i[7]!==void 0||i[8]!==void 0?t.push(m("strong",{children:or(i[7]??i[8])},r)):i[9]!==void 0||i[10]!==void 0?t.push(m("em",{children:or(i[9]??i[10])},r)):t.push(wl(i[11],i[11],r))}return t}const jb=/^\s{0,3}(```+|~~~+)/,Rb=/^\s{0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/,zb=/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/,Uo=/^\s{0,3}>\s?/,Cu=/^(\s*)([-*+]|\d{1,9}[.)])\s+/,$j=/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;function ps(e){return e.trim().replace(/^\|/,"").replace(/(?<!\\)\|$/,"").split(/(?<!\\)\|/).map(n=>n.trim().replace(/\\\|/g,"|"))}const Nm=(e,t)=>e.includes("|")&&t!==void 0&&t.includes("|")&&t.includes("-")&&$j.test(t)&&ps(e).length===ps(t).length,Em=e=>jb.test(e)||Rb.test(e)||zb.test(e)||Uo.test(e)||Cu.test(e);function Mu(e){const t=e.replace(/\r\n?/g,`
`).split(`
`),n=[];let r=0;for(;r<t.length;){const i=t[r],s=n.length;if(i.trim()===""){r++;continue}const o=jb.exec(i);if(o!==null){const u=[];for(r++;r<t.length&&!t[r].trimStart().startsWith(o[1]);)u.push(t[r++]);r++,n.push(m("pre",{children:m("code",{children:u.join(`
`)})},s));continue}if(Nm(i,t[r+1])){const u=ps(i),f=ps(t[r+1]).map(y=>y.startsWith(":")&&y.endsWith(":")?"center":y.endsWith(":")?"right":void 0);r+=2;const d=[];for(;r<t.length&&t[r].trim()!==""&&t[r].includes("|");)d.push(ps(t[r++]));const h=y=>f[y]!==void 0?{textAlign:f[y]}:void 0;n.push(m("div",{className:"md-table",children:b("table",{children:[m("thead",{children:m("tr",{children:u.map((y,p)=>m("th",{style:h(p),children:or(y)},p))})}),m("tbody",{children:d.map((y,p)=>m("tr",{children:u.map((g,v)=>m("td",{style:h(v),children:or(y[v]??"")},v))},p))})]})},s));continue}const a=Rb.exec(i);if(a!==null){const f=`h${Math.min(a[1].length+4,6)}`;n.push(m(f,{children:or(a[2])},s)),r++;continue}if(zb.test(i)){n.push(m("hr",{},s)),r++;continue}if(Uo.test(i)){const u=[];for(;r<t.length&&Uo.test(t[r]);)u.push(t[r++].replace(Uo,""));n.push(m("blockquote",{children:Mu(u.join(`
`))},s));continue}const c=Cu.exec(i);if(c!==null){const u=/\d/.test(c[2]),f=c[1].length,d=[];for(;r<t.length;){const y=t[r],p=Cu.exec(y);if(p!==null&&p[1].length<=f){if(/\d/.test(p[2])!==u)break;d.push([y.slice(p[0].length)]),r++;continue}if(y.trim()===""){const g=t[r+1];if(g===void 0||!/^\s+\S/.test(g))break;d.at(-1).push(""),r++;continue}if(/^\s+\S/.test(y)||!Em(y)){d.at(-1).push(y.replace(/^\s{1,4}/,"")),r++;continue}break}const h=u?"ol":"ul";n.push(m(h,{children:d.map((y,p)=>{const g=Mu(y.join(`
`)),[v,...w]=g;return m("li",{children:v?.type==="p"?[v.props.children,...w]:g},p)})},s));continue}const l=[];for(;r<t.length&&t[r].trim()!==""&&(l.length===0||!Em(t[r])&&!Nm(t[r],t[r+1]));)l.push(t[r++].trim());n.push(m("p",{children:or(l.join(`
`))},s))}return n}function Pu({text:e}){return R(),m("div",{className:"md",children:Mu(e)})}function Sj(e){const t=/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(e);if(t===null)return{fields:[],body:e};let n;try{n=Za(t[1])}catch{return{fields:[],body:e}}return typeof n!="object"||n===null||Array.isArray(n)?{fields:[],body:e}:{fields:Object.entries(n).map(([i,s])=>[i,typeof s=="string"?s:JSON.stringify(s)]),body:e.slice(t[0].length)}}const bl=K(!1),Tj=e=>/\.(md|markdown|mdx)$/i.test(e);function Db({text:e,markdown:t}){if(R(),!t)return m("pre",{className:"fbox-pre",tabIndex:0,children:e});const n=bl.value,{fields:r,body:i}=Sj(e);return b(ne,{children:[b("div",{className:"fbox-switch",role:"group","aria-label":"Show as",children:[m("button",{type:"button","aria-pressed":!n,onClick:()=>bl.value=!1,children:"Rendered"}),m("button",{type:"button","aria-pressed":n,onClick:()=>bl.value=!0,children:"Source"})]}),n?m("pre",{className:"fbox-pre",tabIndex:0,children:e}):b("div",{className:"fbox-doc",children:[r.length>0&&m("dl",{className:"fbox-front",children:r.map(([s,o])=>b(Ra,{children:[m("dt",{children:s}),m("dd",{children:o})]},s))}),m(Pu,{text:i})]})]})}const Li=K(!1),ze=K(null),Gr="field-box",Ps=".fname",Am=".fvalbtn, .flink",Om=e=>`fn-${e.id}`,Ko=e=>`fv-${e.id}`;function Af(e,t,n,r){const i=ze.value;ze.value=i!==null&&i.openerId===n&&i.mode===e?null:{mode:e,row:t,openerId:n,...r!==void 0?{file:r}:{}}}function _j(e,t){const n=t.value,r=ae.value;if(!(e===void 0||r===null||n.kind!=="prose"||!n.ref))return{url:yf(r,"refs",e,t.field.name),title:n.ref,kind:"file"}}function Im(){const e=ze.value;e!==null&&(ze.value=null,document.getElementById(e.openerId)?.focus())}function Lb(e){return[...e.querySelectorAll(Ps)].filter(t=>t.parentElement?.closest("details:not([open])")===null)}function Cm(e){if(e===null)return;const t=Lb(e),n=t.find(i=>i.tabIndex===0)??t[0];for(const i of e.querySelectorAll(Ps))i.tabIndex=i===n?0:-1;const r=ze.value;r!==null&&document.getElementById(r.openerId)===null&&(ze.value=null)}function Nj(e,t){const n=e.target;if(t===null)return;const r=n.matches?.(Ps),i=n.matches?.(Am)&&n.closest(".frow")!==null;if(!r&&!i)return;if(e.key==="Escape"&&ze.value!==null){e.preventDefault(),e.stopPropagation(),ze.value=null;return}const s=n.closest(".frow"),o=s===null?[]:[...s.querySelectorAll(Am)];if(e.key==="ArrowRight"&&(r||i)){const l=r?o[0]:o[o.indexOf(n)+1];l&&(e.preventDefault(),l.focus());return}if(i&&e.key==="ArrowLeft"){e.preventDefault();const l=o.indexOf(n);(l>0?o[l-1]:s?.querySelector(Ps))?.focus();return}if(!r)return;const a=Lb(t),c=yj(e.key,a.indexOf(n),a.length);c!==null&&(e.preventDefault(),Fb(t,a[c]),a[c].focus())}function Fb(e,t){if(e!==null)for(const n of e.querySelectorAll(Ps))n.tabIndex=n===t?0:-1}function Ej({spec:e,exits:t,at:n,flows:r,findings:i,includes:s}){R();const o=dj(e,{...n!==void 0?{at:n}:{},...r!==void 0?{flows:r}:{},...s!==void 0?{includes:s}:{}}),a=o.mode===void 0?void 0:gj(o.notApplicable,o.mode);return b("section",{className:`explorer${Li.value?" describe-all":""}`,"aria-label":"Stage fields",children:[b("div",{className:"explorer-bar",children:[m("span",{className:"fhint",children:"Click a field's name for what it does"}),m("button",{type:"button",className:"copy","aria-pressed":Li.value,onClick:()=>Li.value=!Li.value,children:Li.value?"Hide descriptions":"Describe every field"})]}),i!==void 0&&i.length>0&&m(Aj,{findings:i}),o.groups.map(c=>m(Ij,{g:c,stage:e.id,extra:c.group==="work"&&a!==void 0?m("p",{className:"fskip",children:a}):null,children:c.group==="exits"?t:null},c.group))]})}function Aj({findings:e}){return R(),b(ne,{children:[m("h3",{children:"Findings"}),m("ul",{className:"sfindings",children:e.map((t,n)=>m("li",{className:`sf-${t.severity}`,children:b("button",{type:"button",className:"sf-pick",onClick:()=>hn(uc(t)),children:[m("span",{className:"sf-sev",children:t.severity}),m("span",{className:"sf-code",children:t.code}),m("span",{className:"sf-msg",children:t.message})]})},n))})]})}function Vo({stage:e,exit:t,roving:n,short:r}){R();const i=t!==void 0?r?`→ ${t}`:`${e??"any stage"} → ${t}`:e??"any stage";return m("button",{type:"button",className:"flink",tabIndex:n?-1:void 0,onClick:s=>{s.stopPropagation(),hn(t!==void 0?{kind:"exit",stage:e,exit:t}:e===null?{kind:"any"}:{kind:"stage",stage:e})},children:i})}function Mm({inputs:e}){return R(),m("ul",{className:"finputs",children:e.map(t=>b("li",{children:[m("code",{children:t.name}),m("span",{className:"ffrom",children:"from"}),t.from.length>0?t.from.map(n=>m(Vo,{stage:n,roving:!0},n)):m("span",{className:"fnone",children:"no stage records it"})]},t.name))})}function Oj({flow:e,here:t}){R();const n=e.recordedBy.filter(r=>r!==t);return b("div",{className:"fflow",children:[n.length>0&&b("p",{className:"fflow-line",children:[m("span",{className:"ffrom",children:"also recorded by"}),n.map(r=>m(Vo,{stage:r},r))]}),m("p",{className:"fflow-head",children:"Used by"}),e.uses.length===0?m("p",{className:"fnone",children:"Nothing reads it."}):m("ul",{className:"fflow-uses",children:YP(e.uses).map(r=>b("li",{children:[m(Vo,{stage:r.stage}),m("span",{className:"fflow-what",children:r.uses.map((i,s)=>b(Ra,{children:[s>0&&m("span",{className:"fflow-sep",children:"·"}),i.exits.length>0?b(ne,{children:[i.what," on ",i.exits.map(o=>m(Vo,{stage:r.stage,exit:o,short:!0},o))]}):i.what]},s))})]},r.stage??"(any)"))})]})}function Ij({g:e,stage:t,extra:n,children:r}){R();const i=b(ne,{children:[m(Pa,{rows:e.rows,stage:t}),n,r]});return e.emptyText!==void 0?b(ne,{children:[m("h3",{children:e.title}),b("details",{className:"fempty",children:[m("summary",{children:e.emptyText}),i]})]}):b(ne,{children:[m("h3",{children:e.title}),i]})}function Pa({rows:e,stage:t}){R();const{shown:n,unset:r}=mj(e);return b("div",{className:"fields",children:[m(Pm,{rows:n,stage:t}),r.length>0&&b("details",{className:"funset",children:[b("summary",{children:[r.length," more not set:"," ",m("span",{className:"names",children:r.map(i=>i.label).join(", ")})]}),m(Pm,{rows:r,stage:t})]})]})}function Pm({rows:e,stage:t}){return R(),m(ne,{children:e.map(n=>b(Ra,{children:[m(Cj,{row:n,stage:t}),n.items!==void 0&&n.items.length>0&&m("ul",{className:"fitems",children:n.items.map((r,i)=>b("li",{className:"fitem",children:[b("p",{className:"fitem-title",children:[m("code",{children:r.title}),r.declaredBy!==void 0&&b("span",{className:"fitem-via",children:["recorded through ",m("code",{children:r.declaredBy})]})]}),m(Pa,{rows:r.rows}),r.flow!==void 0&&m(Oj,{flow:r.flow,...t!==void 0?{here:t}:{}})]},i))})]},n.id))})}function Bb({row:e,className:t}){R();const n=ze.value,r=n?.mode==="field"&&n.row.id===e.id;return m("button",{type:"button",className:`fname${t?` ${t}`:""}`,id:Om(e),tabIndex:-1,"aria-haspopup":"dialog","aria-expanded":r,"aria-controls":r?Gr:void 0,onClick:i=>{i.stopPropagation(),Af("field",e,Om(e))},children:m(Pj,{text:e.label})})}function Cj({row:e,stage:t}){R();const n=ze.value,r=Pb(e.value),i=n?.mode==="value"&&n.openerId===Ko(e);return b("div",{className:`frow${e.value.kind==="unset"?" unset":""}${n?.row.id===e.id?" open":""}`,style:e.depth>0?{"--depth":String(e.depth)}:void 0,children:[m(Bb,{row:e}),b("span",{className:"fval",children:[r?m("button",{type:"button",className:"fvalbtn",id:Ko(e),tabIndex:-1,"aria-haspopup":"dialog","aria-expanded":i,"aria-controls":i?Gr:void 0,onClick:s=>{s.stopPropagation(),Af("value",e,Ko(e),_j(t,e))},children:m(jj,{v:e.value})}):e.value.kind==="list"&&e.value.skills?m(Mj,{row:e,items:e.value.items}):e.inputs!==void 0&&e.value.kind==="list"?m(Mm,{inputs:e.inputs}):m(Ys,{v:e.value}),e.inputs!==void 0&&e.value.kind==="map"&&b("span",{className:"flet-reads",children:[m("span",{className:"ffrom",children:"reads"}),m(Mm,{inputs:e.inputs})]}),Mb(e).map(s=>m("span",{className:`ftag${s==="default"?" fdefault":s==="optional"?" fopt":""}`,children:s},s))]}),m("span",{className:"fdesc",children:e.field.description})]})}function Mj({row:e,items:t}){R();const n=ze.value,r=ae.value;return m(ne,{children:t.map((i,s)=>{const o=`${Ko(e)}-${s}`,a=n?.openerId===o;return m("button",{type:"button",className:"fvalbtn fskill",id:o,tabIndex:-1,"aria-haspopup":"dialog","aria-expanded":a,"aria-controls":a?Gr:void 0,onClick:c=>{c.stopPropagation(),Af("value",e,o,r===null?void 0:{url:yf(r,"skills",i),title:i,kind:"skill"})},children:i},i)})})}function Pj({text:e}){R();const t=e.split(".");return m(ne,{children:t.map((n,r)=>b(Ra,{children:[r>0&&m("wbr",{}),r>0?`.${n}`:n]},r))})}function jj({v:e}){return R(),e.kind==="prose"&&e.ref!==void 0?b(ne,{children:[m("span",{className:"first",children:e.ref}),m("span",{className:"meta",children:"file"})]}):e.kind==="prose"?b(ne,{children:[m("span",{className:"first",children:e.firstLine}),b("span",{className:"meta",children:[e.lines," line",e.lines===1?"":"s",e.source!==void 0?` · ${e.source}`:""]})]}):e.kind==="schema"?b(ne,{children:[m("span",{className:"first",children:e.summary}),m("span",{className:"meta",children:e.builtIn!==void 0?"built-in":"JSON Schema"})]}):m(Ys,{v:e})}function Ys({v:e}){switch(R(),e.kind){case"unset":return m("span",{className:"fnone",children:"not set"});case"default":return e.literal?m("code",{children:e.text}):m("span",{children:e.text});case"code":return m("code",{children:e.text});case"count":return m("span",{children:e.text});case"object":return null;case"list":return m(ne,{children:e.items.map((t,n)=>m("code",{children:t},n))});case"cel":return m("code",{className:"fcel",children:e.text});case"map":return m("dl",{className:"fmap",children:e.entries.map(t=>b("div",{children:[m("dt",{children:t.key}),m("dd",{children:m(Ys,{v:t.value})})]},t.key))});case"schema":return m("span",{children:e.summary});case"prose":return m("span",{className:"fprose",children:e.text})}}function Rj(){R();const e=ze.value,t=Te(null),n=Te(null),[r,i]=gi(null);if(Kr(()=>{const u=t.current;if(e===null||u===null)return;const f=()=>{const h=document.getElementById(e.openerId),y=h?.closest(".insp");!h||!y||i(kj(y.getBoundingClientRect(),h.getBoundingClientRect(),{width:innerWidth,height:innerHeight},u.scrollHeight,e.file!==void 0&&e.mode==="value"?wj:void 0))};f();const d=new ResizeObserver(f);for(const h of u.children)d.observe(h);return()=>d.disconnect()},[e]),Kr(()=>{r===null||e===null||n.current===e||(n.current=e,t.current?.focus({preventScroll:!0}))},[r,e]),Kr(()=>{if(e===null)return;const u=f=>{const d=f.target;t.current?.contains(d)||d.closest?.(".fname, .fvalbtn")||(ze.value=null)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[e]),e===null)return null;const{row:s,mode:o,file:a}=e,c=a!==void 0&&o==="value",l=r===null?{visibility:"hidden"}:{left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,maxHeight:`${r.maxHeight}px`};return b("div",{id:Gr,ref:t,className:`fbox ${r?.side??""}${c?" fbox-file":""}`,role:"dialog","aria-labelledby":`${Gr}-title`,tabIndex:-1,style:l,onKeyDown:u=>{u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),Im())},children:[b("header",{children:[b("h4",{id:`${Gr}-title`,children:[m("code",{children:c?a.title:s.label}),m("span",{className:"fbox-kind",children:c?a.kind:s.gateType?"gate":o==="field"?"field":"value"})]}),m("button",{type:"button",className:"fbox-close","aria-label":"Close",onClick:Im,children:"×"})]}),o==="field"?m(Dj,{row:s}):c?m(zj,{file:a,row:s},a.url):m(Lj,{row:s})]})}function zj({file:e,row:t}){R();const[n,r]=gi(null);return Kr(()=>{let i=!0;return Ht(e.url).then(s=>i&&r({text:s}),s=>i&&r({error:s instanceof Error?s.message:String(s)})),()=>{i=!1}},[e.url]),b(ne,{children:[n===null&&m("p",{className:"muted small",children:"Reading…"}),n!==null&&"error"in n&&m("p",{className:"fbox-source",children:n.error}),n!==null&&"text"in n&&b(ne,{children:[b("p",{className:"fbox-source",children:[n.text.path!==e.title&&m("code",{children:n.text.path}),n.text.also!==void 0&&b(ne,{children:["· also at ",n.text.also.map(i=>m("code",{children:i},i))]})]}),m(Db,{text:n.text.text,markdown:e.kind==="skill"||Tj(n.text.path)})]}),m("p",{className:"fbox-more",children:b("button",{type:"button",className:"linkish",onClick:()=>ze.value={...ze.value,mode:"field"},children:["What is ",t.label,"?"]})})]})}function Ub({row:e}){R();const t=e.path;return t===void 0?null:b("p",{className:"fbox-actions",children:[m("button",{type:"button",className:"copy",onClick:()=>void VM(t,`field ${e.label}`),children:"⧉ Copy reference"}),m("button",{type:"button",className:"copy",onClick:()=>{ze.value=null,ZM(t)},children:"Show in source"})]})}function Dj({row:e}){R();const t=e.field;if(e.gateType)return m("p",{className:"fbox-desc",children:t.description});const n=Mb(e).filter(i=>i!=="default"),r=t.default!==void 0?m("code",{children:String(t.default)}):t.defaultText;return b(ne,{children:[m("p",{className:"fbox-desc",children:t.description}),b("dl",{className:"fbox-facts",children:[m("dt",{children:"Needed"}),m("dd",{children:n.join(", ")}),r!==void 0&&b(ne,{children:[m("dt",{children:"Default"}),m("dd",{children:r})]}),t.values!==void 0&&t.values.length>1&&t.shape!=="value"&&b(ne,{children:[m("dt",{children:"Allowed"}),m("dd",{children:t.values.map(i=>m("code",{children:String(i)},String(i)))})]}),t.modes!==void 0&&b(ne,{children:[m("dt",{children:"Modes"}),b("dd",{children:[t.modes.join(", ")," stages only"]})]}),m("dt",{children:"Here"}),m("dd",{children:Pb(e.value)?m("button",{type:"button",className:"copy",onClick:()=>ze.value={...ze.value,mode:"value"},children:"Show the value"}):m(Ys,{v:e.value})})]}),m(Ub,{row:e})]})}function Lj({row:e}){R();const t=e.value;return b(ne,{children:[t.kind==="prose"&&b(ne,{children:[t.source!==void 0&&b("p",{className:"fbox-source",children:["From ",m("code",{children:t.source})]}),m(Db,{text:t.text,markdown:!0})]}),t.kind==="schema"&&t.builtIn!==void 0&&b("p",{className:"fbox-source",children:["Nothing is written here, so stagecraft checks the payload against"," ",t.builtIn,"."]}),t.kind==="schema"&&t.alsoBuiltIn!==void 0&&b("p",{className:"fbox-source",children:["The payload is also checked against ",t.alsoBuiltIn,"."]}),t.kind==="schema"&&m(Fj,{schema:t.schema}),t.kind!=="prose"&&t.kind!=="schema"&&m(Ys,{v:t}),m(Ub,{row:e}),m("p",{className:"fbox-more",children:b("button",{type:"button",className:"linkish",onClick:()=>ze.value={...ze.value,mode:"field"},children:["What is ",e.label,"?"]})})]})}function Fj({schema:e}){R();const t=Ob(e);return b(ne,{children:[m("p",{className:"schema-sum",children:t.summary}),t.description&&m("p",{className:"fbox-desc",children:t.description}),t.fields.length>0?m(Kb,{nodes:t.fields}):m("p",{className:"muted small",children:"No fields declared."})]})}function Kb({nodes:e}){return R(),m("ul",{className:"schema-tree",children:e.map(t=>b("li",{children:[b("div",{className:"sn-head",children:[m("code",{children:t.name}),m("span",{className:"sn-type",children:t.type}),t.required&&m("span",{className:"ftag",children:"required"})]}),t.description&&m("p",{className:"sn-desc",children:t.description}),t.notes.length>0&&m("p",{className:"sn-notes",children:t.notes.join(" · ")}),t.children.length>0&&m(Kb,{nodes:t.children})]},t.name))})}const jm=new WeakMap;function Bj(e){let t=jm.get(e);return t===void 0&&(t=JP(e),jm.set(e,t)),t}function Vb(e){if(e===null)return null;if(e.kind==="stage")return e.stage;if(e.kind==="any")return Tt;if(e.kind==="finding"){const t=pe.value,n=t===null?null:fw(t.definition,e.path);return n===null?null:Vb(n)}return e.stage??Tt}function Uj(){R();const e=Te(null);if(Kr(()=>{const r=e.current;if(Cm(r),r===null)return;const i=()=>Cm(r);return r.addEventListener("toggle",i,!0),()=>r.removeEventListener("toggle",i,!0)}),pe.value===null)return m("p",{className:"empty",children:"No factory definition that passes the schema yet."});const n=Vb(tn.value);return b("div",{className:"insp",ref:e,onKeyDown:r=>{Nj(r,e.current),$f(r)},onFocus:r=>{const i=r.target;i.matches?.(".fname")&&Fb(e.current,i)},children:[n===null?m(Zb,{}):n===Tt?m(Kj,{}):m(Vj,{id:n}),m(Rj,{})]})}function Zb(){R();const e=pe.value,t=e.view,n=new Map;for(const a of t.stages){const c=a.work?.mode??"none";n.set(c,(n.get(c)??0)+1)}const r=[...t.stages.flatMap(a=>a.transitions),...t.globalTransitions],i=r.filter(a=>a.humanStop).length,s=r.filter(a=>a.conditionalHumanStop).length,o=r.filter(a=>a.loop).length;return b(ne,{children:[m("p",{className:"eyebrow",children:"Factory definition"}),m("h2",{className:"insp-title",children:t.name}),m("p",{className:"path-line",children:e.file}),t.description?m("p",{className:"desc",children:t.description}):m("p",{className:"desc muted",children:"No description."}),b("dl",{className:"stats",children:[b("div",{children:[m("dt",{children:"Stages"}),m("dd",{children:t.stages.length})]}),b("div",{children:[m("dt",{children:"Exits"}),m("dd",{children:r.length})]}),b("div",{children:[m("dt",{children:"Human stops"}),b("dd",{className:"gold",children:[i,s>0&&b("small",{children:["+",s," conditional"]})]})]}),b("div",{children:[m("dt",{children:"Loops back"}),m("dd",{className:"pink",children:o})]})]}),m("h3",{children:"Work modes"}),m("ul",{className:"modes-list",children:[...n].map(([a,c])=>{const l=Ia[a]??Ia.none;return b("li",{className:l.cls,children:[b("span",{className:"mchip",children:[l.glyph," ",l.label]}),m("span",{className:"n",children:c}),m("span",{className:"blurb",children:l.blurb})]},a)})}),m("h3",{children:"Reading the graph"}),b("ul",{className:"key",children:[b("li",{children:[m("span",{className:"k-lane",children:"Open"})," A"," ",wr.value?.orientation==="down"?"column":"row"," ","is the tracker status a ticket shows while the work is in that stage."]}),b("li",{children:[m("span",{className:"k-fwd","aria-hidden":"true"})," Forward."," ",m("span",{className:"k-loop","aria-hidden":"true"})," ","A loop back (rework, dashed)."," ",m("span",{className:"k-glob","aria-hidden":"true"})," ","A global exit, from any stage (dotted)."]}),b("li",{children:[m("span",{className:"k-human",children:"◆"})," A person approves."," ",m("span",{className:"k-cond",children:"◇"})," Only when a condition holds."," ",m("b",{children:"✋"})," A manual exit a person takes."," ",m("span",{className:"k-pip","aria-hidden":"true"})," Any other gate."]}),b("li",{children:[m("span",{className:"c-changed-key",children:"Changed"})," ","The stage differs from what you last looked at. Selecting it marks it seen."]}),m("li",{children:"Select a stage, an exit or a gate to inspect it. Copy reference gives a line to paste to the agent, which makes the change; the page reloads when the file does."})]})]})}function Kj(){R();const e=pe.value;return b(ne,{children:[m("p",{className:"eyebrow",children:"Global exits"}),m("h2",{className:"insp-title",children:"Any stage"}),m("div",{className:"insp-actions",children:m(Ms,{target:{kind:"any"},label:"the global exits"})}),m("p",{className:"desc",children:"Open from every stage but a terminal one. They never close a cycle."}),m("h3",{children:"Exits"}),e.view.globalTransitions.map(n=>m(qb,{t:n,stage:null},n.path))]})}function Vj({id:e}){R();const t=pe.value,n=t.view.stages.find(c=>c.id===e);if(n===void 0)return m(Zb,{});const r=t.definition.stages.find(c=>c.id===e),i=Is(n.work?.mode),s=wr.value?.tiles.get(e),o=s===void 0?void 0:wr.value.lanes[s.lane],a={kind:"stage",stage:e};return b(ne,{children:[b("p",{className:"eyebrow",children:["Stage",n.initial?" · entry":"",n.terminal?" · terminal":"",wc.value.has(e)?" · changed":""]}),m("h2",{className:"insp-title",children:n.id}),b("div",{className:"chips",children:[b("span",{className:`mchip ${i.cls}`,title:i.blurb,children:[i.glyph," ",i.label]}),o!==void 0&&m("span",{className:"lchip lane-chip",children:o.label})]}),m("div",{className:"insp-actions",children:m(Ms,{target:a,label:`stage ${e}`})}),m(Ej,{spec:r,at:["stages",t.definition.stages.indexOf(r)],flows:Bj(t.definition),findings:t.view.findings.filter(c=>c.stage===e),...n.work?.includes!==void 0?{includes:n.work.includes}:{},exits:n.transitions.map(c=>m(qb,{t:c,stage:e},c.path))})]})}function qb({t:e,stage:t}){R();const n=pe.value,r=tn.value,i={kind:"exit",stage:t,exit:e.name},s=xe(r)===xe(i),o=t===null?-1:n.definition.stages.findIndex(h=>h.id===t),a=t===null?n.definition.globalTransitions??[]:n.definition.stages[o]?.transitions??[],c=a.findIndex(h=>h.name===e.name),l=a[c],u=t===null?["globalTransitions",c]:["stages",o,"transitions",c],f=l?.gates??[],d=t??"any stage";return b("article",{className:`exit-card${s?" sel":""}${e.humanStop?" human":""}`,children:[b("header",{children:[b("button",{type:"button",className:"exit-pick","aria-pressed":s,[Cs]:JSON.stringify(i),onClick:()=>hn(i),children:[m("b",{children:e.name}),b("span",{className:"to",children:["→ ",e.to]})]}),e.loop&&m("span",{className:"lchip pink",children:"↺ loop back"}),e.humanStop?m("span",{className:"lchip gold",children:"◆ person decides"}):e.conditionalHumanStop?m("span",{className:"lchip gold",children:"◇ person, if…"}):null,e.manual&&m("span",{className:"lchip",children:"✋ manual"})]}),l!==void 0&&m(Pa,{rows:fj(l,t,u)}),e.gates.length>0?m("ul",{className:"gates",children:e.gates.map((h,y)=>{const p={kind:"gate",stage:t,exit:e.name,gate:lc(f,y)},g=xe(r)===xe(p),v=`f-${t??"any"}-x-${e.name}-g${y}`.replace(/[^A-Za-z0-9_-]+/g,"-");return b("li",{className:`${h.human?h.when?"g-cond":"g-human":""}${g?" sel":""}`,children:[b("div",{className:"gate-line",children:[m(Bb,{row:pj(h.type,v),className:"gt"}),m("button",{type:"button",className:"gate-pick","aria-pressed":g,[Cs]:JSON.stringify(p),onClick:()=>hn(p),children:m("span",{children:h.text})})]}),h.description&&m("p",{className:"gdesc",children:h.description}),f[y]!==void 0&&m(Pa,{rows:hj(f[y],v,[...u,"gates",y])}),g&&m(Ms,{target:p,label:`the ${h.type} gate on exit ${e.name}`})]},y)})}):m("p",{className:"muted small",children:"No gates: the exit is open as soon as it is tried."}),m("div",{className:"exit-actions",children:m(Ms,{target:i,label:`exit ${e.name} from ${d}`})})]})}const kl=[.5,1,2,4],Ur=e=>Rw(Math.max(0,Math.round(e/1e3)));function Zj(){R();const e=Sr.value,[t,n]=e.refused?e.asExpected?["exp","Refused · as expected"]:["bad","Refused"]:e.asExpected?["ok","OK"]:["bad","Not as expected"];return m("span",{className:`oc ${t}`,children:n})}function qj(){R();const e=Sr.value,t=!e.asExpected;return b("div",{className:`step-card ${t?"bad":e.refused?"exp":"ok"}`,"aria-live":"polite",children:[b("div",{className:"sc-top",children:[b("span",{className:"sc-n",children:["Step ",e.index]}),m(Zj,{})]}),m("p",{className:"sc-label",children:e.label}),m("p",{className:"sc-msg",children:e.message}),e.note!==void 0&&m("p",{className:"sc-note",children:e.note})]})}function Wj(){R();const e=Sr.value,n=Tr.value?.definition.stages.find(s=>s.id===e.run.stage),r=Is(n?.work?.mode),i=Date.parse(e.at)-Date.parse(e.metrics.startedAt);return b("div",{className:"status-card",children:[b("div",{className:"st-row",children:[m("span",{className:"eyebrow",children:"status"}),b("span",{className:"clock",children:["+",Ur(i)," ",m("small",{children:"simulated clock"})]})]}),m("h2",{className:"insp-title",children:e.run.stage}),b("div",{className:"chips",children:[b("span",{className:`mchip ${r.cls}`,children:[r.glyph," ",r.label]}),b("span",{className:"lchip",children:["cycle ",we(e.run)]}),m("span",{className:`lchip${e.run.status==="terminal"?" good":""}`,children:e.run.status})]}),e.readiness.length>0&&b(ne,{children:[m("h3",{children:"Exits"}),m("ul",{className:"readiness",children:e.readiness.map(s=>{const o=Si(s);return b("li",{className:`rd r-${o}`,children:[m("span",{className:"rs",children:_s[o]}),m("b",{children:s.manual?`✋ ${s.name}`:s.name}),b("span",{className:"to",children:["→ ",s.to]}),s.failures.length>0&&m("ul",{children:s.failures.map((a,c)=>m("li",{children:a},c))})]},s.name)})})]})]})}const Jj=[["move","Move"],["decide","Decide"],["override","Override"],["record","Record"],["wait","Wait"]];function Hj(){R();const e=Sr.value,t=pe.value,n=Hs.value;if(t===null||fe.value===null&&(n===null||!n.ok))return null;const r=rM(t.definition,e,dm.value),i=iM(t.definition,e,dm.value),s=a=>r.filter(c=>c.group===a),o=a=>()=>void oP(a.step);return b("section",{className:"walk","aria-labelledby":"walk-title",children:[m("h3",{id:"walk-title",children:"Walk from here"}),r.length===0?m("p",{className:"empty",children:"The work item is done: nothing more to take."}):b("p",{className:"desc muted small",children:["Take the next step yourself, on the real engine. The walk goes on from where it lands",fe.value===null?`, branched from ${dt.value} at step ${e.index}`:"","."]}),Jj.map(([a,c])=>{const l=s(a);return l.length===0?null:b("div",{className:"act-group",role:"group","aria-label":c,children:[m("span",{className:"act-title",children:c}),m("div",{className:"acts",children:l.map(u=>m("button",{type:"button",className:`act a-${a}`,title:u.hint??u.label,onClick:o(u),children:u.label},u.key))})]},a)}),i.length>0&&b("p",{className:"desc muted small",children:["No saved scenario records ",i.join(", ")," ","yet, so there is no payload to offer for"," ",i.length===1?"it":"them","."]})]})}function Rm(){R();const e=fe.value;if(e===null)return null;const t=!Nt.value?.some(n=>n.name===e.base);return b("div",{className:"walk-banner",role:"status",children:[b("span",{children:[m("b",{children:"Your walk"}),", from ",e.base," at step ",e.branchAt,t?" (base scenario removed)":"",": ",e.steps.length," step",e.steps.length===1?"":"s"," of your own",Sn.value?" · playing on the engine…":""]}),b("span",{className:"wb-actions",children:[m("button",{type:"button",className:"copy",onClick:()=>hs.value="scenarios",children:"Copy as scenario…"}),m("button",{type:"button",className:"copy",onClick:aP,children:"Discard walk"})]})]})}function Gj(){if(R(),Sr.value===null)return fe.value===null?m(js,{}):b("div",{className:"run",children:[m(Rm,{}),m(js,{})]});const e=Sn.value;return b("div",{className:"run",children:[m(Rm,{}),b("div",{className:e?"run-frame walk-pending":"run-frame",inert:e,"aria-busy":e,children:[m(qj,{}),m(Wj,{}),m(Hj,{})]})]})}function js(){R();const e=Hs.value;return Nt.value===null?m("p",{className:"empty",children:"Running the scenarios…"}):Nt.value.length===0?m("p",{className:"empty",children:"No saved scenarios yet. The agent saves them under globalArguments.scenarios in the factory's model definition, and they play here as soon as it does."}):e!==null&&!e.ok?b("div",{className:"problem",role:"alert",children:[e.name," could not run: ",e.error]}):fe.value!==null?Sn.value?m("p",{className:"empty",children:"Playing the walk on the engine…"}):b("div",{className:"problem",role:"alert",children:["The walk could not run",gn.value===null?".":`: ${gn.value}`]}):m("p",{className:"empty",children:"Pick a scenario."})}function Yj(){R();const e=Sr.value;if(e===null)return m(js,{});const t=Date.parse(e.metrics.startedAt);return m("ol",{className:"journal",children:e.run.journal.map((n,r)=>b("li",{className:`j-${n.type}`,children:[b("time",{children:["+",Ur(Date.parse(n.at)-t)]}),m("span",{className:"jt",children:n.type}),b("span",{className:"jx",children:[zw(n)," ",b("small",{children:["@",n.stage]})]})]},r))})}function Wb(){R();const e=Sr.value;if(e===null)return m(js,{});const t=e.metrics,n=t.summary,r=Object.entries(n.stages),i=Math.max(1,...r.map(([,o])=>o.timeMs)),s=t.eras[t.eras.length-1]?.waits??[];return b("div",{className:"insp",children:[m("p",{className:"eyebrow",children:ve.value==="work-item"?"computeMetrics on the run · real clock":"computeMetrics on this frame · simulated clock"}),b("dl",{className:"stats",children:[b("div",{children:[m("dt",{children:"Elapsed"}),m("dd",{children:Ur(Date.parse(e.at)-Date.parse(t.startedAt))})]}),b("div",{children:[m("dt",{children:"Re-entries"}),m("dd",{className:"pink",children:n.rework.reentries})]}),b("div",{children:[m("dt",{children:"Waits on a person"}),b("dd",{className:"gold",children:[n.waits.count,b("small",{children:["· ",Ur(n.waits.timeMs)]})]})]}),b("div",{children:[m("dt",{children:"Overrides"}),m("dd",{children:n.overrides.cycle+n.overrides.dispatch})]})]}),m("h3",{children:"Time in stage"}),m("div",{className:"bars",role:"list",children:r.map(([o,a])=>b("div",{className:"bar-row",role:"listitem",children:[m("span",{className:"bl",children:o}),m("span",{className:"bt",children:m("span",{className:`bf${a.open?" open":""}`,style:{width:`${(100*a.timeMs/i).toFixed(1)}%`}})}),b("span",{className:"bv",children:[Ur(a.timeMs),a.visits>1&&b("small",{children:["×",a.visits]})]})]},o))}),s.length>0&&b(ne,{children:[m("h3",{children:"Waits"}),m("ul",{className:"waits",children:s.map((o,a)=>b("li",{children:[b("b",{children:[o.stage,".",o.transition??"dispatch override"]}),m("span",{children:o.gateIds.join(", ")||(o.manual?"manual":"")}),b("span",{className:"wv",children:[o.durationMs===null?"open":Ur(o.durationMs)," ·"," ",o.endedBy??"waiting"]})]},a))})]})]})}function Xj(){R();const e=Zn.value;return fe.value!==null&&!Sn.value&&gn.value!==null?b("p",{className:"warn-line",children:["✗ The walk could not run on the engine, so there is nothing to copy:"," ",gn.value]}):fe.value!==null&&fe.value.steps.length>0&&e===null?m("p",{className:"desc muted small",children:"Checking the walk on the engine…"}):fe.value===null||e===null?m("p",{className:"desc muted small",children:"Take a step of your own from any frame (Run, Walk from here), and the walk shows here as a scenario to copy and hand to the agent."}):b(ne,{children:[m("p",{className:e.passed?"all-clear":"warn-line",children:e.passed?"✓ Passes as it is, on the engine":"✗ Does not pass as it is"}),!e.passed&&m("ul",{className:"failures",children:e.failures.map((t,n)=>m("li",{children:t},n))}),m("p",{className:"desc muted small",children:"One entry for globalArguments.scenarios. Paste it to the agent, which names it, adjusts it and saves it."}),e.placeholders.length>0&&b("p",{className:"desc muted small",children:[e.placeholders.length===1?`The override of ${e.placeholders[0]} carries`:`The overrides of ${e.placeholders.join(", ")} carry`," ",'the placeholder note "',ff,'": tell the agent why a person granted'," ",e.placeholders.length===1?"it":"them",", so the saved note gives the reason."]}),m("div",{className:"insp-actions",children:m("button",{type:"button",className:"copy",onClick:()=>void cP(),children:"⧉ Copy as scenario"})}),m("pre",{className:"code small",tabIndex:0,"aria-label":"The walk as a scenario",children:e.text})]})}function Qj(){R();const e=Nt.value,t=Hs.value;return b("div",{className:"insp",children:[e===null&&m("p",{className:"empty",children:"Running the scenarios…"}),e!==null&&e.length===0&&m(js,{}),e!==null&&e.length>0&&b(ne,{children:[b("p",{className:"summary",children:[e.filter(n=>n.ok&&n.played.passed).length," of"," ",e.length," pass"]}),m("ul",{className:"scenarios",children:e.map(n=>{const r=n.ok&&n.played.passed;return m("li",{children:b("button",{type:"button",className:r?"pass":"fail",title:n.path,"aria-pressed":n.name===dt.value&&fe.value===null,onClick:()=>mb(n.name),children:[m("span",{className:"sv",children:r?"✓":"✗"})," ",n.name,n.ok&&!n.played.passed&&` · ${n.played.failures.length} unexpected`]})},n.name)})})]}),t!==null&&t.ok&&t.played.failures.length>0&&b("div",{className:"problem",role:"alert",children:[b("b",{children:[t.name,": steps that did not go as expected"]}),m("ul",{className:"failures",children:t.played.failures.map(n=>{const r=fe.value,i=r===null||n.step<=r.branchAt;return b("li",{children:[i?b("button",{type:"button",className:"link",onClick:()=>En(n.step),children:["step ",n.step]}):b("span",{children:["step ",n.step]})," ",n.label,": ",n.message]},n.step)})})]}),m("h3",{children:"Copy as scenario"}),m(Xj,{}),um.value!==null&&b(ne,{children:[b("h3",{children:[dt.value,", as saved"]}),m("pre",{className:"code small",tabIndex:0,children:um.value})]})]})}function eR(){switch(R(),hs.value){case"run":return m(Gj,{});case"journal":return m(Yj,{});case"metrics":return m(Wb,{});case"scenarios":return m(Qj,{})}}function tR(){R();const t=Nt.value?.filter(r=>!r.ok||!r.played.passed).length??0,n=Te(null);return Tf(n),b("aside",{className:"panel","aria-label":"Simulation",children:[m(xf,{label:"Simulation",tabs:[["run","Run"],["journal","Journal"],["metrics","Metrics"],["scenarios",t>0?`Scenarios ✗${t}`:"Scenarios"]],value:hs.value,onChange:r=>hs.value=r,controls:"sim-body"}),m("div",{className:"panel-body",id:"sim-body",role:"tabpanel","aria-labelledby":`tab-${hs.value}`,ref:n,children:m(eR,{})})]})}function nR(e){if(e.ctrlKey||e.metaKey||e.altKey)return!1;const t=e.target instanceof Element?e.target:null;return t===null||t.closest("button, a, input, select, textarea, summary, [role=tree], [role=tablist], [contenteditable]")===null}function rR(){R();const e=qn.value,t=e.length,n=Ze.value;Ke(()=>{const u=f=>{if(nR(f)){if(f.key===" ")nn(!sr.value);else if(f.key==="ArrowRight")En(Ze.value+1);else if(f.key==="ArrowLeft")En(Ze.value-1);else return;f.preventDefault()}};return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[]);const r=fe.value,i=Sn.value,{ticks:s,ribbon:o}=aM(e,r===null?1/0:r.branchAt),a=pe.value,c=Nt.value??[],l=u=>{const f=u.currentTarget;mb(f.value),f.value=dt.value??""};return b("div",{className:"dock",role:"region","aria-label":"Playback",children:[b("div",{className:"transport",children:[m("label",{htmlFor:"scn-pick",className:"sr-only",children:"Scenario"}),m("select",{id:"scn-pick",disabled:c.length===0,value:dt.value??"",onChange:l,children:c.map(u=>b("option",{value:u.name,children:[u.ok&&u.played.passed?"✓":"✗"," ",u.name]},u.name))}),r!==null&&m("span",{className:"lchip pink",children:"walk"}),b("div",{className:i?"grp walk-pending":"grp",role:"group","aria-label":"Transport",inert:i,children:[m("button",{type:"button","aria-label":"First step",onClick:()=>En(0),children:"|◀"}),m("button",{type:"button","aria-label":"Back one step",onClick:()=>En(n-1),children:"◁"}),m("button",{type:"button",className:"play","aria-label":sr.value?"Pause":"Play",disabled:t<2,onClick:()=>nn(!sr.value),children:sr.value?"❚❚":"▶"}),m("button",{type:"button","aria-label":"Forward one step",onClick:()=>En(n+1),children:"▷"}),m("button",{type:"button","aria-label":"Last step",onClick:()=>En(t-1),children:"▶|"}),b("button",{type:"button",className:"wide","aria-label":`Speed ${Hr.value} times; change`,onClick:()=>iP(kl[(kl.indexOf(Hr.value)+1)%kl.length]),children:[Hr.value,"×"]})]}),m("span",{className:"frame-count","aria-live":"polite",children:t===0?"–":`step ${n} / ${t-1}`}),m("span",{className:"keys-hint",children:"Space plays · ← → step"})]}),t>0&&b("div",{className:i?"timeline walk-pending":"timeline",style:{"--n":String(t)},inert:i,children:[m("div",{className:"ribbon","aria-hidden":"true",children:o.map(u=>{const f=a?.definition.stages.find(y=>y.id===u.stage),d=Is(f?.work?.mode),h=n>=u.from&&n<=u.to;return m("span",{className:`rseg ${d.cls}${h?" cur":""}`,style:{gridColumn:`${u.from+1} / ${u.to+2}`},title:u.stage,children:m("span",{children:u.stage})},`${u.stage}-${u.from}`)})}),m("div",{className:"ticks",role:"group","aria-label":"Steps",children:s.map(u=>m("button",{type:"button",className:["tick",`k-${u.kind}`,u.refused?"refused":"",u.asExpected?"":"bad",u.walked?"walked":"",u.index===n?"cur":"",u.index<n?"past":""].filter(Boolean).join(" "),style:{gridColumn:String(u.index+1)},"aria-label":`Step ${u.index}: ${u.label}${u.refused?", refused":""}${u.asExpected?"":", not as expected"}${u.walked?", your step":""}`,"aria-current":u.index===n?"step":void 0,title:`${u.index} · ${u.label}`,onClick:()=>En(u.index)},u.index))})]})]})}function iR(){R();const e=pt.value,t=Te(null),n=tn.value;if(Ke(()=>{const v=t.current?.querySelector(".mark.selected, .line.selected");Sf(t.current,v,!0)},[xe(n),e,fs.value]),e===null)return null;const r=pe.value,i=[];let s=null;if(e.ok){const v=n?.kind==="finding"?of(e.findings,n):void 0;for(const w of e.findings)w.range!==null&&i.push({range:w.range,kind:w.severity,message:`${w.code}: ${w.message}`,selected:w===v});if(n!==null&&n.kind!=="finding"){const w=Sa(e.definition,n,e.findings);w!==null&&(s=e.rangeOf(w))}fs.value!==null&&(s=e.rangeOf(fs.value)??s)}else for(const v of e.problems)v.range!==null&&i.push({range:v.range,kind:"schema",message:v.message,selected:!1});const o=n===null||n.kind==="any"||n.kind==="finding"?null:n.stage,a=o!==null&&e.ok?Sa(e.definition,{kind:"stage",stage:o}):null,c=a===null?null:e.rangeOf(a),l=Bo.value==="stage"&&c!==null,u=e.text.split(`
`),f=[];let d=0;for(const v of u)f.push(d),d+=v.length+1;let h=0,y=u.length-1;if(l){h=c.line;const v=f.findLastIndex(w=>w<=c.end);for(y=Math.max(h,v);y>h&&u[y].trim()==="";)y--}const p=s?.line??-1,g=s===null?-1:Math.max(p,f.findLastIndex(v=>v<=s.end));return b("div",{className:"src",children:[b("div",{className:"seg",role:"group","aria-label":"Source scope",children:[m("button",{type:"button","aria-pressed":l,disabled:c===null,onClick:()=>Bo.value="stage",children:o!==null&&c!==null?`Stage ${o}`:"Select a stage"}),m("button",{type:"button","aria-pressed":!l,onClick:()=>Bo.value="file",children:"Whole file"})]}),b("p",{className:"path-line",children:[e.file,r!==null&&!e.ok?" · does not pass the schema":""]}),m("pre",{className:"code numbered",ref:t,tabIndex:0,"aria-label":`${e.file}, read-only`,children:u.slice(h,y+1).map((v,w)=>{const x=h+w,_=i.filter(T=>T.range.line===x),k=x>=p&&x<=g;return b("div",{className:`line${k?" selected":""}${_.length?" marked":""}`,children:[m("span",{className:"num","aria-hidden":"true",children:x+1}),m("code",{children:sR(v,f[x],_)})]},x)})})]})}function sR(e,t,n){if(n.length===0)return e===""?" ":e;const r=n.find(a=>a.selected)??n[0],i=Math.max(0,r.range.from-t),s=Math.min(e.length,Math.max(i+1,r.range.to-t)),o=n.map(a=>a.message).join(`
`);return b(ne,{children:[e.slice(0,i),m("mark",{className:`mark ${r.kind}${r.selected?" selected":""}`,title:o,children:e.slice(i,s)||" "}),e.slice(s),m("span",{className:"sr-only",children:` (${o})`})]})}const zn=e=>new Date(e).toLocaleString();function ju({board:e,itemKey:t}){return R(),m("nav",{className:"crumbs","aria-label":"Breadcrumb",children:b("ol",{children:[m("li",{children:e===null?"Board":m("a",{href:en({view:"board",factory:e}),onClick:n=>{n.button!==0||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||(n.preventDefault(),Hn({view:"board",factory:e}))},children:"Board"})}),m("li",{"aria-current":"page",children:t})]})})}function oR(){R();const e=Pe.value,t=Ro.value;if(e===null)return b("div",{className:"item-head",children:[m(ju,{board:ae.value,itemKey:St.value??""}),b("h1",{children:["Work item ",m("span",{className:"key",children:St.value??""})]}),t!==null?m("div",{className:"problem",role:"alert",children:t}):m("p",{className:"empty",role:"status",children:"Reading the work item…"})]});const n=e.data.run,r=hf(n),i=Zw(e);return b(ne,{children:[b("div",{className:"item-head",children:[m(ju,{board:n.factory,itemKey:n.key}),m("h1",{children:r}),r!==n.key&&m("span",{className:"key",children:n.key}),b("div",{className:"chips",children:[b("a",{className:"lchip",href:en({view:"board",factory:n.factory}),onClick:s=>{s.preventDefault(),Hn({view:"board",factory:n.factory})},children:["factory ",n.factory]}),b("span",{className:"lchip",children:["stage ",n.stage]}),b("span",{className:"lchip",children:["cycle ",i.cycle]}),m("span",{className:`lchip${i.terminal?" good":""}`,children:n.status}),i.person.length>0&&m("span",{className:"lchip gold",children:"waiting on a person"}),i.parkedAtDispatchCap&&b("span",{className:"lchip pink",children:["parked at the"," ",i.parkedOnInterruptions?"interruption cap":"dispatch cap"]})]}),m("button",{type:"button",className:"copy",title:"Copy a reference to paste to the agent",onClick:()=>void JM(),children:"⧉ Copy reference"})]}),t!==null&&b("p",{className:"problem",role:"alert",children:["Could not read it again: ",t,". Showing it as last read."]}),FM.value&&b("p",{className:"item-notice",role:"note",children:["Drawn on the definition this work item pinned (",e.data.pinned.digest.slice(0,19),"…), which is older than factory"," ",ae.value,"'s file now. It runs on the pinned one until a reset adopts the new one."]}),e.data.pinned.includes?.from==="snapshot"&&!e.data.pinned.includes.verified&&b("p",{className:"item-notice",role:"note",children:["Its included files' texts came from factory"," ",e.data.pinned.factory,"'s snapshot (version"," ",e.data.pinned.includes.version,", taken"," ",e.data.pinned.includes.takenAt,"), unverified:"," ",e.data.pinned.includes.reason,"."]})]})}function aR(){R();const e=Pe.value,t=Zw(e),n=_a(ai.value-Date.parse(t.since));return b("div",{className:"insp",children:[b("p",{className:"eyebrow",children:["from status · read ",zn(e.data.at)]}),m("h2",{className:"insp-title",children:t.stage}),b("ul",{className:"waits",children:[t.terminal&&b("li",{className:"w-done",children:["finished at stage ",t.stage]}),t.person.map(r=>b("li",{className:"w-person",children:["waiting on a person: exit ",r.exit," → ",r.to,r.gates.length>0?`, deciding ${r.gates.join(", ")}`:r.manual?", a person's go for a manual exit":""]},r.exit)),t.parkedAtDispatchCap&&b("li",{className:"w-parked",children:["parked at the"," ",t.parkedOnInterruptions?"interruption cap":"dispatch cap",": waiting on a person to grant a dispatch override"]}),t.open.map(r=>b("li",{className:"w-dispatch",children:["open dispatch ",r.id," since ",zn(r.at),r.driverId!==null?` (driver ${r.driverId})`:""]},`open-${r.id}`)),t.personRecords.length>0&&b("li",{className:"w-person",children:["a person records: ",t.personRecords.join(", ")]}),t.dispatch!==null&&b("li",{className:"w-dispatch",children:["work: ",t.dispatch.mode,t.dispatch.ready?", ready to dispatch":`; dispatch not ready: ${t.dispatch.problems.join("; ")}`]}),!t.terminal&&b("li",{children:["in this stage entry since ",zn(t.since)," (",n,")"]})]}),e.data.readiness.length>0&&b(ne,{children:[m("h3",{children:"Exits"}),m("ul",{className:"readiness",children:e.data.readiness.map(r=>{const i=Si(r);return b("li",{className:`rd r-${i}`,children:[m("span",{className:"rs",children:_s[i]}),m("b",{children:r.manual?`✋ ${r.name}`:r.name}),b("span",{className:"to",children:["→ ",r.to]}),r.failures.length>0&&m("ul",{children:r.failures.map((s,o)=>m("li",{children:s},o))})]},r.name)})})]})]})}function cR(){R();const e=Pe.value,t=EM(e.data.run),n=mf.value,[r,i]=gi(t.length-1),s=Te(t.length);Ke(()=>{i(l=>AM(l,s.current,t.length)),s.current=t.length},[t.length]);const o=Te(null),a=Math.min(Math.max(r,0),t.length-1);Ke(()=>{o.current?.querySelector(`#tl-${a}`)?.scrollIntoView({block:"nearest"})},[a]);const c=l=>{const u=t.length-1,f=l.key==="ArrowDown"?Math.min(u,a+1):l.key==="ArrowUp"?Math.max(0,a-1):l.key==="Home"?0:l.key==="End"?u:null;if(f!==null){l.preventDefault(),i(f);return}(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),gm(t[a].index))};return t.length===0?m("p",{className:"empty",children:"No journal yet."}):m("ol",{className:"timeline",ref:o,role:"listbox",tabIndex:0,"aria-label":"Journal, oldest first; Enter picks an entry and selects its stage","aria-activedescendant":`tl-${a}`,onKeyDown:c,children:t.map((l,u)=>b("li",{id:`tl-${u}`,role:"option","aria-selected":n===l.index,className:[l.earlier?"earlier":"",n===l.index?"picked":"",u===a?"active":""].filter(Boolean).join(" "),onClick:()=>{i(u),gm(l.index)},children:[m("time",{dateTime:l.at,children:zn(l.at)}),b("span",{className:"tt",children:[l.type,l.earlier?" · an earlier era":""]}),b("span",{className:"tx",children:[l.text," ",b("small",{children:["@",l.stage]}),l.actor!==null&&m("small",{children:` · ${l.actor}`})]})]},l.index))})}function lR(e){return e==="linear"?"Linear":e==="swamp-club"?"the Lab":e}function uR(){R();const t=Pe.value.data.run,n=zo.value,r=n?.key===t.key?n.data:null,i=Do.value;Ke(()=>{ym()},[t.key]);const s=$M(t),o=m("button",{type:"button",className:"wide",onClick:()=>void ym(),children:"Refresh"});return b("div",{className:"insp ticket",children:[b("p",{className:"eyebrow",children:["tracker ",t.tracker.instance," (",t.tracker.kind,")"]}),s.length>0&&m("dl",{className:"stats",children:s.map(([a,c])=>b("div",{children:[m("dt",{children:a}),m("dd",{children:c})]},a))}),i!==null&&b("p",{className:"problem",role:"alert",children:["Could not read the ticket: ",i]}),r===null?i===null&&m("p",{className:"empty",role:"status",children:"Reading the ticket…"}):r.state==="none"?m("p",{className:"empty",children:"No ticket: this work item names none."}):r.state==="missing"?b("p",{className:"empty",children:["Tracker ",r.tracker," has no record of ticket ",r.id," ","yet: run its fetch_issue or claim to record one."]}):m(Jb,{ticket:r.ticket}),(r===null||r.state!=="none")&&o]})}function dR({factory:e,id:t,children:n}){R();const r={view:"ticket",factory:e,id:t};return m("a",{href:en(r),onClick:i=>{i.button!==0||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey||(i.preventDefault(),Hn(r))},children:n})}function Jb({ticket:e,factory:t}){R();const n=e.origin==="snapshot"&&qw(e.url);return b(ne,{children:[t===void 0&&b("h3",{children:[m("span",{className:"key",children:e.display})," ",e.title]}),n&&m("p",{children:b("a",{href:e.url,target:"_blank",rel:"noopener noreferrer",children:["Open ",e.display," in ",lR(e.kind)," ↗"]})}),m("p",{className:"hint",children:e.fetchedAt!==void 0?`As ${e.tracker} last recorded it, ${zn(e.fetchedAt)}. Run its fetch_issue to record a newer copy.`:"The built-in ticket itself."}),b("dl",{className:"stats",children:[b("div",{children:[m("dt",{children:"status"}),m("dd",{children:e.status.name})]}),e.labels.length>0&&b("div",{children:[m("dt",{children:e.origin==="builtin"?"type":"labels"}),m("dd",{children:e.labels.join(", ")})]}),b("div",{children:[m("dt",{children:"assigned"}),m("dd",{children:e.assignees.length>0?e.assignees.join(", "):"no one"})]}),e.createdAt!==void 0&&b("div",{children:[m("dt",{children:"created"}),m("dd",{children:zn(e.createdAt)})]}),e.updatedAt!==void 0&&b("div",{children:[m("dt",{children:"updated"}),m("dd",{children:zn(e.updatedAt)})]})]}),m("h4",{children:"Description"}),e.description===null?m("p",{className:"empty",children:"This copy was recorded before the tracker read descriptions: run its fetch_issue to record a new one."}):e.description.trim()===""?m("p",{className:"empty",children:"No description."}):m(Pu,{text:e.description}),e.relations.length>0&&b(ne,{children:[m("h4",{children:"Relations"}),m("ul",{className:"relations",children:e.relations.map((r,i)=>{const s=r.workItem;return b("li",{children:[Bw(r)," ",s===null?t===void 0||r.external?r.display:m(dR,{factory:t,id:r.issue,children:r.display}):b("a",{href:en({view:"work-item",key:s}),onClick:o=>{o.button!==0||o.metaKey||o.ctrlKey||(o.preventDefault(),Hn({view:"work-item",key:s}))},children:[r.display," (work item ",s,")"]})]},i)})})]}),m("h4",{children:"Comments and lifecycle entries"}),e.activity===null?m("p",{className:"empty",children:"This copy was recorded before the tracker read comments: run its fetch_issue to record a new one."}):e.activity.length===0?m("p",{className:"empty",children:"None yet."}):m("ol",{className:"activity","aria-label":"Comments and entries, oldest first",children:e.activity.map((r,i)=>{const s=TM(r);return b("li",{className:`act act-${s.kind}`,children:[b("p",{className:"act-head",children:[m("span",{className:"act-label",children:s.text})," ",m("time",{dateTime:r.at,children:zn(r.at)})]}),r.kind==="comment"?m(Pu,{text:r.body}):m("p",{children:r.body})]},r.id??i)})})]})}function fR(){R();const e=Pe.value.data.run,t=ur.value!==null&&Ww(ur.value,e)?ur.value:null;return Ke(()=>{qM()},[e.key,e.journal.length]),t===null?m("p",{className:"empty",role:"status",children:"Replaying the run…"}):b("div",{className:"insp",children:[m("p",{className:"eyebrow",children:"this run as a scenario entry"}),t.made.entries!==e.journal.length&&b("p",{className:"hint",children:["Copied from the run as it was read with its payloads, which has"," ",t.made.entries," journal entries where this page shows"," ",e.journal.length,"; the page catches up on its next read."]}),m("p",{role:"status",children:t.passed?"Replayed on the pinned definition: it ends where the run is.":`Replayed on the pinned definition, it goes otherwise: ${t.problem??"it does not end where the run is"}`}),t.notes.length>0&&m("ul",{className:"notes",children:t.notes.map((n,r)=>m("li",{children:n},r))}),t.text!==""&&b(ne,{children:[m("pre",{className:"copy-yaml",tabIndex:0,"aria-label":"Scenario entry YAML",children:t.text}),m("button",{type:"button",className:"wide",onClick:()=>void WM(),children:"Copy as scenario"})]}),m("p",{className:"hint",children:"Paste it under globalArguments.scenarios in the factory's model definition, or give it to the agent to save; the studio writes nothing."})]})}function hR(){if(R(),Pe.value===null)return null;switch(us.value){case"now":return m(aR,{});case"timeline":return m(cR,{});case"metrics":return m(Wb,{});case"ticket":return m(uR,{});case"scenario":return m(fR,{})}}function pR(){R();const e=Te(null);return Tf(e),b("aside",{className:"panel","aria-label":"Work item",children:[m(xf,{label:"Work item",tabs:[["now","Now"],["timeline","Timeline"],["metrics","Metrics"],["ticket","Ticket"],["scenario","Scenario"]],value:us.value,onChange:t=>us.value=t,controls:"item-body"}),m("div",{className:"panel-body",id:"item-body",role:"tabpanel","aria-labelledby":`tab-${us.value}`,ref:e,children:m(hR,{})})]})}function mR(){R();const[e,t]=gi("");return b("form",{className:"item-go",role:"search",onSubmit:n=>{n.preventDefault();const r=e.trim();r!==""&&Hn({view:"work-item",key:r})},children:[m("label",{htmlFor:"item-key",className:"sr-only",children:"Go to work item, by key"}),m("input",{id:"item-key",type:"search",placeholder:"work item key",autoComplete:"off",spellCheck:!1,value:e,onChange:n=>t(n.currentTarget.value)}),m("button",{type:"submit",className:"wide",children:"Go"})]})}function gR(e,t){const n=oi.value,r=n?.factory===e?n.data:null,i=r?.supported?r.claimed.find(s=>s.id===t):void 0;return i!==void 0?`Claimed as ${i.key} for ${i.factory}, but not started: this command starts it.`:"This command claims the ticket and starts its work item, tied to the ticket."}function yR(){R();const e=lr.value,t=Lo.value,n=Fo.value;if(e===null)return null;const r=t!==null&&t.factory===e.factory&&t.id===e.id?t.data:null,i=r?.state==="ok"?r.ticket:null,s=wM(i?.tracker??"<tracker>",i?.display??e.id,e.factory);return b("section",{className:"ticket-mode",id:"mode-panel","aria-label":"Ticket",children:[b("div",{className:"item-head",children:[m(ju,{board:e.factory,itemKey:i?.display??e.id}),m("h1",{children:i===null?b(ne,{children:["Ticket ",m("span",{className:"key",children:e.id})]}):b(ne,{children:[m("span",{className:"key",children:i.display})," ",i.title]})})]}),b("div",{className:"insp ticket",children:[n!==null&&b("p",{className:"problem",role:"alert",children:["Could not read the ticket: ",n]}),r===null?n===null&&m("p",{className:"empty",role:"status",children:"Reading the ticket…"}):r.state==="ok"?b(ne,{children:[m("h4",{children:"Start work on it"}),m("p",{className:"hint",children:gR(e.factory,e.id)}),b("div",{className:"claim",children:[m("code",{className:"claim-command",children:s}),m("button",{type:"button",className:"wide",onClick:()=>void As(s),children:"Copy"})]}),m(Jb,{ticket:r.ticket,factory:e.factory})]}):b("p",{className:"empty",children:["The factory's tracker has no record of ticket ",e.id,"."]}),m("button",{type:"button",className:"wide",onClick:()=>void fi(),children:"Refresh"})]})]})}function vR(){R();const e=Vn.value,t=e.find(n=>n.name===ae.value);return b("header",{className:"bar",children:[b("div",{className:"brand","aria-label":"Stagecraft Studio",children:[m("span",{className:"a",children:"STAGECRAFT"}),m("span",{className:"b",children:"STUDIO"}),m("small",{children:"Read-only"})]}),b("div",{className:"file",children:[m("label",{htmlFor:"factory-pick",className:"sr-only",children:"Factory"}),m("select",{id:"factory-pick",disabled:e.length===0,value:ae.value??"",onChange:n=>void Ti(n.currentTarget.value,"push"),children:e.map(n=>m("option",{value:n.name,children:n.name},n.name))}),m("span",{className:"path",children:t?.path??""})]}),b("div",{className:`health ${ls.value?"good":"bad"}`,role:"status","aria-live":"polite",children:[m("span",{className:"dot"}),m("b",{children:ls.value?"Live":"Disconnected"}),m("span",{children:ls.value?"reloads when a file changes":Gs.value!==null?"the connection to swamp dropped":"is swamp behavior run studio serve still running?"})]}),m("div",{className:"spacer"}),m(mR,{}),m(kR,{}),m(wR,{}),m(bR,{}),m("span",{className:"flash",role:"status","aria-live":"polite",children:vu.value??""})]})}function wR(){return R(),Gs.value!==null?null:m("div",{className:"theme-pick",role:"group","aria-label":"Theme",children:[["system","auto",`Follow the system (now ${tb.value})`],["light","light","Light"],["dark","dark","Dark"]].map(([e,t,n])=>m("button",{type:"button",title:n,"aria-pressed":Aa.value===e,onClick:()=>LM(e),children:t},e))})}function bR(){R();const[e,t]=gi(!1),n=gb.value,r=n===null?0:n.problems.length+n.warnings.length;if(n===null||r===0)return null;const i=()=>t(!1);return b("div",{className:"theme-note",children:[b("button",{type:"button","aria-expanded":e,"aria-controls":"theme-note-box",onClick:()=>t(!e),onKeyDown:s=>s.key==="Escape"&&i(),children:["Theme: ",r," ",r===1?"note":"notes"]}),e&&b("div",{id:"theme-note-box",className:"theme-note-box",role:"region","aria-label":"Theme report",onKeyDown:s=>s.key==="Escape"&&i(),children:[m("p",{children:n.applied?`${n.path}: ${n.tokens.length} token(s), ${n.fonts} font(s) in use. The rest keeps the built-in look.`:`${n.path??"No theme"}: not in use; the built-in look shows.`}),n.problems.length>0&&b(ne,{children:[m("h3",{children:"Ignored"}),m("ul",{children:n.problems.map((s,o)=>b("li",{children:[s.line===void 0?"":`line ${s.line}: `,s.message]},`p${o}`))})]}),n.warnings.length>0&&b(ne,{children:[m("h3",{children:"Contrast"}),m("ul",{children:n.warnings.map((s,o)=>m("li",{children:s.message},`w${o}`))})]})]})]})}function kR(){R();const e=wf(),t=CI(e,ae.value);return Ke(()=>{document.title=t},[t]),m("nav",{className:"modes","aria-label":"Views",children:af.map(n=>{const r=II(n,ae.value);return r===null?m("a",{role:"link","aria-disabled":"true",children:du[n]},n):m("a",{href:r,"aria-current":OI(e,n),onClick:i=>{i.button!==0||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey||(i.preventDefault(),Hn({view:n,factory:ae.value}))},children:du[n]},n)})})}function Of({box:e}){R();const t=wc.value.size,n=r=>{fr.value=Math.max(.3,Math.min(2,Math.round((fr.value+r)*20)/20))};return b("div",{className:"tools",children:[b("div",{className:"grp",role:"group","aria-label":"Zoom",children:[m("button",{type:"button","aria-label":"Zoom out",onClick:()=>n(-.1),children:"−"}),b("span",{className:"zoom-level",children:[Math.round(fr.value*100),"%"]}),m("button",{type:"button","aria-label":"Zoom in",onClick:()=>n(.1),children:"+"}),m("button",{type:"button",className:"wide",onClick:()=>$b(e.current?.querySelector(".canvas")??null,wr.value),children:"fit"})]}),m("span",{className:"sep"}),m("div",{className:"grp",role:"group","aria-label":"Draw the flow",children:[["auto","auto","Across or down, whichever reads at this width"],["across","→ across","Left to right"],["down","↓ down","Top to bottom"]].map(([r,i,s])=>m("button",{type:"button",className:"wide",title:r==="auto"?`${s} (now ${Yw.value})`:s,"aria-pressed":ui.value===r,onClick:()=>RM(r),children:i},r))}),ve.value!=="work-item"&&b(ne,{children:[m("span",{className:"sep"}),m("span",{className:`changed-count${t>0?" some":""}`,children:t===0?"no changes since you last looked":`${t} changed since you last looked`}),t>0&&m("button",{type:"button",className:"wide",onClick:()=>ob("all"),children:"Mark all seen"})]}),ve.value!=="work-item"&&rb.value&&m("span",{className:"stale-note",role:"status",children:"STALE: showing the last version that passed; the file as it is has a problem"})]})}function Hb(){return R(),b("div",{className:"legend",children:[b("span",{className:"m-int",children:[m("i",{className:"sw"}),"◈ interactive"]}),b("span",{className:"m-dis",children:[m("i",{className:"sw"}),"⇉ dispatch"]}),b("span",{className:"m-wf",children:[m("i",{className:"sw"}),"⚙ workflow"]}),b("span",{className:"m-me",children:[m("i",{className:"sw"}),"ƒ behavior"]}),b("span",{children:[m("i",{className:"ln fwd"}),"forward"]}),b("span",{children:[m("i",{className:"ln loop"}),"loop back"]}),b("span",{children:[m("i",{className:"ln glob"}),"global exit"]}),m("span",{className:"gold",children:"◆ person approves"}),m("span",{children:"✋ manual"})]})}function xR(){switch(R(),jn.value){case"inspect":return m(Uj,{});case"findings":return m(mP,{});case"source":return m(iR,{})}}function $R(){R();const e=Te(null),t=Te(null),n=pt.value,r=n===null?0:n.ok?n.findings.length:n.problems.length,i=xe(tn.value);return Ke(()=>{Sf(t.current,t.current?.querySelector(".exit-card.sel, .gates .sel, .findings .sel"))},[i,jn.value]),Tf(t),b("div",{className:"main",id:"mode-panel","aria-label":"Design",children:[b("section",{className:"canvas-wrap","aria-label":"Graph",ref:e,children:[m(Of,{box:e}),Ye.value!==null&&m("div",{className:"problem",children:Ye.value}),m(_f,{}),m(Hb,{}),b("p",{className:"keys",children:[m("b",{children:"Graph keys:"})," ","arrows move between stages · Enter steps into a stage's exits · on an exit, Enter follows it to the next stage and → steps into its gates · Esc steps back out · ",m("kbd",{children:"c"})," ","copies a reference to paste to the agent"]})]}),b("aside",{className:"panel","aria-label":"Details",children:[m(xf,{label:"Details",tabs:[["inspect","Inspect"],["findings",`Findings ${r}`],["source","Source"]],value:jn.value,onChange:s=>jn.value=s,controls:"panel-body"}),m("div",{className:"panel-body",id:"panel-body",role:"tabpanel","aria-labelledby":`tab-${jn.value}`,ref:t,children:m(xR,{})})]})]})}function SR(){R();const e=Te(null);return b("div",{className:"main",id:"mode-panel","aria-label":"Simulate",children:[b("section",{className:"canvas-wrap","aria-label":"Graph",ref:e,children:[m(Of,{box:e}),Ye.value!==null&&m("div",{className:"problem",children:Ye.value}),m(_f,{}),m(rR,{})]}),m(tR,{})]})}function TR(){R();const e=Te(null);return b("div",{className:"main",id:"mode-panel","aria-label":"Work item",children:[b("section",{className:"canvas-wrap","aria-label":"Graph",ref:e,children:[m(oR,{}),m(Of,{box:e}),m(_f,{}),m(Hb,{}),b("p",{className:"keys",children:[m("b",{children:"Graph keys:"})," ","as in Design mode · the glowing stage is where the work item is; ×n on an exit is how often it was taken, and stages it never entered are dimmed · ",m("kbd",{children:"c"})," ","copies a reference to the work item and what is selected"]})]}),m(pR,{})]})}function _R(){switch(R(),ve.value){case"design":return m($R,{});case"simulate":return m(SR,{});case"board":return m(BP,{});case"work-item":return m(TR,{});case"ticket":return m(yR,{})}}function NR(){return R(),b("div",{className:"app",children:[m(vR,{}),m(_R,{}),m(uP,{})]})}async function ER(e){UM(e.source),NI(e.basePath),e.hostTheme!==void 0&&(Gs.value=e.hostTheme);const t=QM();v0(document.getElementById("root")).render(m(NR,{})),yb(!0),lP(),Su(),XM(),YM();try{const n=await lb(t.view==="work-item"?null:t.factory);t.view==="work-item"&&await Os(),t.view==="ticket"&&await fi(),n!==null&&ae.value===null&&await Ti(n)}catch(n){Ye.value=n instanceof Error?n.message:String(n)}}const AR={realPath:e=>Deno.realPath(e),async stat(e){try{const t=await Deno.stat(e);return{isFile:t.isFile,size:t.size}}catch(t){if(t instanceof Deno.errors.NotFound||t instanceof Deno.errors.NotADirectory)return null;throw t}},readFile:e=>Deno.readFile(e)};function OR(e){try{return Za(e)?.globalArguments?.definition}catch{return}}async function IR(e,t,n=AR){const r=new Map;let i;try{i=await n.realPath(t)}catch{for(const s of e)r.set(s.path,{ok:!1,problem:`the repository directory ${t} cannot be read`});return r}for(const s of new Set(e.map(o=>o.path)))r.set(s,await CR(n,t,i,s));return r}async function CR(e,t,n,r){let i;try{i=await e.realPath(rf(t,r))}catch{return{ok:!1,problem:"there is no file there in the repository"}}const s=p2(cc(n,i),tf);if(s!==null)return{ok:!1,problem:s};const o=await e.stat(i);return o===null||!o.isFile?{ok:!1,problem:"it is not a file"}:o.size>xs?{ok:!1,problem:`it is larger than ${xs/1024} KB`}:g2(await e.readFile(i))}const Zo="_stagecraft";function MR(e,t,n){const r=De(e,t.stage);if(r===void 0)throw new Error(`no stage '${t.stage}'`);const i=r.work??{mode:"interactive"},s=[],o={},a=new Set;for(const[k,T]of Object.entries(i.let??{}))try{o[k]=kw(T,n)}catch(I){a.add(k),s.push(`let '${k}' (${T}) failed: ${I instanceof Error?I.message.split(`
`)[0]:String(I)}`)}const c=k=>{const T=i[k];if(T===void 0)return;const I=ZA(T,o);if(I.ok)return I.text;for(const N of I.missing)s.push(`${k} placeholder {{${N}}} has no value`)},l=oC(t),u=l===void 0?null:{fromDispatch:l.dispatchId,version:l.checkpoint.version,digest:l.checkpoint.digest,read:`swamp data query 'modelName == "${t.key}" && name == "${vr("checkpoint",PC(l.dispatchId))}" && version == ${l.checkpoint.version}' --select content --single --json`},f=(k,T,I)=>{const N=Sv(T,o);if(!Tv(T)&&N.ok)return N.text;if(!N.ok){for(const{name:O,value:M}of N.problems)a.has(O)||s.push(`${k} placeholder {{${O}}} needs a non-empty string, not ${LR(M)}`);return}const S=I(N.text);if(S!==void 0){s.push(`${k} '${T}' gave ${JSON.stringify(N.text)}, which swamp would not accept: ${S}`);return}return N.text},d=i.context?.optional??[],h=(i.context?.inject??[]).filter(k=>d.includes(k)&&!Object.hasOwn(n.artifacts,k)&&!Object.hasOwn(n.evidence,k)),y=(i.context?.inject??[]).filter(k=>!h.includes(k)),{reads:p,indexed:g,missing:v}=PR(e,t.key,y,t.products),w={stage:r.id,cycle:n.stage.cycle,workItem:t.key,dispatchId:iC(t),resume:u,mode:i.mode,skills:(i.skills??[]).map(Cv),subagents:i.mode==="dispatch"?Math.max(1,(i.skills??[]).length):0,values:o,inject:y,...h.length>0?{notRecorded:h}:{},reads:p,...v.length>0?{missing:v}:{},products:zR(r),problems:s,ready:!1},x=c("systemPrompt");x!==void 0&&(w.prompt=x);const _=c("command");if(_!==void 0&&(w.command=_),i.constraints!==void 0&&(w.constraints=i.constraints),i.mode==="workflow"||i.mode==="behavior"){const k=i.workflow??i.behavior,I={...dn(k?.inputs??{})};for(const N of k?.passAsInputs??[])Object.hasOwn(o,N)&&(I[N]=o[N]);if(RR(i.inputsSchema,Zo)&&!(Zo in I)){const N={workItem:w.workItem,dispatchId:w.dispatchId,resume:w.resume,...jR(i.inputsSchema)?{inject:g}:{}};I[Zo]=N}if(w.inputs=I,i.workflow!==void 0){const N=f("workflow.name",i.workflow.name,Kv);N!==void 0&&(w.workflow=N)}if(i.behavior!==void 0){const N=f("behavior.behaviorIdOrName",i.behavior.behaviorIdOrName,Uv);N!==void 0&&(w.behavior={behaviorIdOrName:N,methodName:i.behavior.methodName})}if(i.inputsSchema!==void 0)for(const N of bs(i.inputsSchema,I)??[])s.push(`inputs: ${N}`)}return w.ready=s.length===0,w}function PR(e,t,n,r){const i={},s={},o=[];for(const a of n){const c=DR(e,a),l=c==="artifact"?r.artifacts[a]:r.evidence[a];if(l===void 0){o.push(a);continue}const u=vr(c,a);i[a]=`swamp data query 'modelName == "${t}" && name == "${u}" && version == ${l.version}' --select content --single --json`,s[a]={record:u,version:l.version,read:i[a]}}return{reads:i,indexed:s,missing:o}}function jR(e){const t=e?.properties;if(t===null||typeof t!="object")return!1;const n=t[Zo];if(n===null||typeof n!="object")return!1;const r=n.properties;return r!==null&&typeof r=="object"&&Object.hasOwn(r,"inject")}function RR(e,t){const n=e?.properties;return n!==null&&typeof n=="object"&&Object.hasOwn(n,t)}function zR(e){const t=(e.artifacts??[]).map(r=>({kind:"artifact",name:r.name,...r.reviews!==void 0?{reviews:r.reviews}:{},schema:Hc(zA(r))})),n=e.work?.resultEvidence;for(const r of e.evidence??[])r.recordedBy!=="person"&&t.push({kind:"evidence",name:r.name,schema:Hc(Ap(r,r.name===n))});return n!==void 0&&!(e.evidence??[]).some(r=>r.name===n)&&t.push({kind:"evidence",name:n,schema:Hc(Ap(void 0,!0))}),t}function DR(e,t){return e.stages.some(n=>(n.artifacts??[]).some(r=>r.name===t))?"artifact":"evidence"}function LR(e){return e===void 0?"no value":e===null?"null":e===""?"an empty string":Array.isArray(e)?"a list":typeof e=="object"?"an object":`${typeof e=="bigint"?"number":typeof e} ${String(e)}`}function FR(e){return{expectedStage:e.stage,expectedCycle:we(e),expectedEra:e.era}}function BR(e){const t=n=>e.flatMap(r=>r.gateId!==void 0&&r.required!==!1===n?[r.gateId]:[]);return{humanGates:t(!0),humanGatesNotRequired:t(!1)}}async function UR(e,t,n,r){const i=t.definition,s=await lf(e,n),o=e.status==="active",a=o?await Ew(e,i,n,r):[],c=Mw(e,i);return{view:{key:e.key,title:e.title??null,definition:{factory:t.factory,digest:t.digest},status:e.status,stage:e.stage,cycle:we(e),era:e.era,expected:FR(e),dispatch:o?MR(i,e,s):null,dispatchCap:o?uf(e,i):null,awaitingDispatchOverride:c!==void 0,parkedOn:c===void 0?null:c.interruptions!==void 0?"interruptions":"dispatches",openDispatches:Sw(e).map(u=>({id:u.id,at:u.at,driverId:u.driverId??null})),exits:a.map(u=>({name:u.name,to:u.to,manual:u.manual,...BR(u.gates),ready:u.ready,failures:u.failures})),personRecords:o?(De(i,e.stage)?.evidence??[]).flatMap(u=>u.recordedBy==="person"?[u.name]:[]):[],validations:e.validations,products:e.products},readiness:a}}new TextDecoder;We({definitionDigest:$(),takenAt:$(),files:ce(We({path:$(),sha256:$(),text:$()}))});const Yr="@swamp/stagecraft/factory",$c="@swamp/stagecraft/work-item",Gb="definition";function Et(e){const t=e!==null&&typeof e=="object"?e:{};let n=t.content??t.attributes;if(typeof n=="string")try{n=JSON.parse(n)}catch{return null}return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:null}$().min(1).describe("The stage status reported; a write is refused if the item has moved"),aT().int().positive().describe("The cycle status reported"),$().min(1).describe("The era status reported");$().min(1).optional().describe("Who the caller acts for; recorded beside the platform principal, unverified");const KR=["short","full"];Ve(KR).optional().describe("short (default): the status a driver acts on; full: every exit's reasons, as status prints them, and a dispatch's whole packet");Jn([ye($(),mt()),$()]).describe("The payload: an object, or a JSON object as a string");Jn([ye($(),$()),$()]).describe("Tracker ids, e.g. a Linear issue UUID: an object, or a JSON object as a string");function Yb(e){if(typeof e=="string")return e.toLowerCase();if(e!==null&&typeof e=="object"){const t=e;if(typeof t.normalized=="string")return t.normalized;if(typeof t.raw=="string")return t.raw.toLowerCase()}return String(e)}function VR(e){const t=e,n=t.globalArguments??t._globalArguments;return n!==null&&typeof n=="object"&&!Array.isArray(n)?n:{}}const ZR=/^[A-Za-z0-9][A-Za-z0-9._-]*$/;function Je(e,t){if(!ZR.test(t)||t.includes(".."))throw new Error(`${e} '${t}' can only use letters, digits, '.', '_' and '-'`);return t}async function Xb(e,t,n=ac){if(e===null)throw new Error("the work item's pinned definition is missing");if(await wn(e.definition)!==t.definition.digest)throw new Error("the pinned definition does not match the digest the run recorded");const r=_2(e.definition,n);if(!r.ok)throw new Error(`the pinned definition is invalid:
${r.errors.join(`
`)}`);return{factory:String(e.factory),digest:t.definition.digest,definition:r.value,...Array.isArray(e.sources)?{sources:e.sources}:{},...e.includes!==null&&typeof e.includes=="object"?{includes:e.includes}:{}}}function Qb(e){return`modelType == "${$c}" && name == "${Ws}" && attributes.factory == "${Je("factory",e)}"`}function e0(e){return`modelName == "${Je("work item",e)}" && name == "${Ws}"`}function t0(e){const t=e!==null&&typeof e=="object"?e.modelName:void 0;return typeof t=="string"&&t!==""?t:void 0}function ja(e){const t=e!==null&&typeof e=="object"?e.version:void 0;return typeof t=="number"?t:0}function ms(e){return e.journal.at(-1)?.at??""}async function qR(e,t){const n=new Map,r=[];for(const s of await e(Qb(t))){const o=Et(s),a=dc(o);if(!a.ok){const u=t0(s)??(typeof o?.key=="string"?o.key:"(unknown)");r.push({key:u,error:`its run record does not parse: ${a.errors.join("; ")}`});continue}const c=a.value,l=n.get(c.key);(l===void 0||ms(c)>ms(l))&&n.set(c.key,c)}return{runs:[...n.values()].sort((s,o)=>s.key<o.key?-1:s.key>o.key?1:0),problems:r}}async function If(e,t){let n=null;for(const r of await e(e0(t))){const i=Et(r);if(i?.key!==t)continue;const s=dc(i);if(!s.ok)throw new Error(`work item '${t}': its run record does not parse: ${s.errors.join("; ")}`);const o=ja(r),a=ms(s.value);(n===null||a>ms(n.run)||a===ms(n.run)&&o>n.version)&&(n={run:s.value,version:o})}return n?.run??null}async function zm(e,t){return(await e(t,"[modelName, version]")).map(r=>JSON.stringify(r)).sort().join(`
`)}async function WR(e,t,n){const r=new Map,i=[],s=new Map;for(const a of n)s.set(a.definition.digest,a);const o=await e(`modelType == "${$c}" && name == "${Gb}" && attributes.factory == "${Je("factory",t)}"`);for(const a of o){const c=Et(a),l=typeof c?.digest=="string"?s.get(c.digest):void 0;if(!(l===void 0||r.has(l.definition.digest)))try{r.set(l.definition.digest,(await Xb(c,l)).definition)}catch{}}for(const a of n)if(!r.has(a.definition.digest))try{r.set(a.definition.digest,await JR(e,a))}catch(c){i.push({key:a.key,error:c instanceof Error?c.message:String(c)})}return{definitions:r,problems:i}}async function JR(e,t){return(await n0(e,t)).definition}async function n0(e,t){if(t.definition.version===void 0)throw new Error("its pinned definition is missing");const n=await e(`modelName == "${Je("work item",t.key)}" && name == "${Gb}" && version == ${t.definition.version}`),r=[];for(const i of n)try{return await Xb(Et(i),t)}catch(s){r.push(s instanceof Error?s.message:String(s))}throw new Error(r.length>0?`its pinned definition at version ${t.definition.version}: ${r.join("; ")}`:"its pinned definition is missing")}function HR(e,t){const n=Je("work item",t),r=async(s,o)=>{const c=[...await e(`modelName == "${n}" && name == "${Je("record",s)}"`+(o===void 0?"":` && version == ${o}`))].sort((l,u)=>ja(u)-ja(l));for(const l of c){const u=Et(l);if(u!==null)return u}return null},i=()=>{throw new Error("this store only reads work items")};return{readRun:()=>r(Ws),writeRun:i,writePayload:i,readPayload:(s,o,a)=>r(vr(s,o),a)}}function Ru(e,t,n){return JSON.stringify([e,t,n])}const Dm=100;function Lm(e){const t=[];for(let n=0;n<e.length;n+=Dm)t.push(e.slice(n,n+Dm));return t}function r0(e){const t=[];for(const n of["artifact","evidence"]){const r=n==="artifact"?e.products.artifacts:e.products.evidence;for(const[i,s]of Object.entries(r))t.push({key:e.key,kind:n,name:i,version:s.version})}return t}async function GR(e,t){const n=new Map,r=new Map;for(const c of t){const l=vr(c.kind,c.name);try{Je("work item",c.key),Je("record",l)}catch{continue}r.set(Ru(c.key,l,c.version),{key:c.key,record:l,version:c.version})}if(r.size===0)return n;const i=c=>{for(const l of c){const u=t0(l),f=l!==null&&typeof l=="object"?l.name:void 0;if(u===void 0||typeof f!="string")continue;const d=Ru(u,f,ja(l));if(!r.has(d)||n.has(d))continue;const h=Et(l);h!==null&&n.set(d,h)}},s=c=>[...new Set(c)].sort().map(l=>`"${l}"`).join(", "),o=new Map;for(const c of r.values()){const l=o.get(c.key)??new Set;l.add(c.record),o.set(c.key,l)}for(const c of Lm([...o.keys()].sort())){const l=c.flatMap(u=>[...o.get(u)??[]]);i(await e(`modelName in [${s(c)}] && name in [${s(l)}]`))}const a=[...r.entries()].filter(([c])=>!n.has(c)).map(([,c])=>c);for(const c of Lm(a))i(await e(c.map(l=>`(modelName == "${l.key}" && name == "${l.record}" && version == ${l.version})`).join(" || ")));return n}function i0(e,t){return GR(e,t).catch(()=>new Map)}function s0(e,t,n){const r=HR(e,t),i=new Map;return{...r,readPayload:(s,o,a)=>{const c=Ru(t,vr(s,o),a);if(n.has(c))return Promise.resolve(n.get(c));let l=i.get(c);return l===void 0&&(l=r.readPayload(s,o,a),i.set(c,l)),l}}}function YR(e){const t=we(e);let n=null;for(const r of e.journal)r.era===e.era&&(n??=r.at);for(let r=e.journal.length-1;r>=0;r--){const i=e.journal[r];if(i.era===e.era&&i.type==="advanced"&&i.to===e.stage&&i.toCycle===t)return i.at}return t===1?n:null}function XR(e,t){if(e.status!=="active")return null;const n=df(e);if(n===void 0)return null;const r=n.exits.filter(s=>(s.readyAt??n.at)<=t);return r.length===0?null:{since:r.map(s=>s.readyAt??n.at).sort()[0],exits:r.map(s=>({transition:s.transition,to:s.to,manual:s.manual,gateIds:[...s.gateIds]}))}}function QR(e,t){if(e.status!=="active")return!1;const n=De(t,e.stage);return n===void 0?!1:$i(t,n).some(r=>{const i=qs(e,t,r);return i!==null&&!i.allowed&&(r.gates??[]).length>0})}async function e4(e,t,n,r){if(e.status!=="active")return[];const i=[],s=_w(e,uf(e,t));s!==void 0&&i.push({kind:"dispatch-cap",count:s.count,limit:s.limit,granted:s.granted,...s.interruptions!==void 0?{interruptions:{...s.interruptions}}:{}});const o=De(t,e.stage);if(o===void 0||n===null)return i;for(const a of $i(t,o)){const c=qs(e,t,a);c===null||c.allowed||!(await mc(e,t,a,n,r)).every(u=>u.pass)||i.push({kind:"cycle-limit",transition:a.name,to:a.to,count:c.count,limit:c.limit,granted:c.granted})}return i}function t4(e){const t=e.tracker.kind;return e.externalRefs[`${t}.display`]||e.externalRefs[t]||null}async function n4(e,t,n,r){const i={key:e.key,title:e.title??null,trackerRef:t4(e),status:e.status,stage:e.stage,cycle:we(e),enteredAt:YR(e),waiting:XR(e,r.now()),parked:[],pinnedDigest:e.definition.digest};if(t===null)return i.problem="its pinned definition could not be read, so whether it is parked is unknown",i;i.pinnedDigest=await wn(t),n===null&&(i.parksPending=!0);try{i.parked=await e4(e,t,n,r)}catch(s){i.problem=`whether it is parked could not be worked out: ${s instanceof Error?s.message:String(s)}`}return i}async function r4(e,t,n,r="now"){const{runs:i,problems:s}=await qR(e,t),o=await WR(e,t,i),a=d=>o.definitions.get(d.definition.digest)??null,c=new Set,l=[];for(const d of i){const h=a(d);h===null||!QR(d,h)||(c.add(d.key),l.push(...r0(d)))}const u=r==="now"&&l.length>0?await i0(e,l):new Map,f=[];for(const d of i){const h=await n4(d,a(d),r==="later"&&c.has(d.key)?null:s0(e,d.key,u),n);f.push({run:d,card:h})}return{entries:f,problems:[...s,...o.problems]}}async function i4(e,t,n,r={}){const{entries:i,problems:s}=await r4(e,t,n,r.parks);return{cards:i.map(o=>o.card),problems:s}}const o0=We({type:$(),direction:Ve(["outgoing","incoming"]),issue:$(),display:$()}),s4=We({kind:Ve(["comment","entry"]),id:$().optional(),author:$().optional(),body:$(),step:$().optional(),at:$()}),a0=We({id:$(),name:$()}),o4=We({origin:be("snapshot"),id:$(),display:$(),title:$(),url:$().optional(),status:a0,relations:ce(o0).optional(),description:$().optional(),labels:ce($()).optional(),assignees:ce($()).optional(),createdAt:$().optional(),updatedAt:$().optional(),activity:ce(s4).optional(),fetchedAt:$()}),a4=We({origin:be("builtin"),id:$(),display:$(),title:$(),body:$(),type:$(),status:a0,relations:ce(o0).default([]),assignees:ce($()).optional(),createdAt:$(),updatedAt:$()}),c0=sd("origin",[o4,a4]),c4=We({issue:$(),id:$(),body:$(),at:$()}),l4=We({issue:$(),id:$(),step:$(),summary:$(),at:$()}),u4=We({action:$(),issue:$(),result:ye($(),mt())});function Cf(e){const t=new Map;return e.forEach((n,r)=>{const i=n,s=typeof i?.name=="string"?i.name:`#${r}`,o=typeof i?.version=="number"?i.version:0,a=t.get(s);(a===void 0||a.version<=o)&&t.set(s,{version:o,record:n})}),[...t.values()].map(n=>n.record)}async function zu(e,t,n){const r=await e(`modelName == "${t}" && specName == "${n}"`);return Cf(r).flatMap(i=>{const s=Et(i);return s===null?[]:[s]})}async function d4(e,t,n){const r=[];for(const i of await zu(e,t,"comment")){const s=c4.safeParse(i);!s.success||s.data.issue!==n||r.push({kind:"comment",id:s.data.id,body:s.data.body,at:s.data.at})}for(const i of await zu(e,t,"entry")){const s=l4.safeParse(i);!s.success||s.data.issue!==n||r.push({kind:"entry",id:s.data.id,body:s.data.summary,step:s.data.step,at:s.data.at})}return r.sort((i,s)=>Date.parse(i.at)-Date.parse(s.at))}async function f4(e,t,n){const r=new Set;for(const i of await zu(e,t,"delivery")){const s=u4.safeParse(i);!s.success||s.data.issue!==n||s.data.action!=="comment"&&s.data.action!=="lifecycle_entry"||typeof s.data.result.id=="string"&&r.add(s.data.result.id)}return r}async function l0(e,t){const n=new Map,r=new Map,i=await e(`modelType == "${$c}" && name == "${Ws}"`);for(const s of i){const o=dc(Et(s));if(!o.ok)continue;const a=o.value,c=a.journal.some(u=>u.type==="rebound"&&u.from.tracker.instance===t);if(a.tracker.instance!==t&&!c)continue;const l=n.get(a.key);(l===void 0||Bm(a)>Bm(l))&&n.set(a.key,a)}for(const s of n.values()){if(s.tracker.instance!==t)continue;const o=s.externalRefs[s.tracker.kind];if(o===void 0)continue;const a=r.get(o);(a===void 0||Fm(s)>Fm(a))&&r.set(o,s)}return{byKey:n,byTicket:r}}async function h4(e,t,n){if(n.length===0)return new Map;const{byTicket:r}=await l0(e,t);return new Map(n.flatMap(i=>{const s=r.get(i);return s===void 0?[]:[[i,s.key]]}))}function Fm(e){return e.journal[0]?.at??""}function Bm(e){return e.journal.at(-1)?.at??""}async function p4(e,t){const{kind:n}=t.tracker,r=t.externalRefs[n];return r===void 0?{state:"none"}:await u0(e,t.tracker.instance,n,r)}async function u0(e,t,n,r){let i,s;try{i=Je("tracker",t),s=`issue-${Je("issue id",r)}`}catch{return{state:"none"}}const o=(await e(`modelName == "${i}" && name == "${s}"`)).filter(g=>{const v=Et(g);return v?.id===r&&v.tracker===n});if(o.length===0)return{state:"missing",tracker:i,kind:n,id:r};const a=Cf(o),c=c0.safeParse(Et(a[a.length-1]));if(!c.success)throw new Error(`the ${i} record of ticket '${r}' does not parse: ${c.error.issues.map(g=>g.message).join("; ")}`);const l=c.data,u=await f4(e,i,r),f=l.origin==="builtin"?await d4(e,i,r):l.activity??null,d=f===null?null:f.map(g=>({...g,byStagecraft:g.id!==void 0&&u.has(g.id)})),h=l.relations??[],y=await h4(e,i,h.map(g=>g.issue));return{state:"ok",ticket:{origin:l.origin,tracker:i,kind:n,id:l.id,display:l.display,title:l.title,status:l.status,...l.origin==="snapshot"?{...l.url===void 0?{}:{url:l.url},description:l.description??null,labels:l.labels??[],assignees:l.assignees??[],...l.createdAt===void 0?{}:{createdAt:l.createdAt},...l.updatedAt===void 0?{}:{updatedAt:l.updatedAt},fetchedAt:l.fetchedAt}:{description:l.body,labels:[l.type],assignees:l.assignees??[],createdAt:l.createdAt,updatedAt:l.updatedAt},activity:d,relations:h.map(g=>({...g,workItem:y.get(g.issue)??null,external:l.origin==="builtin"&&g.issue.includes(":")}))}}}const Um=BA.builtin;function m4(e){if(e==null)return UA;let t=e;if(typeof e=="string")try{t=JSON.parse(e)}catch{throw new Error(`its statuses argument is not a list the studio can read: ${e}`)}if(!Array.isArray(t)||t.length===0||typeof t[0]!="string"||t[0]==="")throw new Error("its statuses argument is not a list of status names");return t[0]}async function Du(e,t){const n=await e(t);if(n===null||n.type!==Yr)return{supported:!1,reason:`no factory named '${t}'`};const r=n.globalArguments.tracker;if(typeof r!="string"||r==="")return{supported:!1,reason:`factory '${t}' names no tracker`};let i;try{i=Je("tracker",r)}catch(o){return{supported:!1,reason:o instanceof Error?o.message:`${o}`}}const s=await e(i);if(s===null)return{supported:!1,reason:`factory '${t}' names tracker '${i}', but no model has that name`};if(s.type!==Um)return{supported:!1,reason:`tracker '${i}' is a ${s.type}: the Board lists tickets with no work item only for the built-in tracker (${Um})`};try{return{supported:!0,instance:i,kind:"builtin",firstStatus:m4(s.globalArguments.statuses)}}catch(o){return{supported:!0,instance:i,kind:"builtin",firstStatus:null,problem:`tracker '${i}': ${o instanceof Error?o.message:String(o)}, so no ticket is shown as open`}}}const g4=We({tracker:$(),issue:$(),key:$(),factory:$(),claimedAt:$()});async function Km(e,t,n){const r=await e(`modelName == "${t}" && specName == "${n}"`);return Cf(r).map(i=>{const s=i?.name;return{name:typeof s=="string"?s:"(unnamed)",data:Et(i)}})}function Vm(e,t){return(n,r)=>(e(n)??"").localeCompare(e(r)??"")||t(n).localeCompare(t(r))}async function y4(e,t){if(!t.supported)return t;const{instance:n,kind:r}=t,i=[];t.problem!==void 0&&i.push({key:n,error:t.problem});const s=await l0(e,n),o=new Map;for(const{name:l,data:u}of await Km(e,n,"ticket")){if(u?.tracker!==r)continue;const f=g4.safeParse(u);if(!f.success){i.push({key:l,error:"its claim record does not parse"});continue}o.set(f.data.issue,f.data)}const a=[],c=[];for(const{name:l,data:u}of await Km(e,n,"issue")){if(u?.tracker!==r)continue;const f=c0.safeParse(u);if(!f.success){i.push({key:l,error:"its ticket record does not parse"});continue}const d=f.data;if(t.firstStatus===null||d.status.id!==t.firstStatus)continue;const h=s.byTicket.get(d.id),y=o.get(d.id),p=y===void 0?void 0:s.byKey.get(y.key),g=p?.externalRefs[r]===d.id?p:void 0;if(h?.status==="active"||g?.status==="active")continue;const v=h??g,w={id:d.id,display:d.display,title:d.title,type:d.origin==="builtin"?d.type:null,createdAt:d.createdAt??null,relations:(d.relations??[]).map(x=>({...x,workItem:s.byTicket.get(x.issue)?.key??null})),previous:v===void 0?null:{key:v.key,stage:v.stage}};y!==void 0&&p===void 0?c.push({...w,key:y.key,factory:y.factory,claimedAt:y.claimedAt}):a.push(w)}return a.sort(Vm(l=>l.createdAt,l=>l.display)),c.sort(Vm(l=>l.claimedAt,l=>l.display)),{supported:!0,tracker:n,kind:r,notStarted:a,claimed:c,problems:i}}async function v4(e,t){const n=[],r=new Set;for(const i of t.journal){if(i.type!=="recorded")continue;const s=`${i.kind}:${i.name}:${i.version}`;if(r.has(s))continue;r.add(s);const o=await e.readPayload(i.kind,i.name,i.version),a=o!==null&&typeof o=="object"&&!Array.isArray(o)&&await wn(o)===i.digest?o:null;n.push({kind:i.kind,name:i.name,version:i.version,digest:i.digest,payload:a})}return n}const w4=We({type:$(),direction:Ve(["outgoing","incoming"]),issue:$(),display:$()}),b4=We({origin:Ve(["snapshot","builtin"]),tracker:$(),id:$(),display:$(),title:$(),url:$().optional(),status:We({id:$(),name:$()}),relations:ce(w4).optional(),fetchedAt:$().optional(),updatedAt:$().optional()});async function k4(e,t){const{instance:n,kind:r}=t.tracker,i=t.externalRefs[r];if(i===void 0)return null;let s;try{s=`modelName == "${Je("tracker",n)}" && name == "issue-${Je("issue id",i)}"`}catch{return null}for(const o of await e(s)){const a=Et(o);if(a?.id!==i||a.tracker!==r)continue;const c=b4.safeParse(a);if(c.success)return c.data}return null}async function x4(e,t,n,r={}){const i=await If(e,t);if(i===null)return null;let s;try{s=await n0(e,i)}catch(h){throw new Error(`work item '${t}': ${h instanceof Error?h.message:String(h)}`)}const o=s.definition,a={factory:i.factory,digest:await wn(o),definition:o,...s.sources!==void 0?{sources:s.sources}:{},...s.includes!==void 0?{includes:s.includes}:{}},c=r0(i);if(r.payloads===!0)for(const h of i.journal)h.type==="recorded"&&c.push({key:t,kind:h.kind,name:h.name,version:h.version});const l=s0(e,t,await i0(e,c)),u=n.now(),{view:f,readiness:d}=await UR(i,a,l,{...n,now:()=>u});return{run:i,pinned:{...a,version:i.definition.version??null},payloads:r.payloads===!0?await v4(l,i):null,status:f,readiness:d,issue:await k4(e,i),at:u}}const d0="@swamp/stagecraft/studio",$4={"content-security-policy":"default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'","cross-origin-resource-policy":"same-origin","x-content-type-options":"nosniff","referrer-policy":"no-referrer","cache-control":"no-store"};function pi(e,t,n={}){return new Response(e,{status:t,headers:{...$4,...n}})}function At(e,t=200){return pi(JSON.stringify(e),t,{"content-type":"application/json; charset=utf-8"})}function se(e,t){return At({error:t},e)}function S4(e){return e.length===0?!0:e[0]==="f"?e.length===4?e[1]!==""&&e[2]==="ticket"&&e[3]!=="":e.length===3&&e[1]!==""&&af.includes(e[2]):e[0]==="w"&&e.length===2&&e[1]!==""}function T4(e,t){return t===void 0?e:e===t?"/":e.startsWith(`${t}/`)?e.slice(t.length):e}function _4(e,t,n,r){let i=e;return t!==void 0&&(i=i.replaceAll('="/assets/',`="${t}/assets/`).replace("</head>",`  <meta name="stagecraft-base" content="${t}">
  </head>`)),n!==void 0&&(i=i.replace("</head>",`  <meta name="stagecraft-theme" content="${N4(n)}">
  </head>`)),r!==void 0&&(i=i.replace("</head>",`  <meta name="stagecraft-poll" content="${r}">
  </head>`)),i}function N4(e){return e.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Zm(e,t){return E4(e,t)?cc(e,t):t}async function Sc(e,t,n){const r=[],i=new Map;for(const s of await e.findAllGlobal()){if(Yb(s.type)!==Yr)continue;const o=s.definition,a=o.name;if(typeof a!="string"||a==="")continue;let c;try{c=e.getPath(s.type,o.id)}catch(l){r.push({name:a,path:null,error:`factory '${a}': swamp gives no file for its model definition: ${Gn(l)}`});continue}i.set(a,c),r.push({name:a,path:Zm(t,c)})}if(n!==void 0){const s=new Set(r.map(c=>c.name)),o=new Set(i.values()),a=new Map;for(const[c,l]of n.factories)s.has(c)||o.has(l)||await n.files.lstat(l)!==null&&a.set(c,l);for(const[c,l]of a)i.set(c,l),r.push({name:c,path:Zm(t,l)});n.factories.clear();for(const[c,l]of i)n.factories.set(c,l)}return r.sort((s,o)=>s.name<o.name?-1:s.name>o.name?1:0),{entries:r,files:i}}function E4(e,t){const n=cc(e,t);return n!==".."&&!n.startsWith(`..${tf}`)&&!nf(n)}async function A4(e){const t=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return`sha256:${Array.from(new Uint8Array(t),n=>n.toString(16).padStart(2,"0")).join("")}`}const Gn=e=>e instanceof Error?e.message:String(e);async function O4(e,t,n){if(t.path===null||n===void 0)return se(422,t.error??"no model definition file");let r;try{r=await e.files.realPath(n)}catch{return se(422,`factory '${t.name}': ${t.path} is missing`)}if((await e.files.lstat(r))?.isFile!==!0)return se(422,`factory '${t.name}': ${t.path} is not a file`);const i=await e.files.readTextFile(r);return At({factory:t.name,path:t.path,text:i,digest:await A4(i),includes:await M4(e,i)})}async function I4(e,t,n){if(t===void 0)return se(422,"no model definition file");try{const r=await e.files.readTextFile(await e.files.realPath(t)),i=n[3]==="refs"?await D2(e.files,e.repoDir,r,n[4],n[5]):await L2(e.files,e.repoDir,r,n[4]);return At(i)}catch(r){if(r instanceof rt)return se(r.status,r.message);throw r}}function C4(e){return{realPath:t=>e.realPath(t),async stat(t){const n=await e.lstat(t);if(n===null)return null;if(!n.isFile)return{isFile:!1,size:0};const r=await e.readTextFile(t);return{isFile:!0,size:new TextEncoder().encode(r).length}},readFile:async t=>new TextEncoder().encode(await e.readTextFile(t))}}async function M4(e,t){const n=Yv(OR(t));return n.length===0?[]:[...await IR(n,e.repoDir,C4(e.files))].map(([i,s])=>s.ok?{path:i,text:s.text}:{path:i,problem:s.problem})}async function P4(e,t){try{const n=await e.list();if(t.length===2)return At({factories:n});const r=n.find(i=>i.name===t[2]);return r===void 0?se(404,`no factory named '${t[2]}'`):t.length>3?se(404,"not found"):r.path===null?se(422,r.error??"no model definition"):At(await e.definition(r))}catch(n){return se(422,Gn(n))}}function Lu(e,t){const n=Object.hasOwn(e.assets,t)?e.assets[t]:null;if(n===null)return se(404,`no such page file: ${t}`);const r=n.base64!==void 0?Uint8Array.from(atob(n.base64),i=>i.charCodeAt(0)):n.text??"";return pi(r,200,{"content-type":n.type})}function j4(e){const t=Object.hasOwn(e.assets,"index.html")?e.assets["index.html"]:null;return t?.text===void 0?Lu(e,"index.html"):pi(_4(t.text,e.basePath,e.themePath,e.pollSeconds),200,{"content-type":t.type})}function R4(e){const t=new TextEncoder;let n=()=>{};const r=new ReadableStream({start(i){let s=!0;const o=u=>{s&&i.enqueue(t.encode(u))},a=e.events.subscribe(u=>o(`data: ${JSON.stringify(u)}

`)),c=setInterval(()=>o(`: keepalive

`),(e.keepaliveSeconds??15)*1e3),l=()=>{s&&(n(),i.close())};n=()=>{s=!1,a(),clearInterval(c),e.signal?.removeEventListener("abort",l)},e.signal?.addEventListener("abort",l),o(`: connected

`),e.signal?.aborted&&l()},cancel(){n()}});return pi(r,200,{"content-type":"text/event-stream; charset=utf-8"})}async function z4(e,t,n=null){if(t===null||t==="")return se(400,"name a factory: /api/work-items?factory=<name>");if(n!==null&&n!=="later")return se(400,`parks can only be 'later', not '${n}'`);if(e.query===void 0)return se(422,"this studio cannot read work items");try{if(!(e.remote!==void 0?await e.remote.list():(await Sc(e.factories,e.repoDir)).entries).some(s=>s.name===t))return se(404,`no factory named '${t}'`);await e.workItems?.ask({kind:"work-items",factory:t},Qb(t)).catch(()=>{});const i=await i4(e.query,t,e.env??xw,{parks:n==="later"?"later":"now"});return At({factory:t,items:i.cards,problems:i.problems})}catch(r){return se(422,Gn(r))}}function Fu(e){let t=null;return{findAllGlobal:()=>t??=e.findAllGlobal(),getPath:(n,r)=>e.getPath(n,r)}}function Bu(e,t){if(e.remote!==void 0){const n=e.remote;return r=>n.model(r)}return async n=>{for(const r of await t.findAllGlobal())if(r.definition.name===n)return{type:Yb(r.type),globalArguments:VR(r.definition)};return null}}function D4(e){return[...["issue","ticket"].map(t=>`modelName == "${e}" && specName == "${t}"`),`modelType == "${$c}" && name == "${Ws}"`]}async function f0(e,t){return e.remote!==void 0?await e.remote.list():(await Sc(t,e.repoDir)).entries}async function L4(e,t){if(t===null||t==="")return se(400,"name a factory: /api/tickets?factory=<name>");if(e.query===void 0)return se(422,"this studio cannot read tickets");try{const n=Fu(e.factories);if(!(await f0(e,n)).some(s=>s.name===t))return se(404,`no factory named '${t}'`);const r=await Du(Bu(e,n),t),i=async()=>JSON.stringify(await Du(Bu(e,Fu(e.factories)),t));if(await e.workItems?.askRead({kind:"tickets",factory:t},"source",i,JSON.stringify(r)).catch(()=>{}),r.supported)for(const s of D4(r.instance))await e.workItems?.ask({kind:"tickets",factory:t},s).catch(()=>{});return At(await y4(e.query,r))}catch(n){return se(422,Gn(n))}}async function F4(e,t,n){try{Je("factory",t),Je("issue id",n)}catch{return se(404,`no ticket '${n}'`)}if(e.query===void 0)return se(422,"this studio cannot read tickets");try{const r=Fu(e.factories);if(!(await f0(e,r)).some(s=>s.name===t))return se(404,`no factory named '${t}'`);const i=await Du(Bu(e,r),t);return i.supported?At(await u0(e.query,i.instance,i.kind,n)):se(422,i.reason)}catch(r){return se(422,Gn(r))}}async function B4(e,t,n){try{Je("work item",t)}catch{return se(404,`no work item '${t}'`)}if(e.query===void 0)return se(422,"this studio cannot read work items");try{if(await If(e.query,t)===null)return se(404,`no work item '${t}'`);await e.workItems?.ask({kind:"work-item",key:t},e0(t)).catch(()=>{});const r=await x4(e.query,t,e.env??xw,{payloads:n});return r===null?se(404,`no work item '${t}'`):At(r)}catch(r){return se(422,Gn(r))}}async function U4(e,t){try{Je("work item",t)}catch{return se(404,`no work item '${t}'`)}if(e.query===void 0)return se(422,"this studio cannot read work items");try{const n=await If(e.query,t);return n===null?se(404,`no work item '${t}'`):At(await p4(e.query,n))}catch(n){return se(422,Gn(n))}}function K4(e){try{return e.split("/").filter(t=>t!=="").map(decodeURIComponent)}catch{return null}}function V4(e,t){const n=e.theme?.current();if(t.length===2&&t[0]==="assets"&&t[1]==="theme.css")return pi(n?.css??`/* No studio theme. */
`,200,{"content-type":"text/css; charset=utf-8"});if(t.length===3&&t[0]==="assets"&&t[1]==="theme-fonts"){const r=/^(0|[1-9]\d?)\.woff2$/.exec(t[2]),i=r===null?void 0:n?.fonts[Number(r[1])];return i===void 0?se(404,`no theme font ${t[2]}`):pi(i.bytes,200,{"content-type":"font/woff2"})}return t.length===2&&t[0]==="api"&&t[1]==="theme"?At({digest:n?.digest??"none",report:n?.report??{path:null,applied:!1,tokens:[],fonts:0,problems:[],warnings:[]}}):null}async function Z4(e,t){const n=K4(T4(e.pathname,t.basePath));if(n===null)return se(400,"the path is not valid");if(S4(n))return j4(t);const r=V4(t,n);if(r!==null)return r;if(n[0]==="assets"&&n.length>=2)return Lu(t,n.slice(1).join("/"));if(n.length===1&&n[0]==="favicon.ico")return Lu(t,"favicon.svg");if(n[0]!=="api")return se(404,"not found");if(n.length===2&&n[1]==="events")return R4(t);if(n.length===2&&n[1]==="work-items")return await z4(t,e.searchParams.get("factory"),e.searchParams.get("parks"));if(n.length===3&&n[1]==="work-items")return await B4(t,n[2],e.searchParams.get("payloads")==="1");if(n.length===4&&n[1]==="work-items"&&n[3]==="ticket")return await U4(t,n[2]);if(n.length===2&&n[1]==="tickets")return await L4(t,e.searchParams.get("factory"));if(n.length===4&&n[1]==="tickets")return await F4(t,n[2],n[3]);if(n[1]!=="factories")return se(404,"not found");const i=n.length===6&&n[3]==="refs"||n.length===5&&n[3]==="skills";if(t.remote!==void 0)return i?se(404,"files a definition names are not read from a remote serve"):await P4(t.remote,n);try{const{entries:s,files:o}=await Sc(t.factories,t.repoDir,t.remembered&&{factories:t.remembered,files:t.files});if(n.length===2)return t.onFactories?.(s,o),At({factories:s});const a=s.find(c=>c.name===n[2]);return a===void 0?se(404,`no factory named '${n[2]}'`):i?await I4(t,o.get(a.name),n):n.length>3?se(404,"not found"):await O4(t,a,o.get(a.name))}catch(s){return se(422,Gn(s))}}function q4(e,t,n={}){const r=n.now??Date.now,i=n.expiryMs??300*1e3,s=new Map,o=async(a,c,l,u,f=l)=>{const d=JSON.stringify([a,c]),h=s.get(d);if(h!==void 0){h.askedAt=r();return}const y=u??await f();s.set(d,{event:a,read:l,signature:y,askedAt:r()})};return{ask:(a,c)=>o(a,c,()=>zm(e,c),void 0,n.askQuery===void 0?void 0:()=>zm(n.askQuery,c)),askRead:o,async tick(){for(const[a,c]of s){if(r()-c.askedAt>i){s.delete(a);continue}let l;try{l=await c.read()}catch{continue}l!==c.signature&&(c.signature=l,t(c.event))}},size:()=>s.size}}const Yt="/repo",W4="(no file: swamp's model definition)",J4="models/@swamp/stagecraft/factory/**/*.yaml",H4=["skills/*/SKILL.md",".*/skills/*/SKILL.md"],qm=1e3,G4=5,mi=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Rs=e=>mi(e)&&mi(e.data)?e.data:{};function Y4(e){return async(t,n)=>{const r=[];let i;for(;;){const s={predicate:t,limit:qm,sort:{field:"createdAt",direction:"asc"}};n!==void 0&&(s.select=n),i!==void 0&&(s.cursor=i);const o=Rs(await e("data.query",s)),a=mi(o.projected)?o.projected:null;if(n!==void 0&&a!==null){const c=a.shape==="scalar"?a.values:a.rows;Array.isArray(c)&&r.push(...c)}else Array.isArray(o.results)&&r.push(...o.results);if(typeof o.nextCursor=="string"){i=o.nextCursor;continue}if(o.limited===!0)throw new Error(`more than ${qm} records match ${t}, and serve gave no cursor to read the rest`);return r}}}function X4(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function qo(e){return e.startsWith(`${Yt}/`)?e.slice(Yt.length+1):null}class Q4{constructor(t){this.#t=new Map,this.#n=new Map,this.virtual=new Map,this.#e=t}#e;#t;#n;fresh(){this.#n=new Map}read(t){const n=this.#n.get(t);if(n!==void 0)return n;const r=this.#i(t);return this.#n.set(t,r),r}async#i(t){const n=this.#t.get(t),r={path:t,encoding:"bytes"};n!==void 0&&(r.ifDigest=n.digest);let i;try{i=Rs(await this.#e("file.read",r))}catch{return this.#t.delete(t),null}if(i.unchanged===!0&&n!==void 0)return n;if(typeof i.content!="string"||typeof i.digest!="string")return this.#t.delete(t),null;const s={digest:i.digest,bytes:X4(i.content),size:typeof i.size=="number"?i.size:0,mtime:typeof i.mtime=="string"?i.mtime:null};return this.#t.set(t,s),s}async list(t){try{const n=Rs(await this.#e("file.list",{patterns:t}));return Array.isArray(n.files)?n.files.filter(mi).flatMap(r=>typeof r.path=="string"?[{path:r.path,size:typeof r.size=="number"?r.size:0,mtime:typeof r.mtime=="string"?r.mtime:null}]:[]):null}catch{return null}}realPath(t){return t===Yt||qo(t)!==null?Promise.resolve(t):Promise.reject(new Error(`${t} is not in the repository`))}async lstat(t){if(t===Yt)return{isFile:!1,isDirectory:!0,isSymlink:!1,size:0};const n=this.virtual.get(t);if(n!==void 0)return{isFile:!0,isDirectory:!1,isSymlink:!1,size:new TextEncoder().encode(n).length};const r=qo(t),i=r===null?null:await this.read(r);return i===null?null:{isFile:!0,isDirectory:!1,isSymlink:!1,size:i.size}}async readFile(t){const n=this.virtual.get(t);if(n!==void 0)return new TextEncoder().encode(n);const r=qo(t),i=r===null?null:await this.read(r);if(i===null)throw new Error(`${r??t} cannot be read`);return i.bytes}async readTextFile(t){return new TextDecoder().decode(await this.readFile(t))}async readDir(t){if(t!==Yt)return[];const n=await this.list(H4)??[];return[...new Set(n.map(r=>r.path.split("/")[0]))].sort()}}function ez(e){const t=Rs(e);return typeof t.id!="string"||typeof t.name!="string"||typeof t.type!="string"?null:{id:t.id,name:t.name,type:t.type,version:typeof t.version=="number"?t.version:void 0,globalArguments:mi(t.globalArguments)?t.globalArguments:{}}}function tz(e){const t=/^id:\s*["']?([0-9A-Za-z_.:-]+)["']?\s*$/m.exec(e);return t===null?null:t[1]}function nz(e){return["# No file for this factory is readable here: this is its model","# definition as swamp holds it, rebuilt, not the file.",gy({type:e.type,id:e.id,name:e.name,...e.version!==void 0?{version:e.version}:{},globalArguments:e.globalArguments})].join(`
`)}class rz{constructor(t,n){this.#n=new Map,this.#i=new Map,this.models=[],this.stamps=new Map,this.#s=null,this.#e=t,this.#t=n}#e;#t;#n;#i;#s;invalidate(){this.#s=null}findAllGlobal(){if(this.#s===null){const t=this.#r();this.#s=t,t.catch(()=>{this.#s===t&&(this.#s=null)})}return this.#s}async#o(){const t=await this.#t.list([J4]),n=new Map,r=new Map;for(const i of t??[]){const s=`${i.size}:${i.mtime}`;r.set(i.path,s);let o=this.#i.get(i.path);if(o?.stamp!==s){const a=await this.#t.read(i.path),c=a===null?null:tz(new TextDecoder().decode(a.bytes));o={stamp:s,id:c},this.#i.set(i.path,o)}o.id!==null&&n.set(o.id,`${Yt}/${i.path}`)}for(const i of this.#i.keys())r.has(i)||this.#i.delete(i);return this.stamps=r,n}async#r(){const t=Rs(await this.#e("model.search",{query:""})),n=(Array.isArray(t.results)?t.results:[]).filter(mi),r=l=>typeof l.name=="string"?l.name:"",i=l=>typeof l.type=="string"?l.type.toLowerCase():"",s=async l=>{try{return ez(await this.#e("model.get",{modelIdOrName:l}))}catch{return null}},o=n.filter(l=>i(l)===Yr||i(l)===d0),a=(await Promise.all(o.map(l=>s(r(l))))).filter(l=>l!==null),c=new Set(a.flatMap(l=>l.type.toLowerCase()===Yr&&typeof l.globalArguments.tracker=="string"?[l.globalArguments.tracker]:[]));for(const l of c){if(a.some(f=>f.name===l))continue;const u=await s(l);u!==null&&a.push(u)}this.#n=await this.#o(),this.#t.virtual.clear();for(const l of a){if(l.type.toLowerCase()!==Yr||this.#n.has(l.id))continue;const u=`${Yt}/${W4}/${l.name}.yaml`;this.#n.set(l.id,u),this.#t.virtual.set(u,nz(l))}return this.models=a,a.map(l=>({type:l.type,definition:{id:l.id,name:l.name,globalArguments:l.globalArguments}}))}getPath(t,n){const r=typeof n=="string"?this.#n.get(n):void 0;if(r===void 0)throw new Error("no file holds this definition");return r}}function iz(e){return e.filter(t=>t.type.toLowerCase()===d0).sort((t,n)=>t.name<n.name?-1:t.name>n.name?1:0).map(t=>t.globalArguments.theme).find(t=>typeof t=="string"&&t!=="")}class sz{#e=new Set;#t;#n;#i;#s=null;#o=null;#r=!1;#a=new Map;#u=!1;#c=!1;constructor(t,n){this.#n=n,this.files=new Q4(t),this.factories=new rz(t,this.files);const r=Y4(t),i=s=>{for(const o of this.#e)o(s)};this.#i=q4(r,i),this.#t={repoDir:Yt,port:0,files:this.files,factories:this.factories,assets:{},theme:{current:()=>this.#s??oz()},events:{subscribe:s=>this.subscribe(s)},query:r,workItems:this.#i,remembered:new Map},n.timers!==!1&&setInterval(()=>void this.relist(),(n.relistSeconds??G4)*1e3)}async get(t){return this.files.fresh(),await Z4(new URL(t,"http://studio.invalid"),this.#t)}subscribe(t){return this.#e.add(t),()=>this.#e.delete(t)}theme(){return this.#s}#l(t){for(const n of this.#e)n(t)}async tick(){if(this.#n.visible?.()===!1){this.#r=!0;return}if(!this.#u){this.#u=!0;try{await this.#i.tick()}finally{this.#u=!1}}}async shown(){this.#r&&(this.#r=!1,await this.tick())}async relist(){if(!(this.#n.visible?.()===!1||this.#c)){this.#c=!0;try{await this.#f()}finally{this.#c=!1}}}async#f(){this.files.fresh(),this.factories.invalidate();let t;try{({entries:t}=await Sc(this.factories,Yt,{factories:this.#t.remembered,files:this.files}))}catch{return}const n=t.map(i=>i.name).join(`
`);this.#o!==null&&n!==this.#o&&this.#l({kind:"factories"}),this.#o=n;const r=new Map;for(const i of this.factories.models){if(i.type.toLowerCase()!==Yr)continue;let s=null;try{s=qo(this.factories.getPath(i.type,i.id))}catch{}const o=s===null?"":this.factories.stamps.get(s)??"";r.set(i.name,`${i.version??""}|${o}`)}for(const[i,s]of r){const o=this.#a.get(i);o!==void 0&&o!==s&&this.#l({kind:"definition",factory:i})}this.#a=r,await this.reloadTheme()}async reloadTheme(){const t=await gI(this.files,Yt,this.#n.themePath??iz(this.factories.models),this.#n.builtinCss),n=this.#s;this.#s=t,n!==null&&n.digest!==t.digest&&this.#l({kind:"theme"})}async start(){await this.relist(),this.#s===null&&await this.reloadTheme()}}function oz(){return{css:`/* No studio theme. */
`,fonts:[],digest:"none",sources:[],report:{path:null,applied:!1,tokens:[],fonts:0,problems:[],warnings:[]}}}const az=`/* The studio page. Tokens, the top bar and the graph come from the
   prototype, which follows swamp-club's HUD style: Chakra Petch, JetBrains
   Mono and Orbitron (bundled; see ../fonts/README.md), neon green, cyan and
   pink on near-black, gold where a person decides; or the same hues, deepened,
   on off-white for the light theme (the tokens below hold both). A work mode is shown by
   colour, and always with a glyph and a label too. No inline styles
   anywhere: the CSP is default-src 'self'. */

@font-face {
  font-family: "Chakra Petch";
  font-weight: 400;
  font-display: swap;
  src: url("fonts/chakra-petch-latin-400-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Chakra Petch";
  font-weight: 500;
  font-display: swap;
  src: url("fonts/chakra-petch-latin-500-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Chakra Petch";
  font-weight: 600;
  font-display: swap;
  src: url("fonts/chakra-petch-latin-600-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Chakra Petch";
  font-weight: 700;
  font-display: swap;
  src: url("fonts/chakra-petch-latin-700-normal.woff2") format("woff2");
}
@font-face {
  font-family: "JetBrains Mono";
  font-weight: 400;
  font-display: swap;
  src: url("fonts/jetbrains-mono-latin-400-normal.woff2") format("woff2");
}
@font-face {
  font-family: "JetBrains Mono";
  font-weight: 500;
  font-display: swap;
  src: url("fonts/jetbrains-mono-latin-500-normal.woff2") format("woff2");
}
@font-face {
  font-family: "JetBrains Mono";
  font-weight: 700;
  font-display: swap;
  src: url("fonts/jetbrains-mono-latin-700-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Orbitron";
  font-weight: 500;
  font-display: swap;
  src: url("fonts/orbitron-latin-500-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Orbitron";
  font-weight: 700;
  font-display: swap;
  src: url("fonts/orbitron-latin-700-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Orbitron";
  font-weight: 900;
  font-display: swap;
  src: url("fonts/orbitron-latin-900-normal.woff2") format("woff2");
}

:root {
  color-scheme: light dark;
  /* The theme tokens: the values a repository's studio theme may set
     (REFERENCE.md, "Studio theme"; studio_theme_tokens.ts is generated from
     this block). Colours are named by what they mean, not by hue, and each
     has a light and a dark value; the scheme picks one. A role has a line
     colour (borders, strokes, glows: 3:1) and an ink for text (4.5:1); in
     dark they are the same neon. */
  /* Surfaces and text. */
  --ground: light-dark(#eef1ec, #030705);
  --canvas: light-dark(#f7f9f5, #050b08);
  --panel: light-dark(#ffffff, #08110c);
  --panel-2: light-dark(#edf2ec, #0c1811);
  --rule: light-dark(#d3ddd5, #17281f);
  --rule-2: light-dark(#a9bcae, #244034);
  --text: light-dark(#0e1c14, #e4eee8);
  --text-2: light-dark(#24352b, #cbd8d0);
  --muted: light-dark(#46594d, #a2b5aa);
  --faint: light-dark(#56695d, #7d9487);
  --hi: light-dark(#0e1c14, #fff);
  --on-accent: light-dark(#ffffff, #021013);
  /* Borders that are the only edge of a control: 3:1 on every surface. */
  --control: light-dark(#76897c, #4f6b5c);
  --bar-1: light-dark(#ffffff, #0a150f);
  --bar-2: light-dark(#f2f5f0, #060d09);
  --dock-1: light-dark(#f7f9f5, #07100b);
  --dock-2: light-dark(#eef1ec, #040906);
  /* The wordmark: brighter than the text inks, near swamp-club's neon. */
  --brand: light-dark(#e0408e, #f062a8);
  --brand-2: light-dark(#0899b8, #22d3ee);
  /* The choice in effect: the view, tab, toggle or option picked. */
  --accent: light-dark(#199e00, #39ff14);
  --accent-ink: light-dark(#1b7a0c, #39ff14);
  --accent-2: light-dark(#166a09, #2fd10f);
  /* Focus, hover, selection, links and what changed. */
  --highlight: light-dark(#0d96aa, #22d3ee);
  --highlight-ink: light-dark(#0a6f80, #22d3ee);
  /* A good state: ready, passed, all clear. */
  --success: light-dark(#199e00, #39ff14);
  --success-ink: light-dark(#1b7a0c, #39ff14);
  /* A finding's warning, a stale note, a parked card. */
  --warning: light-dark(#dc6505, #fb923c);
  --warning-ink: light-dark(#b04a0c, #fb923c);
  /* Errors, blocked exits, refusals. */
  --danger: light-dark(#f64646, #f87171);
  --danger-ink: light-dark(#bb2424, #f87171);
  --danger-text: light-dark(#9a1c1c, #fbc4c4);
  /* Where a person decides: human gates, waits, global exits. */
  --person: light-dark(#af7f03, #fbbf24);
  --person-ink: light-dark(#8a5a00, #fbbf24);
  --person-wash: light-dark(#fbf3df, #120e04);
  --person-text: light-dark(#6e4800, #f5d98a);
  /* Loops back, overrides, stale pins, a walked path. */
  --loop: light-dark(#ed4598, #f062a8);
  --loop-ink: light-dark(#b3226b, #f062a8);
  /* The work modes, in the graph, the legend and the chips. */
  --mode-interactive: light-dark(#0d96aa, #22d3ee);
  --mode-interactive-ink: light-dark(#0a6f80, #22d3ee);
  --mode-dispatch: light-dark(#ed4598, #f062a8);
  --mode-dispatch-ink: light-dark(#b3226b, #f062a8);
  --mode-workflow: light-dark(#199e00, #39ff14);
  --mode-workflow-ink: light-dark(#1b7a0c, #39ff14);
  --mode-behavior: light-dark(#61920c, #bef264);
  --mode-behavior-ink: light-dark(#4a7310, #bef264);
  /* The DEFAULT tag on a field in the Inspect panel. */
  --default-tag: light-dark(#61920c, #bef264);
  --default-tag-ink: light-dark(#4a7310, #bef264);
  /* The journal's timeline ticks: 3:1 on every surface, the dock they sit
     on included. */
  --tick: light-dark(#56695d, #7d9487);
  --tick-record: light-dark(#3d91a0, #1d7180);
  --tick-override: light-dark(#a97f21, #8a6a14);
  --tick-move: light-dark(#42974a, #1f7a2a);
  --tick-wait: light-dark(#7a8880, #5a6a62);
  --tick-refused: light-dark(#d46262, #b93939);
  /* How far glows spread: full in dark, softer on light. */
  --glow: 1;
  /* Fonts: headings and labels, body text, code and data. */
  --font-display: "Orbitron", "Chakra Petch", ui-sans-serif, sans-serif;
  --font-body: "Chakra Petch", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  /* Corners: panels and cards, controls, chips. */
  --radius: 0px;
  --control-radius: 0px;
  --chip-radius: 0px;
  /* Cards and floating boxes: flat by default. */
  --panel-shadow: none;
  /* Section headings (pane heads, Inspect's sections, Board columns). */
  --heading-font: var(--font-display);
  --heading-case: uppercase;
  --heading-tracking: 1;
  /* Small labels (field tags, journal kinds, facts). */
  --label-case: uppercase;
  --label-tracking: 1;
  /* Tabs and the view switch. */
  --tab-font: var(--font-display);
  --tab-weight: 700;
  --tab-case: uppercase;
  --tab-tracking: 1;
  --tab-text: var(--muted);
  --tab-on-text: var(--accent-ink);
  --tab-on-fill: transparent;
  --tab-indicator: 2px;
  --tab-indicator-color: var(--accent);
  /* Buttons, and the segmented switches (light/dark, layout, views). */
  --button-font: var(--font-mono);
  --button-weight: 400;
  --button-case: none;
  --button-fill: var(--panel);
  --button-fill-2: var(--panel-2);
  --button-text: var(--text);
  --button-border: var(--control);
  --control-border-width: 1px;
  --button-shadow: none;
  --button-hover-border: var(--highlight);
  --button-hover-text: var(--highlight-ink);
  --button-on-fill: color-mix(in srgb, var(--accent) 8%, transparent);
  --button-on-text: var(--accent-ink);
  --button-on-border: var(--accent);
  /* Text fields and dropdowns. */
  --input-fill: var(--panel);
  --input-text: var(--text);
  --input-border: var(--control);
}
:root[data-theme="light"] {
  color-scheme: light;
  --glow: .7;
}
:root[data-theme="dark"] {
  color-scheme: dark;
}
* {
  box-sizing: border-box;
}
html,
body,
#root {
  height: 100%;
}
body {
  margin: 0;
  background: var(--ground);
  color: var(--text);
  font: 14px/1.45 var(--font-body);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
[hidden] {
  display: none !important;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
button,
select {
  font: inherit;
  color: inherit;
}
button {
  cursor: pointer;
}
/* A plain button (Go, Refresh, Copy as scenario, the claim buttons) takes
   the button tokens. Before themes these were the browser's default grey,
   which a theme could not reach and which was below 4.5:1 in dark. Early in
   the file, so every styled button's own rule wins; its box keeps the
   browser button's size (1px border and 2px 7px padding where the browser
   had 2px and 1px 6px), and its font is the body's, as before. */
button.wide {
  background: var(--button-fill);
  border: var(--control-border-width) solid var(--button-border);
  border-radius: var(--control-radius);
  box-shadow: var(--button-shadow);
  color: var(--button-text);
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
  padding: 2px 7px;
}
button.wide:hover {
  border-color: var(--button-hover-border);
  color: var(--button-hover-text);
}
code,
kbd {
  font-family: var(--font-mono);
  font-size: .92em;
}
:focus-visible {
  outline: 2px solid var(--highlight);
  outline-offset: 2px;
  box-shadow: 0 0 calc(8px * var(--glow))
    color-mix(in srgb, var(--highlight) 55%, transparent);
}
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--accent) 40%, transparent);
}
::-webkit-scrollbar-track {
  background: transparent;
}

/* One column, bounded by the window like the rows: without it the column
   grows to the widest content, a Board of many stages, and the body clips
   what is past the window, with no way to scroll to it (swamp-club #3380). */
.app {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
}

/* top bar */
.bar {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--rule-2);
  background: linear-gradient(180deg, var(--bar-1), var(--bar-2));
  flex-wrap: wrap;
  position: relative;
}
.bar::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb,
    var(--accent) 55%, transparent) 20%,
    color-mix(in srgb, var(--highlight) 40%, transparent) 70%, transparent);
}
.brand {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 17px;
  letter-spacing: .2em;
  white-space: nowrap;
  display: flex;
  gap: .45em;
  align-items: baseline;
}
.brand .a {
  color: var(--brand);
}
.brand .b {
  color: var(--brand-2);
}
.brand small {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: 10px;
  letter-spacing: calc(.1em * var(--label-tracking));
  color: var(--faint);
  border: 1px solid var(--rule-2);
  padding: 1px 5px;
  align-self: center;
  text-transform: var(--label-case);
}
.file {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.file select {
  background: var(--button-fill-2);
  border: var(--control-border-width) solid var(--input-border);
  padding: 4px 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--input-text);
  border-radius: var(--control-radius);
}
.file .path {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.health {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
  padding: 4px 10px;
  border: 1px solid var(--rule-2);
  background: var(--panel);
  min-width: 0;
}
.health b {
  font-weight: 700;
  letter-spacing: calc(.08em * var(--label-tracking));
  text-transform: var(--label-case);
}
.health .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  flex: none;
}
.health.good b,
.health.good .dot {
  color: var(--success-ink);
}
.health.good .dot {
  box-shadow: 0 0 calc(8px * var(--glow)) var(--success);
}
.health.bad b,
.health.bad .dot {
  color: var(--danger-ink);
}
.health.bad {
  border-color: color-mix(in srgb, var(--danger) 45%, transparent);
}
.spacer {
  flex: 1;
}
.flash {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: .08em;
  color: var(--highlight-ink);
  max-width: 46ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* mode tabs, in the top bar */
.modes {
  display: flex;
  border: var(--control-border-width) solid var(--button-border);
  border-radius: var(--control-radius);
}
/* The views are links; the one shown carries aria-current, and a work
   item's page marks Board, which it is under. */
.modes a {
  display: inline-flex;
  align-items: center;
  padding: 5px 14px;
  font-family: var(--tab-font);
  font-size: 10.5px;
  font-weight: var(--tab-weight);
  letter-spacing: calc(.16em * var(--tab-tracking));
  text-transform: var(--tab-case);
  text-decoration: none;
  color: var(--tab-text);
  min-height: 28px;
}
.modes a + a {
  border-left: var(--control-border-width) solid var(--button-border);
}
.modes a[aria-current] {
  color: var(--button-on-text);
  background: var(--button-on-fill);
}
.modes a[aria-current="page"] {
  box-shadow: inset 0 calc(-1 * var(--tab-indicator)) 0
    var(--tab-indicator-color), 0 0 calc(8px * var(--glow)) color-mix(in srgb,
    var(--accent) 45%, transparent);
}
.modes a[aria-disabled="true"] {
  color: var(--faint);
  cursor: default;
}
.theme-pick {
  display: flex;
  border: var(--control-border-width) solid var(--button-border);
  border-radius: var(--control-radius);
}
.theme-pick button {
  min-height: 28px;
  padding: 0 8px;
  border: 0;
  background: none;
  color: var(--muted);
  font-family: var(--button-font);
  font-size: 12px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
}
.theme-pick button + button {
  border-left: var(--control-border-width) solid var(--button-border);
}
.theme-pick button[aria-pressed="true"] {
  color: var(--button-on-text);
  background: var(--button-on-fill);
}
/* A switch's corners: its first and last options round inside its border,
   so a picked option's fill and glow keep to the shape without clipping. */
.modes > :first-child,
.theme-pick > :first-child,
.seg > :first-child,
.fbox-switch > :first-child {
  border-start-start-radius: max(0px, calc(var(--control-radius) -
    var(--control-border-width)));
  border-end-start-radius: max(0px, calc(var(--control-radius) -
    var(--control-border-width)));
}
.modes > :last-child,
.theme-pick > :last-child,
.seg > :last-child,
.fbox-switch > :last-child {
  border-start-end-radius: max(0px, calc(var(--control-radius) -
    var(--control-border-width)));
  border-end-end-radius: max(0px, calc(var(--control-radius) -
    var(--control-border-width)));
}
/* What the studio ignored in the repo's theme: a button beside the switch,
   shown only when there is something to say; a click opens the list. */
.theme-note {
  position: relative;
}
.theme-note > button {
  min-height: 28px;
  padding: 0 8px;
  background: var(--button-fill);
  border: var(--control-border-width) solid var(--warning);
  border-radius: var(--control-radius);
  color: var(--warning-ink);
  font-family: var(--button-font);
  font-size: 12px;
}
.theme-note-box {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  z-index: 30;
  width: min(440px, 90vw);
  max-height: 60vh;
  overflow: auto;
  padding: 10px 14px;
  background: var(--panel);
  border: 1px solid var(--rule-2);
  border-radius: var(--radius);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--ground) 70%, transparent);
  color: var(--text-2);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}
.theme-note-box p {
  margin: 0 0 8px;
}
.theme-note-box h3 {
  margin: 10px 0 4px;
  font-family: var(--heading-font);
  font-size: 10.5px;
  letter-spacing: calc(.16em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--muted);
}
.theme-note-box ul {
  margin: 0;
  padding-left: 18px;
}
.theme-note-box li {
  margin: 0 0 4px;
}

/* main */
/* One row, bounded by the window: without it the row grows to its content
   and the panes, clipped by the body, never scroll. */
.main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 440px;
  grid-template-rows: minmax(0, 1fr);
  min-height: 0;
}
.main.single {
  grid-template-columns: minmax(0, 1fr);
}
.canvas-wrap {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: var(--canvas);
}
.tools {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 1px solid var(--rule);
  flex-wrap: wrap;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.tools .grp {
  display: flex;
  align-items: center;
  gap: 4px;
}
.tools button {
  background: var(--button-fill);
  border: var(--control-border-width) solid var(--button-border);
  color: var(--button-text);
  min-width: 28px;
  min-height: 26px;
  font-family: var(--button-font);
  font-size: 12px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
  border-radius: var(--control-radius);
  box-shadow: var(--button-shadow);
}
.tools button.wide {
  padding: 0 10px;
}
.tools button:hover {
  border-color: var(--button-hover-border);
  color: var(--button-hover-text);
}
.tools .sep {
  width: 1px;
  height: 18px;
  background: var(--rule-2);
}
.zoom-level {
  min-width: 42px;
  text-align: center;
}
.changed-count.some {
  color: var(--highlight-ink);
}
.stale-note {
  color: var(--warning-ink);
  font-weight: 700;
}
/* The graph's pane and the edge cues over it. */
.canvas-box {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.tools button[aria-pressed="true"] {
  border-color: var(--button-on-border);
  color: var(--button-on-text);
  background: var(--button-on-fill);
}
.canvas {
  flex: 1;
  overflow: auto;
  min-height: 0;
  outline: none;
}
.canvas:focus-visible {
  box-shadow: inset 0 0 0 2px var(--highlight);
}
.canvas.stale .graph {
  opacity: .45;
  filter: grayscale(.7);
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 7px 12px;
  border-top: 1px solid var(--rule);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.legend .sw {
  width: 10px;
  height: 10px;
  display: inline-block;
  background: var(--mc);
}
.legend .ln {
  width: 18px;
  height: 0;
  border-top: 2px solid var(--accent);
  display: inline-block;
}
.legend .ln.loop {
  border-top: 2px dashed var(--loop);
}
.legend .ln.glob {
  border-top: 2px dotted var(--person);
}
.keys {
  margin: 0;
  padding: 6px 12px 8px;
  font-size: 12px;
  color: var(--muted);
  border-top: 1px solid var(--rule);
}
.keys b {
  color: var(--text);
}
kbd {
  border: 1px solid var(--rule-2);
  padding: 0 4px;
  color: var(--text);
}

/* the graph (SVG) */
.graph {
  display: block;
  font-family: var(--font-body);
  user-select: none;
}
.lane-band {
  fill: color-mix(in srgb, var(--panel-2) 55%, transparent);
}
.lane-tick {
  fill: var(--rule-2);
}
.lane-label-bg {
  fill: var(--canvas);
  stroke: var(--rule);
  stroke-width: 1;
}
.lane-label {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: calc(.2em * var(--heading-tracking));
  fill: var(--muted);
  text-transform: var(--heading-case);
}
.lane-key {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0;
  fill: var(--faint);
}
.tile,
.m-none {
  --mc: var(--faint);
  --mc-ink: var(--faint);
}
.m-int {
  --mc: var(--mode-interactive);
  --mc-ink: var(--mode-interactive-ink);
}
.m-dis {
  --mc: var(--mode-dispatch);
  --mc-ink: var(--mode-dispatch-ink);
}
.m-wf {
  --mc: var(--mode-workflow);
  --mc-ink: var(--mode-workflow-ink);
}
.m-me {
  --mc: var(--mode-behavior);
  --mc-ink: var(--mode-behavior-ink);
}
.tile {
  cursor: pointer;
}
.tile .frame {
  fill: var(--panel);
  stroke: var(--rule-2);
  stroke-width: 1;
  rx: var(--radius);
}
.tile .frame-clip {
  rx: var(--radius);
}
.tile .stripe {
  fill: var(--mc);
}
.tile.terminal .frame {
  stroke: var(--mc);
  stroke-opacity: .6;
}
.tile.any .frame {
  fill: var(--person-wash);
  stroke: color-mix(in srgb, var(--person) 45%, transparent);
  stroke-dasharray: 4 3;
}
.tile.any .stripe {
  fill: var(--person);
}
.tile.any .t-mode {
  fill: var(--person-ink);
}
.tile:hover .frame {
  stroke: var(--mc);
  stroke-opacity: .9;
}
.tile.sel .frame,
.tile.inside .frame {
  stroke: var(--mc);
  stroke-width: 1.5;
}
/* HUD halos: the selected stage glows in its mode's colour, a hovered one
   faintly. */
.tile.sel .frame,
.tile.sel .brackets path {
  filter: drop-shadow(0 0 calc(5px * var(--glow)) var(--mc));
}
.tile:hover:not(.sel) .frame {
  filter: drop-shadow(0 0 calc(3px * var(--glow))
    color-mix(in srgb, var(--mc) 70%, transparent));
}
.tile.changed .frame {
  stroke: var(--highlight);
  stroke-dasharray: 5 3;
  stroke-width: 1.5;
}
.tile.traced .frame {
  stroke: var(--highlight);
  stroke-width: 2;
  stroke-dasharray: none;
}
.tile .brackets path {
  fill: none;
  stroke: var(--mc);
  stroke-width: 2;
}
.canvas:focus-visible .tile.sel .brackets path {
  stroke: var(--hi);
  stroke-width: 3;
}
.t-name {
  font-weight: 600;
  font-size: 15px;
  fill: var(--text);
}
.t-any {
  text-transform: var(--heading-case);
}
.t-mode {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: calc(.08em * var(--label-tracking));
  fill: var(--mc-ink);
  text-transform: var(--label-case);
}
.graph .sep {
  stroke: var(--rule-2);
  stroke-width: 1;
}
.chip rect {
  fill: var(--ground);
  stroke: currentColor;
  stroke-width: 1;
}
.chip text {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: calc(.06em * var(--label-tracking));
  text-anchor: middle;
  fill: currentColor;
  text-transform: var(--label-case);
}
.c-entry {
  color: var(--accent-ink);
}
.c-end {
  color: var(--muted);
}
.c-err {
  color: var(--danger-ink);
}
.c-warn {
  color: var(--warning-ink);
}
.c-changed {
  color: var(--highlight-ink);
}
.exit .row {
  fill: transparent;
}
.exit:hover .row {
  fill: color-mix(in srgb, var(--text) 4.5%, transparent);
}
.exit.sel .row {
  fill: color-mix(in srgb, var(--highlight) 12%, transparent);
  stroke: color-mix(in srgb, var(--highlight) 80%, transparent);
  stroke-width: 1;
}
.exit.sel .row {
  filter: drop-shadow(0 0 calc(4px * var(--glow)) var(--highlight));
}
.canvas:focus-visible .exit.sel .row {
  stroke: var(--hi);
  stroke-width: 2;
}
.e-lead {
  font-family: var(--font-mono);
  font-size: 12px;
  fill: var(--faint);
}
.exit.loop .e-lead {
  fill: var(--loop-ink);
}
.exit.human .e-lead,
.exit.global .e-lead {
  fill: var(--person-ink);
}
.e-name {
  font-family: var(--font-mono);
  font-size: 12px;
  fill: var(--text-2);
}
.pip-hit {
  fill: transparent;
}
.pip {
  fill: var(--faint);
}
.pip-human {
  fill: var(--person);
}
.pip-cond {
  fill: none;
  stroke: var(--person);
  stroke-width: 1.3;
}
.gate.sel .pip-hit {
  fill: color-mix(in srgb, var(--highlight) 25%, transparent);
  stroke: var(--highlight);
  stroke-width: 1;
}
.canvas:focus-visible .gate.sel .pip-hit {
  stroke: var(--hi);
  stroke-width: 2;
}
.port {
  fill: var(--ground);
  stroke: var(--accent);
  stroke-width: 1.6;
}
.exit.loop .port {
  stroke: var(--loop);
}
.exit.global .port {
  stroke: var(--person);
}
.edge {
  fill: none;
  stroke-width: 1.6;
  stroke-linejoin: round;
}
.edge.k-forward {
  stroke: color-mix(in srgb, var(--accent) 60%, transparent);
}
.edge.k-loop {
  stroke: color-mix(in srgb, var(--loop) 75%, transparent);
  stroke-dasharray: 6 4;
}
.edge.k-global {
  stroke: color-mix(in srgb, var(--person) 70%, transparent);
  stroke-dasharray: 2 4;
}
.edge.sel {
  stroke-width: 3;
  stroke-opacity: 1;
}
.edge.k-forward.sel {
  stroke: var(--accent);
}
.edge.k-loop.sel {
  stroke: var(--loop);
}
.edge.k-global.sel {
  stroke: var(--person);
}
.edge.trace {
  stroke: var(--highlight);
  stroke-width: 3;
  stroke-dasharray: none;
}
.arrow-forward path {
  fill: var(--accent);
}
.arrow-loop path {
  fill: var(--loop);
}
.arrow-global path {
  fill: var(--person);
}
.arrow-hot path {
  fill: var(--highlight);
}
.trace-badge circle {
  fill: var(--highlight-ink);
}
.trace-badge text {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 11px;
  fill: var(--on-accent);
  text-anchor: middle;
}

/* the panel */
.source {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--canvas);
}
.panel {
  border-left: 1px solid var(--rule-2);
  background: var(--panel);
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
}
.panel.wide {
  border-left: 0;
}
.tabs {
  display: flex;
  border-bottom: 1px solid var(--rule-2);
  flex: none;
}
.tabs button {
  flex: 1;
  background: transparent;
  border: 0;
  border-bottom: var(--tab-indicator) solid transparent;
  padding: 11px 8px 9px;
  font-family: var(--tab-font);
  font-size: 10.5px;
  font-weight: var(--tab-weight);
  letter-spacing: calc(.16em * var(--tab-tracking));
  text-transform: var(--tab-case);
  color: var(--tab-text);
  border-radius: var(--control-radius) var(--control-radius) 0 0;
}
.tabs button[aria-selected="true"] {
  color: var(--tab-on-text);
  border-bottom-color: var(--tab-indicator-color);
  background: var(--tab-on-fill);
}
.tabs button:hover {
  color: var(--text);
}
.panel-body {
  flex: 1;
  overflow: auto;
  padding: 14px 18px 28px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
/* A tab stop only while it overflows; the ring sits inside the panel's edge. */
.panel-body:focus-visible {
  outline-offset: -2px;
}
.pane-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 11px 16px 9px;
  border-bottom: 1px solid var(--rule-2);
  flex: none;
  min-width: 0;
}
.pane-head h2 {
  margin: 0;
  font-family: var(--heading-font);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: calc(.16em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--accent-ink);
  white-space: nowrap;
}
.digest,
.dir {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: calc(.12em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
  margin: 0 0 4px;
}
.insp-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 19px;
  letter-spacing: .04em;
  margin: 0 0 8px;
  overflow-wrap: anywhere;
}
.insp h3 {
  font-family: var(--heading-font);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: calc(.18em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--muted);
  margin: 22px 0 8px;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--rule);
}
.desc {
  color: var(--text-2);
  margin: 6px 0;
  max-width: 62ch;
  white-space: pre-line;
}
.muted {
  color: var(--faint);
}
.small {
  font-size: 12.5px;
}
.path-line,
.summary {
  margin: 0 0 6px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
  overflow-wrap: anywhere;
}
.summary {
  font-family: var(--font-body);
  font-size: 12.5px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0 6px;
}
.mchip,
.lchip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: .06em;
  padding: 1px 7px;
  border: 1px solid var(--rule-2);
  color: var(--muted);
  white-space: nowrap;
  border-radius: var(--chip-radius);
}
.mchip {
  color: var(--mc-ink);
  border-color: var(--mc);
}
.lchip.gold {
  color: var(--person-ink);
  border-color: color-mix(in srgb, var(--person) 55%, transparent);
}
.lchip.pink {
  color: var(--loop-ink);
  border-color: color-mix(in srgb, var(--loop) 55%, transparent);
}
.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--rule);
  border: 1px solid var(--rule);
  margin: 14px 0 4px;
}
.stats div {
  background: var(--panel-2);
  padding: 9px 12px;
}
.stats dt {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
}
.stats dd {
  min-width: 0;
  overflow-wrap: anywhere;
  margin: 2px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.stats dd small {
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 400;
  color: var(--muted);
}
.gold {
  color: var(--person-ink);
}
.pink {
  color: var(--loop-ink);
}
.modes-list,
.key,
.fitems,
.gates,
.findings {
  list-style: none;
  margin: 0;
  padding: 0;
}
.modes-list li {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 4px 10px;
  align-items: center;
  padding: 5px 0;
}
.modes-list .blurb {
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: 12.5px;
}
.key li {
  padding: 5px 0;
  color: var(--text-2);
  font-size: 13px;
}
.key span {
  display: inline-block;
  vertical-align: middle;
}
.k-lane,
.c-changed-key {
  font-family: var(--font-display);
  font-size: 9px;
  letter-spacing: calc(.2em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--muted);
  border: 1px solid var(--rule-2);
  padding: 0 5px;
}
.c-changed-key {
  color: var(--highlight-ink);
  border: 1px dashed var(--highlight);
}
.k-fwd,
.k-loop,
.k-glob {
  width: 22px;
  border-top: 2px solid var(--accent);
}
.k-loop {
  border-top: 2px dashed var(--loop);
}
.k-glob {
  border-top: 2px dotted var(--person);
}
.k-human,
.k-cond {
  color: var(--person-ink);
}
.k-pip {
  width: 7px;
  height: 7px;
  background: var(--faint);
}
/* The field explorer: a stage's fields, each with its value or default
   and a description shown on hover and keyboard focus (field_explorer.tsx). */
.explorer,
.exit-card {
  container: insp / inline-size;
}
.explorer-bar {
  display: flex;
  justify-content: flex-end;
  margin: 10px 0 -8px;
}
.explorer-bar {
  gap: 10px;
  align-items: center;
}
.fhint {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}
.explorer-bar .copy[aria-pressed="true"] {
  color: var(--highlight-ink);
  border-color: var(--highlight);
}
.fields {
  display: flex;
  flex-direction: column;
}
.frow {
  display: grid;
  grid-template-columns: minmax(9ch, 45%) minmax(0, 1fr);
  gap: 2px 12px;
  padding: 4px 0 4px calc(var(--depth, 0) * 14px);
  border-bottom: 1px dashed var(--rule);
  align-items: baseline;
}
.frow:last-child {
  border-bottom: 0;
}
.fname,
.fvalbtn,
.linkish {
  font: inherit;
  background: transparent;
  border: 1px solid transparent;
  padding: 0 3px;
  margin: 0 -3px;
  text-align: left;
  cursor: pointer;
}
.fname {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
  overflow-wrap: anywhere;
  min-width: 0;
  justify-self: start;
  text-decoration: underline dotted var(--rule-2);
  text-underline-offset: 3px;
}
.fname:hover,
.fname[aria-expanded="true"] {
  color: var(--highlight-ink);
  text-decoration-color: var(--highlight);
}
.frow.unset .fname {
  color: var(--faint);
}
.fval {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  min-width: 0;
  color: var(--text-2);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}
.fval > code,
.fmap code {
  font-family: var(--font-mono);
  font-size: 11.5px;
}
.fcel {
  color: var(--person-text);
  background: color-mix(in srgb, var(--person) 7%, transparent);
}
.fnone {
  color: var(--faint);
  font-style: italic;
}
.fprose {
  white-space: pre-line;
}
.ftag {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: calc(.08em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
  border: 1px solid var(--rule);
  padding: 0 4px;
  border-radius: var(--chip-radius);
}
.ftag.fopt {
  border-color: transparent;
  padding: 0;
}
.ftag.fdefault {
  color: var(--default-tag-ink);
  border-color: color-mix(in srgb, var(--default-tag) 45%, transparent);
}
.fdesc {
  display: none;
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: 12px;
  max-width: 62ch;
}
.describe-all .fdesc {
  display: block;
}
details.funset > summary {
  cursor: pointer;
  padding: 4px 0;
  color: var(--faint);
  font-size: 12px;
}
details.funset > summary .names {
  font-family: var(--font-mono);
  font-size: 11px;
}
.fmap {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px 10px;
  margin: 0;
  flex-basis: 100%;
}
.fmap div {
  display: contents;
}
.fmap dt {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--faint);
}
.fmap dd {
  margin: 0;
  min-width: 0;
}
.fvalbtn {
  flex-basis: 100%;
  min-width: 0;
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 4px 8px;
  margin: 0;
  border-color: var(--rule-2);
  background: var(--canvas);
  color: var(--text-2);
}
.fvalbtn:hover,
.fvalbtn[aria-expanded="true"] {
  border-color: var(--highlight);
}
.fvalbtn.fskill {
  flex-basis: auto;
  padding: 1px 7px;
  font-family: var(--font-mono);
  font-size: 11.5px;
}
.fvalbtn .first {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fvalbtn .meta {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
  white-space: nowrap;
}
.fskip {
  margin: 6px 0 0;
  color: var(--faint);
  font-size: 12px;
}
details.fempty > summary {
  cursor: pointer;
  color: var(--faint);
  font-size: 12.5px;
  padding: 2px 0;
}
.fitems {
  margin: 2px 0 6px;
}
.fitem {
  border-left: 2px solid var(--rule-2);
  padding: 2px 0 2px 10px;
  margin: 6px 0;
}
.fitem-title {
  margin: 0 0 2px;
  font-family: var(--font-mono);
  font-size: 12.5px;
}
/* A stage's findings, inputs and products' uses (field_explorer.tsx). */
.sfindings {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sfindings li {
  margin: 0 0 6px;
}
.sf-pick {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px 8px;
  width: 100%;
  text-align: left;
  background: var(--person-wash);
  border: 1px solid color-mix(in srgb, var(--person) 45%, transparent);
  border-left: 3px solid var(--person);
  padding: 6px 9px;
  color: var(--text-2);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}
.sf-error .sf-pick {
  background: transparent;
  border-color: color-mix(in srgb, var(--danger) 45%, transparent);
  border-left-color: var(--danger);
}
.sf-pick:hover {
  border-color: var(--highlight);
}
.sf-sev {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--person-text);
}
.sf-error .sf-sev {
  color: var(--danger-text);
}
.sf-code {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sf-msg {
  grid-column: 1 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.flink {
  font-family: var(--font-mono);
  font-size: 11.5px;
  background: transparent;
  border: 1px solid var(--rule-2);
  color: var(--highlight-ink);
  padding: 0 6px;
  cursor: pointer;
  min-height: 22px;
}
.flink:hover {
  border-color: var(--highlight);
}
.ffrom {
  font-size: 11px;
  color: var(--faint);
}
.finputs {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-basis: 100%;
}
.finputs li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  min-width: 0;
}
.flet-reads {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  flex-basis: 100%;
}
.fflow {
  margin: 6px 0 2px;
  padding: 6px 8px;
  background: var(--panel-2);
  border: 1px solid var(--rule);
}
.fflow-head {
  margin: 0 0 4px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
}
.fflow-line {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 6px;
  margin: 0 0 6px;
}
.fflow-uses {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fflow-uses li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  min-width: 0;
}
.fflow-what {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 6px;
  font-size: 12px;
  color: var(--text-2);
}
.fflow-sep {
  color: var(--faint);
}
.fitem-via {
  margin-left: 8px;
  font-family: var(--font-body);
  font-size: 11.5px;
  color: var(--faint);
}
.fbox-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0 0;
}
.gate-line {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
}
/* The field box: what a field is, or its whole value, left of the panel
   and over the graph (field_explorer.tsx, placePopover). */
.fbox {
  position: fixed;
  z-index: 20;
  overflow: auto;
  background: var(--panel);
  border: 1px solid var(--highlight);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--ground) 70%, transparent);
  padding: 10px 14px 12px;
  color: var(--text-2);
  font-size: 12.5px;
  border-radius: var(--radius);
}
.fbox:focus {
  outline: none;
}
.fbox:focus-visible {
  outline: 2px solid var(--highlight);
  outline-offset: 2px;
}
.fbox header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}
.fbox h4 {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 13px;
}
.fbox-kind {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
}
.fbox-close {
  background: transparent;
  border: 1px solid var(--control);
  color: var(--muted);
  min-width: 24px;
  min-height: 24px;
  line-height: 1;
}
.fbox-desc {
  margin: 0 0 8px;
  color: var(--text);
  max-width: 62ch;
}
.fbox-facts {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 4px 12px;
  margin: 0;
}
.fbox-facts dt {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: calc(.08em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
  padding-top: 2px;
}
.fbox-facts dd {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.fbox h4 code,
.fbox-source code {
  min-width: 0;
  overflow-wrap: anywhere;
}
.fbox-switch {
  display: inline-flex;
  margin: 0 0 8px;
  border: var(--control-border-width) solid var(--button-border);
  border-radius: var(--control-radius);
}
.fbox-switch button {
  background: transparent;
  border: 0;
  padding: 2px 10px;
  font-family: var(--button-font);
  font-size: 10.5px;
  letter-spacing: .06em;
  color: var(--muted);
  min-height: 24px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
}
.fbox-switch button[aria-pressed="true"] {
  background: color-mix(in srgb, var(--highlight) 14%, transparent);
  color: var(--highlight-ink);
}
.fbox-doc {
  color: var(--text);
  line-height: 1.55;
}
.fbox-doc .md {
  font-size: 13px;
}
.fbox-doc .md h5 {
  font-family: var(--font-display);
  font-size: 15px;
  letter-spacing: .03em;
  margin: 16px 0 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--rule);
}
.fbox-doc .md h6 {
  font-size: 13.5px;
  margin: 14px 0 4px;
  color: var(--text);
}
.fbox-doc .md > :first-child {
  margin-top: 0;
}
.fbox-doc .md code {
  font-family: var(--font-mono);
  font-size: 11.5px;
  padding: 0 3px;
  background: var(--panel-2);
}
.fbox-doc .md pre code {
  padding: 0;
  background: transparent;
}
.fbox-doc .md li {
  margin: 2px 0;
}
.fbox-front {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 3px 12px;
  margin: 0 0 12px;
  padding: 8px 10px;
  background: var(--panel-2);
  border: 1px solid var(--rule);
}
.fbox-front dt {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
  padding-top: 1px;
}
.fbox-front dd {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
}
.md-table {
  overflow-x: auto;
  margin: 0 0 10px;
}
.md-table table {
  border-collapse: collapse;
  font-size: 12px;
}
.md-table th,
.md-table td {
  border: 1px solid var(--rule-2);
  padding: 4px 8px;
  text-align: left;
  vertical-align: top;
}
.md-table th {
  background: var(--panel-2);
  font-weight: 600;
}
.fbox.fbox-file .fbox-pre {
  font-size: 12px;
  line-height: 1.5;
}
.fbox-pre {
  margin: 0;
  padding: 8px 10px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--canvas);
  border: 1px solid var(--rule);
}
.fbox-source,
.fbox-more {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--muted);
}
.linkish {
  color: var(--highlight-ink);
  text-decoration: underline;
}
.schema-sum {
  margin: 0 0 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.schema-tree {
  list-style: none;
  margin: 0;
  padding: 0;
}
.schema-tree .schema-tree {
  margin: 4px 0 0 4px;
  padding-left: 10px;
  border-left: 1px solid var(--rule-2);
}
.schema-tree li {
  padding: 4px 0;
  border-top: 1px dashed var(--rule);
}
.schema-tree li:first-child {
  border-top: 0;
}
.sn-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 8px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.sn-type {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--highlight-ink);
}
.sn-desc,
.sn-notes {
  margin: 2px 0 0;
  overflow-wrap: anywhere;
}
.sn-notes {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
}
.exit-card .fields,
.gates .fields {
  margin-top: 4px;
  width: 100%;
}
/* A narrow panel: each field's name sits over its value. */
@container insp (max-width: 340px) {
  .frow {
    grid-template-columns: minmax(0, 1fr);
  }
}
.exit-card {
  border: 1px solid var(--rule-2);
  background: var(--panel-2);
  padding: 9px 11px;
  margin: 0 0 8px;
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.exit-card.human {
  border-left: 2px solid var(--person);
}
.exit-card.sel {
  border-color: var(--highlight);
  box-shadow: 0 0 0 1px var(--highlight) inset;
}
.exit-card header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
}
.exit-pick,
.gate-pick {
  background: transparent;
  border: 1px solid transparent;
  padding: 2px 4px;
  text-align: left;
  min-height: 24px;
  display: inline-flex;
  gap: 8px;
  align-items: baseline;
}
.exit-pick:hover,
.gate-pick:hover {
  border-color: var(--rule-2);
}
.exit-pick b {
  font-family: var(--font-mono);
  font-size: 13px;
}
.exit-card .to {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}
.gates li {
  padding: 4px 0;
  font-size: 12.5px;
  color: var(--text-2);
  border-top: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
}
.gates li:first-child {
  border-top: 0;
}
.gates li.sel .gate-pick {
  border-color: var(--highlight);
  background: color-mix(in srgb, var(--highlight) 8%, transparent);
}
.gates .gt {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
  white-space: nowrap;
}
.gates .g-human .gt,
.gates .g-cond .gt {
  color: var(--person-ink);
}
.gdesc {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.exit-actions,
.insp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.insp-actions {
  margin: 2px 0 6px;
}
.copy {
  background: var(--button-fill);
  border: var(--control-border-width) solid var(--button-border);
  color: var(--muted);
  font-family: var(--button-font);
  font-size: 11px;
  padding: 3px 9px;
  min-height: 24px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
  border-radius: var(--control-radius);
  box-shadow: var(--button-shadow);
}
.copy:hover {
  color: var(--button-hover-text);
  border-color: var(--button-hover-border);
}
.all-clear {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: calc(.12em * var(--label-tracking));
  color: var(--success-ink);
  margin: 4px 0 8px;
}
.findings li {
  margin: 0 0 8px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.finding {
  width: 100%;
  text-align: left;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 10px;
  background: var(--panel-2);
  border: 1px solid var(--rule-2);
  border-left: 3px solid var(--warning);
  padding: 9px 11px;
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.finding.error {
  border-left-color: var(--danger);
}
button.finding:hover,
.findings li.sel .finding {
  border-color: var(--highlight);
}
.finding .sev {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: calc(.1em * var(--label-tracking));
  color: var(--warning-ink);
}
.finding.error .sev {
  color: var(--danger-ink);
}
.finding .code-name {
  justify-self: start;
  overflow-wrap: anywhere;
}
.finding .msg,
.finding .where {
  grid-column: 1 / -1;
  font-size: 12.5px;
  color: var(--text-2);
}
.finding .where {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
}

/* the source */
.src {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}
.seg {
  display: flex;
  border: var(--control-border-width) solid var(--button-border);
  align-self: flex-start;
  max-width: 100%;
  border-radius: var(--control-radius);
}
.seg button {
  background: transparent;
  border: 0;
  padding: 5px 11px;
  min-height: 26px;
  font-family: var(--button-font);
  font-size: 11.5px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
}
.seg button + button {
  border-left: var(--control-border-width) solid var(--button-border);
}
.seg button[aria-pressed="true"] {
  color: var(--button-on-text);
  background: var(--button-on-fill);
}
.seg button:disabled {
  color: var(--faint);
  cursor: default;
}
.code {
  margin: 0;
  padding: 12px 16px;
  overflow: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.55;
  color: var(--text-2);
  tab-size: 2;
  white-space: pre;
  min-height: 0;
  background: var(--canvas);
  border: 1px solid var(--rule-2);
}
.code.small {
  font-size: 11.5px;
}
.code.numbered {
  padding: 8px 0;
}
.code .line {
  display: flex;
  padding-right: 12px;
}
.code .line.selected {
  background: color-mix(in srgb, var(--highlight) 10%, transparent);
}
.code .num {
  flex: none;
  width: 4.5ch;
  padding-right: 1.5ch;
  text-align: right;
  color: var(--faint);
  user-select: none;
}
.code .line code {
  font-size: inherit;
}
.mark {
  background: transparent;
  color: inherit;
  text-decoration: underline wavy var(--warning);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
}
.mark.error,
.mark.schema {
  text-decoration-color: var(--danger);
}
.mark.selected {
  background: color-mix(in srgb, var(--danger) 18%, transparent);
  outline: 1px solid var(--danger);
}
.mark.warning.selected {
  background: color-mix(in srgb, var(--warning) 18%, transparent);
  outline-color: var(--warning);
}
.problem {
  margin: 12px 16px 0;
  border: 1px solid color-mix(in srgb, var(--danger) 60%, transparent);
  background: color-mix(in srgb, var(--danger) 7%, transparent);
  padding: 8px 12px;
  font-size: 12.5px;
  color: var(--danger-text);
  overflow-wrap: anywhere;
}
.panel .problem {
  margin: 0;
}
.empty {
  margin: 0;
  color: var(--faint);
}
.empty-graph {
  display: grid;
  place-items: center;
}

/* scenarios */
.scenarios {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.scenarios button {
  width: 100%;
  text-align: left;
  background: var(--button-fill-2);
  border: var(--control-border-width) solid var(--button-border);
  border-left: 3px solid var(--success);
  padding: 7px 11px;
  font-family: var(--button-font);
  font-size: 12.5px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
  border-radius: var(--control-radius);
  box-shadow: var(--button-shadow);
}
.scenarios button:hover {
  border-color: var(--button-hover-border);
}
.scenarios button[aria-pressed="true"] {
  border-color: var(--highlight);
  box-shadow: 0 0 0 1px var(--highlight) inset;
  color: var(--highlight-ink);
}

/* Simulate: the graph overlay. The glow pulses, a refused exit flashes and
   a token runs only when motion is allowed; the reduced-motion rule below
   stops the rest, and the page draws no token at all then. */
.tile.sim-current .frame {
  stroke: var(--mc);
  stroke-width: 2.5;
  filter: drop-shadow(0 0 calc(6px * var(--glow)) var(--mc));
  animation: sim-glow 2.2s ease-in-out infinite;
}
.tile.sim-unvisited {
  opacity: .6;
}
.entry-badge circle {
  fill: var(--accent-ink);
}
.entry-badge text {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 10px;
  fill: var(--on-accent);
  text-anchor: middle;
}
/* The current stage's exits, by what they need: the name's colour, with
   READY, PERSON or BLOCKED in its title and in the panel. */
.exit.st-ready .e-name {
  fill: var(--success-ink);
  font-weight: 700;
}
.exit.st-person .e-name {
  fill: var(--person-ink);
  font-weight: 700;
}
.exit.st-blocked .e-name {
  fill: var(--danger-ink);
  opacity: .75;
}
.exit.refused .row {
  fill: color-mix(in srgb, var(--danger) 18%, transparent);
  stroke: var(--danger);
  stroke-width: 1;
  animation: sim-flash .5s ease-out 2;
}
.exit.refused .e-name {
  fill: var(--danger-ink);
}
.e-taken {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  fill: var(--muted);
}
.edge.taken {
  stroke-width: 2.6;
  stroke-opacity: 1;
}
.token {
  fill: var(--hi);
  filter: drop-shadow(0 0 calc(6px * var(--glow)) var(--highlight))
    drop-shadow(0 0
    calc(12px * var(--glow)) var(--highlight));
}
.token-trail {
  fill: none;
  stroke: var(--highlight);
  stroke-width: 3.5;
  filter: drop-shadow(0 0 calc(6px * var(--glow)) var(--highlight));
  transition: opacity .7s;
}
.token-trail.fade {
  opacity: 0;
}
@keyframes sim-glow {
  50% {
    filter: drop-shadow(0 0 calc(12px * var(--glow)) var(--mc));
  }
}
@keyframes sim-flash {
  50% {
    fill: color-mix(in srgb, var(--danger) 45%, transparent);
  }
}

/* Simulate: the panel */
.run {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.run-frame {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
/* The frames a step replaces, while it plays: shown, not clickable. */
.walk-pending {
  opacity: .5;
  cursor: progress;
}
.walk-banner {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  align-items: center;
  justify-content: space-between;
  border: 1px solid color-mix(in srgb, var(--loop) 60%, transparent);
  background: color-mix(in srgb, var(--loop) 7%, transparent);
  padding: 7px 10px;
  font-size: 12.5px;
  border-radius: var(--radius);
}
.wb-actions {
  display: flex;
  gap: 6px;
}
.step-card {
  border: 1px solid var(--rule-2);
  border-left: 3px solid var(--success);
  background: var(--panel-2);
  padding: 10px 12px;
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.step-card.exp {
  border-left-color: var(--person);
}
.step-card.bad {
  border-left-color: var(--danger);
}
.sc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.sc-n {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
  letter-spacing: calc(.12em * var(--label-tracking));
  text-transform: var(--label-case);
}
.oc {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
}
.oc.ok {
  color: var(--success-ink);
}
.oc.exp {
  color: var(--person-ink);
}
.oc.bad {
  color: var(--danger-ink);
}
.sc-label {
  font-family: var(--font-mono);
  font-size: 13.5px;
  margin: 4px 0 2px;
  color: var(--text);
}
.sc-msg {
  margin: 0;
  color: var(--text-2);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.sc-note {
  margin: 6px 0 0;
  color: var(--muted);
  font-style: italic;
  font-size: 12.5px;
}
.status-card {
  padding: 12px;
  border: 1px solid var(--rule-2);
  background: linear-gradient(180deg, color-mix(in srgb, var(--success) 4%,
    transparent), transparent 60%);
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.status-card h3,
.walk h3 {
  font-family: var(--heading-font);
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: calc(.18em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--muted);
  margin: 14px 0 6px;
}
.st-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.clock {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent-ink);
}
.clock small {
  color: var(--faint);
}
/* A stage's tracker status, written in sentence case; the theme sets its case. */
.lane-chip {
  text-transform: var(--label-case);
}
.lchip.good {
  color: var(--success-ink);
  border-color: color-mix(in srgb, var(--success) 55%, transparent);
}
.readiness,
.journal,
.waits,
.failures {
  list-style: none;
  margin: 0;
  padding: 0;
}
.readiness li.rd {
  padding: 6px 0;
  border-top: 1px solid var(--rule);
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 2px 8px;
  align-items: baseline;
}
.readiness .rs {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: calc(.08em * var(--label-tracking));
  padding: 0 5px;
  border: 1px solid;
}
.r-ready .rs {
  color: var(--success-ink);
}
.r-person .rs {
  color: var(--person-ink);
}
.r-blocked .rs {
  color: var(--danger-ink);
}
.readiness b {
  font-family: var(--font-mono);
  font-size: 12.5px;
}
.readiness .to {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.readiness ul {
  grid-column: 1 / -1;
  margin: 2px 0 0;
  padding-left: 14px;
  font-size: 12px;
  color: var(--muted);
  overflow-wrap: anywhere;
}
.walk {
  border-top: 1px solid var(--rule-2);
  padding-top: 4px;
}
.act-group {
  display: grid;
  grid-template-columns: 70px minmax(0, 1fr);
  gap: 6px 10px;
  margin: 8px 0;
}
.act-title {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: calc(.1em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--faint);
  padding-top: 5px;
}
.acts {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}
.act {
  background: var(--panel-2);
  border: 1px solid var(--control);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 11.5px;
  padding: 3px 9px;
  min-height: 26px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
}
.act:hover {
  border-color: var(--highlight);
  color: var(--highlight-ink);
}
.act.a-decide {
  border-color: color-mix(in srgb, var(--person) 50%, transparent);
}
.act.a-override {
  border-color: color-mix(in srgb, var(--loop) 50%, transparent);
}
.journal {
  font-size: 12.5px;
}
.journal li {
  display: grid;
  grid-template-columns: 62px 74px 1fr;
  gap: 6px;
  padding: 4px 0;
  border-bottom: 1px solid var(--rule);
  align-items: baseline;
}
.journal time {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
}
.journal .jt {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: calc(.08em * var(--label-tracking));
  text-transform: var(--label-case);
  color: var(--muted);
}
.journal .jx {
  overflow-wrap: anywhere;
}
.journal .jx small {
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 10px;
}
.j-advanced .jt {
  color: var(--success-ink);
}
.j-recorded .jt {
  color: var(--highlight-ink);
}
.j-approval .jt,
.j-awaiting .jt {
  color: var(--person-ink);
}
.j-rejected .jt {
  color: var(--danger-ink);
}
.j-override .jt {
  color: var(--loop-ink);
}
.bars {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 5px 10px;
  align-items: center;
  font-size: 12px;
}
.bar-row {
  display: contents;
}
.bl {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}
.bt {
  height: 10px;
  background: var(--canvas);
  border: 1px solid var(--rule);
}
.bf {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--accent-2), var(--accent));
}
.bf.open {
  background: repeating-linear-gradient(
    45deg,
    var(--accent) 0 4px,
    var(--accent-2) 4px 8px
  );
}
.bv {
  font-family: var(--font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--text);
  text-align: right;
}
.bv small {
  color: var(--loop-ink);
  margin-left: 4px;
}
.waits li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 10px;
  padding: 5px 0;
  border-bottom: 1px solid var(--rule);
  font-size: 12.5px;
}
.waits b {
  font-family: var(--font-mono);
  font-size: 12px;
}
.waits span {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 11px;
}
.waits .wv {
  grid-column: 2;
  grid-row: 1 / 3;
  color: var(--person-ink);
  align-self: center;
}
.warn-line {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: calc(.12em * var(--label-tracking));
  color: var(--danger-ink);
  margin: 4px 0 8px;
}
.failures li {
  padding: 3px 0;
  font-size: 12.5px;
  overflow-wrap: anywhere;
}
.link {
  background: none;
  border: 0;
  padding: 0;
  color: var(--highlight-ink);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
.scenarios button.fail {
  border-left-color: var(--danger);
}
.scenarios .sv {
  display: inline-block;
  width: 1.2em;
}
.scenarios button.pass .sv {
  color: var(--success-ink);
}
.scenarios button.fail .sv {
  color: var(--danger-ink);
}

/* Simulate: the dock */
.dock {
  flex: none;
  border-top: 1px solid var(--rule-2);
  background: linear-gradient(180deg, var(--dock-1), var(--dock-2));
  padding: 8px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.transport {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.transport .grp {
  display: flex;
  gap: 4px;
}
.transport button,
.transport select {
  background: var(--button-fill);
  border: var(--control-border-width) solid var(--button-border);
  color: var(--button-text);
  height: 28px;
  min-width: 32px;
  font-family: var(--button-font);
  font-size: 12px;
  font-weight: var(--button-weight);
  text-transform: var(--button-case);
  border-radius: var(--control-radius);
  box-shadow: var(--button-shadow);
}
.transport select {
  padding: 0 6px;
  max-width: 220px;
}
.transport button:hover {
  border-color: var(--button-on-border);
  color: var(--button-on-text);
}
.transport button.wide {
  padding: 0 10px;
}
.transport button.play {
  min-width: 46px;
  border-color: var(--button-on-border);
  color: var(--button-on-text);
}
.transport button:disabled {
  color: var(--faint);
  border-color: var(--rule-2);
}
.frame-count,
.keys-hint {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
}
.keys-hint {
  color: var(--faint);
}
.timeline {
  --n: 1;
  display: grid;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  padding-bottom: 2px;
}
.ribbon,
.ticks {
  display: grid;
  grid-template-columns: repeat(var(--n), minmax(10px, 1fr));
  gap: 2px;
  min-width: calc(var(--n) * 12px);
}
.rseg {
  height: 18px;
  display: flex;
  align-items: center;
  border-top: 2px solid var(--mc);
  background: color-mix(in srgb, var(--text) 3%, transparent);
  overflow: hidden;
  padding: 0 4px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--muted);
  white-space: nowrap;
}
.rseg.cur {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--text);
}
.rseg span {
  overflow: hidden;
  text-overflow: ellipsis;
}
.tick {
  height: 22px;
  border: 0;
  padding: 0;
  background: var(--tick);
  cursor: pointer;
}
.tick.k-record {
  background: var(--tick-record);
}
.tick.k-approve,
.tick.k-decline,
.tick.k-override {
  background: var(--tick-override);
}
.tick.k-move {
  background: var(--tick-move);
}
.tick.k-wait {
  background: var(--tick-wait);
}
.tick.refused {
  background: var(--tick-refused);
}
.tick.walked {
  box-shadow: inset 0 -3px 0 var(--loop);
}
.tick.bad {
  outline: 2px solid var(--danger);
  outline-offset: -2px;
}
.tick:not(.past):not(.cur) {
  opacity: .45;
}
.tick.cur {
  outline: 2px solid var(--hi);
  outline-offset: 1px;
}
.tick:hover {
  filter: brightness(1.5);
}

@media (max-width: 980px) {
  body {
    overflow: auto;
  }
  .app {
    height: auto;
    min-height: 100%;
  }
  .main {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto;
  }
  .canvas-wrap {
    height: 70vh;
  }
  .panel {
    border-left: 0;
    border-top: 1px solid var(--rule-2);
  }
  .health span:last-child {
    display: none;
  }
}

@media (max-width: 520px) {
  .bar {
    gap: 10px;
    padding: 8px 12px;
  }
  .brand {
    font-size: 14px;
  }
  .file {
    flex-basis: 100%;
  }
  .file .path {
    display: none;
  }
  .legend {
    display: none;
  }
}

/* No motion when a person asks for none. */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

/* the Board: a column per stage, a card per work item */
.board-mode {
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--canvas);
}
.board-tools {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 1px solid var(--rule);
  flex-wrap: wrap;
  font-size: 12.5px;
  color: var(--muted);
}
.board-tools .sep {
  flex: 1;
}
.filter {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  min-height: 24px;
}
.filter input[type="checkbox"] {
  width: 16px;
  height: 16px;
  accent-color: var(--accent);
}
.filter.search input {
  background: var(--input-fill);
  border: var(--control-border-width) solid var(--input-border);
  color: var(--input-text);
  font: 12.5px var(--font-mono);
  padding: 4px 8px;
  min-height: 26px;
  width: 22ch;
  border-radius: var(--control-radius);
}
.filter.search input::placeholder {
  color: var(--faint);
}
/* The count, with the Board's edge cues either side of it, above the
   columns: a cue for columns to the left comes first and pushes the count
   right; one for columns to the right sits at the far end. */
.board-head {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 26px;
  margin: 6px 12px 0;
}
.board-count {
  margin: 0;
  font: 11px var(--font-mono);
  color: var(--muted);
}
.board-head .edge-cue {
  position: static;
  box-shadow: none;
}
.board-head .cue-after {
  margin-left: auto;
}
.board {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  gap: 10px;
  padding: 10px 12px 12px;
  overflow: auto;
  align-items: flex-start;
}
.col {
  flex: 0 0 260px;
  /* Its width is the basis, whatever a card's text would like. */
  min-width: 0;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--rule);
  background: var(--panel);
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.col.terminal {
  flex-basis: 200px;
  background: var(--canvas);
}
.col.unknown {
  border-style: dashed;
}
.col-head {
  margin: 0;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--rule);
  font: 700 11px var(--font-display);
  letter-spacing: calc(.14em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--text);
  font-family: var(--heading-font);
}
.col-name {
  overflow-wrap: anywhere;
}
.col-count {
  font-family: var(--font-mono);
  color: var(--muted);
}
.col-note {
  margin: 6px 10px 0;
  font-size: 11.5px;
  color: var(--muted);
}
.col-cards {
  list-style: none;
  margin: 0;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  min-height: 0;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  border: 1px solid var(--rule-2);
  border-left-width: 3px;
  background: var(--panel-2);
  color: var(--text);
  text-decoration: none;
  border-radius: var(--radius);
  box-shadow: var(--panel-shadow);
}
.card:hover,
.card:focus-visible {
  border-color: var(--highlight);
  box-shadow: 0 0 calc(8px * var(--glow))
    color-mix(in srgb, var(--highlight) 45%, transparent);
}
/* The edge shows the most pressing state: a person waited on, then a
   park, then a stale pin. Each is also written on the card. */
.card.stale {
  border-left-color: var(--loop);
}
.card.parked {
  border-left-color: var(--warning);
}
.card.waiting {
  border-left-color: var(--person);
}
.card-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font: 11px var(--font-mono);
  color: var(--muted);
}
/* No string in a card can widen its column: every text element may shrink
   and break anywhere. Keys are slugs with no spaces, often 50 to 64
   characters. */
.card > *,
.card-head > * {
  min-width: 0;
  overflow-wrap: anywhere;
}
/* The key is one line, cut off; its full text stays in the card, so a
   screen reader reads it, and it shows in full on hover and focus. */
.card-key {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card:hover .card-key,
.card:focus-visible .card-key {
  white-space: normal;
}
.card-ref {
  flex: none;
  max-width: 50%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--highlight-ink);
}
.card-title {
  font-size: 13.5px;
  overflow-wrap: anywhere;
}
.card-title.untitled {
  font-family: var(--font-mono);
  font-size: 12.5px;
}
.card-meta {
  font: 11px var(--font-mono);
  color: var(--muted);
}
.badge {
  font: 700 10.5px var(--font-mono);
  letter-spacing: .02em;
  padding: 2px 6px;
  border: 1px solid;
  overflow-wrap: anywhere;
  /* Board badges wrap in narrow columns; a pill radius would cut into the
     wrapped text, so badges round at most 6px. */
  border-radius: min(var(--chip-radius), 6px);
}
.b-wait {
  color: var(--person-ink);
  background: color-mix(in srgb, var(--person) 8%, transparent);
}
.b-park {
  color: var(--warning-ink);
  background: color-mix(in srgb, var(--warning) 8%, transparent);
}
.b-stale {
  color: var(--loop-ink);
  background: color-mix(in srgb, var(--loop) 8%, transparent);
}
.card-problem {
  font-size: 11.5px;
  color: var(--danger-text);
}
.card-pending {
  font-size: 11.5px;
  color: var(--muted);
}
.more {
  margin: 0 8px 8px;
  background: transparent;
  border: 1px solid var(--control);
  color: var(--muted);
  padding: 4px 8px;
  min-height: 26px;
}
.more:hover {
  color: var(--text);
}
.board-mode .problem ul {
  margin: 4px 0 0;
  padding-left: 18px;
}
/* The ticket columns before the first stage: tickets no work item has
   taken yet, so no stage edge; the dashed edge says they are not work. */
.col.tickets {
  background: var(--canvas);
}
.card.ticket-card {
  border-left-style: dashed;
  border-left-color: var(--highlight);
}
.card-rel {
  font: 11px var(--font-mono);
  color: var(--highlight-ink);
}
.b-claim {
  color: var(--highlight-ink);
  background: color-mix(in srgb, var(--highlight) 8%, transparent);
}

/* A column that shows no cards is a rail (swamp-club #3380): a strip with
   its count and its name written down it, which opens on a press. */
.col.rail,
.col.rail.terminal {
  flex: 0 0 36px;
  align-self: stretch;
  max-height: none;
}
.rail-head {
  margin: 0;
  flex: 1;
  display: flex;
}
.rail-open {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  background: transparent;
  border: 0;
  color: var(--muted);
  font: 700 11px var(--font-display);
  letter-spacing: calc(.14em * var(--heading-tracking));
  text-transform: var(--heading-case);
  cursor: pointer;
}
.rail-open:hover {
  color: var(--highlight-ink);
}
.rail-name {
  writing-mode: vertical-rl;
  white-space: nowrap;
}
.rail-close {
  flex: none;
  margin-left: auto;
  background: transparent;
  border: var(--control-border-width) solid var(--button-border);
  color: var(--muted);
  min-width: 22px;
  min-height: 22px;
  padding: 0;
  font-size: 11px;
  border-radius: var(--control-radius);
}
.rail-close:hover {
  color: var(--button-hover-text);
  border-color: var(--button-hover-border);
}

/* Edge cues: what a pane has scrolled out of view, at that edge. */
.edge-cue {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  min-height: 26px;
  background: var(--panel);
  border: 1px solid var(--highlight);
  color: var(--highlight-ink);
  font: 700 11px var(--font-mono);
  white-space: nowrap;
  box-shadow: 0 0 0 4px var(--canvas);
}
.edge-cue:hover {
  background: color-mix(in srgb, var(--highlight) 12%, transparent);
}
.cue-x.cue-before {
  left: 4px;
  top: 14px;
}
.cue-x.cue-after {
  right: 4px;
  top: 14px;
}
.cue-y.cue-before {
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
}
.cue-y.cue-after {
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
}

/* Narrower screens: narrower columns and denser cards, text the same size,
   so a ten-stage factory fits a laptop at 100% zoom (swamp-club #3380). */
@media (max-width: 1600px) {
  .board {
    gap: 8px;
    padding: 8px 10px 10px;
  }
  .col {
    flex-basis: 208px;
  }
  .col.terminal {
    flex-basis: 168px;
  }
  .col-cards {
    padding: 6px;
    gap: 6px;
  }
  .card {
    padding: 6px 8px;
    gap: 3px;
  }
}

/* The ticket page: the ticket and the command that claims it. */
.ticket-mode {
  min-height: 0;
  overflow: auto;
  background: var(--canvas);
}
.ticket-mode .insp {
  max-width: 860px;
  padding: 12px 14px 24px;
}
.claim {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.claim .wide {
  margin-top: 0;
}
.claim-command {
  flex: 1 1 32ch;
  min-width: 0;
  padding: 6px 8px;
  border: 1px solid var(--rule-2);
  background: var(--panel);
  font: 12px var(--font-mono);
  overflow-wrap: anywhere;
}

/* The work-item page: the graph of the definition the item pinned, with
   the exits it took drawn solid and the rest faint; the current stage glows
   as in Simulate, stages it never entered are dimmed. */
.canvas.on-item .edge:not(.taken):not(.sel) {
  stroke-opacity: .3;
}
.canvas.on-item .edge.taken {
  stroke-dasharray: none;
}
.item-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 14px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--rule);
}
.item-head h1 {
  min-width: 0;
  overflow-wrap: anywhere;
  margin: 0;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
}
.item-head .key {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--muted);
}
.item-head .chips {
  margin: 0;
}
.item-notice {
  margin: 0;
  padding: 8px 14px;
  border-bottom: 1px solid var(--rule);
  border-left: 3px solid var(--person);
  color: var(--person-ink);
  font-size: 13px;
}
.item-go {
  display: flex;
  gap: 6px;
  align-items: center;
}
.item-go input {
  width: 15em;
  background: var(--input-fill);
  color: var(--input-text);
  border: var(--control-border-width) solid var(--input-border);
  padding: 4px 8px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  border-radius: var(--control-radius);
}
.item-go input:focus-visible {
  outline: 2px solid var(--highlight);
  outline-offset: 1px;
}
.waits {
  list-style: none;
  margin: 0 0 12px;
  padding: 0;
}
.waits li {
  margin: 0 0 8px;
  padding: 7px 10px;
  border: 1px solid var(--rule-2);
  border-left: 3px solid var(--muted);
}
.waits li.w-person {
  border-left-color: var(--person);
}
.waits li.w-parked {
  border-left-color: var(--danger);
}
.waits li.w-dispatch {
  border-left-color: var(--highlight);
}
.waits li.w-done {
  border-left-color: var(--success);
}
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
}
.timeline:focus-visible {
  outline: 2px solid var(--highlight);
  outline-offset: 2px;
}
.timeline li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 10px;
  padding: 6px 8px;
  border-left: 2px solid var(--rule-2);
  cursor: pointer;
}
.timeline li.earlier {
  opacity: .7;
}
.timeline li.picked {
  border-left-color: var(--highlight);
  background: var(--panel-2);
}
.timeline li.active {
  outline: 2px solid var(--highlight);
  outline-offset: -2px;
}
.timeline time {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
}
.timeline .tt {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--faint);
}
.timeline .tx {
  grid-column: 1 / -1;
  font-size: 13px;
}
.timeline .tx small {
  color: var(--muted);
}
.crumbs {
  flex-basis: 100%;
}
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
}
.crumbs li {
  min-width: 0;
  overflow-wrap: anywhere;
}
.crumbs li + li::before {
  content: "›" / "";
  margin: 0 6px;
  color: var(--faint);
}
.crumbs a,
.ticket a {
  color: var(--highlight-ink);
}
/* The ticket's fields are words and times, not the Metrics tab's numbers. */
.ticket .stats dd {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: 13px;
}
.ticket h3 .key {
  font-family: var(--font-mono);
  color: var(--muted);
}
.ticket h4 {
  margin: 14px 0 6px;
  font-family: var(--heading-font);
  font-size: 11px;
  letter-spacing: calc(.12em * var(--heading-tracking));
  text-transform: var(--heading-case);
  color: var(--muted);
}
.ticket .wide {
  margin-top: 12px;
}
/* A tracker's markdown, drawn as elements (markdown.tsx). */
.md {
  overflow-wrap: anywhere;
  font-size: 13px;
}
.md > :first-child {
  margin-top: 0;
}
.md p,
.md ul,
.md ol,
.md blockquote,
.md pre {
  margin: 0 0 8px;
}
.md ul,
.md ol {
  padding-left: 20px;
}
.md h5,
.md h6 {
  margin: 10px 0 4px;
  font-size: 13px;
}
.md blockquote {
  padding-left: 10px;
  border-left: 2px solid var(--rule-2);
  color: var(--muted);
}
.md pre {
  overflow-x: auto;
  padding: 6px 8px;
  background: var(--panel-2);
  border: 1px solid var(--rule);
}
.md hr {
  border: 0;
  border-top: 1px solid var(--rule-2);
}
/* A ticket's comments and lifecycle entries: each says what it is in its
   label; the border only repeats it. */
.activity {
  list-style: none;
  margin: 0;
  padding: 0;
}
.act {
  margin: 0 0 8px;
  padding: 6px 10px;
  border: 1px solid var(--rule);
  border-left: 3px solid var(--muted);
}
.act-stagecraft {
  border-left-color: var(--accent);
}
.act-entry {
  border-left-color: var(--person);
  background: var(--panel-2);
}
.act-head {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  margin: 0 0 4px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--muted);
}
.act-label {
  color: var(--text);
}
.act > p:last-child {
  margin: 0;
  font-size: 13px;
}
.relations {
  list-style: none;
  padding: 0;
  margin: 0 0 10px;
}
.relations li {
  overflow-wrap: anywhere;
  margin: 0 0 4px;
  font-size: 13px;
}
.notes {
  margin: 0 0 10px;
  padding-left: 18px;
  font-size: 13px;
  color: var(--muted);
}
.copy-yaml {
  max-height: 22em;
  overflow: auto;
  margin: 0 0 10px;
  padding: 8px 10px;
  background: var(--canvas);
  border: 1px solid var(--rule-2);
  font-family: var(--font-mono);
  font-size: 12px;
  white-space: pre;
}

/* HUD halos on pressed toggles: the choice in effect glows faintly. */
.tools button[aria-pressed="true"],
.seg button[aria-pressed="true"],
.theme-pick button[aria-pressed="true"] {
  box-shadow: inset 0 0 calc(6px * var(--glow))
    color-mix(in srgb, var(--accent) 40%, transparent);
}

/* The copy box: a Copy the clipboard refused (a swamp app's frame may not
   write it), shown selected for the person to copy with the keyboard. */
.copy-box {
  position: fixed;
  left: 50%;
  top: 18vh;
  transform: translateX(-50%);
  z-index: 60;
  width: min(560px, 92vw);
  padding: 14px 16px;
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--rule-2);
  border-radius: var(--radius);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--ground) 70%, transparent);
}
.copy-box h2 {
  margin: 0 0 6px;
  font-family: var(--heading-font);
  font-size: 14px;
}
.copy-box p {
  margin: 0 0 8px;
  color: var(--text-2);
}
.copy-box textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  resize: vertical;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--text);
  background: var(--canvas);
  border: 1px solid var(--rule-2);
  border-radius: var(--radius);
  padding: 6px 8px;
}
.copy-box-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
`;function cz(e){return new URL(".",e).pathname.replace(/\/$/,"")}function lz(e,t){return e===t?"/":e.startsWith(`${t}/`)?e.slice(t.length):e}const uz=3e3;async function dz(){const e=cz(document.baseURI),t=a=>{lz(location.pathname,e)!==a&&(history.pushState(null,"",e+a),dispatchEvent(new PopStateEvent("popstate")))},{client:n,session:r,transport:i}=await p0({onTheme:a=>DM(a.mode),onConnection:yb,onPath:t});r.path!==""&&r.path!=="/"&&history.replaceState(null,"",e+r.path),GM(a=>i.post({kind:"navigate",path:a}));const s=new sz((a,c)=>n.request(a,c),{builtinCss:az,visible:()=>document.visibilityState==="visible"}),o=new AbortController;m0({filter:{},signal:o.signal,pollMs:uz,subscribe:(a,c)=>n.dataSubscribeStream(a,{signal:c}),onChanges:()=>void s.tick(),onStale:()=>void s.tick(),onMode:()=>{},wait:a=>new Promise(c=>setTimeout(c,a))}).catch(()=>{}),document.addEventListener("visibilitychange",()=>void s.shown()),await s.start(),await ER({source:s,basePath:e,hostTheme:r.theme.mode})}dz();
