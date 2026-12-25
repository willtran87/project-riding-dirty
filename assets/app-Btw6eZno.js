const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./script-DXRcqItE.js","./math-DLDrDHla.js","./save-CzZzfh97.js","./events-B-TtjSC4.js","./course-CzHgSjgo.js","./ending-yTv9v2yW.js","./player-DS0quDeo.js"])))=>i.map(i=>d[i]);
import{a as it,d as z,f as oo,i as Sl,l as i,n as a,o,p as s,r as c,s as l,t as u,u as d}from"./math-DLDrDHla.js";import{WorldLoader as f,a as p,i as m,n as h,r as g}from"./loader-Q2mAd1Y5.js";import{_,a as v,c as y,d as b,f as x,g as S,h as C,i as w,l as T,m as E,n as D,o as O,p as k,r as A,s as j,t as ee,u as M,v as te,y as ne}from"./events-B-TtjSC4.js";import{n as re,t as ie}from"./index-BixbIPFJ.js";import{ASSIST as ae,C as oe,S as se,_ as ce,a as le,b as ue,c as de,d as fe,defaultProfile as pe,g as me,h as he,i as ge,l as _e,loadGhost as ve,m as ye,n as be,o as xe,p as Se,packSave as Ce,playerLivery as we,r as Te,readSave as N,restoreSave as Ee,s as et,saveGhost as tt,saveProfile as P,u as F,v as I,wipe as L,x as nt,y as rt}from"./save-CzZzfh97.js";import{i as e,n as at,t as ot}from"./course-CzHgSjgo.js";import{TOUR_ROUNDS as st,buy as ct,lockReason as lt,medalCount as ut,nextEvent as dt,recordFor as ft,scoreTour as pt,settle as mt,startTour as ht}from"./career-tpGP604T.js";var gt=`attached`,_t=`detached`,vt=1e3,yt=1001,bt=1002,R=1003,xt=1004,St=1005,Ct=1006,wt=1007,Tt=1008,Et=1009,en=1010,tn=1011,nn=1012,rn=1013,an=1014,on=1015,sn=1016,cn=1017,ln=1018,un=1020,dn=35902,fn=35899,pn=1021,mn=1022,hn=1023,gn=1026,_n=1027,vn=1028,yn=1029,bn=1030,xn=1031,Sn=1033,Cn=33776,wn=33777,Tn=33778,En=33779,er=35840,tr=35841,nr=35842,rr=35843,ir=36196,ar=37492,or=37496,sr=37488,cr=37489,lr=37490,ur=37491,dr=37808,fr=37809,pr=37810,mr=37811,hr=37812,gr=37813,_r=37814,vr=37815,yr=37816,br=37817,xr=37818,Sr=37819,Cr=37820,wr=37821,Tr=36492,Er=36494,ei=36495,ti=36283,ni=36284,ri=36285,ii=36286,ai=2300,oi=2301,si=2302,ci=2303,li=2400,ui=2401,di=2402,fi=3200,pi=`srgb`,mi=`srgb-linear`,hi=`linear`,gi=`srgb`,_i=7680,vi=35044,yi=35048,t=`300 es`,bi=2e3;function xi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Si={};function Ci(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ti(...e){let t=e.join(` `);t in Si||(Si[t]=!0,B(...e))}var Ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ea=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ta=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),na=1234567,ra=Math.PI/180,ia=180/Math.PI;function aa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ta[e&255]+ta[e>>8&255]+ta[e>>16&255]+ta[e>>24&255]+`-`+ta[t&255]+ta[t>>8&255]+`-`+ta[t>>16&15|64]+ta[t>>24&255]+`-`+ta[n&63|128]+ta[n>>8&255]+`-`+ta[n>>16&255]+ta[n>>24&255]+ta[r&255]+ta[r>>8&255]+ta[r>>16&255]+ta[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function oa(e,t){return(e%t+t)%t}function sa(e,t,n){return(1-n)*e+n*t}function ca(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function la(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ua(e,t){if(t.constructor===Float32Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function da(e,t){if(t.constructor===Float32Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fa={DEG2RAD:ra,RAD2DEG:ia,generateUUID:aa,clamp:H,euclideanModulo:oa,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sa,damp:function(e,t,n,r){return sa(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(oa(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(na=e);let t=na+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ra},radToDeg:function(e){return e*ia},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:ca,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:da,denormalize:ua},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ha.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ha.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new W,ha=new pa,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ti(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ga.makeScale(e,t)),this}rotate(e){return Ti(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return Ti(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new G,_a=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),va=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ya(e.r),e.g=ya(e.g),e.b=ya(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ba(e.r),e.g=ba(e.g),e.b=ba(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mi]:{primaries:t,whitePoint:r,transfer:hi,toXYZ:_a,fromXYZ:va,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:r,transfer:gi,toXYZ:_a,fromXYZ:va,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),e}();function ya(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ba(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xa,Sa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=xi(`canvas`)),xa.width=e.width,xa.height=e.height;let t=xa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ya(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ya(t[e]/255)*255):t[e]=ya(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ca=0,wa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ta(r[t].image)):e.push(Ta(r[t]))}else e=Ta(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ta(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ea=0,eo=new W,to=class e extends ea{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yt,i=yt,a=Ct,o=Tt,s=hn,c=Et,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=aa(),this.name=``,this.source=new wa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vt:e.x-=Math.floor(e.x);break;case yt:e.x=e.x<0?0:1;break;case bt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vt:e.y-=Math.floor(e.y);break;case yt:e.y=e.y<0?0:1;break;case bt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};to.DEFAULT_IMAGE=null,to.DEFAULT_MAPPING=300,to.DEFAULT_ANISOTROPY=1;var no=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ea{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new no(0,0,e,t),this.scissorTest=!1,this.viewport=new no(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new to({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},io=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=R,this.minFilter=R,this.wrapR=yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},n=class extends to{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=R,this.minFilter=R,this.wrapR=yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/so.setFromMatrixColumn(e,0).length(),i=1/so.setFromMatrixColumn(e,1).length(),a=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lo,e,uo)}lookAt(e,t,n){let r=this.elements;return mo.subVectors(e,t),mo.lengthSq()===0&&(mo.z=1),mo.normalize(),fo.crossVectors(n,mo),fo.lengthSq()===0&&(Math.abs(n.z)===1?mo.x+=1e-4:mo.z+=1e-4,mo.normalize(),fo.crossVectors(n,mo)),fo.normalize(),po.crossVectors(mo,fo),r[0]=fo.x,r[4]=po.x,r[8]=mo.x,r[1]=fo.y,r[5]=po.y,r[9]=mo.y,r[2]=fo.z,r[6]=po.z,r[10]=mo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=so.set(r[0],r[1],r[2]).length(),o=so.set(r[4],r[5],r[6]).length(),s=so.set(r[8],r[9],r[10]).length();i<0&&(a=-a),co.copy(this);let c=1/a,l=1/o,u=1/s;return co.elements[0]*=c,co.elements[1]*=c,co.elements[2]*=c,co.elements[4]*=l,co.elements[5]*=l,co.elements[6]*=l,co.elements[8]*=u,co.elements[9]*=u,co.elements[10]*=u,t.setFromRotationMatrix(co),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},so=new W,co=new q,lo=new W(0,0,0),uo=new W(1,1,1),fo=new W,po=new W,mo=new W,ho=new q,go=new pa,_o=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ho.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ho,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return go.setFromEuler(this),this.setFromQuaternion(go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER=`XYZ`;var vo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yo=0,bo=new W,xo=new pa,So=new q,Co=new W,wo=new W,To=new W,Eo=new pa,es=new W(1,0,0),ts=new W(0,1,0),ns=new W(0,0,1),rs={type:`added`},is={type:`removed`},as={type:`childadded`,child:null},os={type:`childremoved`,child:null},ss=class e extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=aa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new _o,r=new pa,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(es,e)}rotateY(e){return this.rotateOnAxis(ts,e)}rotateZ(e){return this.rotateOnAxis(ns,e)}translateOnAxis(e,t){return bo.copy(e).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(es,e)}translateY(e){return this.translateOnAxis(ts,e)}translateZ(e){return this.translateOnAxis(ns,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(So.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?So.lookAt(wo,Co,this.up):So.lookAt(Co,wo,this.up),this.quaternion.setFromRotationMatrix(So),r&&(So.extractRotation(r.matrixWorld),xo.setFromRotationMatrix(So),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rs),as.child=e,this.dispatchEvent(as),as.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(is),os.child=e,this.dispatchEvent(os),os.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),So.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),So.multiply(e.parent.matrixWorld)),e.applyMatrix4(So),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rs),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,To),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Eo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ss.DEFAULT_UP=new W(0,1,0),ss.DEFAULT_MATRIX_AUTO_UPDATE=!0,ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cs=class extends ss{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ls={type:`move`},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ls)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ds={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fs={h:0,s:0,l:0},ps={h:0,s:0,l:0};function ms(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=oa(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ms(i,r,e+1/3),this.g=ms(i,r,e),this.b=ms(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=pi){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){let n=ds[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return K.workingToColorSpace(hs.copy(this),e),Math.round(H(hs.r*255,0,255))*65536+Math.round(H(hs.g*255,0,255))*256+Math.round(H(hs.b*255,0,255))}getHexString(e=pi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(hs.copy(this),t);let n=hs.r,r=hs.g,i=hs.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(hs.copy(this),t),e.r=hs.r,e.g=hs.g,e.b=hs.b,e}getStyle(e=pi){K.workingToColorSpace(hs.copy(this),e);let t=hs.r,n=hs.g,r=hs.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(ps);let n=sa(fs.h,ps.h,t),r=sa(fs.s,ps.s,t),i=sa(fs.l,ps.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hs=new J;J.NAMES=ds;var gs=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},_s=class extends ss{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _o,this.environmentIntensity=1,this.environmentRotation=new _o,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vs=new W,ys=new W,bs=new W,xs=new W,Ss=new W,Cs=new W,ws=new W,Ts=new W,Es=new W,ec=new W,tc=new no,nc=new no,rc=new no,ic=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vs.subVectors(e,t),r.cross(vs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vs.subVectors(r,t),ys.subVectors(n,t),bs.subVectors(e,t);let a=vs.dot(vs),o=vs.dot(ys),s=vs.dot(bs),c=ys.dot(ys),l=ys.dot(bs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xs)!==null&&xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xs.x),s.addScaledVector(a,xs.y),s.addScaledVector(o,xs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tc.setScalar(0),nc.setScalar(0),rc.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tc,i.x),a.addScaledVector(nc,i.y),a.addScaledVector(rc,i.z),a}static isFrontFacing(e,t,n,r){return vs.subVectors(n,t),ys.subVectors(e,t),vs.cross(ys).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vs.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),vs.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ss.subVectors(r,n),Cs.subVectors(i,n),Ts.subVectors(e,n);let s=Ss.dot(Ts),c=Cs.dot(Ts);if(s<=0&&c<=0)return t.copy(n);Es.subVectors(e,r);let l=Ss.dot(Es),u=Cs.dot(Es);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ss,a);ec.subVectors(e,i);let f=Ss.dot(ec),p=Cs.dot(ec);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Cs,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ws.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ws,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ss,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ac=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sc):sc.fromBufferAttribute(r,t),sc.applyMatrix4(e.matrixWorld),this.expandByPoint(sc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sc),sc.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hc),gc.subVectors(this.max,hc),lc.subVectors(e.a,hc),uc.subVectors(e.b,hc),dc.subVectors(e.c,hc),fc.subVectors(uc,lc),pc.subVectors(dc,uc),mc.subVectors(lc,dc);let t=[0,-fc.z,fc.y,0,-pc.z,pc.y,0,-mc.z,mc.y,fc.z,0,-fc.x,pc.z,0,-pc.x,mc.z,0,-mc.x,-fc.y,fc.x,0,-pc.y,pc.x,0,-mc.y,mc.x,0];return!yc(t,lc,uc,dc,gc)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,lc,uc,dc,gc))?!1:(_c.crossVectors(fc,pc),t=[_c.x,_c.y,_c.z],yc(t,lc,uc,dc,gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oc=[new W,new W,new W,new W,new W,new W,new W,new W],sc=new W,cc=new ac,lc=new W,uc=new W,dc=new W,fc=new W,pc=new W,mc=new W,hc=new W,gc=new W,_c=new W,vc=new W;function yc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vc.fromArray(e,a);let o=i.x*Math.abs(vc.x)+i.y*Math.abs(vc.y)+i.z*Math.abs(vc.z),s=t.dot(vc),c=n.dot(vc),l=r.dot(vc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bc=new W,xc=new U,Sc=0,Cc=class extends ea{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vi,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e===void 0?void 0:la(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix4(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyNormalMatrix(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.transformDirection(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ua(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.array):Math.round(e*t)}},wc=class extends Cc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tc=class extends Cc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ec=class extends Cc{constructor(e,t,n){super(new Float32Array(e),t,n)}},el=new ac,tl=new W,nl=new W,rl=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?el.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tl.subVectors(e,this.center);let t=tl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tl.copy(e.center).add(nl)),this.expandByPoint(tl.copy(e.center).sub(nl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},il=0,al=new q,ol=new ss,sl=new W,cl=new ac,ll=new ac,ul=new W,dl=class e extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=aa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Tc:wc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return al.makeRotationFromQuaternion(e),this.applyMatrix4(al),this}rotateX(e){return al.makeRotationX(e),this.applyMatrix4(al),this}rotateY(e){return al.makeRotationY(e),this.applyMatrix4(al),this}rotateZ(e){return al.makeRotationZ(e),this.applyMatrix4(al),this}translate(e,t,n){return al.makeTranslation(e,t,n),this.applyMatrix4(al),this}scale(e,t,n){return al.makeScale(e,t,n),this.applyMatrix4(al),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sl).negate(),this.translate(sl.x,sl.y,sl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ec(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ac);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cl.setFromBufferAttribute(n),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,cl.min),this.boundingBox.expandByPoint(ul),ul.addVectors(this.boundingBox.max,cl.max),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(cl.min),this.boundingBox.expandByPoint(cl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(cl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ll.setFromBufferAttribute(n),this.morphTargetsRelative?(ul.addVectors(cl.min,ll.min),cl.expandByPoint(ul),ul.addVectors(cl.max,ll.max),cl.expandByPoint(ul)):(cl.expandByPoint(ll.min),cl.expandByPoint(ll.max))}cl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ul.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ul));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ul.fromBufferAttribute(a,t),o&&(sl.fromBufferAttribute(e,t),ul.add(sl)),r=Math.max(r,n.distanceToSquared(ul))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ul.fromBufferAttribute(e,t),ul.normalize(),e.setXYZ(t,ul.x,ul.y,ul.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cc(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fl=new W,pl=new W,ml=new G,hl=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fl.subVectors(n,t).cross(pl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ml.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gl=0,_l=class extends ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=aa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vl=new W,yl=new W,bl=new W,xl=new W,r=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vl.copy(this.origin).addScaledVector(this.direction,t),vl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yl.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(yl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bl),o=xl.dot(this.direction),s=-xl.dot(bl),c=xl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yl).addScaledVector(bl,d),f}intersectSphere(e,t){if(e.radius<0)return null;vl.subVectors(e.center,this.origin);let n=vl.dot(this.direction),r=vl.dot(vl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends _l{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _o,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wl=new q,Tl=new r,El=new rl,eu=new W,tu=new W,nu=new W,ru=new W,iu=new W,au=new W,ou=new W,su=new W,cu=class extends ss{constructor(e=new dl,t=new Cl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){au.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(iu.fromBufferAttribute(s,e),a?au.addScaledVector(iu,r):au.addScaledVector(iu.sub(t),r))}t.add(au)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(i),Tl.copy(e.ray).recast(e.near),El.containsPoint(Tl.origin)===!1&&(Tl.intersectSphere(El,eu)===null||Tl.origin.distanceToSquared(eu)>(e.far-e.near)**2)||(wl.copy(i).invert(),Tl.copy(e.ray).applyMatrix4(wl),(n.boundingBox===null||Tl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Tl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=lu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=lu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=lu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=lu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lu(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,tu),e.getVertexPosition(c,nu),e.getVertexPosition(l,ru);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;su.copy(s),su.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(su);return c<n.near||c>n.far?null:{distance:c,point:su.clone(),object:e}}(e,t,n,r,tu,nu,ru,ou);if(u){let e=new W;ic.getBarycoord(ou,tu,nu,ru,e),i&&(u.uv=ic.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ic.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ic.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ic.getNormal(tu,nu,ru,t.normal),u.face=t,u.barycoord=e}return u}var uu=new no,du=new no,fu=new no,pu=new no,mu=new q,hu=new W,gu=new rl,_u=new q,vu=new r,yu=class extends cu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=gt,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ac),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hu),this.boundingBox.expandByPoint(hu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rl),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,hu),this.boundingSphere.expandByPoint(hu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(r),e.ray.intersectsSphere(gu)!==!1&&(_u.copy(r).invert(),vu.copy(e.ray).applyMatrix4(_u),this.boundingBox===null||vu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,vu))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new no,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;du.fromBufferAttribute(r.attributes.skinIndex,e),fu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(uu.copy(t),t.set(0,0,0,0)):(uu.set(t.x,t.y,t.z,1),t.set(0,0,0)),uu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=fu.getComponent(e);if(r!==0){let i=du.getComponent(e);mu.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(pu.copy(uu).applyMatrix4(mu),r)}}return t.isVector4&&(t.w=uu.w),t.applyMatrix4(this.bindMatrixInverse)}},bu=class extends ss{constructor(){super(),this.isBone=!0,this.type=`Bone`}},xu=class extends to{constructor(e=null,t=1,n=1,r,i,a,o,s,c=R,l=R,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new q,Cu=new q,wu=class e{constructor(e=[],t=[]){this.uuid=aa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Cu;Su.multiplyMatrices(i,t[r]),Su.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new xu(t,e,e,hn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new bu),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Tu=class extends Cc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eu=new q,ed=new q,td=[],nd=new ac,rd=new q,id=new cu,ad=new rl,od=class extends cu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,rd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ac),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eu),nd.copy(e.boundingBox).applyMatrix4(Eu),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Eu),ad.copy(e.boundingSphere).applyMatrix4(Eu),this.boundingSphere.union(ad)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(id.geometry=this.geometry,id.material=this.material,id.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(n),e.ray.intersectsSphere(ad)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Eu),ed.multiplyMatrices(n,Eu),id.matrixWorld=ed,id.raycast(e,td);for(let e=0,n=td.length;e<n;e++){let n=td[e];n.instanceId=i,n.object=this,t.push(n)}td.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(r*this.count),r,this.count,vn,on));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sd=new rl,cd=new U(.5,.5),ld=new W,ud=class{constructor(e=new hl,t=new hl,n=new hl,r=new hl,i=new hl,a=new hl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sd)}intersectsSprite(e){return sd.center.set(0,0,0),sd.radius=.7071067811865476+cd.distanceTo(e.center),sd.applyMatrix4(e.matrixWorld),this.intersectsSphere(sd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ld.x=r.normal.x>0?e.max.x:e.min.x,ld.y=r.normal.y>0?e.max.y:e.min.y,ld.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ld)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new q,fd=class e{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ud),n[e].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ud),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},pd=class extends _l{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},md=new q,hd=new r,gd=new rl,_d=new W,vd=class extends ss{constructor(e=new dl,t=new pd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gd.copy(n.boundingSphere),gd.applyMatrix4(r),gd.radius+=i,e.ray.intersectsSphere(gd)===!1)return;md.copy(r).invert(),hd.copy(e.ray).applyMatrix4(md);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);_d.fromBufferAttribute(l,n),yd(_d,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)_d.fromBufferAttribute(l,a),yd(_d,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function yd(e,t,n,r,i,a,o){let s=hd.distanceSqToPoint(e);if(s<n){let n=new W;hd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bd=class extends to{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xd=class extends to{constructor(e,t,n=an,r,i,a,o=R,s=R,c,l=gn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sd=class extends xd{constructor(e,t=an,n=301,r,i,a=R,o=R,s,c=gn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cd=class extends to{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wd=class e extends dl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ec(c,3)),this.setAttribute(`normal`,new Ec(l,3)),this.setAttribute(`uv`,new Ec(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Td=class e extends dl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ec(u,3)),this.setAttribute(`normal`,new Ec(d,3)),this.setAttribute(`uv`,new Ec(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ed=class e extends dl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ec(p,3)),this.setAttribute(`normal`,new Ec(m,3)),this.setAttribute(`uv`,new Ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ef=class e extends dl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ec(p,3)),this.setAttribute(`normal`,new Ec(m,3)),this.setAttribute(`uv`,new Ec(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function tf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rf(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nf(e){let t={};for(let n=0;n<e.length;n++){let r=tf(e[n]);for(let e in r)t[e]=r[e]}return t}function rf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function af(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var of={clone:tf,merge:nf},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lf=class extends _l{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new no().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uf=class extends lf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},df=class extends _l{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _o,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ff=class extends _l{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends _l{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_f=class extends gf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:li,endingEnd:li}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ui:i=e,o=2*t-n;break;case di:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ui:a=e,s=2*n-t;break;case di:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bf=class extends gf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cf(n,t,g,y,r);i[p]=xf(x,o,_,b,m)}return i}};function xf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mf(t,this.TimeBufferType),this.values=mf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mf(e.times,Array),values:mf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hf(e.settings)&&(n.settings={inTangents:mf(e.settings.inTangents,Array),outTangents:mf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ai:t=this.InterpolantFactoryMethodDiscrete;break;case oi:t=this.InterpolantFactoryMethodLinear;break;case si:t=this.InterpolantFactoryMethodSmooth;break;case ci:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ai;case this.InterpolantFactoryMethodLinear:return oi;case this.InterpolantFactoryMethodSmooth:return si;case this.InterpolantFactoryMethodBezier:return ci}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hf(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hf(this.settings)&&(Ef(this.settings.inTangents,e),Ef(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===si,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wf.prototype.ValueTypeName=``,wf.prototype.TimeBufferType=Float32Array,wf.prototype.ValueBufferType=Float32Array,wf.prototype.DefaultInterpolation=oi;var ep=class extends wf{constructor(e,t,n){super(e,t,n)}};ep.prototype.ValueTypeName=`bool`,ep.prototype.ValueBufferType=Array,ep.prototype.DefaultInterpolation=ai,ep.prototype.InterpolantFactoryMethodLinear=void 0,ep.prototype.InterpolantFactoryMethodSmooth=void 0;var tp=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};tp.prototype.ValueTypeName=`color`;var np=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};np.prototype.ValueTypeName=`number`;var rp=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pa.slerpFlat(i,0,a,c-o,a,c,s);return i}},ip=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rp(this.times,this.values,this.getValueSize(),e)}};ip.prototype.ValueTypeName=`quaternion`,ip.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends wf{constructor(e,t,n){super(e,t,n)}};ap.prototype.ValueTypeName=`string`,ap.prototype.ValueBufferType=Array,ap.prototype.DefaultInterpolation=ai,ap.prototype.InterpolantFactoryMethodLinear=void 0,ap.prototype.InterpolantFactoryMethodSmooth=void 0;var op=class extends wf{constructor(e,t,n,r){super(e,t,n,r)}};op.prototype.ValueTypeName=`vector`;var sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lp=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},up=new lp,dp=class{constructor(e){this.manager=e===void 0?up:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fp=new WeakMap,pp=class extends dp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fp.get(a);e===void 0&&(e=[],fp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xi(`img`);function s(){l(),t&&t(this);let n=fp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sp.remove(`image:${e}`);let n=fp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mp=class extends dp{constructor(e){super(e)}load(e,t,n,r){let i=new to,a=new pp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hp=class extends ss{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gp=new q,_p=new W,vp=new W,yp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=Et,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ud,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new no(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bp=new W,xp=new pa,Sp=new W,Cp=class extends ss{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bp,xp,Sp),Sp.x===1&&Sp.y===1&&Sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bp,xp,Sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bp,xp,Sp),Sp.x===1&&Sp.y===1&&Sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bp,xp,Sp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wp=new W,Tp=new U,Ep=new U,em=class extends Cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wp.x,wp.y).multiplyScalar(-e/wp.z),wp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wp.x,wp.y).multiplyScalar(-e/wp.z)}getViewSize(e,t){return this.getViewBounds(e,Tp,Ep),t.subVectors(Ep,Tp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tm=class extends yp{constructor(){super(new em(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ia*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nm=class extends hp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ss.DEFAULT_UP),this.updateMatrix(),this.target=new ss,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new tm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rm=class extends Cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},im=class extends dl{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},am=-90,om=1,sm=class extends ss{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new em(am,om,e,t);r.layers=this.layers,this.add(r);let i=new em(am,om,e,t);i.layers=this.layers,this.add(i);let a=new em(am,om,e,t);a.layers=this.layers,this.add(a);let o=new em(am,om,e,t);o.layers=this.layers,this.add(o);let s=new em(am,om,e,t);s.layers=this.layers,this.add(s);let c=new em(am,om,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cm=class extends em{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lm=RegExp(`[\\[\\]\\.:\\/]`,`g`),um=`[^\\[\\]\\.:\\/]`,dm=`((?:WC+[\\/:])*)`.replace(`WC`,um),fm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,um),pm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,um),mm=RegExp(`^`+dm+`([^\\[\\]:\\/]+)?`+fm+pm+`$`),hm=[`material`,`materials`,`bones`,`map`],gm=class{constructor(e,t,n){let r=n||_m.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_m=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lm,``)}static parseTrackName(e){let t=mm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_m.Composite=gm,_m.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_m.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_m.prototype.GetterByBindingType=[_m.prototype._getValue_direct,_m.prototype._getValue_array,_m.prototype._getValue_arrayElement,_m.prototype._getValue_toArray],_m.prototype.SetterByBindingTypeAndVersioning=[[_m.prototype._setValue_direct,_m.prototype._setValue_direct_setNeedsUpdate,_m.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_array,_m.prototype._setValue_array_setNeedsUpdate,_m.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_arrayElement,_m.prototype._setValue_arrayElement_setNeedsUpdate,_m.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_fromArray,_m.prototype._setValue_fromArray_setNeedsUpdate,_m.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var vm=new U,ym=class{constructor(e=new U(1/0,1/0),t=new U(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function bm(e,t,n,r){let i=function(e){switch(e){case Et:case en:return{byteLength:1,components:1};case nn:case tn:case sn:return{byteLength:2,components:1};case cn:case ln:return{byteLength:2,components:4};case an:case rn:case on:return{byteLength:4,components:1};case dn:case fn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case pn:return e*t;case vn:case yn:return e*t/i.components*i.byteLength;case bn:case xn:return e*t*2/i.components*i.byteLength;case mn:return e*t*3/i.components*i.byteLength;case hn:case Sn:return e*t*4/i.components*i.byteLength;case Cn:case wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tn:case En:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tr:case rr:return Math.max(e,16)*Math.max(t,8)/4;case er:case nr:return Math.max(e,8)*Math.max(t,8)/2;case ir:case ar:case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case or:case lr:case ur:case dr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _r:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case br:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tr:case Er:case ei:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ti:case ni:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ri:case ii:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function xm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sm(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Cm={basic:{uniforms:nf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:nf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:nf([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:nf([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:nf([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:nf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:nf([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:nf([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:nf([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:nf([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:nf([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:nf([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:nf([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Cm.physical={uniforms:nf([Cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var wm={r:0,b:0,g:0},Tm=new q,Em=new G;Em.set(-1,0,0,0,1,0,0,0,1);function eh(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(wm,af(e)),n.buffers.color.setClear(wm.r,wm.g,wm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new cu(new wd(1,1,1),new lf({name:`BackgroundCubeMaterial`,uniforms:tf(Cm.backgroundCube.uniforms),vertexShader:Cm.backgroundCube.vertexShader,fragmentShader:Cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Em),l.material.toneMapped=K.getTransfer(i.colorSpace)!==gi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cu(new Ed(2,2),new lf({name:`BackgroundMaterial`,uniforms:tf(Cm.background.uniforms),vertexShader:Cm.background.vertexShader,fragmentShader:Cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==gi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function th(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function nh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ih(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hl,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ah=class extends io{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wd(5,5,5),i=new lf({name:`CubemapFromEquirect`,uniforms:tf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ct),new sm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oh=256,sh=3,ch=20,lh=256,uh=16,dh=3,fh=new W,ph=new J,mh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sm(1,10,null),this._boxMesh=new cu(new wd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ph));let h=new sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oh,ca(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?oh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-sh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dh)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ch}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hh(e,t,n){return new ah(e,{minFilter:Tt,generateMipmaps:t,type:sn,colorSpace:mi,depthBuffer:n})}function gh(e,t,n){return new lf({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(){return gh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vh(){return gh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ah(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ti(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Tc:wc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ch(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function wh(e,t,n){let r=new WeakMap,i=new no;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ao(h,p,m,u);g.type=on,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function eg(e,t,n,r,i,a){let o=new io(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dl;u.setAttribute(`position`,new Ec([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ec([0,2,0,0,2,0],2));let d=new uf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new cu(u,d),p=new rm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new io(t,n,{type:sn,depthBuffer:!1,stencilBuffer:!1}),c=new io(t,n,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xd(t,n),a===!0&&(l.format=_n,l.type=un)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Eh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var tg=new to,ng=new xd(1,1),rg=new Sd(1),ig=new ao,ag=new n,og=new bd,sg=[],cg=[],lg=new Float32Array(16),ug=new Float32Array(9),dg=new Float32Array(4);function fg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sg[i];if(a===void 0&&(a=new Float32Array(i),sg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hg(e,t){let n=cg[t];n===void 0&&(n=new Int32Array(t),cg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pg(n,t))return;e.uniform2fv(this.addr,t),mg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pg(n,t))return;e.uniform3fv(this.addr,t),mg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pg(n,t))return;e.uniform4fv(this.addr,t),mg(n,t)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mg(n,t)}else{if(pg(n,r))return;dg.set(r),e.uniformMatrix2fv(this.addr,!1,dg),mg(n,r)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mg(n,t)}else{if(pg(n,r))return;ug.set(r),e.uniformMatrix3fv(this.addr,!1,ug),mg(n,r)}}function Sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mg(n,t)}else{if(pg(n,r))return;lg.set(r),e.uniformMatrix4fv(this.addr,!1,lg),mg(n,r)}}function Cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pg(n,t))return;e.uniform2iv(this.addr,t),mg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pg(n,t))return;e.uniform3iv(this.addr,t),mg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pg(n,t))return;e.uniform4iv(this.addr,t),mg(n,t)}}function e_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pg(n,t))return;e.uniform2uiv(this.addr,t),mg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pg(n,t))return;e.uniform3uiv(this.addr,t),mg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pg(n,t))return;e.uniform4uiv(this.addr,t),mg(n,t)}}function i_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i_(ng):tg,n.setTexture2D(t||a,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ag,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i_(rg):og,n.setTextureCube(t||a,i)}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ig,i)}function l_(e,t){e.uniform1fv(this.addr,t)}function u_(e,t){let n=fg(t,this.size,2);e.uniform2fv(this.addr,n)}function d_(e,t){let n=fg(t,this.size,3);e.uniform3fv(this.addr,n)}function f_(e,t){let n=fg(t,this.size,4);e.uniform4fv(this.addr,n)}function p_(e,t){let n=fg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m_(e,t){let n=fg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h_(e,t){let n=fg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g_(e,t){e.uniform1iv(this.addr,t)}function __(e,t){e.uniform2iv(this.addr,t)}function v_(e,t){e.uniform3iv(this.addr,t)}function y_(e,t){e.uniform4iv(this.addr,t)}function b_(e,t){e.uniform1uiv(this.addr,t)}function x_(e,t){e.uniform2uiv(this.addr,t)}function S_(e,t){e.uniform3uiv(this.addr,t)}function C_(e,t){e.uniform4uiv(this.addr,t)}function w_(e,t,n){let r=this.cache,i=t.length,a=hg(n,i),o;pg(r,a)||(e.uniform1iv(this.addr,a),mg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i_(ng):tg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=hg(n,i);pg(r,a)||(e.uniform1iv(this.addr,a),mg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ag,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=hg(n,i),o;pg(r,a)||(e.uniform1iv(this.addr,a),mg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i_(rg):og;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function e1(e,t,n){let r=this.cache,i=t.length,a=hg(n,i);pg(r,a)||(e.uniform1iv(this.addr,a),mg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ig,a[e])}var t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gg;case 35664:return _g;case 35665:return vg;case 35666:return yg;case 35674:return bg;case 35675:return xg;case 35676:return Sg;case 5124:case 35670:return Cg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return c_}}(t.type)}},n1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return h_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return b_;case 36294:return x_;case 36295:return S_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return e1}}(t.type)}},r1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i1=/(\w+)(\])?(\[|\.)?/g;function a1(e,t){e.seq.push(t),e.map[t.id]=t}function o1(e,t,n){let r=e.name,i=r.length;for(i1.lastIndex=0;;){let a=i1.exec(r),o=i1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a1(n,l===void 0?new t1(s,e,t):new n1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r1(s),a1(n,e)),n=e}}}var s1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l1=37297,u1=0,d1=new G;function f1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var p1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m1=new W;function h1(e){return e!==``}function g1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function y1(e){return e.replace(v1,b1)}function b1(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return y1(n)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(e){return e.replace(x1,C1)}function C1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function w1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var T1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},E1={302:`ENVMAP_MODE_REFRACTION`},e0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return T1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(h1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(h1).join(`
`)).length>0&&(g+=`
`)):(h=[w1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(h1).join(`
`),g=[w1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(d1,K.workingColorSpace,e);let t=`mat3( ${d1.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case hi:return[t,`LinearTransferOETF`];case gi:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(m1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m1.x.toFixed(4)}, ${m1.y.toFixed(4)}, ${m1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(h1).join(`
`)),o=y1(o),o=g1(o,n),o=_1(o,n),s=y1(s),s=g1(s,n),s=_1(s,n),o=S1(o),s=S1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c1(i,i.VERTEX_SHADER,v),x=c1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f1(i,b,`vertex`),n=f1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n0=0,r0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i0(e),t.set(e,n)),n}},i0=class{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}};function a0(e,t,n,r,i,a){let o=new vo,s=new r0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,F=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=xe&&!!i.transmissionMap,rt=xe&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:F,specularColorMap:I,specularIntensityMap:L,transmission:xe,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cm[t];n=of.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s0),r.length>1&&r.sort(t||c0),i.length>1&&i.sort(t||c0)}}}function u0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l0,e.set(t,[i])):n>=r.length?(i=new l0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new J};break;case`SpotLight`:n={position:new W,direction:new W,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var f0=0;function p0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m0(e){let t=new d0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(p0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=f0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h0(e){let t=new m0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h0(e),t.set(n,[a])):r>=i.length?(a=new h0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],b0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],x0=new q,S0=new W,C0=new W;function w0(e,t,n){let r=new ud,i=new U,a=new U,o=new no,s=new ff,c=new pf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new lf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:_0,fragmentShader:v0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new dl;m.setAttribute(`position`,new Cc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new cu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new io(i.x,i.y,{format:bn,type:sn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xd(i.x,i.y,on),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=R,d.map.depthTexture.magFilter=R}else l.isPointLight?(d.map=new ah(i.x),d.map.depthTexture=new Sd(i.x,an)):(d.map=new io(i.x,i.y),d.map.depthTexture=new xd(i.x,i.y,an)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ct,d.map.depthTexture.magFilter=Ct):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=R,d.map.depthTexture.magFilter=R);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S0.setFromMatrixPosition(l.matrixWorld),e.position.copy(S0),C0.copy(e.position),C0.add(y0[t]),e.up.copy(b0[t]),e.lookAt(C0),e.updateMatrixWorld(),n.makeTranslation(-S0.x,-S0.y,-S0.z),x0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new io(i.x,i.y,{format:bn,type:sn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T0(e,t){let n=new function(){let t=!1,n=new no,r=null,i=new no(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new no().fromArray(ne),ae=new no().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xi(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hi:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_n,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[vt]:e.REPEAT,[yt]:e.CLAMP_TO_EDGE,[bt]:e.MIRRORED_REPEAT},re={[R]:e.NEAREST,[xt]:e.NEAREST_MIPMAP_NEAREST,[St]:e.NEAREST_MIPMAP_LINEAR,[Ct]:e.LINEAR,[wt]:e.LINEAR_MIPMAP_NEAREST,[Tt]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ge(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===_n,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=bm(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=bm(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=_e(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=_e(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&pe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ev(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lf({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cu(new Ed(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iv=class extends ea{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new rv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new em;T.viewport=new no;let E=new em;E.viewport=new no;let D=[T,E],O=new cm,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new us,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new us,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new us,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_n:gn,a=_.stencil?un:an);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new io(d.textureWidth,d.textureHeight,{format:hn,type:Et,depthTexture:new xd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new io(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Et,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ia*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new xm;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new em,o.layers.enable(n),o.viewport=new no,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},av=new q,ov=new G;ov.set(-1,0,0,0,1,0,0,0,1);function sv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ov),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,af(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uv=null,dv=class{constructor(e={}){let{canvas:t=function(){let e=xi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Et}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sn,xn,yn]),g=new Set([Et,an,nn,un,cn,ln]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=pi;let j=0,ee=0,M=null,te=-1,ne=null,re=new no,ie=new no,ae=null,oe=new J(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new no(0,0,ce,le),me=new no(0,0,ce,le),he=!1,ge=new ud,_e=new fd,ve=!1,ye=!1,be=new q,xe=new W,Se=new no,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,F,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),V(`WebGLRenderer: `+e.message),e}function bt(){et=new bh(N),et.init(),gt=new ev(N,et),tt=new rh(N,et,e,gt),P=new T0(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),F=new Ch(N),I=new o0,L=new E0(N,et,P,I,tt,gt,F),nt=new yh(T),rt=new Sm(N),_t=new th(N,rt),it=new xh(N,rt,F,_t),at=new Th(N,it,rt,_t,F),pt=new wh(N,tt,L),ut=new ih(I),ot=new a0(T,nt,et,tt,_t,ut),st=new sv(T,I),ct=new u0,lt=new g0(et),ft=new eh(T,nt,P,at,p,s),dt=new w0(T,at,tt),vt=new cv(N,F,tt,P),mt=new nh(N,et,F),ht=new Sh(N,et,F),F.programs=ot.programs,T.capabilities=tt,T.extensions=et,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=P,T.info=F}m!==1009&&(w=new eg(m,t.width,t.height,o,r,i));let R=new iv(T,N);function xt(e){e.preventDefault(),Ci(`WebGLRenderer: Context Lost.`),E=!0}function St(){Ci(`WebGLRenderer: Context Restored.`),E=!1;let e=F.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;bt(),F.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function wt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function en(e){let t=e.target;t.removeEventListener(`dispose`,en),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),I.remove(e)}(t)}function tn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=R,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){R.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),R.dispose(),R.removeEventListener(`sessionstart`,on),R.removeEventListener(`sessionend`,dn),fn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Ce),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,L),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(uv===null&&(uv=new xu(lv,16,16,bn,sn),uv.name=`DFG_LUT`,uv.minFilter=Ct,uv.magFilter=Ct,uv.wrapS=yt,uv.wrapT=yt,uv.generateMipmaps=!1,uv.needsUpdate=!0),uv)),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}s1.upload(N,wn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s1.upload(N,wn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ut.init(this.clippingPlanes,ye))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];tn(o,n,t,e),r.add(o)}else tn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rn=null;function on(){fn.stop()}function dn(){fn.start()}let fn=new xm;function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function hn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new io(1,1,{generateMipmaps:!0,type:e?sn:Et,minFilter:Tt,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ut.setGlobalState(T.clippingPlanes,r),gn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=Ce);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,en),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}fn.setAnimationLoop(function(e){rn&&rn(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){rn=e,R.setAnimationLoop(e),e===null?fn.stop():fn.start()},R.addEventListener(`sessionstart`,on),R.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=R.enabled===!0&&R.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(t),t=R.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,bi,t.reversedDepth),ye=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,ye),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,T.sortObjects)}pn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ve===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)hn(n,r,e,i[t]);we&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(b,e,n,n.viewport)}}else r.length>0&&hn(n,r,e,t),we&&ft.render(e),mn(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),ve===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},fv=(()=>{let e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),n=new dl;return n.setAttribute(`position`,new Cc(e,3)),n.setAttribute(`uv`,new Cc(t,2)),n})(),pv=class e{static get fullscreenGeometry(){return fv}constructor(e=`Pass`,t=new _s,n=new rm){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen===null?null:this.screen.material}set fullscreenMaterial(t){let n=this.screen;n===null?(n=new cu(e.fullscreenGeometry,t),n.frustumCulled=!1,this.scene===null&&(this.scene=new _s),this.scene.add(n),this.screen=n):n.material=t}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=fi){}render(e,t,n,r,i){throw Error(`Render method not implemented!`)}setSize(e,t){}initialize(e,t,n){}dispose(){for(let t of Object.keys(this)){let n=this[t];(n instanceof io||n instanceof _l||n instanceof to||n instanceof e)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},mv=class extends pv{constructor(){super(`ClearMaskPass`,null,null),this.needsSwap=!1}render(e,t,n,r,i){let a=e.state.buffers.stencil;a.setLocked(!1),a.setTest(!1)}},hv=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,gv=`varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`,_v=class extends lf{constructor(){super({name:`CopyMaterial`,defines:{COLOR_SPACE_CONVERSION:`1`,DEPTH_PACKING:`0`,COLOR_WRITE:`1`},uniforms:{inputBuffer:new Y(null),depthBuffer:new Y(null),channelWeights:new Y(null),opacity:new Y(1)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:hv,vertexShader:gv}),this.depthFunc=1}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){let t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){let t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e===null?delete this.defines.USE_WEIGHTS:(this.defines.USE_WEIGHTS=`1`,this.uniforms.channelWeights.value=e),this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},vv=class extends pv{constructor(e,t=!0){super(`CopyPass`),this.fullscreenMaterial=new _v,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new io(1,1,{minFilter:Ct,magFilter:Ct,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name=`CopyPass.Target`),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,n,r,i){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTarget.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=pi):this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},yv=new J,bv=class extends pv{constructor(e=!0,t=!0,n=!1){super(`ClearPass`,null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=n,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,n){this.color=e,this.depth=t,this.stencil=n}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,n,r,i){let a=this.overrideClearColor,o=this.overrideClearAlpha,s=e.getClearAlpha(),c=a!==null,l=o>=0;c?(e.getClearColor(yv),e.setClearColor(a,l?o:s)):l&&e.setClearAlpha(o),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),c?e.setClearColor(yv,s):l&&e.setClearAlpha(s)}},xv=class extends pv{constructor(e,t){super(`MaskPass`,e,t),this.needsSwap=!1,this.clearPass=new bv(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,n,r,i){let a=e.getContext(),o=e.state.buffers,s=this.scene,c=this.camera,l=this.clearPass,u=+!this.inverted,d=1-u;o.color.setMask(!1),o.depth.setMask(!1),o.color.setLocked(!0),o.depth.setLocked(!0),o.stencil.setTest(!0),o.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.stencil.setFunc(a.ALWAYS,u,0xffffffff),o.stencil.setClear(d),o.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?l.render(e,null):(l.render(e,t),l.render(e,n))),this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),e.render(s,c),e.setRenderTarget(n)),e.render(s,c),o.color.setLocked(!1),o.depth.setLocked(!1),o.stencil.setLocked(!1),o.stencil.setFunc(a.EQUAL,1,0xffffffff),o.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.stencil.setLocked(!0)}},Sv=.001,Cv=1e3,wv=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<`u`&&document.hidden!==void 0&&(e?document.addEventListener(`visibilitychange`,this):document.removeEventListener(`visibilitychange`,this),this._autoReset=e)}get delta(){return this._delta*Sv}get fixedDelta(){return this._fixedDelta*Sv}set fixedDelta(e){this._fixedDelta=e*Cv}get elapsed(){return this._elapsed*Sv}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e===void 0?performance.now():e)-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Tv=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:n=!1,multisampling:r=0,frameBufferType:i=Et}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,n,i,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new vv,this.depthRenderTarget=null,this.passes=[],this.timer=new wv,this.autoRenderToScreen=!0,this.setRenderer(e)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(e){let t=this.renderer===null?e:function(e,t){let n=e.getContext();if(t<=0||typeof n.renderbufferStorageMultisample!=`function`)return 0;let r=n.getParameter(n.MAX_SAMPLES),i=Math.min(t,r);if(i<=0)return 0;let a=n.getParameter(n.RENDERBUFFER_BINDING),o=n.createRenderbuffer();try{return n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,i,n.RGBA8,1,1),i}catch{return 0}finally{n.bindRenderbuffer(n.RENDERBUFFER,a),n.deleteRenderbuffer(o)}}(this.renderer,e);this.multisampling!==t&&(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){let t=e.getSize(new U),n=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===1009&&e.outputColorSpace===`srgb`&&(this.inputBuffer.texture.colorSpace=pi,this.outputBuffer.texture.colorSpace=pi,this.inputBuffer.dispose(),this.outputBuffer.dispose());let i=this.multisampling;this.multisampling=i,e.autoClear=!1,this.setSize(t.width,t.height);for(let t of this.passes)t.initialize(e,n,r)}}replaceRenderer(e,t=!0){let n=this.renderer,r=n.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(n.domElement),r.appendChild(e.domElement)),n}createDepthTexture(){let e=new xd;e.name=`EffectComposer.InputDepth`,this.inputBuffer.stencilBuffer?(e.format=_n,e.type=un):e.type=on;let t=new xd;t.format=e.format,t.type=e.type,t.name=`EffectComposer.OutputDepth`;let n=new xd;n.format=e.format,n.type=e.type,n.name=`EffectComposer.StableDepth`,this.inputBuffer.depthTexture=e,this.outputBuffer.depthTexture=t,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:r,height:i}=this.inputBuffer;this.depthRenderTarget=new io(r,i,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:n})}blitDepthBuffer(e){let t=this.renderer,n=this.depthRenderTarget,r=t.properties,i=t.getContext();t.setRenderTarget(n);let a=r.get(e).__webglFramebuffer,o=r.get(n).__webglFramebuffer,s=e.stencilBuffer?i.DEPTH_BUFFER_BIT|i.STENCIL_BUFFER_BIT:i.DEPTH_BUFFER_BIT;i.bindFramebuffer(i.READ_FRAMEBUFFER,a),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,o),i.blitFramebuffer(0,0,e.width,e.height,0,0,n.width,n.height,s,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){let e=this.stableDepthTexture;for(let t of this.passes)t.getDepthTexture()===e&&t.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(e,t,n,r){let i=this.renderer,a=i===null?new U:i.getDrawingBufferSize(new U),o=new io(a.width,a.height,{minFilter:Ct,magFilter:Ct,samples:r,stencilBuffer:t,depthBuffer:e,type:n});return n===1009&&i!==null&&i.outputColorSpace===`srgb`&&(o.texture.colorSpace=pi),o.texture.name=`EffectComposer.Buffer`,o.texture.generateMipmaps=!1,o}setMainScene(e){for(let t of this.passes)t.mainScene=e}setMainCamera(e){for(let t of this.passes)t.mainCamera=e}addPass(e,t){let n=this.passes,r=this.renderer,i=r.getDrawingBufferSize(new U),a=r.getContext().getContextAttributes().alpha,o=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(i.width,i.height),e.initialize(r,a,o),this.autoRenderToScreen&&(n.length>0&&(n[n.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t===void 0?n.push(e):n.splice(t,0,e),this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthRenderTarget!==null){if(this.depthRenderTarget===null){this.createDepthTexture();for(let e of n)e.setDepthTexture(this.stableDepthTexture)}else e.setDepthTexture(this.stableDepthTexture)}}removePass(e){let t=this.passes,n=t.indexOf(e);if(n!==-1&&t.splice(n,1).length>0){let r=this.stableDepthTexture;r!==null&&(t.reduce((e,t)=>e||t.needsDepthTexture,!1)||(e.getDepthTexture()===r&&e.setDepthTexture(null),this.deleteDepthTexture())),this.autoRenderToScreen&&n===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){let e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){let t=this.renderer,n=this.copyPass,r=this.inputBuffer,i=this.outputBuffer,a,o=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(let s of this.passes)if(s.enabled){if(s.render(t,r,i,e,o),s.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),s.needsSwap){if(o){n.renderToScreen=s.renderToScreen;let a=t.getContext(),c=t.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,0xffffffff),n.render(t,r,i,e,o),c.setFunc(a.EQUAL,1,0xffffffff)}a=r,r=i,i=a}s instanceof xv?o=!0:s instanceof mv&&(o=!1)}}setSize(e,t,n){let r=this.renderer,i=r.getSize(new U);(e===void 0||t===void 0)&&(e=i.width,t=i.height),(i.width!==e||i.height!==t)&&r.setSize(e,t,n);let a=r.getDrawingBufferSize(new U);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(a.width,a.height);for(let e of this.passes)e.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let e of this.passes)e.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],pv.fullscreenGeometry.dispose()}},Ev={NONE:0,DEPTH:1,CONVOLUTION:2},ey={FRAGMENT_HEAD:`FRAGMENT_HEAD`,FRAGMENT_MAIN_UV:`FRAGMENT_MAIN_UV`,FRAGMENT_MAIN_IMAGE:`FRAGMENT_MAIN_IMAGE`,VERTEX_HEAD:`VERTEX_HEAD`,VERTEX_MAIN_SUPPORT:`VERTEX_MAIN_SUPPORT`},ty=class{constructor(){this.shaderParts=new Map([[ey.FRAGMENT_HEAD,null],[ey.FRAGMENT_MAIN_UV,null],[ey.FRAGMENT_MAIN_IMAGE,null],[ey.VERTEX_HEAD,null],[ey.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Ev.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=mi}},ny=!1,ry=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case 2:t=this.materialsFlatShadedDoubleSide;break;case 1:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded}else switch(e.material.side){case 2:t=this.materialsDoubleSide;break;case 1:t=this.materialsBackSide;break;default:t=this.materials}this.originalMaterials.set(e,e.material),e.material=e.isSkinnedMesh?t[2]:e.isInstancedMesh?t[1]:t[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof lf))return e.clone();let t=e.uniforms,n=new Map;for(let e in t){let r=t[e].value;r.isRenderTargetTexture&&(t[e].value=null,n.set(e,r))}let r=e.clone();for(let e of n)t[e[0]].value=e[1],r.uniforms[e[0]].value=e[1];return r}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){let t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(let n of t)n.uniforms=Object.assign({},e.uniforms),n.side=0;t[2].skinning=!0,this.materialsBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=1,n}),this.materialsDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=2,n}),this.materialsFlatShaded=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=1,n}),this.materialsFlatShadedDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=2,n})}}render(e,t,n){let r=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,ny){let r=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,n);for(let e of r)e[0].material=e[1];this.meshCount!==r.size&&r.clear()}else{let r=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,n),t.overrideMaterial=r}e.shadowMap.enabled=r}disposeMaterials(){if(this.material!==null){let e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return ny}static set workaroundEnabled(e){ny=e}},iy=-1,ay=class extends ea{constructor(e=null,t=iy,n=iy,r=1){super(),e!==null&&this.addEventListener(`change`,()=>e.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new U(1,1),this.preferredSize=new U(t,n),this.target=this.preferredSize,this.s=r,this.effectiveSize=new U,this.addEventListener(`change`,()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let e=this.baseSize,t=this.preferredSize,n=this.effectiveSize,r=this.scale;n.width=t.width===iy?t.height===iy?Math.round(e.width*r):Math.round(t.height*(e.width/Math.max(e.height,1))):t.width,n.height=t.height===iy?t.width===iy?Math.round(e.height*r):Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):t.height}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(iy),this.dispatchEvent({type:`change`}))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:`change`}))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:`change`}))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:`change`}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:`change`}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:`change`}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:`change`}))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:`change`})}static get AUTO_SIZE(){return iy}},Q={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},oy=new Map([[Q.ADD,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.ALPHA,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],[Q.AVERAGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.COLOR,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.COLOR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.COLOR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.DARKEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.DIFFERENCE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.DIVIDE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.DST,null],[Q.EXCLUSION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.HARD_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.HARD_MIX,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.HUE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.INVERT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.INVERT_RGB,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.LIGHTEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.LINEAR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.LINEAR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.LINEAR_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.LUMINOSITY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.MULTIPLY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.NEGATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.NORMAL,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],[Q.OVERLAY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.PIN_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.REFLECT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.SATURATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.SCREEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.SOFT_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.SRC,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],[Q.SUBTRACT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Q.VIVID_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]]),sy=class extends ea{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new Y(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:`change`})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return oy.get(this.blendFunction)}},cy=class extends ea{constructor(e,t,{attributes:n=Ev.NONE,blendFunction:r=Q.NORMAL,defines:i=new Map,uniforms:a=new Map,extensions:o=null,vertexShader:s=null}={}){super(),this.name=e,this.renderer=null,this.attributes=n,this.fragmentShader=t,this.vertexShader=s,this.defines=i,this.uniforms=a,this.extensions=o,this.blendMode=new sy(r),this.blendMode.addEventListener(`change`,e=>this.setChanged()),this._inputColorSpace=mi,this._outputColorSpace=``}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:`change`})}setDepthTexture(e,t=fi){}update(e,t,n){}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof io||t instanceof _l||t instanceof to||t instanceof pv)&&this[e].dispose()}}},ly={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},uy=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,dy=`uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}`,fy=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],py=class extends lf{constructor(e=new no){super({name:`KawaseBlurMaterial`,uniforms:{inputBuffer:new Y(null),texelSize:new Y(new no),scale:new Y(1),kernel:new Y(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:uy,vertexShader:dy}),this.setTexelSize(e.x,e.y),this.kernelSize=ly.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return fy[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){let n=1/e,r=1/t;this.uniforms.texelSize.value.set(n,r,n*.5,r*.5)}},my=class extends pv{constructor({kernelSize:e=ly.MEDIUM,resolutionScale:t=.5,width:n=ay.AUTO_SIZE,height:r=ay.AUTO_SIZE,resolutionX:i=n,resolutionY:a=r}={}){super(`KawaseBlurPass`),this.renderTargetA=new io(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name=`Blur.Target.A`,this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name=`Blur.Target.B`;let o=this.resolution=new ay(this,i,a,t);o.addEventListener(`change`,e=>this.setSize(o.baseWidth,o.baseHeight)),this._blurMaterial=new py,this._blurMaterial.kernelSize=e,this.copyMaterial=new _v}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.renderTargetA,c=this.renderTargetB,l=this.blurMaterial,u=l.kernelSequence,d=t;this.fullscreenMaterial=l;for(let t=0,n=u.length;t<n;++t){let n=t&1?c:s;l.kernel=u[t],l.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=d.texture,e.setRenderTarget(this.renderToScreen?null:n),e.render(a,o)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t);let r=n.width,i=n.height;this.renderTargetA.setSize(r,i),this.renderTargetB.setSize(r,i),this.blurMaterial.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTargetA.texture.type=n,this.renderTargetB.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTargetA.texture.colorSpace=pi,this.renderTargetB.texture.colorSpace=pi):(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`))}static get AUTO_SIZE(){return ay.AUTO_SIZE}},hy=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,gy=class extends lf{constructor(e=!1,t=null){super({name:`LuminanceMaterial`,defines:{THREE_REVISION:`187`.replace(/\D+/g,``)},uniforms:{inputBuffer:new Y(null),threshold:new Y(0),smoothing:new Y(1),range:new Y(null)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:hy,vertexShader:gv}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR=`1`:delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e===null?delete this.defines.RANGE:this.defines.RANGE=`1`,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},_y=class extends pv{constructor({renderTarget:e,luminanceRange:t,colorOutput:n,resolutionScale:r=1,width:i=ay.AUTO_SIZE,height:a=ay.AUTO_SIZE,resolutionX:o=i,resolutionY:s=a}={}){super(`LuminancePass`),this.fullscreenMaterial=new gy(n,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new io(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`LuminancePass.Target`);let c=this.resolution=new ay(this,o,s,r);c.addEventListener(`change`,e=>this.setSize(c.baseWidth,c.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,n,r,i){let a=this.fullscreenMaterial;a.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height)}initialize(e,t,n){n!==void 0&&n!==1009&&(this.renderTarget.texture.type=n,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},vy=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,yy=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}`,by=class extends lf{constructor(){super({name:`DownsamplingMaterial`,uniforms:{inputBuffer:new Y(null),texelSize:new Y(new U)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:vy,vertexShader:yy})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},xy=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,Sy=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}`,Cy=class extends lf{constructor(){super({name:`UpsamplingMaterial`,uniforms:{inputBuffer:new Y(null),supportBuffer:new Y(null),texelSize:new Y(new U),radius:new Y(.85)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:xy,vertexShader:Sy})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},wy=class extends pv{constructor(){super(`MipmapBlurPass`),this.needsSwap=!1,this.renderTarget=new io(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Upsampling.Mipmap0`,this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new by,this.upsamplingMaterial=new Cy,this.resolution=new U}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){let t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let n=0;n<e;++n){let e=t.clone();e.texture.name=`Downsampling.Mipmap`+n,this.downsamplingMipmaps.push(e)}this.upsamplingMipmaps.push(t);for(let n=1,r=e-1;n<r;++n){let e=t.clone();e.texture.name=`Upsampling.Mipmap`+n,this.upsamplingMipmaps.push(e)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,n,r,i){let{scene:a,camera:o}=this,{downsamplingMaterial:s,upsamplingMaterial:c}=this,{downsamplingMipmaps:l,upsamplingMipmaps:u}=this,d=t;this.fullscreenMaterial=s;for(let t=0,n=l.length;t<n;++t){let n=l[t];s.setSize(d.width,d.height),s.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=c;for(let t=u.length-1;t>=0;--t){let n=u[t];c.setSize(d.width,d.height),c.inputBuffer=d.texture,c.supportBuffer=l[t].texture,e.setRenderTarget(n),e.render(a,o),d=n}}setSize(e,t){let n=this.resolution;n.set(e,t);let r=n.width,i=n.height;for(let e=0,t=this.downsamplingMipmaps.length;e<t;++e)r=Math.round(r*.5),i=Math.round(i*.5),this.downsamplingMipmaps[e].setSize(r,i),e<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[e].setSize(r,i)}initialize(e,t,n){if(n!==void 0){let t=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(let e of t)e.texture.type=n;if(n!==1009)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`;else if(e!==null&&e.outputColorSpace===`srgb`)for(let e of t)e.texture.colorSpace=pi}}dispose(){super.dispose();for(let e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},Ty=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,Ey=class extends cy{constructor({blendFunction:e=Q.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:n=.03,mipmapBlur:r=!0,intensity:i=1,radius:a=.85,levels:o=8,kernelSize:s=ly.LARGE,resolutionScale:c=.5,width:l=ay.AUTO_SIZE,height:u=ay.AUTO_SIZE,resolutionX:d=l,resolutionY:f=u}={}){super(`BloomEffect`,Ty,{blendFunction:e,uniforms:new Map([[`map`,new Y(null)],[`intensity`,new Y(i)]])}),this.renderTarget=new io(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Bloom.Target`,this.blurPass=new my({kernelSize:s}),this.luminancePass=new _y({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=n,this.mipmapBlurPass=new wy,this.mipmapBlurPass.enabled=r,this.mipmapBlurPass.radius=a,this.mipmapBlurPass.levels=o,this.uniforms.get(`map`).value=r?this.mipmapBlurPass.texture:this.renderTarget.texture;let p=this.resolution=new ay(this,d,f,c);p.addEventListener(`change`,e=>this.setSize(p.baseWidth,p.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,`distinction was removed`),1}set distinction(e){console.warn(this.name,`distinction was removed`)}get intensity(){return this.uniforms.get(`intensity`).value}set intensity(e){this.uniforms.get(`intensity`).value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,n){let r=this.renderTarget,i=this.luminancePass;i.enabled?(i.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,i.renderTarget):this.blurPass.render(e,i.renderTarget,r)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,r)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height),this.blurPass.resolution.copy(n),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,n){this.blurPass.initialize(e,t,n),this.luminancePass.initialize(e,t,n),this.mipmapBlurPass.initialize(e,t,n),n!==void 0&&(this.renderTarget.texture.type=n,e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=pi))}},e2=class extends pv{constructor(e,t=`inputBuffer`){super(`ShaderPass`),this.fullscreenMaterial=e,this.input=t}setInput(e){this.input=e}render(e,t,n,r,i){let a=this.fullscreenMaterial.uniforms;t!==null&&a!==void 0&&a[this.input]!==void 0&&(a[this.input].value=t.texture),e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera)}initialize(e,t,n){n!==void 0&&n!==1009&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},t2=class extends pv{constructor(e,t,n=null){super(`RenderPass`,e,t),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new bv,this.overrideMaterialManager=n===null?null:new ry(n),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){let e=this.overrideMaterialManager;return e===null?null:e.material}set overrideMaterial(e){let t=this.overrideMaterialManager;e===null?t!==null&&(t.dispose(),this.overrideMaterialManager=null):t===null?this.overrideMaterialManager=new ry(e):t.setMaterial(e)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.selection,c=o.layers.mask,l=a.background,u=e.shadowMap.autoUpdate,d=this.renderToScreen?null:t;s!==null&&o.layers.set(s.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(a.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(d),this.overrideMaterialManager===null?e.render(a,o):this.overrideMaterialManager.render(e,a,o),o.layers.mask=c,a.background=l,e.shadowMap.autoUpdate=u}},n2={DEPTH:0,LUMA:1,COLOR:2},r2={DISABLED:0,DEPTH:1,CUSTOM:2},i2={LOW:0,MEDIUM:1,HIGH:2,ULTRA:3},a2=`varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
#if EDGE_DETECTION_MODE == 1
#include <common>
#endif
#if EDGE_DETECTION_MODE == 0 || PREDICATION_MODE == 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}vec3 gatherNeighbors(){float p=readDepth(vUv);float pLeft=readDepth(vUv0);float pTop=readDepth(vUv1);return vec3(p,pLeft,pTop);}
#elif PREDICATION_MODE == 2
uniform sampler2D predicationBuffer;vec3 gatherNeighbors(){float p=texture2D(predicationBuffer,vUv).r;float pLeft=texture2D(predicationBuffer,vUv0).r;float pTop=texture2D(predicationBuffer,vUv1).r;return vec3(p,pLeft,pTop);}
#endif
#if PREDICATION_MODE != 0
vec2 calculatePredicatedThreshold(){vec3 neighbours=gatherNeighbors();vec2 delta=abs(neighbours.xx-neighbours.yz);vec2 edges=step(PREDICATION_THRESHOLD,delta);return PREDICATION_SCALE*EDGE_THRESHOLD*(1.0-PREDICATION_STRENGTH*edges);}
#endif
#if EDGE_DETECTION_MODE != 0
uniform sampler2D inputBuffer;
#endif
void main(){
#if EDGE_DETECTION_MODE == 0
const vec2 threshold=vec2(DEPTH_THRESHOLD);
#elif PREDICATION_MODE != 0
vec2 threshold=calculatePredicatedThreshold();
#else
const vec2 threshold=vec2(EDGE_THRESHOLD);
#endif
#if EDGE_DETECTION_MODE == 0
vec3 neighbors=gatherNeighbors();vec2 delta=abs(neighbors.xx-vec2(neighbors.y,neighbors.z));vec2 edges=step(threshold,delta);if(dot(edges,vec2(1.0))==0.0){discard;}gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 1
float l=luminance(texture2D(inputBuffer,vUv).rgb);float lLeft=luminance(texture2D(inputBuffer,vUv0).rgb);float lTop=luminance(texture2D(inputBuffer,vUv1).rgb);vec4 delta;delta.xy=abs(l-vec2(lLeft,lTop));vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}float lRight=luminance(texture2D(inputBuffer,vUv2).rgb);float lBottom=luminance(texture2D(inputBuffer,vUv3).rgb);delta.zw=abs(l-vec2(lRight,lBottom));vec2 maxDelta=max(delta.xy,delta.zw);float lLeftLeft=luminance(texture2D(inputBuffer,vUv4).rgb);float lTopTop=luminance(texture2D(inputBuffer,vUv5).rgb);delta.zw=abs(vec2(lLeft,lTop)-vec2(lLeftLeft,lTopTop));maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges.xy*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 2
vec4 delta;vec3 c=texture2D(inputBuffer,vUv).rgb;vec3 cLeft=texture2D(inputBuffer,vUv0).rgb;vec3 t=abs(c-cLeft);delta.x=max(max(t.r,t.g),t.b);vec3 cTop=texture2D(inputBuffer,vUv1).rgb;t=abs(c-cTop);delta.y=max(max(t.r,t.g),t.b);vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}vec3 cRight=texture2D(inputBuffer,vUv2).rgb;t=abs(c-cRight);delta.z=max(max(t.r,t.g),t.b);vec3 cBottom=texture2D(inputBuffer,vUv3).rgb;t=abs(c-cBottom);delta.w=max(max(t.r,t.g),t.b);vec2 maxDelta=max(delta.xy,delta.zw);vec3 cLeftLeft=texture2D(inputBuffer,vUv4).rgb;t=abs(c-cLeftLeft);delta.z=max(max(t.r,t.g),t.b);vec3 cTopTop=texture2D(inputBuffer,vUv5).rgb;t=abs(c-cTopTop);delta.w=max(max(t.r,t.g),t.b);maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#endif
}`,o2=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,0.0);vUv1=vUv+texelSize*vec2(0.0,-1.0);
#if EDGE_DETECTION_MODE != 0
vUv2=vUv+texelSize*vec2(1.0,0.0);vUv3=vUv+texelSize*vec2(0.0,1.0);vUv4=vUv+texelSize*vec2(-2.0,0.0);vUv5=vUv+texelSize*vec2(0.0,-2.0);
#endif
gl_Position=vec4(position.xy,1.0,1.0);}`,s2=class extends lf{constructor(e=new U,t=n2.COLOR){super({name:`EdgeDetectionMaterial`,defines:{THREE_REVISION:`187`.replace(/\D+/g,``),LOCAL_CONTRAST_ADAPTATION_FACTOR:`2.0`,EDGE_THRESHOLD:`0.1`,DEPTH_THRESHOLD:`0.01`,PREDICATION_MODE:`0`,PREDICATION_THRESHOLD:`0.01`,PREDICATION_SCALE:`2.0`,PREDICATION_STRENGTH:`1.0`,DEPTH_PACKING:`0`},uniforms:{inputBuffer:new Y(null),depthBuffer:new Y(null),predicationBuffer:new Y(null),texelSize:new Y(e)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:a2,vertexShader:o2}),this.edgeDetectionMode=t}set depthBuffer(e){this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=fi){this.depthBuffer=e,this.depthPacking=t}get edgeDetectionMode(){return Number(this.defines.EDGE_DETECTION_MODE)}set edgeDetectionMode(e){this.defines.EDGE_DETECTION_MODE=e.toFixed(0),this.needsUpdate=!0}getEdgeDetectionMode(){return this.edgeDetectionMode}setEdgeDetectionMode(e){this.edgeDetectionMode=e}get localContrastAdaptationFactor(){return Number(this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR)}set localContrastAdaptationFactor(e){this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR=e.toFixed(`6`),this.needsUpdate=!0}getLocalContrastAdaptationFactor(){return this.localContrastAdaptationFactor}setLocalContrastAdaptationFactor(e){this.localContrastAdaptationFactor=e}get edgeDetectionThreshold(){return Number(this.defines.EDGE_THRESHOLD)}set edgeDetectionThreshold(e){this.defines.EDGE_THRESHOLD=e.toFixed(`6`),this.defines.DEPTH_THRESHOLD=(e*.1).toFixed(`6`),this.needsUpdate=!0}getEdgeDetectionThreshold(){return this.edgeDetectionThreshold}setEdgeDetectionThreshold(e){this.edgeDetectionThreshold=e}get predicationMode(){return Number(this.defines.PREDICATION_MODE)}set predicationMode(e){this.defines.PREDICATION_MODE=e.toFixed(0),this.needsUpdate=!0}getPredicationMode(){return this.predicationMode}setPredicationMode(e){this.predicationMode=e}set predicationBuffer(e){this.uniforms.predicationBuffer.value=e}setPredicationBuffer(e){this.uniforms.predicationBuffer.value=e}get predicationThreshold(){return Number(this.defines.PREDICATION_THRESHOLD)}set predicationThreshold(e){this.defines.PREDICATION_THRESHOLD=e.toFixed(`6`),this.needsUpdate=!0}getPredicationThreshold(){return this.predicationThreshold}setPredicationThreshold(e){this.predicationThreshold=e}get predicationScale(){return Number(this.defines.PREDICATION_SCALE)}set predicationScale(e){this.defines.PREDICATION_SCALE=e.toFixed(`6`),this.needsUpdate=!0}getPredicationScale(){return this.predicationScale}setPredicationScale(e){this.predicationScale=e}get predicationStrength(){return Number(this.defines.PREDICATION_STRENGTH)}set predicationStrength(e){this.defines.PREDICATION_STRENGTH=e.toFixed(`6`),this.needsUpdate=!0}getPredicationStrength(){return this.predicationStrength}setPredicationStrength(e){this.predicationStrength=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},c2=`#define sampleLevelZeroOffset(t, coord, offset) texture2D(t, coord + offset * texelSize)
#if __VERSION__ < 300
#define round(v) floor(v + 0.5)
#endif
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform lowp sampler2D areaTexture;uniform lowp sampler2D searchTexture;uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}vec2 decodeDiagBilinearAccess(in vec2 e){e.r=e.r*abs(5.0*e.r-5.0*0.75);return round(e);}vec4 decodeDiagBilinearAccess(in vec4 e){e.rb=e.rb*abs(5.0*e.rb-5.0*0.75);return round(e);}vec2 searchDiag1(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 searchDiag2(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);coord.x+=0.25*texelSize.x;vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;e=decodeDiagBilinearAccess(e);coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 areaDiag(const in vec2 dist,const in vec2 e,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE_DIAG,AREATEX_MAX_DISTANCE_DIAG)*e+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.x+=0.5;texCoord.y+=AREATEX_SUBTEX_SIZE*offset;return texture2D(areaTexture,texCoord).rg;}vec2 calculateDiagWeights(const in vec2 texCoord,const in vec2 e,const in vec4 subsampleIndices){vec2 weights=vec2(0.0);vec4 d;vec2 end;if(e.r>0.0){d.xz=searchDiag1(texCoord,vec2(-1.0,1.0),end);d.x+=float(end.y>0.9);}else{d.xz=vec2(0.0);}d.yw=searchDiag1(texCoord,vec2(1.0,-1.0),end);if(d.x+d.y>2.0){vec4 coords=vec4(-d.x+0.25,d.x,d.y,-d.y-0.25)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.xy=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).rg;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).rg;c.yxwz=decodeDiagBilinearAccess(c.xyzw);vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.z);}d.xz=searchDiag2(texCoord,vec2(-1.0,-1.0),end);if(sampleLevelZeroOffset(inputBuffer,texCoord,vec2(1,0)).r>0.0){d.yw=searchDiag2(texCoord,vec2(1.0),end);d.y+=float(end.y>0.9);}else{d.yw=vec2(0.0);}if(d.x+d.y>2.0){vec4 coords=vec4(-d.x,-d.x,d.y,d.y)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.x=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).g;c.y=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(0,-1)).r;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).gr;vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.w).gr;}return weights;}float searchLength(const in vec2 e,const in float offset){vec2 scale=SEARCHTEX_SIZE*vec2(0.5,-1.0);vec2 bias=SEARCHTEX_SIZE*vec2(offset,1.0);scale+=vec2(-1.0,1.0);bias+=vec2(0.5,-0.5);scale*=1.0/SEARCHTEX_PACKED_SIZE;bias*=1.0/SEARCHTEX_PACKED_SIZE;return texture2D(searchTexture,scale*e+bias).r;}float searchXLeft(in vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x>end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(-2.0,0.0)*texelSize+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.0)+3.25;return texelSize.x*offset+texCoord.x;}float searchXRight(vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x<end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(2.0,0.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.5)+3.25;return-texelSize.x*offset+texCoord.x;}float searchYUp(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.y>end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=-vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.0)+3.25;return texelSize.y*offset+texCoord.y;}float searchYDown(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;i++){if(!(texCoord.y<end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.5)+3.25;return-texelSize.y*offset+texCoord.y;}vec2 area(const in vec2 dist,const in float e1,const in float e2,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE)*round(4.0*vec2(e1,e2))+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.y=AREATEX_SUBTEX_SIZE*offset+texCoord.y;return texture2D(areaTexture,texCoord).rg;}void detectHorizontalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,1)).r;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).r;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,-2)).r;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,-2)).r;weights*=clamp(factor,0.0,1.0);
#endif
}void detectVerticalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(1,0)).g;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).g;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(-2,0)).g;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(-2,1)).g;weights*=clamp(factor,0.0,1.0);
#endif
}void main(){vec4 weights=vec4(0.0);vec4 subsampleIndices=vec4(0.0);vec2 e=texture2D(inputBuffer,vUv).rg;if(e.g>0.0){
#if !defined(DISABLE_DIAG_DETECTION)
weights.rg=calculateDiagWeights(vUv,e,subsampleIndices);if(weights.r==-weights.g){
#endif
vec2 d;vec3 coords;coords.x=searchXLeft(vOffset[0].xy,vOffset[2].x);coords.y=vOffset[1].y;d.x=coords.x;float e1=texture2D(inputBuffer,coords.xy).r;coords.z=searchXRight(vOffset[0].zw,vOffset[2].y);d.y=coords.z;d=round(resolution.xx*d+-vPixCoord.xx);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.zy,vec2(1,0)).r;weights.rg=area(sqrtD,e1,e2,subsampleIndices.y);coords.y=vUv.y;detectHorizontalCornerPattern(weights.rg,coords.xyzy,d);
#if !defined(DISABLE_DIAG_DETECTION)
}else{e.r=0.0;}
#endif
}if(e.r>0.0){vec2 d;vec3 coords;coords.y=searchYUp(vOffset[1].xy,vOffset[2].z);coords.x=vOffset[0].x;d.x=coords.y;float e1=texture2D(inputBuffer,coords.xy).g;coords.z=searchYDown(vOffset[1].zw,vOffset[2].w);d.y=coords.z;d=round(resolution.yy*d-vPixCoord.yy);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.xz,vec2(0,1)).g;weights.ba=area(sqrtD,e1,e2,subsampleIndices.x);coords.x=vUv.x;detectVerticalCornerPattern(weights.ba,coords.xyxz,d);}gl_FragColor=weights;}`,l2=`uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void main(){vUv=position.xy*0.5+0.5;vPixCoord=vUv*resolution;vOffset[0]=vUv.xyxy+texelSize.xyxy*vec4(-0.25,-0.125,1.25,-0.125);vOffset[1]=vUv.xyxy+texelSize.xyxy*vec4(-0.125,-0.25,-0.125,1.25);vOffset[2]=vec4(vOffset[0].xz,vOffset[1].yw)+vec4(-2.0,2.0,-2.0,2.0)*texelSize.xxyy*MAX_SEARCH_STEPS_FLOAT;gl_Position=vec4(position.xy,1.0,1.0);}`,u2=class extends lf{constructor(e=new U,t=new U){super({name:`SMAAWeightsMaterial`,defines:{MAX_SEARCH_STEPS_INT:`16`,MAX_SEARCH_STEPS_FLOAT:`16.0`,MAX_SEARCH_STEPS_DIAG_INT:`8`,MAX_SEARCH_STEPS_DIAG_FLOAT:`8.0`,CORNER_ROUNDING:`25`,CORNER_ROUNDING_NORM:`0.25`,AREATEX_MAX_DISTANCE:`16.0`,AREATEX_MAX_DISTANCE_DIAG:`20.0`,AREATEX_PIXEL_SIZE:`(1.0 / vec2(160.0, 560.0))`,AREATEX_SUBTEX_SIZE:`(1.0 / 7.0)`,SEARCHTEX_SIZE:`vec2(66.0, 33.0)`,SEARCHTEX_PACKED_SIZE:`vec2(64.0, 16.0)`},uniforms:{inputBuffer:new Y(null),searchTexture:new Y(null),areaTexture:new Y(null),resolution:new Y(t),texelSize:new Y(e)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:c2,vertexShader:l2})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get searchTexture(){return this.uniforms.searchTexture.value}set searchTexture(e){this.uniforms.searchTexture.value=e}get areaTexture(){return this.uniforms.areaTexture.value}set areaTexture(e){this.uniforms.areaTexture.value=e}setLookupTextures(e,t){this.searchTexture=e,this.areaTexture=t}get orthogonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_INT)}set orthogonalSearchSteps(e){let t=Math.min(Math.max(e,0),112);this.defines.MAX_SEARCH_STEPS_INT=t.toFixed(`0`),this.defines.MAX_SEARCH_STEPS_FLOAT=t.toFixed(`1`),this.needsUpdate=!0}setOrthogonalSearchSteps(e){this.orthogonalSearchSteps=e}get diagonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_DIAG_INT)}set diagonalSearchSteps(e){let t=Math.min(Math.max(e,0),20);this.defines.MAX_SEARCH_STEPS_DIAG_INT=t.toFixed(`0`),this.defines.MAX_SEARCH_STEPS_DIAG_FLOAT=t.toFixed(`1`),this.needsUpdate=!0}setDiagonalSearchSteps(e){this.diagonalSearchSteps=e}get diagonalDetection(){return this.defines.DISABLE_DIAG_DETECTION===void 0}set diagonalDetection(e){e?delete this.defines.DISABLE_DIAG_DETECTION:this.defines.DISABLE_DIAG_DETECTION=`1`,this.needsUpdate=!0}isDiagonalDetectionEnabled(){return this.diagonalDetection}setDiagonalDetectionEnabled(e){this.diagonalDetection=e}get cornerRounding(){return Number(this.defines.CORNER_ROUNDING)}set cornerRounding(e){let t=Math.min(Math.max(e,0),100);this.defines.CORNER_ROUNDING=t.toFixed(`4`),this.defines.CORNER_ROUNDING_NORM=(t/100).toFixed(`4`),this.needsUpdate=!0}setCornerRounding(e){this.cornerRounding=e}get cornerDetection(){return this.defines.DISABLE_CORNER_DETECTION===void 0}set cornerDetection(e){e?delete this.defines.DISABLE_CORNER_DETECTION:this.defines.DISABLE_CORNER_DETECTION=`1`,this.needsUpdate=!0}isCornerRoundingEnabled(){return this.cornerDetection}setCornerRoundingEnabled(e){this.cornerDetection=e}setSize(e,t){let n=this.uniforms;n.texelSize.value.set(1/e,1/t),n.resolution.value.set(e,t)}},d2=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAQCAYAAACm53kpAAAAeElEQVRYR+2XSwqAMAxEJ168ePEqwRSKhIIiuHjJqiU0gWE+1CQdApcVAMUAuARaMGCX1MIL/Ow13++9lW2s3mW9MWvsnWc/2fvGygwPAN4E8QzAA4CXAB6AHjG4JTHYI1ey3pcx6FHnEfhLDOIBKAmUBK6/ANUDTlROXAHd9EC1AAAAAElFTkSuQmCC`,f2=new URL(`smaa-DFiiV4YC.png`,import.meta.url).href,p2=`uniform sampler2D weightMap;varying vec2 vOffset0;varying vec2 vOffset1;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 a;a.x=texture2D(weightMap,vOffset0).a;a.y=texture2D(weightMap,vOffset1).g;a.wz=texture2D(weightMap,uv).rb;vec4 color=inputColor;if(dot(a,vec4(1.0))>=1e-5){bool h=max(a.x,a.z)>max(a.y,a.w);vec4 blendingOffset=vec4(0.0,a.y,0.0,a.w);vec2 blendingWeight=a.yw;movec(bvec4(h),blendingOffset,vec4(a.x,0.0,a.z,0.0));movec(bvec2(h),blendingWeight,a.xz);blendingWeight/=dot(blendingWeight,vec2(1.0));vec4 blendingCoord=blendingOffset*vec4(texelSize,-texelSize)+uv.xyxy;color=blendingWeight.x*texture2D(inputBuffer,blendingCoord.xy);color+=blendingWeight.y*texture2D(inputBuffer,blendingCoord.zw);}outputColor=color;}`,m2=`varying vec2 vOffset0;varying vec2 vOffset1;void mainSupport(const in vec2 uv){vOffset0=uv+texelSize*vec2(1.0,0.0);vOffset1=uv+texelSize*vec2(0.0,1.0);}`,h2=class extends cy{constructor({blendFunction:e=Q.SRC,preset:t=i2.MEDIUM,edgeDetectionMode:n=n2.COLOR,predicationMode:r=r2.DISABLED}={}){super(`SMAAEffect`,p2,{vertexShader:m2,blendFunction:e,attributes:Ev.CONVOLUTION|Ev.DEPTH,uniforms:new Map([[`weightMap`,new Y(null)]])});let i,a;arguments.length>1&&(i=arguments[0],a=arguments[1],arguments.length>2&&(t=arguments[2]),arguments.length>3&&(n=arguments[3])),this.renderTargetEdges=new io(1,1,{depthBuffer:!1}),this.renderTargetEdges.texture.name=`SMAA.Edges`,this.renderTargetWeights=this.renderTargetEdges.clone(),this.renderTargetWeights.texture.name=`SMAA.Weights`,this.uniforms.get(`weightMap`).value=this.renderTargetWeights.texture,this.clearPass=new bv(!0,!1,!1),this.clearPass.overrideClearColor=new J(0),this.clearPass.overrideClearAlpha=1,this.edgeDetectionPass=new e2(new s2),this.edgeDetectionMaterial.edgeDetectionMode=n,this.edgeDetectionMaterial.predicationMode=r,this.weightsPass=new e2(new u2);let o=new lp;o.onLoad=()=>{let e=new to(i);e.name=`SMAA.Search`,e.magFilter=R,e.minFilter=R,e.generateMipmaps=!1,e.needsUpdate=!0,e.flipY=!0,this.weightsMaterial.searchTexture=e;let t=new to(a);t.name=`SMAA.Area`,t.magFilter=Ct,t.minFilter=Ct,t.generateMipmaps=!1,t.needsUpdate=!0,t.flipY=!1,this.weightsMaterial.areaTexture=t,this.dispatchEvent({type:`load`})},o.itemStart(`search`),o.itemStart(`area`),i!==void 0&&a!==void 0?(o.itemEnd(`search`),o.itemEnd(`area`)):typeof Image<`u`&&(i=new Image,a=new Image,i.addEventListener(`load`,()=>o.itemEnd(`search`)),a.addEventListener(`load`,()=>o.itemEnd(`area`)),i.src=d2,a.src=f2),this.applyPreset(t)}get edgesTexture(){return this.renderTargetEdges.texture}getEdgesTexture(){return this.edgesTexture}get weightsTexture(){return this.renderTargetWeights.texture}getWeightsTexture(){return this.weightsTexture}get edgeDetectionMaterial(){return this.edgeDetectionPass.fullscreenMaterial}get colorEdgesMaterial(){return this.edgeDetectionMaterial}getEdgeDetectionMaterial(){return this.edgeDetectionMaterial}get weightsMaterial(){return this.weightsPass.fullscreenMaterial}getWeightsMaterial(){return this.weightsMaterial}setEdgeDetectionThreshold(e){this.edgeDetectionMaterial.edgeDetectionThreshold=e}setOrthogonalSearchSteps(e){this.weightsMaterial.orthogonalSearchSteps=e}applyPreset(e){let t=this.edgeDetectionMaterial,n=this.weightsMaterial;switch(e){case i2.LOW:t.edgeDetectionThreshold=.15,n.orthogonalSearchSteps=4,n.diagonalDetection=!1,n.cornerDetection=!1;break;case i2.MEDIUM:t.edgeDetectionThreshold=.1,n.orthogonalSearchSteps=8,n.diagonalDetection=!1,n.cornerDetection=!1;break;case i2.HIGH:t.edgeDetectionThreshold=.1,n.orthogonalSearchSteps=16,n.diagonalSearchSteps=8,n.cornerRounding=25,n.diagonalDetection=!0,n.cornerDetection=!0;break;case i2.ULTRA:t.edgeDetectionThreshold=.05,n.orthogonalSearchSteps=32,n.diagonalSearchSteps=16,n.cornerRounding=25,n.diagonalDetection=!0,n.cornerDetection=!0}}setDepthTexture(e,t=fi){this.edgeDetectionMaterial.depthBuffer=e,this.edgeDetectionMaterial.depthPacking=t}update(e,t,n){this.clearPass.render(e,this.renderTargetEdges),this.edgeDetectionPass.render(e,t,this.renderTargetEdges),this.weightsPass.render(e,this.renderTargetEdges,this.renderTargetWeights)}setSize(e,t){this.edgeDetectionMaterial.setSize(e,t),this.weightsMaterial.setSize(e,t),this.renderTargetEdges.setSize(e,t),this.renderTargetWeights.setSize(e,t)}dispose(){let{searchTexture:e,areaTexture:t}=this.weightsMaterial;e!==null&&t!==null&&(e.dispose(),t.dispose()),super.dispose()}static get searchImageDataURL(){return d2}static get areaImageDataURL(){return f2}},g2=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,_2=`uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`,v2=class extends lf{constructor(e,t,n,r,i=!1){super({name:`EffectMaterial`,defines:{THREE_REVISION:`187`.replace(/\D+/g,``),DEPTH_PACKING:`0`,ENCODE_OUTPUT:`1`},uniforms:{inputBuffer:new Y(null),depthBuffer:new Y(null),resolution:new Y(new U),texelSize:new Y(new U),cameraNear:new Y(.3),cameraFar:new Y(1e3),aspect:new Y(1),time:new Y(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:i}),e&&this.setShaderParts(e),t&&this.setDefines(t),n&&this.setUniforms(n),this.copyCameraSettings(r)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=fi){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=g2.replace(ey.FRAGMENT_HEAD,e.get(ey.FRAGMENT_HEAD)||``).replace(ey.FRAGMENT_MAIN_UV,e.get(ey.FRAGMENT_MAIN_UV)||``).replace(ey.FRAGMENT_MAIN_IMAGE,e.get(ey.FRAGMENT_MAIN_IMAGE)||``),this.vertexShader=_2.replace(ey.VERTEX_HEAD,e.get(ey.VERTEX_HEAD)||``).replace(ey.VERTEX_MAIN_SUPPORT,e.get(ey.VERTEX_MAIN_SUPPORT)||``),this.needsUpdate=!0,this}setDefines(e){for(let t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(let t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(let t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT=`1`:delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof em?this.defines.PERSPECTIVE_CAMERA=`1`:delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){let n=this.uniforms;n.resolution.value.set(e,t),n.texelSize.value.set(1/e,1/t),n.aspect.value=e/t}static get Section(){return ey}};Number(`187`.replace(/\D+/g,``));var y2=255/256;new Float32Array([y2/256**3,y2/256**2,y2/256,y2]),new Float32Array([y2,y2/256,y2/256**2,1/256**3]);function b2(e,t,n){for(let r of t){let t=`$1`+e+r.charAt(0).toUpperCase()+r.slice(1),i=RegExp(`([^\\.])(\\b`+r+`\\b)`,`g`);for(let e of n.entries())e[1]!==null&&n.set(e[0],e[1].replace(i,t))}}function x2(e,t,n){let r=t.getFragmentShader(),i=t.getVertexShader(),a=r!==void 0&&/mainImage/.test(r),o=r!==void 0&&/mainUv/.test(r);if(n.attributes|=t.getAttributes(),r===void 0)throw Error(`Missing fragment shader (${t.name})`);if(o&&(n.attributes&Ev.CONVOLUTION)!==0)throw Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!a&&!o)throw Error(`Could not find mainImage or mainUv function (${t.name})`);{let s=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,c=n.shaderParts,l=c.get(ey.FRAGMENT_HEAD)||``,u=c.get(ey.FRAGMENT_MAIN_UV)||``,d=c.get(ey.FRAGMENT_MAIN_IMAGE)||``,f=c.get(ey.VERTEX_HEAD)||``,p=c.get(ey.VERTEX_MAIN_SUPPORT)||``,m=new Set,h=new Set;if(o&&(u+=`	${e}MainUv(UV);
`,n.uvTransformation=!0),i!==null&&/mainSupport/.test(i)){let t=/mainSupport *\([\w\s]*?uv\s*?\)/.test(i);p+=`	${e}MainSupport(`,p+=t?`vUv);
`:`);
`;for(let e of i.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let t of e[1].split(/\s*,\s*/))n.varyings.add(t),m.add(t),h.add(t);for(let e of i.matchAll(s))h.add(e[1])}for(let e of r.matchAll(s))h.add(e[1]);for(let e of t.defines.keys())h.add(e.replace(/\([\w\s,]*\)/g,``));for(let e of t.uniforms.keys())h.add(e);h.delete(`while`),h.delete(`for`),h.delete(`if`),t.uniforms.forEach((t,r)=>n.uniforms.set(e+r.charAt(0).toUpperCase()+r.slice(1),t)),t.defines.forEach((t,r)=>n.defines.set(e+r.charAt(0).toUpperCase()+r.slice(1),t));let g=new Map([[`fragment`,r],[`vertex`,i]]);b2(e,h,n.defines),b2(e,h,g),r=g.get(`fragment`),i=g.get(`vertex`);let _=t.blendMode;if(n.blendModes.set(_.blendFunction,_),a){t.inputColorSpace!==null&&t.inputColorSpace!==n.colorSpace&&(d+=t.inputColorSpace===`srgb`?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace===``?t.inputColorSpace!==null&&(n.colorSpace=t.inputColorSpace):n.colorSpace=t.outputColorSpace,d+=`${e}MainImage(color0, UV, `,(n.attributes&Ev.DEPTH)!==0&&/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/.test(r)&&(d+=`depth, `,n.readDepth=!0),d+=`color1);
	`;let i=e+`BlendOpacity`;n.uniforms.set(i,_.opacity),d+=`color0 = blend${_.blendFunction}(color0, color1, ${i});

	`,l+=`uniform float ${i};

`}if(l+=r+`
`,i!==null&&(f+=i+`
`),c.set(ey.FRAGMENT_HEAD,l),c.set(ey.FRAGMENT_MAIN_UV,u),c.set(ey.FRAGMENT_MAIN_IMAGE,d),c.set(ey.VERTEX_HEAD,f),c.set(ey.VERTEX_MAIN_SUPPORT,p),t.extensions!==null)for(let e of t.extensions)n.extensions.add(e)}}var S2=class extends pv{constructor(e,...t){super(`EffectPass`),this.fullscreenMaterial=new v2(null,null,null,e),this.listener=e=>this.handleEvent(e),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=1/0,this.timeScale=1}set mainScene(e){for(let t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(let t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){let t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(let e of this.effects)e.removeEventListener(`change`,this.listener);this.effects=e.sort((e,t)=>t.attributes-e.attributes);for(let e of this.effects)e.addEventListener(`change`,this.listener)}updateMaterial(){let e=new ty,t=0;for(let n of this.effects)if(n.blendMode.blendFunction===Q.DST)e.attributes|=n.getAttributes()&Ev.DEPTH;else if((e.attributes&n.getAttributes()&Ev.CONVOLUTION)!==0)throw Error(`Convolution effects cannot be merged (${n.name})`);else x2(`e`+t++,n,e);let n=e.shaderParts.get(ey.FRAGMENT_HEAD),r=e.shaderParts.get(ey.FRAGMENT_MAIN_IMAGE),i=e.shaderParts.get(ey.FRAGMENT_MAIN_UV),a=/\bblend\b/g;for(let t of e.blendModes.values())n+=t.getShaderCode().replace(a,`blend${t.blendFunction}`)+`
`;(e.attributes&Ev.DEPTH)===0?this.needsDepthTexture=!1:(e.readDepth&&(r=`float depth = readDepth(UV);

	`+r),this.needsDepthTexture=this.getDepthTexture()===null),e.colorSpace===`srgb`&&(r+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(i=`vec2 transformedUv = vUv;
`+i,e.defines.set(`UV`,`transformedUv`)):e.defines.set(`UV`,`vUv`),e.shaderParts.set(ey.FRAGMENT_HEAD,n),e.shaderParts.set(ey.FRAGMENT_MAIN_IMAGE,r),e.shaderParts.set(ey.FRAGMENT_MAIN_UV,i);for(let[t,n]of e.shaderParts)n!==null&&e.shaderParts.set(t,n.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=fi){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(let n of this.effects)n.setDepthTexture(e,t)}render(e,t,n,r,i){for(let n of this.effects)n.update(e,t,r);if(!this.skipRendering||this.renderToScreen){let i=this.fullscreenMaterial;i.inputBuffer=t.texture,i.time+=r*this.timeScale,e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(let n of this.effects)n.setSize(e,t)}initialize(e,t,n){this.renderer=e;for(let r of this.effects)r.initialize(e,t,n);this.updateMaterial(),n!==void 0&&n!==1009&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}dispose(){super.dispose();for(let e of this.effects)e.removeEventListener(`change`,this.listener),e.dispose()}handleEvent(e){e.type===`change`&&this.recompile()}};new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125]),new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4]),new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3]),w2(0,0,0,0),new Float32Array([0,0,0,0]),w2(0,0,0,1),new Float32Array([0,0,0,1]),w2(0,0,1,0),new Float32Array([0,0,1,0]),w2(0,0,1,1),new Float32Array([0,0,1,1]),w2(0,1,0,0),new Float32Array([0,1,0,0]),w2(0,1,0,1),new Float32Array([0,1,0,1]),w2(0,1,1,0),new Float32Array([0,1,1,0]),w2(0,1,1,1),new Float32Array([0,1,1,1]),w2(1,0,0,0),new Float32Array([1,0,0,0]),w2(1,0,0,1),new Float32Array([1,0,0,1]),w2(1,0,1,0),new Float32Array([1,0,1,0]),w2(1,0,1,1),new Float32Array([1,0,1,1]),w2(1,1,0,0),new Float32Array([1,1,0,0]),w2(1,1,0,1),new Float32Array([1,1,0,1]),w2(1,1,1,0),new Float32Array([1,1,1,0]),w2(1,1,1,1),new Float32Array([1,1,1,1]);function C2(e,t,n){return e+(t-e)*n}function w2(e,t,n,r){return C2(C2(e,t,.75),C2(n,r,.75),.875)}function T2(e,t,n=`white`,r=5){let i=Math.floor(t*e.sampleRate),a=e.createBuffer(1,i,e.sampleRate),o=a.getChannelData(0),s=d(r),c=0,l=0,u=0,f=0;for(let e=0;e<i;e++){let t=s.next()*2-1;n===`white`?o[e]=t:n===`brown`?o[e]=(c=(c+.02*t)/1.02)*3.5:(l=.99765*l+t*.099,u=.963*u+t*.2965,f=.57*f+t*1.0527,o[e]=(l+u+f+t*.1848)*.22)}let p=Math.min(2e3,i>>2);for(let e=0;e<p;e++)o[e]=o[e]*Math.sqrt(e/p)+o[i-p+e]*Math.sqrt(1-e/p);return a}var E2=(e,t,n)=>e===`engine`?t4(t,n):n4(t,n),e4=[[92,34,1,0,0],[168,46,.82,0,0],[287,62,.62,.2,0],[455,90,.4,.3,0],[790,150,.16,.3,.12],[1340,260,.05,.2,.14],[2350,520,.02,.12,.1]];function*t4(e,t,n=3){let r=d(n),i=e4.length,a=Math.floor(e*.09),o=new Float64Array(a*i),s=new Float64Array(a*i),l=new Float64Array(a),u=new Float64Array(260);yield()=>{for(let t=0;t<a;t++){let n=t/e,r=1+.16*Math.exp(-n*60);l[t]=Math.exp(-n*210);for(let e=0;e<i;e++)o[t*i+e]=Math.exp(-n*e4[e][1]),s[t*i+e]=6.2832*e4[e][0]*r*n}for(let e=0;e<260;e++)u[e]=Math.exp(-e/46)};for(let n of[1900,3600,5800,8200,10600]){let d={rpm:n};for(let t of[1,0]){let f=Math.round(e*120/n),p=Math.max(8,Math.round(e*1.1/f)),m=f*p,h=new Float32Array(m),g=c(n/11e3,0,1),_=e4.map(([,,e,n,r])=>e+t*n+g*r);for(let e=0;e<p;e++)yield()=>{let n=e*f+Math.round((r.next()-.5)*f*.018),c=(1-.22*r.next())*(t?1:.62),d=!t&&r.next()<.13?1.7:1,p=e4.map(()=>r.next()*.5);for(let e=0;e<a;e++){let a=((n+e)%m+m)%m,g=0;for(let t=0,n=e*i;t<i;t++,n++)g+=_[t]*o[n]*Math.sin(s[n]+p[t]);g+=(r.next()*2-1)*l[e]*(.5+t*.55)*d;let v=e-Math.floor(f*.5);v>0&&v<260&&(g+=(r.next()*2-1)*u[v]*.13),h[a]+=g*c*d}};yield()=>{let e=0,n=0;for(let t=0;t<m;t++)e=Math.max(e,Math.abs(h[t]));let r=1.5+t*1.5;for(let t=0;t<m;t++){let i=Math.tanh(h[t]/e*r);n+=(i-n)*.002,h[t]=(i-n)*.8}d[t?`on`:`off`]=h}}t.push(d)}}function*n4(e,t,n=6){let r=Math.floor(n*e),i=d(77);for(let a=0;a<2;a++){let a=new Float32Array(r);for(let t=0;t<38;t++)yield()=>{let t=i.range(130,420),o=i.range(500,1100),s=i.range(0,n),c=i.range(.4,1.6),l=i.range(3,7),u=i.range(.3,1),d=0,f=Math.floor(c*e),p=Math.floor(s*e);for(let n=0;n<f;n++){let i=n/e,s=Math.sin(Math.PI*n/f),c=t*(1+.05*Math.sin(i*l*6.28)+.1*s);d+=6.2832*c/e,a[(p+n)%r]+=u*s*s*(Math.sin(d)*.4+Math.sin(d*2)*.28+Math.sin(d*Math.max(1,Math.round(o/t)))*.4)*.05}};yield()=>{let e=0,n=0;for(let t=0;t<r;t++){let o=i.next()*2-1;e+=(o-e)*.12,n+=(e-n)*.02,a[t]+=(e-n)*.3*(.8+.2*Math.sin(t/r*6.2832*3))}t.push(a)}}}var r4=60/143/4,i4=e=>440*2**((e-69)/12),a4=[38,38,34,36],o4=[38,41,43,33],s4=[1,0,1,1,0,1,0,1,1,0,1,1,0,1,1,0],c4=[1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1],l4=[[0,12],[3,15],[6,17],[8,19],[11,17],[14,15]],u4=[[0,19],[4,17],[6,15],[10,12],[12,10],[14,12]],d4=class{ctx;out;level=0;bar=0;step=0;next=0;timer=0;cur=0;noise;amp;ampIn;bassF;drums;guitar;lead;pad;constructor(e,t){this.ctx=e;let n=e,r=(e,t)=>{let r=n.createGain();return r.gain.value=e,r.connect(t),r};this.out=r(1,t),this.noise=T2(n,1,`white`,9),this.drums=r(0,this.out),this.pad=r(0,this.out),this.guitar=r(0,this.out),this.lead=r(0,this.out);let i=n.createBiquadFilter();i.type=`lowpass`,i.frequency.value=3100,i.Q.value=.8;let a=n.createBiquadFilter();a.type=`peaking`,a.frequency.value=900,a.gain.value=5;let o=n.createBiquadFilter();o.type=`highpass`,o.frequency.value=95,this.amp=n.createWaveShaper();let s=new Float32Array(1024);for(let e=0;e<1024;e++)s[e]=Math.tanh((e/512-1)*7);this.amp.curve=s,this.ampIn=n.createGain(),this.ampIn.gain.value=.5,this.ampIn.connect(o).connect(this.amp).connect(a).connect(i).connect(this.guitar),this.bassF=n.createBiquadFilter(),this.bassF.type=`lowpass`,this.bassF.frequency.value=620,this.bassF.connect(this.out);let c=n.createDelay(.6),l=r(.32,c);c.delayTime.value=r4*3,this.lead.connect(c),c.connect(l),c.connect(r(.3,this.out))}start(){this.timer||=(this.next=this.ctx.currentTime+.08,this.step=this.bar=0,window.setInterval(()=>this.pump(),45))}stop(){clearInterval(this.timer),this.timer=0}pump(){let e=this.ctx;for(this.next<e.currentTime-.3&&(this.next=e.currentTime+.05);this.next<e.currentTime+.16;)this.step===0&&this.mix(),this.play(this.next),this.next+=r4*(1+(this.step%2?-.05:.05)),++this.step>=16&&(this.step=0,this.bar=(this.bar+1)%32)}mix(){let e=this.level,t=this.next;if(e===this.cur)return;e>this.cur&&e>=2&&this.crash(t,.22),this.cur=e;let n=(e,n,r=.25)=>e.gain.setTargetAtTime(n,t,r);n(this.pad,e===1?.5:.12,.6),n(this.drums,e===0?0:e===1?.55:.95),n(this.guitar,e<2?0:e===2?.15:.21),n(this.lead,e===3?.2:0)}play(e){let t=this.step,n=this.bar,r=this.cur;if(!r)return;let i=n>=16,a=(i?o4:a4)[Math.floor(n/2)%4],o=n%8==7;if(r===1){if((t===0||t===7)&&this.kick(e,.8),t===8&&this.snare(e,.5),t%2==0&&this.hat(e,t%4==2?.16:.09),(t===0||t===7||t===10)&&this.bass(e,a,r4*(t===0?5:2.5),.3),t===0&&n%2==0)for(let t of[0,7,12,n%4?14:15])this.padNote(e,a+12+t,r4*31);[3,6,11,14].includes(t)&&n%4>=2&&this.pluck(e,a+24+[0,3,7,10][(t+n)%4],.09);return}let s=i?c4:s4;if(o&&t>=8?this.tom(e,150-(t-8)*11,.5):((t===0||t===6||t===8||i&&t===10||r===3&&t===14)&&this.kick(e,t===0?1:.85),(t===4||t===12)&&this.snare(e,.85)),t%2==0&&this.hat(e,t%4==0?.24:.15,r===3&&t%4==2?.11:.035),t===0&&n%8==0&&this.crash(e,.3),s[t]&&(this.bass(e,a,r4*1.1,.36),this.chord(e,a+12,r4*(s[(t+1)%16]?.85:1.7),t%8==0?1:.7)),r===3)for(let[r,i]of n%4<2?l4:u4)r===t&&this.solo(e,a+24+i-0,r4*2.2)}env(e,t,n,r,i){let a=this.ctx.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+n),a.gain.exponentialRampToValueAtTime(1e-4,t+n+r),a.connect(i),a}osc(e,t,n,r,i,a=0){let o=this.ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,n),o.detune.value=a,o.connect(i),o.start(n),o.stop(n+r+.05),o}hiss(e,t,n,r,i,a,o=.8){let s=this.ctx.createBufferSource(),c=this.ctx.createBiquadFilter();s.buffer=this.noise,c.type=i,c.frequency.value=r,c.Q.value=o,s.connect(c).connect(this.env(n,e,.001,t,a)),s.start(e,Math.random()*.5,t+.05)}kick(e,t){this.osc(`sine`,150,e,.22,this.env(t*.9,e,.002,.2,this.drums)).frequency.exponentialRampToValueAtTime(46,e+.09),this.hiss(e,.012,t*.3,3200,`highpass`,this.drums)}snare(e,t){this.osc(`triangle`,196,e,.1,this.env(t*.42,e,.001,.09,this.drums)).frequency.exponentialRampToValueAtTime(150,e+.08),this.hiss(e,.15,t*.5,1900,`highpass`,this.drums,.6)}hat(e,t,n=.035){this.hiss(e,n,t,7800,`highpass`,this.drums)}crash(e,t){this.hiss(e,1.3,t,5200,`highpass`,this.drums,.3)}tom(e,t,n){this.osc(`sine`,t,e,.2,this.env(n,e,.002,.18,this.drums)).frequency.exponentialRampToValueAtTime(t*.6,e+.16)}bass(e,t,n,r){let i=this.env(r,e,.004,n,this.bassF);this.osc(`sawtooth`,i4(t),e,n,i),this.osc(`square`,i4(t),e,n,i,6)}chord(e,t,n,r){let i=this.env(.3*r,e,.003,n,this.ampIn);for(let[r,a]of[[0,-6],[0,7],[7,3],[12,-4]])this.osc(`sawtooth`,i4(t+r),e,n,i,a)}solo(e,t,n){let r=this.env(.5,e,.008,n,this.lead),i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=2600,i.connect(r),this.osc(`square`,i4(t),e,n,i,5),this.osc(`sawtooth`,i4(t),e,n,i,-7)}pluck(e,t,n){this.osc(`triangle`,i4(t),e,.3,this.env(n,e,.003,.28,this.out))}padNote(e,t,n){let r=this.ctx.createGain(),i=this.ctx.createBiquadFilter();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.055,e+.6),r.gain.linearRampToValueAtTime(1e-4,e+n),i.type=`lowpass`,i.frequency.setValueAtTime(500,e),i.frequency.linearRampToValueAtTime(1100,e+n*.6),i.connect(r).connect(this.pad),this.osc(`sawtooth`,i4(t),e,n,i,-8),this.osc(`sawtooth`,i4(t),e,n,i,8)}},f4=new q,p4=new q,m4=new W,h4=new W,g4=new W,_4=[new W,new W,new W,new W],v4=[new W,new W,new W,new W],y4=[new W,new W,new W,new W,new W,new W,new W,new W],b4=2,x4=.1,S4=class extends yp{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=b4,this._frameExtents.set(2,1);for(let e=0;e<b4;e++)this._cameras.push(new rm),this._matrices.push(new q),this._frustums.push(new ud),this._cascadeData.push(new no);for(;this._viewports.length<b4;)this._viewports.push(new no)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<b4;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<b4;e++){let t=e/b4,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[b4]=l,m4.setFromMatrixPosition(e.matrixWorld).negate().normalize(),h4.set(0,1,0),Math.abs(h4.dot(m4))>.99&&h4.set(0,0,1),f4.lookAt(g4.set(0,0,0),m4,h4),p4.copy(f4).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=_4[e].set(n,r,d).applyMatrix4(f),a=v4[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(p4),a.applyMatrix4(p4),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<b4;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-x4*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);g4.set(0,0,0);for(let e=0;e<4;e++)y4[e*2].lerpVectors(_4[e],v4[e],d),y4[e*2+1].lerpVectors(_4[e],v4[e],f),g4.add(y4[e*2]).add(y4[e*2+1]);g4.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,y4[e].distanceToSquared(g4)),g=Math.min(g,y4[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;g4.x=Math.round(g4.x/e)*e,g4.y=Math.round(g4.y/t)*t}g4.z=p+m,g4.applyMatrix4(f4);let v=this._cameras[e];v.position.copy(g4),v.quaternion.setFromRotationMatrix(f4),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},C4=class extends hp{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(ss.DEFAULT_UP),this.updateMatrix(),this.shadow=new S4}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},w4=5,T4=2,E4=7,e3=3,t3=Math.cos(fa.degToRad(4)),n3=class extends S4{renderer;plan=[];kept=null;fresh=!1;spare=[new rm,new q,new ud];eye=new q;sun=new W;fov=0;reach=0;constructor(e){super(),this.renderer=e,this.autoUpdate=!1,this.needsUpdate=!0}setup(e,t,n){(this.mapSize.x!==e||this.getFrameExtents().x!==n)&&(this.mapSize.set(e,e),this.getFrameExtents().set(n,1),this.map?.dispose(),this.map=null),this.reach=t,this.fresh=!1,this.needsUpdate=!0}request(e,t){this.needsUpdate=!0;let n=this.camera,r=this.getFrameExtents().x===1;if(n.near=1,n.far=r?(2*Math.sqrt(this.reach)-Math.sqrt(e.near))**2:this.reach,r)return void(this.plan=[`all`]);let i=e.matrixWorld.elements,a=this.eye.elements,o=Math.hypot(i[12]-a[12],i[13]-a[13],i[14]-a[14])<e3&&i[8]*a[8]+i[9]*a[9]+i[10]*a[10]>t3&&Math.abs(e.fov-this.fov)<2&&t.equals(this.sun);this.fresh&&o?this.plan=[`near`,`riders`]:(this.plan=[`near`,`scenery`,`riders`],this.eye.copy(e.matrixWorld),this.sun.copy(t),this.fov=e.fov),this.fresh=this.plan.length===3}parts=[];getViewportCount(){return this.plan.length||2}getCamera(e=0){return super.getCamera(Math.min(e,1))}getFrustum(e=0){return super.getFrustum(Math.min(e,1))}updateMatrices(e,t){this.parts=this.plan,this.plan=[];let n=this.parts[1]===`riders`;n&&this.swap(),super.updateMatrices(e,t),n&&this.swap(),this.parts[0]===`all`&&this._cascadeData[1].set(0,0,0,0),this.camera.layers.mask=E4}swap(){let e=this.spare;this.spare=[this._cameras[1],this._matrices[1],this._frustums[1]],[this._cameras[1],this._matrices[1],this._frustums[1]]=e}getViewport(e){let t=this.parts[e];return t===`riders`&&this.carry(e===1),this.camera.layers.mask=t===`scenery`?w4:t===`riders`?T4:E4,super.getViewport(Math.min(e,1))}carry(e){let t=this.renderer,n=this.mapSize.x,r=this.map;this.kept?.width!==n&&(this.kept?.dispose(),this.kept=new io(n,n,{format:vn,depthTexture:new xd(n,n,an)}),t.initRenderTarget(this.kept));let i=new U(n,0),a=r.depthTexture,o=this.kept.depthTexture;e?t.copyTextureToTexture(o,a,null,i):t.copyTextureToTexture(a,o,new ym(i,new U(n*2,n))),t.setRenderTarget(r)}dispose(){super.dispose(),this.kept?.dispose(),this.kept=null}},r3={QUARRY:{elev:34,azim:215,sun:0xffe2b4,sunI:4.3,zenith:2056110,horizon:0xcfdbe0,ground:9071180,fog:0xc6c8c0,fogD:.00105,envI:.62,exposure:1,clouds:.42,cloudCol:0xffffff,stars:0,flood:0,rain:0,wet:0,wind:.5,dust:1,lamps:0,bloom:.5},PINE:{elev:38,azim:150,sun:0xffe9c6,sunI:4,zenith:3963060,horizon:0xd3dfdf,ground:4870454,fog:0xb9cbc8,fogD:.0021,envI:.7,exposure:1.06,clouds:.5,cloudCol:0xffffff,stars:0,flood:0,rain:0,wet:.05,wind:.45,dust:.6,lamps:0,bloom:.55},MESA:{elev:29,azim:240,sun:0xffd9a0,sunI:4.6,zenith:1858216,horizon:0xdcdcd0,ground:0xa35a34,fog:0xdcc3a6,fogD:8e-4,envI:.6,exposure:.98,clouds:.3,cloudCol:0xfff6e6,stars:0,flood:0,rain:0,wet:0,wind:.6,dust:1.15,lamps:0,bloom:.5}},i3={CLEAR:{},MIST:{elev:17,sun:0xffdca8,sunI:3.5,zenith:8364984,horizon:0xe6e3d2,fog:0xccd3c6,fogD:.0048,envI:.82,clouds:.65,wet:.18,wind:.2,dust:.45,bloom:.8},WIND:{fogD:.0021,wind:1.6,dust:1.7,clouds:.5},CLOUD:{sunI:1.6,sun:0xe9ecee,zenith:7177110,horizon:0xc3c8c8,fog:0xb4b8b4,fogD:.0023,envI:.95,clouds:.92,cloudCol:0xd7dadb,wind:.8,dust:.8},DUSK:{elev:13,sun:0xffb872,sunI:3.9,zenith:3103380,horizon:0xf6c795,ground:8219476,fog:0xbfa585,fogD:.0012,envI:.72,exposure:1.06,clouds:.5,cloudCol:0xffdcb0,lamps:.5,bloom:.8},SUNSET:{elev:9,sun:0xff9c52,sunI:4.2,zenith:2774671,horizon:0xffb066,ground:8808266,fog:0xc99b72,fogD:.0011,envI:.74,exposure:1.1,clouds:.55,cloudCol:0xffc890,lamps:.4,bloom:.85},NIGHT:{elev:42,sun:0x9db8f2,sunI:.62,zenith:395801,horizon:1845574,ground:1052694,fog:1120819,fogD:.0021,envI:.95,exposure:1.35,clouds:.35,cloudCol:3556715,stars:1,lamps:1,bloom:1},RAIN:{sunI:.9,sun:0xd6dee6,zenith:5333102,horizon:0x9aa4a8,fog:9279643,fogD:.0042,envI:1,clouds:1,cloudCol:0xa9b2b8,rain:.6,wet:.8,wind:1,dust:.1,lamps:.55,bloom:.8},STORM:{sunI:.95,sun:0xc4d2e0,zenith:4674655,horizon:8885402,fog:7635594,fogD:.0058,envI:1.3,exposure:1.36,clouds:1,cloudCol:7963788,rain:1,wet:1,wind:1.8,dust:0,lamps:1,bloom:1}},a3={MESA:{ground:6045736,flood:.6},QUARRY:{sunI:1.5,horizon:2767711,ground:2303534,envI:1.3},PINE:{sunI:1.7,horizon:2900056,ground:2107434,envI:1.5}};function o3(e,t){return{...r3[e],...i3[t],...t===`NIGHT`?a3[e]:null}}var s3=new J,c3=new J,l3=new Set([`sun`,`zenith`,`horizon`,`ground`,`fog`,`cloudCol`]);function u3(e){let t=fa.degToRad(e.elev),n=fa.degToRad(e.azim);return new W(Math.sin(n)*Math.cos(t),Math.sin(t),Math.cos(n)*Math.cos(t))}var d3=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,f3=`
varying vec3 vDir;
uniform vec3 uSunDir, uSun, uZenith, uHorizon, uGround, uCloud, uFog;
uniform float uTime, uClouds, uStars, uWind, uDisc, uLow;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 6; i++) { s += noise(p) * a; p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; } return s; }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float mu = dot(d, uSunDir);
  // with the sun low, red gives way first and blue last, so orange turns to blue through pale green and not through mauve
  vec3 col = mix(uHorizon, uZenith, pow(vec3(clamp(h * 1.18 + .02, 0., 1.)), .52 * mix(vec3(1.), vec3(.6, .84, 1.06), uLow)));
  // sun-side warmth and forward scattering
  float low = exp(-max(h, 0.) * 5.);
  col += uSun * (pow(max(mu, 0.), 5.) * .16 * low + pow(max(mu, 0.), 48.) * .3 + pow(max(mu, 0.), 420.) * .8);
  if (uStars > 0. && h > 0.) {
    vec2 q = d.xz / (h + .35) * 130.; vec2 id = floor(q); vec2 f = fract(q) - .5;
    float r = hash(id); float tw = .6 + .4 * sin(uTime * 2. + r * 40.);
    col += vec3(.9, .95, 1.) * step(.986, r) * smoothstep(.22, 0., length(f + (vec2(hash(id + 3.), hash(id + 7.)) - .5) * .5)) * tw * uStars * smoothstep(.02, .35, h) * 1.4;
  }
  if (h > .005) {
    vec2 p = d.xz / (h + .11) * 1.35 + vec2(uTime * .0045 * (1. + uWind), uTime * .002);
    float n = fbm(p) + .22 * fbm(p * 3.1 + 9.);
    float cover = smoothstep(.98 - uClouds * .62, 1.18 - uClouds * .38, n + .1);
    float lit = fbm(p + uSunDir.xz * .16) + .22 * fbm(p * 3.1 + 9.);
    float shade = clamp(.72 + (n - lit) * 2.6, .32, 1.25);
    vec3 cc = uCloud * shade + uSun * pow(max(mu, 0.), 8.) * .35 * (1. - cover * .5);
    col = mix(col, cc * mix(.55, 1., clamp(length(uSun), 0., 1.)), cover * smoothstep(.005, .16, h) * .92);
  }
  col += uSun * uDisc * smoothstep(.99965, .99985, mu) * 28. * (1. - uClouds * .7);
  col = mix(col, uFog + uSun * pow(max(mu, 0.), 6.) * .3, exp(-max(h, 0.) * 22.) * .85);
  if (h < 0.) col = mix(uFog, uGround, smoothstep(-.02, -.3, h));
  gl_FragColor = vec4(col, 1.);
}`,p3=class{renderer;scene;mesh;mat;sun=new C4(0xffffff,4);shadow;sunDir=new W(0,1,0);look;env=null;pm;envScene=new _s;constructor(e,t){this.renderer=e,this.scene=t,this.mat=new lf({vertexShader:d3,fragmentShader:f3,side:1,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1,uniforms:{uSunDir:{value:this.sunDir},uSun:{value:new J},uZenith:{value:new J},uHorizon:{value:new J},uGround:{value:new J},uCloud:{value:new J},uFog:{value:new J},uTime:{value:0},uClouds:{value:0},uStars:{value:0},uWind:{value:0},uDisc:{value:1},uLow:{value:0}}}),this.mesh=new cu(new ef(10,48,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,t.add(this.mesh,this.sun),this.sun.shadow=this.shadow=new n3(e),this.sun.castShadow=!0,this.sun.shadow.bias=-1e-4,this.sun.shadow.normalBias=.015,this.pm=new mh(e),t.fog=new gs(0xffffff,.001)}setShadow(e,t,n){this.sun.castShadow=e>0,e&&this.shadow.setup(e,t,n)}apply(e,t=!0){this.look=e,this.sunDir.copy(u3(e));let n=this.mat.uniforms;n.uSun.value.set(e.sun).multiplyScalar(Math.min(1,e.sunI/3.4)),n.uZenith.value.set(e.zenith),n.uHorizon.value.set(e.horizon),n.uGround.value.set(e.ground),n.uCloud.value.set(e.cloudCol),n.uFog.value.set(e.fog),n.uClouds.value=e.clouds,n.uStars.value=e.stars,n.uWind.value=e.wind,n.uLow.value=fa.smoothstep(24-e.elev,0,12),this.sun.color.set(e.sun),this.sun.intensity=e.sunI;let r=this.scene.fog;r.color.set(e.fog),r.density=e.fogD,this.scene.environmentIntensity=e.envI*2.1,this.renderer.toneMappingExposure=e.exposure,t&&this.rebuildEnv(),this.sun.position.copy(this.sunDir).multiplyScalar(500)}filters(){let e=this.pm,t=e._renderer,n=new Set,r=Object.create(t);return r.setRenderTarget=r.clear=()=>void 0,r.render=e=>e.traverse(e=>e.material&&n.add(e.material)),e._renderer=r,this.env??=this.pm.fromScene(new _s,.015),e._renderer=t,this.scene.environment=this.env.texture,[...n]}prime(){this.use(this.pm.fromScene(new _s,.015))}use(e){this.scene.environment=e.texture,this.env?.dispose(),this.env=e}rebuildEnv(){this.mat.uniforms.uDisc.value=0,this.envScene.add(this.mesh);let e=this.pm.fromScene(this.envScene,.015,.1,50);this.scene.add(this.mesh),this.mat.uniforms.uDisc.value=1,this.use(e)}update(e,t){this.mat.uniforms.uTime.value=e,this.shadow.request(t,this.sunDir)}dispose(){this.env?.dispose(),this.pm.dispose(),this.scene.remove(this.mesh,this.sun),this.shadow.dispose(),this.mat.dispose()}},m3=!1,h3={uTime:{value:0},uWind:{value:.5},uWet:{value:0},uSurf:{value:null},uDust:{value:new J(0x9a7450)}};async function g3(e){let t=new Uint8Array(e);return t[0]===31&&t[1]===139?new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()):t}var _3=`paint1.paint2.paint3.plastic.rubber.engine.alloy.frame.anodized.steel.titanium.seat.plate.jersey.jersey2.pants.pants2.boot.boot2.glove.helmet.helmet2.goggle.lens.strap.peak`.split(`.`),v3=[`chassis`,`steer`,`forkLower`,`wheelF`,`swingarm`,`wheelR`],y3=[`none`,`paint`,`steel`,`rust`,`wood`,`bark`,`birch`,`straw`,`concrete`,`tin`,`cloth`,`rubber`,`gravel`,`rock`,`shingle`,`rings`,`cactus`],b3={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array},x3={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},S3={5120:127,5121:255,5122:32767,5123:65535},C3=class{glb;json;start;constructor(e){this.glb=e;let t=new DataView(e.buffer,e.byteOffset).getUint32(12,!0);this.json=JSON.parse(new TextDecoder().decode(e.subarray(20,20+t))),this.start=e.byteOffset+28+t}column(e){let t=this.json.accessors[e],n=x3[t.type];return{v:new b3[t.componentType](this.glb.buffer,this.start+this.json.bufferViews[t.bufferView].byteOffset,t.count*n),w:n,n:t.count,one:S3[t.componentType]}}get models(){let{nodes:e,meshes:t,scenes:n}=this.json;return n[0].nodes.map(n=>({node:e[n],prims:e[n].mesh===void 0?[]:t[e[n].mesh].primitives}))}name=e=>this.json.materials[e.material].name},w3=e=>({rgb:[1,1,1],a:Math.max(0,_3.indexOf(e.name)),b:0}),T3=e=>{let{baseColorFactor:t=[1,1,1],metallicFactor:n=1,roughnessFactor:r=1}=e.pbrMetallicRoughness??{},i=[``,`p_shirt`,`p_skin`,`p_pants`,`p_hair`].indexOf(e.name.split(`|`)[0]);return{rgb:i>1?[1,1,1]:t,a:e.name.startsWith(`p_lamp`)?-1:Math.max(0,i)*2+Math.min(.98,r),b:n,layer:(e=>Math.max(0,y3.indexOf(e.split(`|`)[1]??`none`)))(e.name)}},E3=(e,t)=>e>65535?new Uint32Array(t):new Uint16Array(t);function e6(e){let t=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0,s=0;for(let s=0;s<e.length;s+=3){let c=e[s],l=e[s+1],u=e[s+2];c<t&&(t=c),l<n&&(n=l),u<r&&(r=u),c>i&&(i=c),l>a&&(a=l),u>o&&(o=u)}let c=(t+i)*.5,l=(n+a)*.5,u=(r+o)*.5;for(let t=0;t<e.length;t+=3){let n=c-e[t],r=l-e[t+1],i=u-e[t+2],a=n*n+r*r+i*i;a>s&&(s=a)}return{box:[t,n,r,i,a,o],ball:[c,l,u,Math.sqrt(s)]}}var t6=e=>({...e,...e6(e.at.position[0])});function n6(e,t,n){let r=t=>e.json.accessors[t].count,i=0,a=0;for(let e of t)i+=r(e.attributes.POSITION),a+=r(e.indices);let o=t.map(t=>n(e.json.materials[t.material])),s=`JOINTS_0`in t[0].attributes,c=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*2),d=new Float32Array(i*3),f=new Float32Array(i*2),p=o[0].layer===void 0?null:new Float32Array(i*2),m=new Uint8Array(s?i*4:0),h=new Float32Array(s?i*4:0),g=E3(i,a),_=(e,t,n,r)=>{let i=r.length/2;for(let a=0;a<n.length;a++)e[t+a]=r[a%i]+n[a]*r[i+a%i]},v=(e,t,{v:n,one:r})=>{for(let i=0;i<n.length;i++)e[t+i]=n[i]/r},y=0,b=0;return t.forEach(({attributes:t,indices:n,extras:{q:i}},a)=>{let x=r(t.POSITION),{rgb:[S,C,w],a:T,b:E,layer:D}=o[a],O=t.COLOR_0===void 0?null:e.column(t.COLOR_0);_(c,y*3,e.column(t.POSITION).v,i.position),v(l,y*3,e.column(t.NORMAL)),t.TEXCOORD_0!==void 0&&_(u,y*2,e.column(t.TEXCOORD_0).v,i.uv);for(let e=0,t=y;e<x;e++,t++){let n=O?Math.fround(O.v[e*O.w]/O.one):1;d[t*3]=S*n,d[t*3+1]=C*n,d[t*3+2]=w*n,f[t*2]=T,f[t*2+1]=E,p&&(p[t*2]=D,p[t*2+1]=n)}if(s){m.set(e.column(t.JOINTS_0).v,y*4);let{v:n,one:r}=e.column(t.WEIGHTS_0);for(let e=0,t=y*4;e<n.length;e+=4){let i=n[e]+n[e+1]+n[e+2]+n[e+3];for(let a=0;a<4;a++)h[t++]=i?Math.round(n[e+a]/i*r)/r:+!a}}let{v:k}=e.column(n);for(let e=0;e<k.length;e++)g[b++]=k[e]+y;y+=x}),t6({at:{position:[c,3],normal:[l,3],uv:[u,2],color:[d,3],aAux:[f,2],...p&&{aSurf:[p,2]},...s&&{skinIndex:[m,4],skinWeight:[h,4]}},idx:g})}function r6(e){let t={},n=e=>e.at.position[0].length/3,r=E3(e.reduce((e,t)=>e+n(t),0),e.reduce((e,t)=>e+t.idx.length,0));for(let[n,[r,i]]of Object.entries(e[0].at)){let a=e.reduce((e,t)=>e+t.at[n][0].length,0),o=r instanceof Uint8Array?new Uint8Array(a):new Float32Array(a),s=0;for(let t of e)o.set(t.at[n][0],s),s+=t.at[n][0].length;t[n]=[o,i]}let i=0,a=0;for(let t of e){for(let e of t.idx)r[i++]=e+a;a+=n(t)}return{at:t,idx:r}}var i6=(e,t)=>({...t6(r6([e,t])),lod:[e.idx.length,t.idx.length]});function a6(e){let t=r6(e),n=t.at.position[0].length/3,r=new Uint8Array(n*4),i=new Float32Array(n*4),a=0;return e.forEach((e,t)=>{for(let n=a+e.at.position[0].length/3;a<n;a++)r[a*4]=t,i[a*4]=1}),t6({...t,at:{...t.at,skinIndex:[r,4],skinWeight:[i,4]}})}function o6({at:e,idx:t}){let n={};for(let[r,[i,a]]of Object.entries(e)){let e=new Float32Array(t.length*a);for(let n=0,r=0;n<t.length;n++)for(let o=0;o<a;o++)e[r++]=i[t[n]*a+o];n[r]=[e,a]}let r=n.uv[0];for(let e=0;e<r.length;e+=6){let t=r[e],n=r[e+1];if((r[e+2]-t)*(r[e+5]-n)-(r[e+3]-n)*(r[e+4]-t)>1e-9)for(let t=0;t<6;t+=2)r[e+t]=1-r[e+t]}return t6({at:n,idx:null})}function s6(e){let t={};for(let{node:n,prims:r}of e.models)t[n.name]=n6(e,r,w3);let n=t.chassis.at.uv[0],r=t.chassis.at.aAux[0],i=_3.indexOf(`plate`);for(let e=0;e<n.length;e+=2)r[e]===i&&(n[e]=n[e]<.5?.5-n[e]:1.5-n[e]);return t}var c6={bike:function([e,t]){let n=s6(e),r=s6(t),i={};for(let{node:t}of e.models)i[t.name]={position:t.translation??[0,0,0],quaternion:t.rotation??[0,0,0,1]};return{shape:i6(a6(v3.map(e=>n[e])),a6(v3.map(e=>r[e]??n[e]))),rest:i}},rider:function([e,t]){let n=({json:e})=>{let t=e.nodes.find(e=>e.skin!==void 0);return{prims:e.meshes[t.mesh].primitives,joints:e.skins[t.skin].joints.map(t=>e.nodes[t])}},{prims:r,joints:i}=n(e),a=e.json.nodes[e.json.scenes[0].nodes[0]];if(i.some(e=>e.children)||a.translation||a.rotation||a.scale)throw Error(`the rider has joints that hang from others`);return{shape:i6(n6(e,r,w3),n6(t,n(t).prims,w3)),bones:i.map(e=>({name:e.name,at:e.translation??[0,0,0]}))}},nature:function([e]){let t={};for(let{node:n,prims:r}of e.models){let[i,a]=[!0,!1].map(t=>r.filter(n=>e.name(n)===`foliage`===t));t[n.name]={leaf:i.length?n6(e,i,()=>({rgb:[1,1,1],a:.8,b:0})):null,solid:a.length?n6(e,a,T3):null}}return t},props:function([e]){let t={};for(let{node:n,prims:r}of e.models){let[i,a]=[!0,!1].map(t=>r.filter(n=>e.name(n).startsWith(`p_vinyl`)===t)),o=a.length?n6(e,a,T3):null,s=i.length?o6(n6(e,i,T3)):null,c=[o,s].flatMap(e=>e?[e.box]:[]),l=[0,1,2].map(e=>c.length?Math.max(...c.map(t=>t[e+3]))-Math.min(...c.map(t=>t[e])):0);t[n.name]={solid:o,vinyl:s,shirt:r.some(t=>e.name(t).startsWith(`p_shirt`)),size:l}}for(let e of Object.keys(t)){let n=t[e+`_lod`],r=t[e];n&&(n.solid&&r.solid&&(r.solid=i6(r.solid,n.solid)),delete t[e+`_lod`])}return t}},l6=[{make:`nature`,files:[`nature`]},{make:`props`,files:[`buildings`]},{make:`props`,files:[`machines`]},{make:`bike`,files:[`bike`,`bike_lod`]},{make:`rider`,files:[`rider`,`rider_lod`]},{make:`props`,files:[`people`]},{make:`props`,files:[`props`]}];async function u6(e,t){return{[e]:c6[e]((await Promise.all(t.map(g3))).map(e=>new C3(function(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength).getUint32(12,!0),n=28+t,r=JSON.parse(new TextDecoder().decode(e.subarray(20,20+t))),i=e.slice();for(let t of r.bufferViews){if(!t.extras?.f)continue;let[r,a]=t.extras.f,o=t.byteLength/a,s=o/r,c=n+t.byteOffset,l=a===1?i.subarray(c,c+o):a===2?new Uint16Array(i.buffer,c,o):new Uint32Array(i.buffer,c,o);for(let t=0;t<r;t++){let n=c+t*a*s,i=0,o=n+s,u=o+s,d=u+s;if(a===1)for(let a=t;n<o;a+=r){let t=e[n++];l[a]=i+=t>>>1^-(t&1)}else if(a===2)for(let a=t,c=0;c<s;c++,a+=r){let t=e[n+c]|e[o+c]<<8;l[a]=i+=t>>>1^-(t&1)}else for(let a=t,c=0;c<s;c++,a+=r){let t=e[n+c]|e[o+c]<<8|e[u+c]<<16|e[d+c]<<24;l[a]=i=i+(t>>>1^-(t&1))|0}}}return i}(e))))}}var d6=y3.indexOf(`rock`);async function f6(e){let t=y3.length,{data:n,n:r}=await new Promise((n,r)=>{let i=new Worker(new URL(new URL(`surface.worker-Bw93Hz2F.js`,import.meta.url).href,``+import.meta.url),{type:`module`});i.onmessage=e=>(i.terminate(),e.data.error?r(Error(e.data.error)):n(e.data)),i.onerror=t=>(i.terminate(),r(Error(t.message||`could not unpack ${e}`))),i.postMessage({url:new URL(e,location.href).href,depth:t})}),i=new ao(n,r,r,t);return i.format=hn,i.wrapS=i.wrapT=vt,i.minFilter=Tt,i.magFilter=Ct,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}var p6=`
uniform sampler2DArray uSurf;
vec4 surfaceAt(vec2 uv, float layer, out vec2 g) {
  vec3 q = vec3(uv, layer); vec4 t = texture(uSurf, q);
  g = vec2(texture(uSurf, q + vec3(1. / 512., 0., 0.)).a, texture(uSurf, q + vec3(0., 1. / 512., 0.)).a) - t.a;
  return vec4(t.rgb * t.rgb * 2., t.a);
}
// tilt a normal by the relief, using how the picture lies on the surface
vec3 relief(vec3 n, vec3 view, vec2 uv, vec2 g) {
  vec3 px = dFdx(view), py = dFdy(view); vec2 ux = dFdx(uv), uy = dFdy(uv);
  vec3 a = cross(py, n), b = cross(n, px), t = a * ux.x + b * uy.x, s = a * ux.y + b * uy.y;
  float k = inversesqrt(max(max(dot(t, t), dot(s, s)), 1e-20));
  return normalize(n - (t * g.x + s * g.y) * k);
}`,m6=(e,t)=>t?e.setDrawRange(e.userData.lod[0],e.userData.lod[1]):e.setDrawRange(0,e.userData.lod[0]);function h6(e){let t=new dl,[n,r,i,a]=e.ball;for(let[n,[r,i]]of Object.entries(e.at))t.setAttribute(n,new Cc(r,i));return e.idx&&t.setIndex(new Cc(e.idx,1)),t.boundingBox=new ac(new W().fromArray(e.box),new W().fromArray(e.box,3)),t.boundingSphere=new rl(new W(n,r,i),a),e.lod&&(t.userData.lod=e.lod,m6(t,0)),t}var g6=e=>e&&h6(e),_6=class{helper=null;waiting=new Map;last=0;constructor(){try{this.helper=new Worker(new URL(new URL(`models.worker-B84LFS8r.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),this.helper.onmessage=({data:e})=>{let t=this.waiting.get(e.id);this.waiting.delete(e.id),`error`in e?t?.fail(Error(e.error)):t?.ok(e.made)},this.helper.onerror=e=>{this.dispose();for(let t of this.waiting.values())t.fail(Error(e.message||`the helper stopped`));this.waiting.clear()}}catch{}}async unpack(e,t){let{helper:n}=this;if(n)try{return await new Promise((r,i)=>{this.waiting.set(++this.last,{ok:r,fail:i}),n.postMessage({id:this.last,make:e,files:t})})}catch(e){console.warn(`Unpacking models in the page:`,e)}return u6(e,t)}dispose(){this.helper?.terminate(),this.helper=null}};async function v6(e){let t=`./models/${e}.bin`,n=await fetch(t);if(!n.ok)throw Error(`${n.status} ${t}`);return n.arrayBuffer()}var y6=class{bike;rider;props={};nature={};foliage;async load(e){let t=new _6,n=0,r=t=>(e(++n/(l6.length+2)),t),[i,a]=await Promise.all([new mp().loadAsync(`./textures/foliage.webp`).then(r),f6(`./textures/surface.webp`).then(r),...l6.map(async({make:e,files:n})=>r(this.add(await t.unpack(e,await Promise.all(n.map(v6))))))]);t.dispose(),h3.uSurf.value=a,i.colorSpace=pi,i.flipY=!1,i.anisotropy=4,i.generateMipmaps=!0,this.foliage=i}add({bike:e,rider:t,nature:n,props:r}){e&&(this.bike={geo:h6(e.shape),rest:Object.fromEntries(Object.entries(e.rest).map(([e,t])=>[e,{position:new W().fromArray(t.position),quaternion:new pa().fromArray(t.quaternion)}]))}),t&&(this.rider={geo:h6(t.shape),bones:t.bones.map(e=>({name:e.name,at:new W().fromArray(e.at)}))});for(let[e,t]of Object.entries(n??{}))this.nature[e]={leaf:g6(t.leaf),solid:g6(t.solid)};for(let[e,t]of Object.entries(r??{}))this.props[e]={solid:g6(t.solid),vinyl:g6(t.vinyl),shirt:t.shirt,size:new W().fromArray(t.size)}}},b6=`"Archivo Variable", Archivo, "Arial Narrow", sans-serif`;function x6(e,t,n,r,i,a={}){e.save(),e.translate(n,r),e.font=`${a.weight??900} ${i}px ${b6}`,e.textBaseline=`middle`,e.textAlign=`left`;let o=a.stretch??1,s=e.measureText(t).width,c=1;a.max&&s*o>a.max&&(c=a.max/(s*o)),o*=c;let l=s*o,u=a.align===`center`?-l/2:a.align===`right`?-l:0;e.transform(1,0,a.skew??0,1,0,0),e.translate(u,0),e.scale(o,1),a.stroke&&(e.lineJoin=`round`,e.strokeStyle=a.stroke,e.lineWidth=a.sw??i*.12,e.strokeText(t,0,0)),e.fillStyle=a.fill??`#000`,e.fillText(t,0,0),e.restore()}function S6(e,t,n,r=!0){let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=i.getContext(`2d`);n(a);let o=new xu;return o.image=function(e,t,n){let r=e,i=null;return{width:t,height:n,get data(){return r&&(i=new Uint8Array(r.getImageData(0,0,t,n).data.buffer)),r=null,i}}}(a,e,t),o.needsUpdate=!0,o.colorSpace=pi,o.magFilter=Ct,o.minFilter=Tt,o.anisotropy=8,o.generateMipmaps=r,r||(o.minFilter=Ct),o}var C6=(e,t,n,r,i,a,o=`#111417`,s=`#f6f4ec`)=>{for(let c=0;c<r;c++)for(let r=0;r<i;r++)e.fillStyle=(c+r)%2?o:s,e.fillRect(t+c*a,n+r*a,a+.5,a+.5)},w6=[{name:`Dustline`,tag:`Moto parts`,bg:`#e39a32`,ink:`#1b2430`,alt:`#f6f4ec`},{name:`Wildbrush`,tag:`Trail supply`,bg:`#2f6b48`,ink:`#f1e6c0`,alt:`#e8d8a8`},{name:`Sundown`,tag:`Racing fuel`,bg:`#1d1a24`,ink:`#f3507a`,alt:`#ffb45a`},{name:`Riding Dirty`,tag:`Red Mesa district series`,bg:`#e4322b`,ink:`#f6f4ec`,alt:`#ffc61a`},{name:`Holeshot`,tag:`Tire works`,bg:`#f6f4ec`,ink:`#1b2430`,alt:`#e4322b`},{name:`Ironhide`,tag:`Boots and gloves`,bg:`#1f5fd6`,ink:`#f6f4ec`,alt:`#ffc61a`}];function T6(e,t,n,r,i=0){e.fillStyle=t.bg,e.fillRect(0,0,n,r),e.save(),e.fillStyle=t.alt,e.globalAlpha=.95,i===0?(e.beginPath(),e.moveTo(n*.86,0),e.lineTo(n*.93,0),e.lineTo(n*.85,r),e.lineTo(n*.78,r),e.fill(),e.beginPath(),e.moveTo(n*.96,0),e.lineTo(n,0),e.lineTo(n*.92,r),e.lineTo(n*.88,r),e.fill()):e.fillRect(0,r*.84,n,r*.16),e.restore(),x6(e,t.name,n*.05,r*(i?.42:.45),r*.5,{stretch:1.12,skew:-.14,max:n*.7,fill:t.ink}),x6(e,t.tag,n*.06,r*(i?.72:.8),r*.15,{weight:600,max:n*.6,fill:t.ink})}var E6=new Map;function eb(e,t,n){let r=`${e}|${t}|${n.id}`,i=E6.get(r);if(i)return i;let a=w6[t%w6.length],o;switch(e){case`banner`:o=S6(1024,256,e=>T6(e,a,1024,256));break;case`arrow`:o=S6(512,192,e=>{e.fillStyle=`#ffc61a`,e.fillRect(0,0,512,192),e.fillStyle=`#16191d`,t%2==0&&e.setTransform(-1,0,0,1,512,0);for(let t=0;t<3;t++){let n=52+t*148;e.beginPath();for(let[t,r]of[[0,22],[58,22],[122,96],[58,170],[0,170],[64,96]])e.lineTo(n+t,r);e.fill()}});break;case`tuffblock`:o=S6(512,256,e=>{e.fillStyle=t%2?`#e4322b`:`#f6f4ec`,e.fillRect(0,0,512,256),x6(e,t%2?`Sundown`:`Riding Dirty`,256,150,88,{align:`center`,stretch:1.05,skew:-.14,max:430,fill:t%2?`#f6f4ec`:`#e4322b`})});break;case`flag`:o=S6(256,1024,e=>{e.fillStyle=t%2?`#1f5fd6`:`#e4322b`,e.fillRect(0,0,256,1024),e.fillStyle=`#ffc61a`,e.fillRect(0,780,256,60),e.save(),e.translate(128,400),e.rotate(Math.PI/2),x6(e,`Riding Dirty`,0,0,150,{align:`center`,skew:-.14,max:640,fill:`#f6f4ec`}),e.restore()});break;case`gantry`:o=S6(2048,320,e=>{e.fillStyle=`#1b2430`,e.fillRect(0,0,2048,320),C6(e,0,0,5,5,64),C6(e,1728,0,5,5,64),x6(e,n.name,1024,140,200,{align:`center`,stretch:1.12,skew:-.14,max:1240,fill:`#f6f4ec`}),x6(e,`Red Mesa district series`,1024,268,58,{align:`center`,weight:600,fill:`#ffc61a`})});break;case`arch`:o=S6(2048,256,e=>{e.fillStyle=`#ffc61a`,e.fillRect(0,0,2048,256);for(let t of[120,1770])C6(e,t,0,4,8,32);x6(e,`Finish`,1024,128,190,{align:`center`,stretch:1.3,skew:-.14,fill:`#1b2430`})});break;case`grandstand`:o=S6(2048,128,e=>{for(let n=0;n<4;n++)e.save(),e.beginPath(),e.rect(n*512,0,512,128),e.clip(),e.translate(n*512,0),T6(e,w6[(t+n)%w6.length],512,128,0),e.restore()});break;case`canopy`:o=S6(256,256,e=>{e.fillStyle=a.bg,e.fillRect(0,0,256,256),e.fillStyle=a.alt,e.fillRect(0,170,256,30),x6(e,a.name,128,226,50,{align:`center`,max:220,skew:-.14,fill:a.ink})});break;case`van`:o=S6(1024,512,e=>{e.fillStyle=`#f3f1ea`,e.fillRect(0,0,1024,512),e.fillStyle=a.bg,e.beginPath(),e.moveTo(0,512),e.lineTo(0,220),e.lineTo(1024,360),e.lineTo(1024,512),e.fill(),e.fillStyle=a.alt,e.beginPath(),e.moveTo(0,220),e.lineTo(0,180),e.lineTo(1024,330),e.lineTo(1024,360),e.fill(),x6(e,a.name,512,170,170,{align:`center`,skew:-.14,max:860,fill:`#1b2430`})});break;case`tower`:o=S6(512,128,e=>{e.fillStyle=`#f6f4ec`,e.fillRect(0,0,512,128),x6(e,`Race control`,256,66,80,{align:`center`,max:460,fill:`#1b2430`})});break;case`board`:o=S6(1024,512,e=>t%3==2?tb(e,n.name):T6(e,w6[t%3==0?4:0],1024,512,1));break;default:o=S6(64,64,e=>{e.fillStyle=`#f6f4ec`,e.fillRect(0,0,64,64)})}return E6.set(r,o),o}function tb(e,t){e.fillStyle=`#29402e`,e.fillRect(0,0,1024,512),e.strokeStyle=`#efe6cc`,e.lineWidth=14,e.strokeRect(26,26,972,460),x6(e,t,512,210,170,{align:`center`,weight:800,max:860,fill:`#efe6cc`}),x6(e,`Riders ahead. Keep off the course.`,512,370,54,{align:`center`,weight:500,max:860,fill:`#efe6cc`})}var nb={across:4,down:3,w:128,h:48},rb=null;function ib(){let{across:e,down:t,w:n,h:r}=nb;return rb??=S6(n*e,r*t,i=>{i.fillStyle=`#ffc61a`,i.fillRect(0,0,n*e,r*t);for(let a=0;a<e*t;a++)x6(i,String(a+1),a%e*n+64,Math.floor(a/e)*r+26,42,{align:`center`,fill:`#1b2430`})})}var ab={NONE:{text:``,color:`#ffffff`},DUSTLINE:{text:`Dustline`,color:`#ffb52d`},WILDBRUSH:{text:`Wildbrush`,color:`#7dd28f`},SUNDOWN:{text:`Sundown`,color:`#f3708e`},IRONHIDE:{text:`Ironhide`,color:`#7fb0ff`}};function ob(e,t=1024){return S6(t,t,n=>{let r=t/1024;n.scale(r,r);let i=(e,t,r,i)=>{n.save(),n.beginPath(),n.rect(e*512,t*512,512,512),n.clip(),n.translate(e*512,t*512),n.fillStyle=r,n.fillRect(0,0,512,512),i(),n.restore()},a=String(e.number),o=ab[e.sponsor];i(0,0,e.plate,()=>{n.fillStyle=e.paint,n.fillRect(0,0,512,66),x6(n,a,256,300,a.length>2?260:340,{align:`center`,stretch:.92,max:400,fill:e.ink}),o.text&&x6(n,o.text,256,38,50,{align:`center`,max:320,fill:de(e.paint)})}),i(1,0,e.plate,()=>{n.fillStyle=e.paint,n.beginPath(),n.moveTo(0,0),n.lineTo(120,0),n.lineTo(40,512),n.lineTo(0,512),n.fill(),n.fillStyle=e.accent,n.beginPath(),n.moveTo(120,0),n.lineTo(146,0),n.lineTo(66,512),n.lineTo(40,512),n.fill(),x6(n,a,290,250,a.length>2?250:330,{align:`center`,stretch:.9,skew:-.1,max:330,fill:e.ink})}),i(0,1,e.paint,()=>{(function(e,t,n,r,i,a){switch(e.save(),t){case`CLEAN`:e.fillStyle=i,e.beginPath(),e.moveTo(0,r),e.lineTo(0,r*.7),e.lineTo(n,r*.42),e.lineTo(n,r),e.fill();break;case`STRIPES`:for(let t=0;t<3;t++){e.fillStyle=t%2?a:i,e.beginPath();let o=r*(.52+t*.17);e.moveTo(0,o+r*.2),e.lineTo(n,o-r*.12),e.lineTo(n,o-r*.01),e.lineTo(0,o+r*.31),e.fill()}break;case`CHECKERS`:{let t=r/9;for(let r=0;r<n/t;r++)for(let a=0;a<9;a++)(r+a)%2||r*t<n*(.3+.05*((r*7+a*3)%5))||(e.fillStyle=i,e.fillRect(r*t,a*t,t,t));break}case`TOPO`:e.strokeStyle=i,e.lineWidth=r*.022;for(let t=1;t<9;t++){e.beginPath();for(let i=0;i<=64;i++){let a=i/64*Math.PI*2,o=t*r*.085*(1+.18*Math.sin(a*3+1)+.1*Math.sin(a*5+t*.4)),s=n*.66+Math.cos(a)*o*1.5,c=r*.6+Math.sin(a)*o;i?e.lineTo(s,c):e.moveTo(s,c)}e.stroke()}break;case`LIGHTNING`:e.fillStyle=i,e.beginPath();for(let[t,i]of[[0,.95],[.42,.42],[.36,.62],[.74,.28],[.66,.52],[1,.12],[1,.34],[.6,.78],[.68,.56],[.3,.96],[.38,.72],[.12,1]])e.lineTo(t*n,i*r);e.fill()}e.restore()})(n,e.decal,512,512,e.second,e.accent),x6(n,o.text||`Mesa`,256,190,130,{align:`center`,stretch:1.05,skew:-.16,max:400,fill:o.text?o.color:de(e.paint),stroke:o.text?`#15191f`:void 0,sw:16})})})}var sb={paint1:[null,.3,0],paint2:[null,.3,0],paint3:[null,.34,0],plastic:[1513756,.46,0],rubber:[1513242,.93,0],engine:[3487805,.5,.65],alloy:[0xb3b7bc,.34,.95],frame:[0xbfc3c8,.38,.9],anodized:[null,.28,.9],steel:[0x9b9fa5,.27,1],titanium:[0xa39486,.26,1],seat:[1842721,.86,0],plate:[0xffffff,.38,0],jersey:[null,.88,0],jersey2:[null,.88,0],pants:[null,.85,0],pants2:[null,.85,0],boot:[null,.5,0],boot2:[1776928,.7,0],glove:[null,.8,0],helmet:[null,.18,0],helmet2:[null,.2,0],goggle:[1579292,.6,0],lens:[0xd98a3a,.08,1],strap:[null,.8,0],peak:[null,.3,0]};function cb(e){let t={paint1:e.paint,paint2:e.second,paint3:e.accent,anodized:e.accent,jersey:e.jersey,jersey2:e.jersey2,pants:e.pants,pants2:e.jersey,boot:_e(e.pants)>.3?`#26292f`:`#e6e3da`,glove:e.jersey2,helmet:e.helmet,helmet2:e.accent},n=[],r=[];for(let e of _3){let[i,a,o]=sb[e],s=new J(t[e]??i??0xffffff);n.push(new no(s.r,s.g,s.b,a)),r.push(o)}return{A:n,B:r}}var lb=[`plate`,`jersey`,`pants`,`helmet`,`strap`,`peak`].map(e=>_3.indexOf(e)),ub={front:[0,0,2.9,3],back:[2.9,0,2.9,3],sleeveR:[5.8,0,2.2,2.85],sleeveL:[5.8,2.85,2.2,2.85],legR:[0,3,2.9,2.7],legL:[2.9,3,2.9,2.7],helmetR:[0,5.7,2.3,2.3],helmetL:[2.3,5.7,2.3,2.3],strap:[4.6,5.7,3.4,.5],peak:[4.6,6.2,1.8,1.8]},db=.04;function fb(e,t,n,r){let[i,a,o,s]=ub[t],c=(o-2*db)/100;e.save(),e.beginPath(),e.rect(i,a,o,s),e.clip(),e.translate(i+db,a+db),e.scale(c,c),e.fillStyle=n,e.fillRect(-9,-9,400,400),r((s-2*db)/c),e.restore()}function pb(e,t,n,r,i){for(let a of[1,-1])fb(e,`${t}${a>0?`R`:`L`}`,n,t=>{e.save(),a<0&&e.transform(-1,0,0,1,100,0),r(t),e.restore(),i(t,a)})}var mb=(e,t,...n)=>{e.fillStyle=t;for(let t of n){e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.fill()}},hb=(e,t,n,r)=>{e.strokeStyle=t,e.lineWidth=n,e.lineJoin=`round`,e.beginPath();for(let[t,n]of r)e.lineTo(t,n);e.stroke()},gb=e=>[e,e.map(([e,t])=>[100-e,t])];function _b(e,t){let n=parseInt(e.slice(1),16),r=e=>Math.round(Math.min(255,t>1?e+(255-e)*(t-1):e*t));return`rgb(${r(n>>16)},${r(n>>8&255)},${r(n&255)})`}function vb(e,...t){let n=_e(e);return t.find(e=>(Math.max(n,_e(e))+.05)/(Math.min(n,_e(e))+.05)>1.7)??de(e)}function yb(e,t){let n=e.jersey,r=vb(n,e.jersey2,e.accent,e.second),i=vb(n,e.accent,e.second,e.paint),a=e.pants,o=e.helmet,s=vb(a,e.jersey,e.accent,e.second),c=vb(a,e.accent,e.second,e.jersey2),l=vb(o,e.accent,e.paint,e.second),u=vb(o,e.jersey,e.jersey2,e.paint),d=ab[e.sponsor],f=d.text||`Mesa`,p=String(e.number);return S6(t,t,m=>{m.scale(t/8,t/8);let h=(t,a)=>{let o=a?30:34;switch(e.decal){case`STRIPES`:for(let e=0;e<3;e++)mb(m,e%2?i:r,...gb([[-2,58+e*11],[50,74+e*11],[50,81+e*11],[-2,65+e*11]]));break;case`CHECKERS`:m.save(),m.globalAlpha=.9;for(let e=0;e<7;e++)for(let t=0;t<20;t++)(t+e)%2&&e>6-Math.abs(t-9.5)*.75&&mb(m,r,[[t*5,70+e*5],[t*5+5,70+e*5],[t*5+5,75+e*5],[t*5,75+e*5]]);m.restore();break;case`TOPO`:for(let e=1;e<10;e++){let t=[];for(let n=0;n<=60;n++){let r=n/60*Math.PI*2,i=e*7.5*(1+.17*Math.sin(r*3+1)+.09*Math.sin(r*5+e*.4));t.push([(a?22:80)+Math.cos(r)*i*1.2,78+Math.sin(r)*i])}hb(m,e%3?_b(n,_e(n)>.2?.72:1.22):r,1.1,t)}break;case`LIGHTNING`:mb(m,r,...gb([[-2,44],[17,58],[11,62],[27,80],[20,82],[38,t+2],[-2,t+2]])),mb(m,i,...gb([[-2,60],[10,70],[5,73],[17,88],[12,90],[21,t+2],[-2,t+2]]));break;default:mb(m,r,...gb([[-2,40],[12,56],[20,t+2],[-2,t+2]])),mb(m,i,...gb([[12,56],[16,61],[24,t+2],[20,t+2]]))}mb(m,r,[[-2,-2],[102,-2],[102,o-6],[74,o-14],[50,o-(a?17:8)],[26,o-14],[-2,o-6]]),hb(m,i,1.8,[[-2,o-3],[26,o-11],[50,o-(a?14:5)],[74,o-11],[102,o-3]])};fb(m,`front`,n,e=>{h(e,!1);let t=vb(n,de(n));x6(m,f,50,46,19,{align:`center`,stretch:1.02,skew:-.16,max:50,fill:d.text?vb(n,d.color,de(n)):t}),x6(m,`Ironhide`,31,60,5.4,{align:`center`,weight:800,fill:t}),x6(m,p,69,60.5,9,{align:`center`,stretch:.95,fill:t})}),fb(m,`back`,n,t=>{h(t,!0);let r=de(n);x6(m,e.name,50,26,11,{align:`center`,max:46,fill:r,stroke:n,sw:3}),x6(m,p,50,50,p.length>2?36:41,{align:`center`,stretch:.95,max:62,fill:r,stroke:n,sw:7}),x6(m,f,50,74.5,7.5,{align:`center`,stretch:1.05,skew:-.16,max:40,fill:d.text?vb(n,d.color,r):r,stroke:n,sw:3})}),pb(m,`sleeve`,n,t=>{mb(m,r,[[-9,-9],[110,-9],[110,14],[66,24],[50,31],[34,24],[-9,14]]),hb(m,i,3,[[-9,18],[34,28],[50,35],[66,28],[110,18]]),e.decal===`CHECKERS`?C6(m,20,104,12,2,5,r,n):mb(m,r,[[-9,t-22],[50,t-34],[110,t-22],[110,t+9],[-9,t+9]]),hb(m,i,2,[[-9,t-25],[50,t-37],[110,t-25]])},(e,t)=>{m.translate(50,56),m.rotate(t*Math.PI/2),x6(m,f,0,0,13,{align:`center`,stretch:1.05,skew:-.16,max:32,fill:de(n)})}),pb(m,`leg`,a,t=>{if(mb(m,s,[[44,-9],[58,-9],[66,20],[70,44],[60,58],[44,62],[34,50],[36,24]]),mb(m,c,[[58,-9],[62,-9],[71,20],[75,45],[70,44],[66,20]]),e.decal===`STRIPES`)for(let e=0;e<3;e++)mb(m,e%2?s:c,[[20,14+e*9],[34,22+e*9],[33,26+e*9],[20,18+e*9]]);let n=_b(a,_e(a)>.12?.55:1.16);mb(m,n,[[58,60],[92,58],[92,66],[57,68]],[[-9,52],[14,56],[14,74],[-9,78]],[[-9,-9],[18,-9],[16,8],[-9,14]]),mb(m,s,[[56,70],[92,68],[94,86],[57,88]]),mb(m,n,[[94,56],[110,56],[110,t+9],[94,t+9]],[[-9,76],[10,76],[10,t+9],[-9,t+9]]),hb(m,c,1.6,[[57,90],[94,88]])},(e,t)=>{m.translate(t>0?54:46,37),m.rotate(t*(Math.PI/2-.1)),x6(m,f,0,0,17,{align:`center`,stretch:1.05,skew:-.14,max:38,fill:de(s)})}),pb(m,`helmet`,o,()=>{if(mb(m,l,[[78,2],[90,14],[60,22],[30,30],[8,46],[-9,44],[-9,30],[20,14],[50,3]]),mb(m,u,[[72,8],[82,15],[56,20],[28,27],[6,42],[-9,40],[-9,36],[22,20],[50,9]]),mb(m,u,[[108,66],[84,66],[58,62],[34,66],[6,60],[12,72],[40,78],[70,82],[108,84]]),mb(m,l,[[108,72],[84,71],[60,68],[42,70],[22,68],[30,73],[62,76],[108,79]]),e.decal===`CHECKERS`){m.save(),m.beginPath();for(let[e,t]of[[-9,44],[8,46],[30,32],[36,38],[14,54],[-9,56]])m.lineTo(e,t);m.clip(),C6(m,-8,30,12,8,4,u,o),m.restore()}e.decal===`LIGHTNING`&&mb(m,l,[[60,24],[42,38],[50,39],[30,54],[38,41],[30,41],[44,28]])},(e,t)=>{let n=e=>t>0?e:100-e;x6(m,f,n(43),72.5,7.6,{align:`center`,stretch:1.08,skew:-.16,max:30,fill:de(l),stroke:l,sw:2}),x6(m,p,n(21),53,11,{align:`center`,fill:de(o)})});let g=`#1b1e23`,_=vb(g,e.accent,e.second,e.paint);fb(m,`strap`,g,e=>{mb(m,_,[[-9,1.3],[110,1.3],[110,2.3],[-9,2.3]],[[-9,e-2.3],[110,e-2.3],[110,e-1.3],[-9,e-1.3]]);for(let t of[22,62])x6(m,f,t,e/2,8.4,{align:`center`,stretch:1.1,max:30,fill:`#f3f1ea`})});let v=vb(o,e.accent,e.paint,e.second),y=vb(v,e.jersey2,e.jersey,e.second);fb(m,`peak`,v,()=>{mb(m,y,[[38,110],[46,8],[54,8],[62,110]],...gb([[-9,60],[20,26],[24,30],[4,110],[-9,110]]))})})}var bb=null,xb=.06,Sb=.75,Cb=4008732,wb=e=>z(e[F.SPIN]*.85+e[F.THR]*.2*z(e[F.VT]/7)+e[F.SLIDE]*.55)*at[Se[e[F.SURF]]].roost;function Tb(e,t,n,r,i=0){let a=Se[t[F.SURF]],o=t[F.VT],s=t[F.CRASH],c=a===`WATER`,l=i*.03;if(s>0)l+=(s<.5?.5:0)+(s<2?.25*z(o/8):0);else if(t[F.GR]&&o>1.5){if(c){let t=Math.exp(-.25*n);e.dirt*=t,e.mud*=t}else l+=at[a].roost*(a===`MUD`?.12:.011)}let u=a===`MUD`||c?1:r*.85;e.mud+=Math.max(0,Sb-e.mud)*(1-Math.exp(-l*u*n/Sb)),e.dirt+=Math.max(0,Sb-e.dirt)*(1-Math.exp(-l*(1-u)*n/Sb))}var Eb=(e=0,t=0,n=0)=>new W(e,t,n),e8=Eb(),t8=Eb(),n8=Eb(),r8=new q,i8=new q;function a8(e,t,n,r,i){let a=(e,t,n)=>(e8.copy(t).normalize(),t8.copy(n).addScaledVector(e8,-n.dot(e8)).normalize(),n8.crossVectors(e8,t8),e.makeBasis(e8,t8,n8));return a(r8,t,n).transpose(),a(i8,r,i).multiply(r8),e.setFromRotationMatrix(i8)}var o8={hips:Eb(0,.95,0),spine:Eb(0,1.08,0),chest:Eb(0,1.26,0),head:Eb(0,1.5,0),shoulder:Eb(.19,1.42,0),hip:Eb(.1,.92,0)},s8=[1,-1].map(e=>({root:Eb(.19*e,1.42,0),a:.27,b:.25,dir0:Eb(e,0,0),pole0:Eb(0,0,1)})),c8=[1,-1].map(e=>({root:Eb(.1*e,.92,0),a:.42,b:.4,dir0:Eb(0,-1,0),pole0:Eb(0,0,-1)})),l8=(e=0,t=0,n=0)=>new W(e,t,n),u8=()=>new pa,d8=1/120,f8=8,[p8,m8,h8,g8,_8,v8,y8,b8,x8,S8,C8,w8,T8,E8,ex,tx]=Array.from({length:16},(e,t)=>t),nx=[`hips`,`spine`,`chest`,`head`,`upperArmR`,`foreArmR`,`handR`,`upperArmL`,`foreArmL`,`handL`,`thighR`,`shinR`,`footR`,`thighL`,`shinL`,`footL`],rx=[.5,.6,.45,1.1,.8,1.7,2.2,.8,1.7,2.2,.7,1.1,1.6,.7,1.1,1.6],ix=[.13,.12,.14,.15,.09,.055,.05,.09,.055,.05,.1,.07,.09,.1,.07,.09],ax=[.6,.6,.6,.4,.6,.7,.8,.6,.7,.8,.6,.7,.9,.6,.7,.9],ox=[[_8,v8,y8,1],[b8,x8,S8,-1]],sx=[[C8,w8,T8,1],[E8,ex,tx,-1]],cx=[[p8,m8,.13],[m8,h8,.18],[p8,C8,.1044],[p8,E8,.1044],[C8,E8,.2],[m8,C8,.1887],[m8,E8,.1887],[h8,_8,.248],[h8,b8,.248],[_8,b8,.38],[h8,g8,.42],[_8,v8,.27],[v8,y8,.25],[b8,x8,.27],[x8,S8,.25],[C8,w8,.42],[w8,T8,.4],[E8,ex,.42],[ex,tx,.4]],lx=[[p8,h8,.285,.31],[C8,_8,.42,.515],[E8,b8,.42,.515],[C8,b8,.5,.59],[E8,_8,.5,.59],[g8,_8,.26,.4],[g8,b8,.26,.4],[g8,m8,.53,.61],[w8,ex,.17,.72],[T8,tx,.16,1.2],[w8,h8,.34,2],[ex,h8,.34,2],[C8,T8,.3,2],[E8,tx,.3,2],[_8,y8,.17,2],[b8,S8,.17,2],[y8,h8,.24,2],[S8,h8,.24,2],[y8,p8,.2,2],[S8,p8,.2,2],[y8,g8,.2,2],[S8,g8,.2,2],[v8,m8,.2,2],[x8,m8,.2,2]].map(([e,t,n,r])=>[e,t,n,r]),ux=()=>({x:l8(),y:l8(),z:l8()}),dx=l8(),fx=l8(),px=l8(),mx=l8(),hx=new q,gx=new G,_x=u8(),vx=class{p=nx.map(()=>l8());o=nx.map(()=>l8());last=nx.map(()=>l8());hit=new Float32Array(nx.length);twist=l8();pelvis=ux();ribs=ux();acc=0;t=0;down=1/0;pace=1/0;contact=l8();touching=!1;thud=0;middle=l8();shove=0;vl;right;pins=[];was={p:l8(),q:u8()};held=[];beat;constructor(e,t){let n=t[F.YAW],r=l8(-Math.sin(n),0,-Math.cos(n)),i=t[F.PITCH],a=Math.abs(t[F.FLINCH])>.02;this.right=l8(Math.cos(n),0,-Math.sin(n)),this.vl=c(t[F.VL],-8,8);let o=Math.abs(Math.sin(t[F.X]*12.9898+t[F.Z]*78.233)*43758.5453),s=e=>o*(e+1.7)%1*2-1;this.beat=o%6.28;let u=l8().addScaledVector(r,Math.max(2.5,t[F.VT])).addScaledVector(this.right,this.vl);u.y=Math.max(t[F.VY],-5);let d=oo(.7,1.1,i),f=oo(-.35,-.8,i),p=a?.7:l(1.6+f*1.8,-2,d),m=a?1.5:1.1+f*1.7;u.addScaledVector(r,a?0:f*3),nx.forEach((t,n)=>{let i=e.boneWorld(t,this.p[n]);n===g8&&i.add(dx.set(0,.18,0).applyQuaternion(e.bone(t).quaternion).applyQuaternion(e.root.quaternion));let a=this.lever(e,i);fx.copy(u).addScaledVector(r,p*(a-.3)).add(px.set(s(n),s(n+20)*.5,s(n+40)).multiplyScalar(.35)),fx.y+=m*(.35+.65*a),this.o[n].copy(i).addScaledVector(fx,-.008333333333333333),this.last[n].copy(i)});let h=hx.copy(e.root.matrixWorld).invert(),g=Math.sign(t[F.FLINCH]);for(let[,,t,n]of ox)e.holding(n)&&this.pins.push({i:t,at:this.p[t].clone().applyMatrix4(h),until:g?n===g?.17:.08:l(.16,.1,d)+s(t)*.03});for(let[,,e,t]of sx)this.pins.push({i:e,at:this.p[e].clone().applyMatrix4(h),until:t===-g?.05:.1});this.was.p.copy(e.root.position),this.was.q.copy(e.root.quaternion),this.frames(this.p),this.spread(e,!0)}lever(e,t){return z((mx.copy(t).sub(e.root.position).applyQuaternion(_x.copy(e.root.quaternion).invert()).y-.5)/1.1)}step(e,t,n,r){let i=n[F.FLINCH]-this.shove,a=c(n[F.VL],-8,8)-this.vl;this.t<.07&&Math.abs(n[F.FLINCH])>Math.abs(this.shove)&&(this.shove=n[F.FLINCH],this.p.forEach((e,n)=>this.o[n].addScaledVector(this.right,-(i*3.1*this.lever(t,e)**.7+a)*d8)),this.vl+=a),this.acc+=e;let o=Math.floor(this.acc/d8);for(let e=1;e<=o;e++)dx.lerpVectors(this.was.p,t.root.position,e/o),hx.compose(dx,_x.slerpQuaternions(this.was.q,t.root.quaternion,e/o),fx.set(1,1,1)),this.tick(hx.clone(),r);this.acc-=o*d8,o&&(this.was.p.copy(t.root.position),this.was.q.copy(t.root.quaternion))}tick(e,t){let{p:n,o:r,last:i}=this,a=n.length;this.t+=d8,dx.set(0,0,0);let o=0;for(let e=0;e<a;e++)dx.addScaledVector(fx.subVectors(n[e],r[e]),1/rx[e]),o+=1/rx[e];let s=dx.multiplyScalar(1/o).clone(),c=this.t-this.down,u=c>=0,d=u?l(.02,.06,oo(.7,1.5,c)):.004,f=Math.hypot(s.x,s.z)/d8,p=(this.pace=u?Math.min(f,this.pace):1/0)===1/0?f:this.pace,m=u?.075*(1-oo(.3,.9,c))*z(p/5):0,h=Math.min(8.5,p/.62)*d8,g=l8();if(m)for(let e=0;e<a;e++)g.addScaledVector(n[e],1/rx[e]/o);let _=u?l8(s.x,0,s.z).multiplyScalar(1-p/(f||1)).setY(Math.max(0,s.y-1.7*d8)):l8();for(let e=0;e<a;e++){fx.subVectors(n[e],r[e]).lerp(s,d),m&&(px.set(s.z,0,-s.x).multiplyScalar(h/(p*d8||1)).cross(mx.subVectors(n[e],g)).add(s),fx.lerp(px,m)),fx.sub(_);let t=px.subVectors(fx,s).length(),a=(u?10:13)*d8;t>a&&fx.copy(s).addScaledVector(px,a/t),i[e].copy(n[e]),r[e].copy(n[e]),n[e].add(fx),n[e].y-=15*d8*d8}this.frames(n),this.muscle(),this.clear(e),this.hit.fill(0);for(let r=0;r<f8;r++){this.joints();for(let[e,t,n]of cx)this.pull(e,t,n,1);for(let e of lx){let[t,r,i,a]=e,o=n[t].distanceTo(n[r]);o<i?this.pull(t,r,i,.6):o>a&&this.pull(t,r,a,.6)}for(let t of this.pins)n[t.i].lerp(dx.copy(t.at).applyMatrix4(e),.5);if(t)for(let e=0;e<a;e++){let r=t(n[e].x,n[e].z)+ix[e]-n[e].y;r<=0||(n[e].y+=r,this.hit[e]+=r)}}this.untwist(),this.pins=this.pins.filter(t=>this.t<t.until&&n[t.i].distanceTo(dx.copy(t.at).applyMatrix4(e))<.09),this.touching=!1;for(let e=0;e<a;e++){let t=this.hit[e];if(!t)continue;(e<=g8||e===_8||e===b8||e===C8||e===E8)&&(this.touching=!0,this.contact.copy(n[e]).y-=ix[e],this.down===1/0&&(this.down=this.t,this.thud=Math.max(1,-s.y/d8)));let i=n[e].x-r[e].x,a=n[e].z-r[e].z,o=Math.hypot(i,a)||1,c=Math.min(1,ax[e]*t/o);r[e].x+=i*c,r[e].z+=a*c,r[e].y=Math.min(r[e].y,n[e].y)+Math.max(0,r[e].y-n[e].y)*.9,n[e].y-r[e].y>1.2*d8&&(r[e].y=n[e].y-1.2*d8)}}pull(e,t,n,r){let i=this.p[e],a=this.p[t],o=mx.subVectors(a,i).length()||1e-4,s=rx[e]+rx[t];mx.multiplyScalar((o-n)/o*(r/s)),i.addScaledVector(mx,rx[e]),a.addScaledVector(mx,-rx[t])}limit(e,t,n,r,i,a=.6){let o=mx.subVectors(this.p[e],this.p[t]).dot(n),s=o<r?r-o:o>i?i-o:0;if(!s)return;let l=c(s,-.01,.01)*a/(rx[e]+rx[t]);this.twist.addScaledVector(mx.cross(n),l),this.p[e].addScaledVector(n,l*rx[e]),this.p[t].addScaledVector(n,-l*rx[t])}untwist(){let{p:e}=this,t=l8(),n=0,r=1e-4,i=1e-4,a=1e-4,o=0,s=0,c=0;e.forEach((e,r)=>{t.addScaledVector(e,1/rx[r]),n+=1/rx[r]}),t.multiplyScalar(1/n),e.forEach((e,n)=>{let l=1/rx[n],{x:u,y:d,z:f}=dx.subVectors(e,t);r+=l*(d*d+f*f),i+=l*(u*u+f*f),a+=l*(u*u+d*d),o-=l*u*d,s-=l*u*f,c-=l*d*f}),fx.copy(this.twist).multiplyScalar(-1).applyMatrix3(gx.set(r,o,s,o,i,c,s,c,a).invert());for(let n of e)n.add(px.crossVectors(fx,dx.subVectors(n,t)));this.twist.set(0,0,0)}frames(e){let t=(t,n,r,i)=>{t.x.subVectors(e[n],e[r]).normalize(),t.z.crossVectors(t.x,i).normalize(),t.y.crossVectors(t.z,t.x)};t(this.pelvis,C8,E8,dx.subVectors(e[m8],e[p8])),t(this.ribs,_8,b8,dx.addVectors(e[_8],e[b8]).multiplyScalar(.5).sub(e[h8]))}sure=1;knee(e,t){return t.crossVectors(this.pelvis.x,px.subVectors(this.p[e[1]],this.p[e[0]]).normalize()),this.sure=oo(.25,.7,t.length()),t.normalize()}fold(e,t){return px.subVectors(this.p[e[1]],this.p[e[0]]).normalize(),t.copy(this.ribs.z).multiplyScalar(-1).addScaledVector(this.ribs.y,.4),t.addScaledVector(px,-t.dot(px)),this.sure=oo(.25,.7,t.length()),t.normalize()}joints(){let{pelvis:e,ribs:t}=this;for(let t of sx){let[n,r,i,a]=t;this.limit(i,r,this.knee(t,dx),-1,-.015,.5*this.sure),this.limit(i,r,e.x,-.24,.24),this.limit(r,n,e.z,-1,.13),this.limit(r,n,dx.addVectors(e.y,e.z).multiplyScalar(Math.SQRT1_2),-1,-.06),this.limit(r,n,e.x,a>0?-.2:-.27,a>0?.27:.2)}for(let e of ox){let[n,r,i,a]=e;this.limit(i,r,this.fold(e,dx),.015,1,.5*this.sure),this.limit(r,n,t.z,-1,.15),this.limit(r,n,t.x,a>0?-.1:-1,a>0?1:.1)}dx.addVectors(this.p[p8],this.p[h8]).multiplyScalar(.5).sub(this.p[m8]);let n=dx.dot(e.z);if(n>.02){let t=(n-.02)*.3;this.p[m8].addScaledVector(e.z,t),this.p[p8].addScaledVector(e.z,-t*.5),this.p[h8].addScaledVector(e.z,-t*.5)}}muscle(){let{p:e,t}=this,n=Math.max(0,t-this.down),r=oo(.06,.22,t)*(n>0?0:1),i=n>0?1-oo(.35,.95,n):0,a=Math.sin(t*8.5+this.beat),o=.05*r+.075*i;if(o<=0)return;let s=i>0;sx.forEach(([e,t,n],r)=>{let i=r?a:-a;this.pull(e,n,s?.52:.62+.1*i,o),this.pull(t,h8,s?.46:.56+.07*i,o*.8)}),this.pull(w8,ex,.34,o*.5),this.pull(g8,m8,s?.55:.59,o),fx.subVectors(e[h8],this.o[h8]).normalize().multiplyScalar(.55).addScaledVector(this.ribs.z,-.5),fx.y-=.35,fx.addScaledVector(this.right,this.shove*.3).normalize();for(let[t,,n,r]of ox)this.pins.some(e=>e.i===n)||(s?this.pull(n,g8,.32,o*.8):(dx.copy(e[t]).addScaledVector(fx,.4+.06*a*r).addScaledVector(this.ribs.x,.17*r).sub(e[n]).multiplyScalar(o*.9),this.twist.addScaledVector(mx.subVectors(e[n],e[h8]).cross(dx),1/rx[n]),e[n].add(dx),e[h8].addScaledVector(dx,-rx[h8]/rx[n])))}clear(e){if(this.t<.06)return;let t=+(this.down<1/0),n=hx.copy(e).invert(),r=(t?2:5)*d8;for(let i=0;i<this.p.length;i++){let a=dx.copy(this.p[i]).applyMatrix4(n),o=.13+ix[i],s=.88+ix[i];if(Math.abs(a.x)>o||a.y>s||a.y<.1||Math.abs(a.z)>.85)continue;let c=o-Math.abs(a.x),l=s-a.y,u=this.shove*a.x<0&&!t;l<c||u&&a.y>.3?a.y+=Math.min(l,r):a.x+=Math.sign(a.x||1)*Math.min(c,r),a.applyMatrix4(e),this.o[i].addScaledVector(fx.subVectors(a,this.p[i]),t),this.p[i].copy(a)}}at=nx.map(()=>l8());apply(e){let t=this.acc/d8,n=hx.copy(e.root.matrixWorld).invert();this.at.forEach((e,n)=>e.lerpVectors(this.last[n],this.p[n],t)),this.middle.lerpVectors(this.at[p8],this.at[h8],.5);for(let e of this.at)e.applyMatrix4(n);this.frames(this.at),this.spread(e,!1)}spread(e,t){let{pelvis:n,ribs:r,held:i}=this,a=t?this.p.map(t=>t.clone().applyMatrix4(hx.copy(e.root.matrixWorld).invert())):this.at;t&&this.frames(a);let o=e=>u8().setFromRotationMatrix(hx.makeBasis(e.x,e.y,e.z)),s=o(n),c=o(r),l=oo(0,.3,this.t),u=(n,r,a,o,s)=>{t?i[r]=o.clone().invert().multiply(e.bone(n).quaternion):e.setBone(n,a,_x.copy(o).multiply(i[r]).slerp(s,l))},d=l8(0,.24,0).applyQuaternion(c).add(a[h8]);t||(e.setBone(`hips`,a[p8],s),e.setBone(`spine`,a[m8],u8().slerpQuaternions(s,c,.5)),e.setBone(`chest`,a[h8],c)),u(`head`,0,d,c,a8(u8(),l8(0,1,0),l8(0,0,1),l8().subVectors(a[g8],d),r.z));let f=this.p.map(e=>e.clone());this.p.forEach((e,t)=>e.copy(a[t])),[...ox,...sx].forEach((n,r)=>{let i=r>1,[o,s,c,l]=n,d=(i?c8:s8)[l>0?0:1],f=l>0?`R`:`L`,p=l8().subVectors(a[s],a[o]),m=l8().subVectors(a[c],a[s]),h=l8().subVectors(a[c],a[o]).normalize(),g=i?this.knee(n,l8()):this.fold(n,l8()).multiplyScalar(-1);g.multiplyScalar(.05).add(p.clone().addScaledVector(h,-p.dot(h)));let _=a8(u8(),d.dir0,d.pole0,p,g),v=a8(u8(),d.dir0,d.pole0,m,g);t||(e.setBone(`${i?`thigh`:`upperArm`}${f}`,a[o],_),e.setBone(`${i?`shin`:`foreArm`}${f}`,a[s],v)),u(`${i?`foot`:`hand`}${f}`,r+1,a[c],v,i?v.clone().multiply(u8().setFromAxisAngle(l8(1,0,0),-.4)):v.clone())}),this.p.forEach((e,t)=>e.copy(f[t])),t&&this.frames(this.p)}},yx=()=>new ff,bx={single:yx(),many:yx(),tinted:yx(),skinned:yx()};function xx(e){return e.customDepthMaterial=e.isSkinnedMesh?bx.skinned:e.isInstancedMesh?e.instanceColor?bx.tinted:bx.many:bx.single,e}var Sx=(e=0,t=0,n=0)=>new W(e,t,n),Cx=Sx(),wx=Sx(),Tx=Sx(),Ex=new pa,e5=new pa,t5=new _o,n5=[Sx(0,.02,-.74),Sx(0,.02,.74),Sx(0,.36,-1.08),Sx(0,.36,1.06),Sx(.38,1.1,-.3),Sx(-.38,1.1,-.3),Sx(0,.92,.95),Sx(0,.9,.2)],r5=Sx(0,.352,-.74),i5=Sx(0,.405,.13),a5=1.9,o5=(...e)=>`(`+e.map(e=>`vSlot == ${_3.indexOf(e)}`).join(` || `)+`)`;function s5(e,t,n,r){let i=cb(e),a=new J(Cb),o=r?{...r.u,uAtlas:{value:t}}:{uPal:{value:i.A},uMet:{value:i.B},uAtlas:{value:t},uDetail:{value:function(){if(bb)return bb;let e=`#808080`,t=(e,t)=>{hb(e,`#a8a8a8`,2.6,t),hb(e,`#303030`,.8,t),e.setLineDash([1.1,.9]);for(let n of[-1.7,1.7])hb(e,`#d8d8d8`,.55,t.map(([e,t])=>[e+n*.7,t+n*.7]));e.setLineDash([])},n=(e,t,n,r=!1)=>{e.save(),e.beginPath();for(let[n,r]of t)e.lineTo(n,r);e.closePath(),e.clip();for(let t=-10;t<130;t+=n)hb(e,`#c4c4c4`,n*.42,r?[[t,-10],[t,130]]:[[-10,t],[110,t+1]]);e.restore(),hb(e,`#303030`,.8,[...t,t[0]])};return bb=S6(1024,1024,r=>{r.fillStyle=e,r.fillRect(0,0,1024,1024),r.scale(128,128);for(let n of[`front`,`back`])fb(r,n,e,e=>{for(let e of gb([[36,2],[20,24],[0,36]]))t(r,e);for(let n of gb([[1.5,36],[1.5,e]]))t(r,n);t(r,[[0,e-6],[100,e-6]])});pb(r,`sleeve`,e,e=>{t(r,[[0,e-9],[100,e-9]]),n(r,[[-2,62],[15,62],[15,88],[-2,88]],2.4)},()=>{}),pb(r,`leg`,e,e=>{n(r,[[58,60],[92,58],[92,66],[57,68]],2),n(r,[[-2,52],[14,56],[14,74],[-2,78]],2.6),n(r,[[-2,-2],[18,-2],[16,8],[-2,14]],2.4),r.fillStyle=`#c8c8c8`;for(let e=0;e<2;e++)for(let t=0;t<2;t++)r.fillRect(59+e*17,72+t*7.6,15,5.8);t(r,[[92,57],[94,e]]),t(r,[[10,78],[10,e]]),t(r,[[37,0],[34,50],[44,62],[57,60]]),t(r,[[57,60],[56,88],[94,86]]),t(r,[[62,7],[80,10]]),t(r,[[62,9.5],[80,12.5]])},()=>{})}),bb.colorSpace=``,bb}()},uDirt:{value:.12},uMud:{value:0},uDirtCol:{value:new J(7031342)},uGhost:{value:+!!n}},s=new df({vertexColors:!0,roughness:.5,metalness:0,transparent:n,depthWrite:!n,opacity:n?.3:1});return s.customProgramCacheKey=()=>`bike`,s.onBeforeCompile=e=>{Object.assign(e.uniforms,o,{uWet:h3.uWet}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aAux; varying vec2 vAtlas; varying vec3 vObj; varying vec3 vON; flat varying int vSlot;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vSlot = int(aAux.x + .5); vAtlas = uv; vObj = position; vON = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        flat varying int vSlot; varying vec2 vAtlas; varying vec3 vObj; varying vec3 vON;
        uniform vec4 uPal[${i.A.length}]; uniform float uMet[${i.B.length}]; uniform sampler2D uAtlas, uDetail; uniform float uDirt, uMud, uWet, uGhost; uniform vec3 uDirtCol;
        float rise(vec2 q, vec2 x, vec2 y, float knit) { return textureGrad(uDetail, q, x, y).r * 2.4 + knit * .1 * sin(q.x * 3500.) * sin(q.y * 3500.); }
        float h31(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n31(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace(`#include <color_fragment>`,`
        vec4 pal = uPal[vSlot]; float met = uMet[vSlot]; float rgh = pal.a; vec3 base = pal.rgb;
        vec2 aX = dFdx(vAtlas), aY = dFdy(vAtlas);
        bool cloth = ${o5(`jersey`,`pants`)};
        if (${lb.map(e=>`vSlot == ${e}`).join(` || `)}) base = textureGrad(uAtlas, vAtlas, aX, aY).rgb;
        // mirrored lens: the colour turns with the angle
        if (${o5(`lens`)}) { float f = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); base = mix(base, base.brg * 1.1 + .05, smoothstep(.1, .7, f + (vObj.y - 1.65) * 3.)); }
        float ao = ${o5(`lens`)} ? 1. : vColor.r;
        float dn = n31(vObj * 9.) * .6 + n31(vObj * 31.) * .4;
        float low = ${o5(`plate`)} ? 0. : .36 * (1. - clamp(vObj.y, 0., 1.5) / 1.5), wiped = ${o5(`lens`)} ? .3 : 1.; // numbers stay readable and goggles clear
        float dk = wiped * smoothstep(1. - uDirt, 1.25 - uDirt * .8, dn * .9 + low + .12 * (1. - ao)); // thickest on the boots, flecks on the helmet
        base = mix(base, uDirtCol * (.7 + .5 * dn), dk * .86); rgh = mix(rgh, .95, dk); met *= 1. - dk;
        if (uMud > .01) {
          // thrown on in clods, so it has hard edges and covers what is under it
          float mn = n31(vObj * 7. + 3.) * .6 + n31(vObj * 27.) * .4, mk = wiped * smoothstep(1.02 - uMud * .8, 1.1 - uMud * .8, mn * .9 + low + .08 * (1. - ao));
          base = mix(base, vec3(${a.r.toFixed(4)}, ${a.g.toFixed(4)}, ${a.b.toFixed(4)}) * (.6 + .8 * mn), mk * .95); rgh = mix(rgh, .85, mk); met *= 1. - mk;
        }
        rgh = mix(rgh, rgh * .55, uWet);
        diffuseColor.rgb = base * mix(.35, 1., ao);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(rgh, .05, 1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = met;`).replace(`#include <normal_fragment_maps>`,`
        if (cloth) {
          // seams, ribs and the knit itself, which fades before it can shimmer
          float knit = 1. - smoothstep(.25, .6, max(length(aX), length(aY)) * 560.);
          vec2 dh = vec2(rise(vAtlas + aX, aX, aY, knit), rise(vAtlas + aY, aX, aY, knit)) - rise(vAtlas, aX, aY, knit);
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
          normal = normalize(abs(det) * normal - .0022 * sign(det) * (dh.x * r1 + dh.y * r2));
        }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        if (cloth || ${o5(`jersey2`,`glove`,`strap`)}) {
          // short fibres catch the light around the edges
          float rim = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.);
          reflectedLight.indirectDiffuse *= 1. + .7 * rim; reflectedLight.directDiffuse *= 1. + .35 * rim;
        }`).replace(`#include <aomap_fragment>`,`reflectedLight.indirectSpecular *= ao * ao; reflectedLight.indirectDiffuse *= ao;`).replace(`#include <opaque_fragment>`,`if (uGhost > .5) { float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.); outgoingLight = vec3(.25, .85, .8) * (.35 + 1.6 * fr); diffuseColor.a = .16 + .55 * fr; }
        #include <opaque_fragment>`)},{m:s,u:o,map:t}}var c5=()=>({hx:0,hy:1.1,hz:.2,pitch:.72,roll:0,yaw:0,fr:Sx(),fl:Sx(),hr:Sx(),hl:Sx(),gr:1,gl:1,elbow:1,look:0}),l5=class{opts;root=new cs;chassis=new cs;body;frame=new bu;steerG=new bu;fork=new bu;wheelF=new bu;swing=new bu;wheelR=new bu;rider;bones={};restPos={};rake;forkRest;mat;gear;cur=c5();tgt=c5();lod=0;lodDist=24;shadowDist=1/0;bob=0;bobV=0;sway=0;surge=0;pvy=0;pvt=0;squash=0;time=Math.random()*10;rag=null;fell=0;topple=0;boot=0;mood=`ride`;dirt=.1;mud=0;constructor(e,t,n={}){this.opts=n,this.mat=s5(t,ob(t,n.texSize??1024),!!n.ghost),this.gear=s5(t,yb(t,this.gearSize()),!!n.ghost,this.mat),this.root.add(this.chassis);let{geo:r,rest:i}=e.bike,a=i.steer;this.rake=a.quaternion.clone(),this.steerG.position.copy(a.position),this.steerG.quaternion.copy(this.rake),this.forkRest=r5.clone().sub(a.position).applyQuaternion(this.rake.clone().invert()),this.fork.position.copy(this.forkRest),this.fork.add(this.wheelF),this.steerG.add(this.fork),this.swing.position.copy(i5),this.wheelR.position.copy(i.wheelR.position).sub(i5),this.swing.add(this.wheelR),this.frame.add(this.steerG,this.swing),this.frame.updateMatrixWorld(!0);let o={chassis:this.frame,steer:this.steerG,forkLower:this.fork,wheelF:this.wheelF,swingarm:this.swing,wheelR:this.wheelR};this.body=this.skinned(r,this.mat.m,v3.map(e=>o[e]),v3.map(()=>new q)),this.body.bindMode=_t,this.body.boundingSphere=new rl(Sx(0,.62,0),1.5);let s=e.rider,c=s.bones.map(e=>{let t=new bu;return t.name=e.name,this.bones[e.name]=t,this.restPos[e.name]=e.at.clone(),this.chassis.add(t),t}),l=s.bones.map(e=>new q().makeTranslation(e.at.clone().negate()));this.rider=this.skinned(s.geo,this.gear.m,c,l),this.rider.boundingSphere=new rl(Sx(0,1.3,0),a5),n.ghost&&this.root.traverse(e=>e.renderOrder=5)}gearSize(){return(this.opts.texSize??1024)*(this.opts.ghost?1:2)}get pictures(){return[this.mat.map,this.gear.map]}setLivery(e){this.mat.map.dispose(),this.gear.map.dispose();let t=ob(e,this.opts.texSize??1024),n=yb(e,this.gearSize()),r=cb(e);this.mat.map=t,this.mat.u.uAtlas.value=t,this.gear.map=n,this.gear.u.uAtlas.value=n,this.mat.u.uPal.value=r.A,this.mat.u.uMet.value=r.B}setDirtColour(e){this.mud=0,this.mat.u.uDirtCol.value.set(e)}skinned(e,t,n,r){let i=xx(new yu(e,t));return i.castShadow=i.receiveShadow=!this.opts.ghost,i.layers.set(1),i.bind(new wu(n,r),new q),i.onBeforeRender=()=>m6(e,this.lod),i.onBeforeShadow=()=>m6(e,1),this.chassis.add(i),i}place(e,t){let n=oo(0,.3,e[F.CRASH]),r=l(e[F.ROLL],c(e[F.ROLL],-1.25,1.25),n)+this.topple;t5.set(e[F.PITCH],e[F.YAW],-r,`YXZ`),this.root.quaternion.setFromEuler(t5),this.root.position.set(e[F.X],e[F.Y],e[F.Z]),Cx.set(0,-I,0).applyQuaternion(Ex.setFromEuler(t5.set(e[F.PITCH],e[F.YAW],0,`YXZ`)));let i=Math.max(n,e[F.AIR]>.05?oo(.05,.4,e[F.AIR]):0);if(wx.set(0,-I,0).applyQuaternion(this.root.quaternion),this.root.position.add(Cx.lerp(wx,i)),!n||!t)return;let{root:a}=this;a.position.y-=.12*n*Math.sin(r)**2;let o=0;for(let e of n5)Cx.copy(e).applyQuaternion(a.quaternion).add(a.position),o=Math.max(o,t(Cx.x,Cx.z)-Cx.y);a.position.y+=o*oo(0,.12,e[F.CRASH])}update(e,t,n=0,r){this.time+=t,this.lod=+(n>this.lodDist),this.body.castShadow=this.rider.castShadow=!this.opts.ghost&&n<this.shadowDist;let i=e[F.CRASH],a=i>0&&r?e[F.Y]-r(e[F.X],e[F.Z])>.45:!1;this.topple=i>0?a?c(this.topple+(e[F.ROLL]>=0?1.1:-1.1)*t,-.7,.7):Sl(this.topple,0,6,t):0;let o=i>0?Math.sin(i*11)*.4*Math.exp(-i*1.8):0;this.place(e,r);let s=e[F.CF]-nt,u=e[F.CR]-nt;this.steerG.quaternion.copy(this.rake).multiply(Ex.setFromAxisAngle(Cx.set(0,1,0),-e[F.STEER]*l(.52,.14,z(e[F.VT]/18))-c(e[F.VL]*.05,-.35,.35)*e[F.SLIDE]+o)),this.fork.position.copy(this.forkRest),this.fork.position.y+=s/.89,this.swing.rotation.x=-Math.asin(c(u/.62,-.5,.6)),this.wheelF.rotation.x=-e[F.WF],this.wheelR.rotation.x=-e[F.WR],this.mat.u.uDirt.value=this.dirt,this.mat.u.uMud.value=this.mud,this.frame.updateMatrixWorld(!0),this.chassis.updateMatrix(),this.root.updateMatrixWorld(!0),e[F.CRASH]>0?(this.rag&&(i<this.fell||i>this.fell+t+.3)&&(this.rag=null,this.cur=c5(),this.pose(e,0)),this.fell=i,this.rag?this.rag.step(Math.min(t,.1),this,e,r):this.rag=new vx(this,e),this.rag.apply(this)):(this.rag&&(this.rag=null,this.cur=c5()),this.pose(e,t))}pose(e,t){let n=this.tgt,r=this.cur,i=e[F.AIR]>.08,a=e[F.VT],o=e[F.STEER],s=e[F.HOLD];if(t>0){let n=c((e[F.VY]-this.pvy)/t,-60,80),r=c((a-this.pvt)/t,-25,25);this.pvy=e[F.VY],this.pvt=a;let o=Math.max(1,Math.ceil(t*120)),s=t/o;for(let e=0;e<o;e++)this.bobV+=(-this.bob*170-this.bobV*15-(i?-3:c(n,-24,60))*.55)*s,this.bob=c(this.bob+this.bobV*s,-.27,.12);this.surge=Sl(this.surge,r*.008,7,t),this.sway=Sl(this.sway,e[F.ROLL],6,t),this.squash=Sl(this.squash,c((e[F.CF]+e[F.CR])/2-nt,-.1,.2),14,t)}n.fr.set(0,0,0),n.fl.set(0,0,0),n.gr=n.gl=n.elbow=1,n.yaw=0,n.look=0,n.hx=0;let u=e[F.LEAN],d=e[F.BRK],f=e[F.THR],p=c(e[F.PITCH],-.7,.7),m=i?0:z((a-17)/9)*f;n.hy=1.18-m*.05-Math.max(0,p)*.06,n.hz=.29+d*.1-u*.13-f*.04-p*.2,n.pitch=.98-d*.06+u*.14+f*.06+m*.12+p*.5,n.roll=-e[F.ROLL]*.42;let h=i?0:z((Math.abs(o)-.3)/.4)*z((26-a)/8)*z(a/5);if(h>0){let t=Math.sign(o);n.hy=l(n.hy,1.045,h),n.hz=l(n.hz,.03,h),n.hx=-t*.05*h,n.pitch=l(n.pitch,.5,h),n.roll=-e[F.ROLL]*.62*h+n.roll*(1-h),(t>0?n.fr:n.fl).set(t*.2,-.02,-.46).multiplyScalar(h),n.look=-t*.3*h}if(i){let t=oo(.08,.4,e[F.AIR]),r=z(-e[F.VY]/7);n.hy=l(n.hy,1.1+r*.11,t),n.hz=l(n.hz,.25+r*.07-p*.16-u*.08,t),n.pitch=l(n.pitch,1-r*.06+p*.32+u*.1,t),n.roll+=e[F.ROLL]*.1,n.hx=e[F.ROLL]*.16*t,n.look=-e[F.ROLL]*.3;let i=oo(0,.28,s);switch(ye[e[F.TRICK]]){case`NO_HANDER`:n.gr=n.gl=1-i,n.hr.set(.78,1.62,-.05),n.hl.set(-.78,1.62,-.05),n.pitch=l(n.pitch,.1,i),n.hz=l(n.hz,.12,i),n.hy=l(n.hy,1.05,i);break;case`CAN_CAN`:n.fr.set(-.72*i,.62*i,-.18*i),n.hx=-.1*i,n.pitch=l(n.pitch,.42,i),n.roll=.3*i;break;case`SUPERMAN`:n.fr.set(.1*i,.86*i,1.3*i),n.fl.set(-.1*i,.86*i,1.3*i),n.hz=l(n.hz,.66,i),n.hy=l(n.hy,1.4,i),n.pitch=l(n.pitch,1.42,i);break;case`SEAT_GRAB`:n.gr=1-i,n.hr.set(.2,.95,.42),n.fr.set(.05*i,.7*i,1.05*i),n.fl.set(-.05*i,.7*i,1.05*i),n.hz=l(n.hz,.6,i),n.hy=l(n.hy,1.34,i),n.pitch=l(n.pitch,1.3,i)}}let g=e[F.FLINCH],_=z((e[F.SHAKEN]-.3)/.5),v=Math.abs(g);if(v>0||_>0){let e=Math.sin(this.time*6.5);n.hx+=g*.15+e*.06*_,n.roll+=g*.55+Math.sin(this.time*6.5+.7)*.17*_,n.yaw+=g*.25,n.pitch+=.16*v+.1*_,n.look+=g*.5,(g>0?n.fl:n.fr).set(-Math.sign(g)*.24,.02,.16).multiplyScalar(v),v>.35&&_>.4&&(g>0?n.gl=0:n.gr=0,(g>0?n.hl:n.hr).set(-Math.sign(g)*.62,1.6,-.2))}let y=Math.abs(e[F.KICK]),b=Math.sign(e[F.KICK]);if(this.boot=0,y>0){let e=oo(0,.2,y)*(1-oo(.74,1,y)),t=oo(.14,.33,y)*(1-oo(.56,.84,y));(b>0?n.fr:n.fl).set(b*l(.1,.78,t),l(.34,.42,t),l(-.12,-.16,t)).multiplyScalar(e),n.hx+=b*.1*t,n.hy=l(n.hy,1.12,e),n.roll-=b*(.18*e+.3*t),n.yaw-=b*.22*t,n.look-=b*.55*e,this.boot=b*t}if(this.mood!==`ride`&&Math.abs(a)<6){if(n.hy=1.03,n.hz=.1,n.pitch=.62,n.roll=0,n.fl.set(-.2,-.3,-.05),n.look=Math.sin(this.time*.6)*.25,this.mood===`cheer`){let e=Math.sin(this.time*7)*.08;n.gr=0,n.hr.set(.3,2.02+e,-.12),n.pitch=.15}}else this.mood===`cheer`&&!i&&(n.gr=0,n.hr.set(.34,1.98+Math.sin(this.time*7)*.08,-.1),n.pitch=.3,n.hy=1.16);let x=1-Math.exp(-t*(y>0?34:v>.3?20:i?13:11));for(let e of[`hx`,`hy`,`hz`,`pitch`,`roll`,`yaw`,`gr`,`gl`,`elbow`,`look`])r[e]+=(n[e]-r[e])*x;for(let e of[`fr`,`fl`,`hr`,`hl`])r[e].lerp(n[e],x);this.solve(e)}hideHead=!1;setBone(e,t,n){let r=this.bones[e];r.position.copy(t),r.quaternion.copy(n),e===`chest`&&this.rider.boundingSphere.center.copy(t),e===`head`&&r.scale.setScalar(this.hideHead?.001:1)}solve(e){let t=this.cur,n=Math.sin(this.time*31)*.0025*z(e[F.RPM]),r=Sx(t.hx,t.hy+this.bob-this.squash*.4+n,t.hz+this.surge*1.4),i=t.pitch-this.bob*1.2-this.surge*2,a=-e[F.STEER]*.1,[o,s,l]=[.62,.9,1.08].map(e=>new pa().setFromEuler(t5.set(-i*e,t.yaw+a*e,-t.roll*e,`YXZ`))),u=o8.spine.clone().sub(o8.hips).applyQuaternion(o).add(r),d=o8.chest.clone().sub(o8.spine).applyQuaternion(s).add(u),f=o8.head.clone().sub(o8.chest).applyQuaternion(l).add(d);this.setBone(`hips`,r,o),this.setBone(`spine`,u,s),this.setBone(`chest`,d,l);let p=c(-e[F.PITCH]*.7,-.45,.45)-.12-i*.1;this.setBone(`head`,f,Ex.setFromEuler(t5.set(p,t.look-e[F.STEER]*.18,e[F.ROLL]*.62-t.roll*.3,`YXZ`)));for(let n=0;n<2;n++){let i=n?-1:1,a=n?t.gl:t.gr,s=n?t.hl:t.hr,c=Tx.set(.35*i,1.148,-.307).sub(this.steerG.position).applyQuaternion(e5.copy(this.rake).invert()).applyQuaternion(this.steerG.quaternion).add(this.steerG.position).clone(),u=new pa().setFromEuler(t5.set(-.2-(n?0:e[F.THR]*-.25),Math.PI/2*i-.16*i,.32*i,`YXZ`)).premultiply(Ex.copy(this.steerG.quaternion).multiply(e5.copy(this.rake).invert())),f=Sx(-.085*i,.028,0).applyQuaternion(u).add(c).clone().lerp(s,1-a),p=s8[n].root.clone().sub(o8.chest).applyQuaternion(l).add(d),m=Sx(+i,.56-.41*(1-a),.45);this.limb(s8[n],p,f,m,n?`upperArmL`:`upperArmR`,n?`foreArmL`:`foreArmR`);let h=this.bones[n?`foreArmL`:`foreArmR`],g=a>.5?u:Ex.copy(h.quaternion);this.setBone(n?`handL`:`handR`,this.end,g);let _=n?t.fl:t.fr,v=Sx(.175*i,.475,.135).add(_),y=Math.min(1,_.length()/.5),b=c8[n].root.clone().sub(o8.hips).applyQuaternion(o).add(r),x=_.z>.5;this.limb(c8[n],b,v,Sx((.3+.35*y)*i,.25,x?-.4:-1),n?`thighL`:`thighR`,n?`shinL`:`shinR`);let S=Math.max(0,this.boot*i),C=new pa().setFromEuler(t5.set(x?-1.25*y:.06+.22*y,-.14*i-.2*i*y,1.2*S*i,`YXZ`));this.setBone(n?`footL`:`footR`,this.end,C)}}end=Sx();limb(e,t,n,r,i,a){let o=Sx().subVectors(n,t),s=c(o.length(),.12,(e.a+e.b)*.997);o.normalize();let l=(e.a*e.a-e.b*e.b+s*s)/(2*s),u=Math.sqrt(Math.max(0,e.a*e.a-l*l)),d=Sx().copy(r).addScaledVector(o,-r.dot(o)).normalize(),f=Sx().copy(t).addScaledVector(o,l).addScaledVector(d,u);this.end.copy(t).addScaledVector(o,s);let p=Sx().subVectors(f,t),m=Sx().subVectors(this.end,f);this.setBone(i,t,a8(Ex,e.dir0,e.pole0,p,d)),this.setBone(a,f,a8(Ex,e.dir0,e.pole0,m,d))}point(e,t,n,r){return r.set(e,t,n).applyQuaternion(this.root.quaternion).add(this.root.position)}bone(e){return this.bones[e]}boneWorld(e,t){return t.copy(this.bones[e].position).applyMatrix4(this.root.matrixWorld)}get fallen(){return this.rag}holding(e){return(e>0?this.cur.gr:this.cur.gl)>.5}dispose(){this.mat.m.dispose(),this.mat.map.dispose(),this.gear.m.dispose(),this.gear.map.dispose(),this.body.skeleton.dispose(),this.rider.skeleton.dispose()}},u5=new W,d5=new W,f5=new J,p5={SAND:0xd8b27a,MUD:Cb,GRASS:7168568,GRAVEL:9274488,ROCK:9274488},m5=class{stage;world;tint=new J;constructor(e,t){this.stage=e,this.world=t}get dry(){return 1-this.stage.sky.look.wet}tintFor(e,t=this.tint){let n=p5[Se[e[F.SURF]]];return t.copy(this.stage.view.dirt),n===void 0?t:t.lerp(f5.set(n),.75)}ride(e,t,n,r,i){let a=Se[t[F.SURF]],o=this.stage.fx,s=at[a],c=t[F.VT],l=this.tintFor(t),u=this.world.terrain,d=t[F.YAW],f=i>45?.4:1;if(t[F.GR]&&c>1.5&&t[F.CRASH]<=0){n.point(0,-I,.8,u5),u5.y=u.height(u5.x,u5.z)+.03,d5.set(Math.sin(d)-Math.cos(d)*t[F.SLIDE]*Math.sign(t[F.VL])*.6,0,Math.cos(d)+Math.sin(d)*t[F.SLIDE]*Math.sign(t[F.VL])*.6);let i=wb(t);a===`WATER`?Math.random()<r*24*f&&o.splash(u5,z(c/16)*.5):i>.05&&o.roost(u5,d5,i*f,l,a===`MUD`?0:this.dry,r),a!==`MUD`&&a!==`WATER`&&o.puff(u5,d5,z(c/24)*.2*this.dry*s.roost*f,l,r,1),a!==`WATER`&&a!==`ROCK`&&o.marks.add(e*2,u5.x,u5.y,u5.z,Math.cos(d),-Math.sin(d),.065+t[F.SLIDE]*.03,.55+i*.4)}if(t[F.GF]&&c>1.5&&t[F.CRASH]<=0&&i<45&&a!==`WATER`&&(n.point(0,-I,-.72,u5),o.marks.add(e*2+1,u5.x,u.height(u5.x,u5.z)+.03,u5.z,Math.cos(d),-Math.sin(d),.045,.5)),t[F.CRASH]<=0)return;let p=u.height(t[F.X],t[F.Z]),m=n.fallen;t[F.CRASH]<.9&&c>3&&t[F.Y]-p<.6&&o.puff(u5.set(t[F.X],p+.1,t[F.Z]),d5.set(0,0,0),.9*this.dry,l,r,1),m&&a!==`WATER`&&(u5.copy(m.contact),m.thud?o.burst(u5,.2+z(m.thud/9)*.5,l,this.dry):m.touching&&m.pace>2&&i<80&&o.puff(u5,d5.set(0,0,0),z(m.pace/12)*.6*this.dry*f,l,r,1),m.thud=0)}burst(e,t){let n=this.stage.camera.position;Math.hypot(e[F.X]-n.x,e[F.Z]-n.z)>80||(u5.set(e[F.X],this.world.terrain.height(e[F.X],e[F.Z])+.05,e[F.Z]),Se[e[F.SURF]]===`WATER`?this.stage.fx.splash(u5,.4+t):this.stage.fx.burst(u5,.25+t*.8,this.tintFor(e),this.dry))}splash(e,t){this.stage.fx.splash(u5.set(e[F.X],e[F.Y]-.5,e[F.Z]),.4+t)}boot(e,t,n){u5.set(t[F.X]+(e[F.X]-t[F.X])*.35,t[F.Y]+.32,t[F.Z]+(e[F.Z]-t[F.Z])*.35);let r=t[F.YAW],i=t[F.VT]*.7;this.stage.fx.puff(u5,d5.set(-Math.sin(r)*i,0,-Math.cos(r)*i),n?.5:.3,this.tintFor(t),.4,1)}};async function h5(e,t){let n;try{return await new Promise((r,i)=>{n=new Worker(new URL(new URL(`loops.worker-CxiKsHg7.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),n.onmessage=({data:e})=>r(e),n.onerror=e=>i(Error(e.message||`the helper stopped`)),n.postMessage({kind:e,rate:t})})}catch(t){console.warn(`Making the ${e} sounds in the page:`,t)}finally{n?.terminate()}let r={engine:[],crowd:[]};return await p(E2(e,t,r[e])),r[e]}var g5={PACKED:[520,.12,.2],LOAM:[420,.17,.25],LOOSE:[900,.24,.6],GRAVEL:[2100,.3,.9],MUD:[300,.26,.5],SAND:[1300,.24,.4],GRASS:[1700,.16,.3],ROCK:[760,.14,.3],WATER:[1e3,.42,.7]},_5=class{ctx;on=[];off=[];out;lp;pan;constructor(e,t,n,r){this.ctx=e,this.out=e.createGain(),this.out.gain.value=0,this.lp=e.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.frequency.value=6e3,this.pan=e.createStereoPanner(),this.lp.connect(this.out).connect(this.pan).connect(n);for(let n of r)for(let[r,i]of[[this.on,t[n].on],[this.off,t[n].off]]){let t=e.createBufferSource(),n=e.createGain();t.buffer=i,t.loop=!0,n.gain.value=0,t.connect(n).connect(this.lp),t.start(0,Math.random()*i.duration),r.push({src:t,g:n,f:this.lp})}this.rpms=r.map(e=>t[e].rpm)}rpms;set(e,t,n,r,i,a=1){let o=l(1700,11400,c(e,0,1.08)),s=this.ctx.currentTime,u=this.rpms;for(let e=0;e<u.length;e++){let n=u[e-1]??0,r=u[e+1]??1e9,i=o<=u[e]?e===0?1:z((o-n)/(u[e]-n)):e===u.length-1?1:z((r-o)/(r-u[e])),c=Math.sin(i*Math.PI/2),l=o/u[e]*a;this.on[e].src.playbackRate.setTargetAtTime(l,s,.03),this.off[e].src.playbackRate.setTargetAtTime(l,s,.03),this.on[e].g.gain.setTargetAtTime(c*Math.sqrt(t),s,.03),this.off[e].g.gain.setTargetAtTime(c*Math.sqrt(1-t)*.75,s,.03)}this.out.gain.setTargetAtTime(n,s,.05),this.pan.pan.setTargetAtTime(c(r,-1,1),s,.05),this.lp.frequency.setTargetAtTime(i,s,.05)}mute(){this.out.gain.setTargetAtTime(0,this.ctx.currentTime,.08)}},v5=class{ctx=null;music=null;master;sfx;world;mus;me=null;rivals=[];wind;tyre;grit;rainL;crowd=null;ahead=null;rate=0;noise;vol={master:.8,music:.55,sfx:.9};cheer=0;wantLevel=0;muted=!1;gritN=0;prepare(){let e=this.ctx?.sampleRate??48e3;e!==this.rate&&window.AudioContext&&(this.rate=e,this.ahead={engine:h5(`engine`,e),crowd:h5(`crowd`,e)})}unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=(e,n)=>{let r=t.createGain();return r.gain.value=e,r.connect(n),r},r=t.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,r.attack.value=.004,r.release.value=.18,r.connect(t.destination),this.master=n(this.vol.master,r),this.sfx=n(this.vol.sfx,this.master),this.world=n(0,this.sfx),this.mus=n(this.vol.music*.8,this.master),this.noise=T2(t,2.5,`white`);let i=T2(t,3,`pink`,8),a=(e,r,i,a,o)=>{let s=t.createBufferSource(),c=t.createBiquadFilter(),l=n(0,o);return s.buffer=e,s.loop=!0,c.type=r,c.frequency.value=i,c.Q.value=a,s.connect(c).connect(l),s.start(0,Math.random()),{src:s,g:l,f:c}};this.wind=a(i,`bandpass`,500,.6,this.world),this.tyre=a(i,`bandpass`,600,.7,this.world),this.grit=a(this.noise,`bandpass`,2600,1.4,this.world),this.rainL=a(i,`highpass`,900,.4,this.world),this.music=new d4(t,this.mus),this.music.level=this.wantLevel,this.music.start(),document.addEventListener(`visibilitychange`,()=>void(document.hidden?t.suspend():t.resume())),this.prepare();let o=e=>{let n=t.createBuffer(e.length,e[0].length,t.sampleRate);return e.forEach((e,t)=>n.copyToChannel(e,t)),n};this.ahead?.engine.then(e=>{let n=e.map(({rpm:e,on:t,off:n})=>({rpm:e,on:o([t]),off:o([n])}));this.me=new _5(t,n,this.world,[0,1,2,3,4]);for(let e=0;e<3;e++)this.rivals.push(new _5(t,n,this.world,[1,2,3]))}),this.ahead?.crowd.then(e=>this.crowd=a(o(e),`lowpass`,3400,.4,this.world)),this.ahead=null}volumes(e,t,n){if(this.vol={master:e,music:t,sfx:n},!this.ctx)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(e,r,.03),this.mus.gain.setTargetAtTime(t*.8,r,.03),this.sfx.gain.setTargetAtTime(n,r,.03)}intensity(e){this.wantLevel=e,this.music&&(this.music.level=e)}lend(e){return!this.ctx||!this.music?null:(this.music.stop(),e(this.ctx,this.mus))}reprise(){this.music?.start()}hold(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}riding(e){this.muted=!e,this.ctx&&this.world.gain.setTargetAtTime(+!!e,this.ctx.currentTime,e?.12:.06)}update(e,t){let n=this.ctx;if(!n||this.muted)return;let r=n.currentTime,i=(e,t,n=.05)=>e.setTargetAtTime(t,r,n),a=e.crashed?0:z(e.throttle*.95+(e.boost?.3:0));this.me?.set(e.rpm,a,(e.helmet?.42:.36)*(e.own??1),0,(e.helmet?2400:3600)+a*5200+e.rpm*1800);for(let t=0;t<this.rivals.length;t++){let n=e.others[t];!n||n.dist>70?this.rivals[t].mute():this.rivals[t].set(n.rpm,z(n.throttle),.3/(1+n.dist*.22),n.pan*.8,6500/(1+n.dist*.06),c(1+n.closing/340,.88,1.12))}let o=z(e.speed/32);i(this.wind.g.gain,o*o*(e.helmet?.4:.24)+e.wind*.03),i(this.wind.f.frequency,260+o*900);let[s,l,u]=g5[e.surface],d=e.grounded&&!e.crashed?1:0;i(this.tyre.g.gain,d*l*z(e.speed/14)*(1+e.slide*1.4+e.spin),.03),i(this.tyre.f.frequency,s*(.7+o*.7)),this.gritN=Sl(this.gritN,d*u*(z(e.spin)*.8+z(e.slide)*.8+o*.25),12,t),i(this.grit.g.gain,this.gritN*.16*(.6+Math.random()*.8),.012),i(this.rainL.g.gain,e.rain*.16,.4),this.cheer=Math.max(0,this.cheer-t*.45),this.crowd&&(i(this.crowd.g.gain,e.crowd*(.1+this.cheer*.5),.12),i(this.crowd.src.playbackRate,1+this.cheer*.14,.2))}excite(e){this.cheer=Math.min(1,this.cheer+e)}env(e,t,n,r,i=0){let a=this.ctx,o=a.createGain(),s=a.currentTime+i;return o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(e,s+t),o.gain.exponentialRampToValueAtTime(1e-4,s+t+n),o.connect(r),o}tone(e,t,n,r,i,a=0,o=.003,s=this.sfx){let c=this.ctx,l=c.createOscillator(),u=c.currentTime+a;l.type=e,l.frequency.setValueAtTime(t,u),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+r),l.connect(this.env(i,o,r,s,a)),l.start(u),l.stop(u+r+o+.05)}burst(e,t,n,r,i,a=0,o=.002,s=.8){let c=this.ctx,l=c.createBufferSource(),u=c.createBiquadFilter(),d=c.currentTime+a;l.buffer=this.noise,u.type=e,u.Q.value=s,u.frequency.setValueAtTime(t,d),u.frequency.exponentialRampToValueAtTime(Math.max(30,n),d+r),l.connect(u).connect(this.env(i,o,r,this.sfx,a)),l.start(d,Math.random(),r+o+.1)}get ok(){return!!this.ctx&&this.ctx.state===`running`}land(e,t){if(!this.ok)return;let n=z(e/14);this.tone(`sine`,105,38,.2+n*.14,.35+n*.5),this.burst(`lowpass`,1500,220,.16+n*.12,.25+n*.4),t===`rough`?(this.tone(`square`,210,90,.09,.09,.015),this.burst(`bandpass`,2300,1500,.09,.22,.01,.001,3)):this.burst(`bandpass`,700,1500,.13,.07,.03,.02,2)}crash(){if(this.ok){this.tone(`sine`,130,30,.4,.8),this.burst(`lowpass`,3800,200,.55,.7);for(let e=0;e<6;e++){let t=.06+e*.1+Math.random()*.07,n=1-e/7;this.tone(`triangle`,300+Math.random()*1500,200+Math.random()*600,.1,.12*n,t),this.burst(`bandpass`,700+Math.random()*2500,500,.11,.26*n,t,.002,2)}}}thud(e){this.ok&&(this.tone(`sine`,160,60,.12,.3*e),this.burst(`bandpass`,1300,500,.1,.35*e,0,.001,1.6))}swing(e=1){this.ok&&this.burst(`bandpass`,500,1500,.13,.2*e,0,.05,1.2)}kick(e,t){if(this.ok&&(this.tone(`sine`,210,48,.16,.55*e),this.burst(`bandpass`,2100,700,.07,.6*e,0,.001,1.3),this.burst(`lowpass`,900,200,.16,.4*e,.01,.002),t)){this.tone(`sine`,120,34,.35,.5*e,.05);for(let t=0;t<4;t++)this.burst(`bandpass`,800+Math.random()*2200,500,.1,.22*e*(1-t/5),.14+t*.1,.002,2)}}splash(e){this.ok&&(this.burst(`bandpass`,1700,520,.55,.5*e,0,.015),this.burst(`highpass`,3500,5200,.4,.18*e,.05,.03))}preload(e){this.ok&&this.tone(`sine`,90,210+e*120,.14,.16)}shift(){this.ok&&(this.tone(`square`,170,70,.045,.09),this.burst(`bandpass`,2600,1400,.03,.12,0,.001,2))}boost(e){if(!this.ok)return;this.burst(`bandpass`,320,e===`COMPOSE`?1400:3800,.55,.3,0,.05,1.2);let t={SURGE:62,RAIL:57,COMPOSE:69}[e];[0,7,12].forEach((e,n)=>this.tone(`triangle`,440*2**((t+e-69)/12),440*2**((t+e-69)/12),.35,.11,n*.045))}score(e,t){if(!this.ok)return;let n=74+[0,3,5,7,10,12][c(e-1,0,5)];[0,7,...t?[12,15]:[]].forEach((e,t)=>this.tone(`triangle`,440*2**((n+e-69)/12),440*2**((n+e-69)/12),.24,.12,t*.06))}denied(){this.ok&&this.tone(`square`,150,110,.1,.06)}beep(e=!1){this.ok&&this.tone(`square`,e?880:440,e?880:440,e?.5:.12,.09)}gateDrop(){this.ok&&(this.burst(`bandpass`,1900,700,.16,.8,0,.001,1.4),this.tone(`square`,240,80,.13,.3),this.burst(`bandpass`,3200,2400,.07,.35,.09,.001,4),this.excite(1))}lap(){this.ok&&[74,81].forEach((e,t)=>this.tone(`triangle`,440*2**((e-69)/12),440*2**((e-69)/12),.35,.16,t*.11))}finish(e){this.ok&&((e?[62,69,74,77,81,86]:[62,65,69,74]).forEach((e,t)=>{let n=440*2**((e-69)/12);this.tone(`sawtooth`,n,n,.5,.075,t*.09),this.tone(`triangle`,n,n,.7,.13,t*.09)}),this.excite(1))}pass(e){this.ok&&this.tone(`triangle`,e?520:420,e?780:300,.13,.09)}thunder(){this.ok&&(this.burst(`lowpass`,900,90,2.6,.55,.3+Math.random(),.06,.4),this.burst(`lowpass`,260,60,3.5,.5,.9+Math.random(),.3,.4))}ui(e=`ok`){this.ok&&(e===`move`?this.burst(`bandpass`,2400,1900,.022,.12,0,.001,3):e===`ok`?(this.tone(`square`,190,95,.05,.1),this.burst(`bandpass`,1900,1200,.05,.22,0,.001,2)):e===`back`?this.tone(`square`,130,80,.06,.08):[69,74,81].forEach((e,t)=>this.tone(`triangle`,440*2**((e-69)/12),440*2**((e-69)/12),.22,.13,t*.07)))}},y5=1/60,b5=60/47,x5=.55,S5=.8,C5=.35,w5=20,T5=6,E5=160,e7=class{scale=1;screen=y5;idle=[];time=0;frames=0;skip=0;late=0;best=1/0;trial=null;downIn=0;upIn=T5;downWait=w5;upWait=T5;reset(){this.scale=1,this.settle()}settle(){this.clear(),this.trial=null,this.late=this.downIn=0,this.upIn=this.upWait=T5,this.downWait=w5}clear(){this.time=this.frames=0}to(e){this.scale=e,this.skip=C5,this.clear()}rest(e){e<=0||e>.06||(this.idle.push(e),this.idle.length<24||(this.idle.sort((e,t)=>e-t),this.screen=Math.max(y5,this.idle[2]),this.idle.length=0))}frame(e){if(e>.2)return;if(this.downIn-=e,this.upIn-=e,this.skip>0){this.skip-=e;return}if(this.time+=e,this.frames++,this.time<S5)return;let t=this.time/this.frames,n=this.trial;this.clear(),this.trial=null,t<this.screen*.9&&(this.screen=y5);let r=this.screen*b5;if(this.best=Math.min(this.best,Math.max(t,y5)),n&&this.scale<n.from&&t>n.mean*.94)return this.downIn=this.downWait,this.downWait=Math.min(E5,this.downWait*2),this.to(n.from);if(n&&this.scale>n.from&&(t>r||t>n.mean*1.06))return this.upIn=this.upWait=Math.min(E5,this.upWait*2),this.to(n.from);if(n&&(this.downWait=w5),t>r)return++this.late<2||this.downIn>0||this.scale<=x5?void 0:(this.trial={from:this.scale,mean:t},this.upIn=this.upWait,this.to(Math.max(x5,this.scale*Math.min(.9,Math.max(.72,Math.sqrt(this.screen/t))))));this.late=0,this.scale<1&&this.upIn<=0&&t<this.best*1.04&&(this.trial={from:this.scale,mean:t},this.to(Math.min(1,this.scale+.1)))}},t7=class extends cs{constructor(){super(),this.matrixAutoUpdate=!1}add(...e){super.add(...e);for(let t of e)t.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1});return this.matrixWorldNeedsUpdate=!0,this}updateMatrixWorld(e){(e||this.matrixWorldNeedsUpdate)&&super.updateMatrixWorld(!0)}},n7=12;function r7(e,t,n,r){let i=new df({map:e,alphaTest:n?.22:.42,alphaToCoverage:n,side:2,roughness:.82,metalness:0,vertexColors:!0,color:r}),a=t>.1;return i.customProgramCacheKey=()=>`foliage/${t}/${n}`,i.onBeforeCompile=e=>{e.uniforms.uTime=h3.uTime,e.uniforms.uWind=h3.uWind,e.uniforms.uWet=h3.uWet,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime, uWind; varying vec3 vPlant;`).replace(`#include <begin_vertex>`,i7(t)+a7),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWet; varying vec3 vPlant;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { vec2 d = fwidth(vMapUv) * vec2(textureSize(map, 0)); diffuseColor.a *= 1. + ${a?`.16`:`.32`} * max(0., log2(max(d.x, d.y))); diffuseColor.rgb *= vPlant; }`).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, .45, uWet);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColorBlended *= .4; material.specularF90 = mix(.2, .6, uWet);`).replace(`#include <alphatest_fragment>`,n?`{ float w = max(fwidth(diffuseColor.a), 1e-4); diffuseColor.a = clamp((diffuseColor.a - .42) / w + .5, 0., 1.); if (diffuseColor.a < .02) discard; }`:`#include <alphatest_fragment>`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        #if NUM_SUN_LIGHTS > 0
        { float t = pow(max(dot(-geometryViewDir, sunLights[0].direction), 0.), 3.);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.1, .55) * sunLights[0].color * (t * .22 + .035) * vColor.r; }
        #endif`)},i}var i7=e=>`
  vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
  {
    vec3 org = instanceMatrix[3].xyz; float ph = org.x * .13 + org.z * .17;
    float gust = .55 + .45 * sin(uTime * .7 + ph * .4) * sin(uTime * .43 + ph * .23);
    float b = max(position.y, 0.) * ${e.toFixed(4)} * uWind * gust;
    transformed.x += b * (sin(uTime * 1.9 + ph) + .35 * sin(uTime * 5.1 + position.x * 2. + ph));
    transformed.z += b * .6 * cos(uTime * 1.6 + ph * 1.3);
    transformed.y += b * .25 * sin(uTime * 4.3 + position.z * 3. + ph);
  }
  #endif`,a7=`
  vPlant = vec3(1.);
  #ifdef USE_INSTANCING
  { vec2 h = fract(sin(vec2(dot(instanceMatrix[3].xz, vec2(12.98, 78.23)), dot(instanceMatrix[3].xz, vec2(39.34, 11.13)))) * 43758.5);
    vPlant = mix(vec3(.8, .86, .84), vec3(1.2, 1.12, .96), h.x) * (.88 + .24 * h.y); }
  #endif`;function o7(e={}){let t=new df({vertexColors:!0,roughness:1,metalness:0,map:e.map??null}),n=e.rock?`rock`:e.boulder?`boulder`:`part`;return t.customProgramCacheKey=()=>`solid/${n}/${e.sway??0}/${!!e.crowd}`,t.onBeforeCompile=t=>{t.uniforms.uTime=h3.uTime,t.uniforms.uWind=h3.uWind,t.uniforms.uWet=h3.uWet,t.uniforms.uSurf=h3.uSurf,t.uniforms.uDust=h3.uDust,t.uniforms.uLamp=e.lamp??{value:0},e.rock&&(t.uniforms.uH={value:e.rock.height},t.uniforms.uNB={value:e.rock.nrmB},t.uniforms.uRS={value:e.rockScale??.42}),e.boulder&&(t.uniforms.uTop={value:new J(e.boulder.top)},t.uniforms.uCover={value:new U(e.boulder.cover,e.boulder.beds)}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 aAux, aSurf; varying vec2 vAux, vSfUv; varying vec4 vSf; varying vec3 vWP, vWN2; uniform float uTime, uWind;
`+u7).replace(`#include <begin_vertex>`,e.crowd?d7:e.sway?i7(e.sway):`#include <begin_vertex>`).replace(`#include <color_vertex>`,`
        #ifdef USE_COLOR
          vColor.rgb = color;
        #endif
        #ifdef USE_INSTANCING
          float seed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.98, 78.23))) * 43758.5);
        #else
          float seed = .5;
        #endif
        float who = floor(max(aAux.x, 0.) * .5 + .001);
        #ifdef USE_INSTANCING_COLOR
          if (who == 1.) vColor.rgb *= instanceColor.rgb;
        #endif
        if (who > 1.) vColor.rgb *= person(who, seed);`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
        vAux = vec2(aAux.x - who * 2., aAux.y); vSfUv = uv; vSf = vec4(aSurf, position.y, seed);
        #ifdef USE_INSTANCING
          vWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; vWN2 = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        #else
          vWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN2 = normalize(mat3(modelMatrix) * normal);
        #endif`);let r={rock:s7,boulder:c7,part:e.crowd?l7.replace(`0., .6)`,`0., .2)`):l7}[n];t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vAux, vSfUv; varying vec4 vSf; varying vec3 vWP, vWN2; uniform float uWet, uLamp, uTime, uRS; uniform vec3 uDust, uTop; uniform vec2 uCover; uniform sampler2D uH, uNB;
        precision highp sampler2DArray;
`+f7+p6).replace(`#include <normal_fragment_maps>`,n===`part`?`normal = relief(normal, -vViewPosition, vSfUv, sfG * 5.5);`:`normal = normalize(normal + (viewMatrix * vec4(rkN, 0.)).xyz);`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float dusty = 0., bare = 1., grit = 0.;
        ${r}
        diffuseColor.rgb *= mix(1., .7, uWet);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(mix(max(vAux.x, 0.) + grit, .95, max(dusty, 1. - bare)), .05, 1.); roughnessFactor = mix(roughnessFactor, roughnessFactor * .45, uWet * max(vWN2.y, .3));`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vAux.y * bare * (1. - dusty);`).replace(`#include <emissivemap_fragment>`,`if (vAux.x < -.5) { totalEmissiveRadiance += vec3(1., .93, .78) * uLamp; }`)},t}var s7=`vec3 rkN = vec3(0.);
  { vec3 w = pow(abs(vWN2), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vWP * uRS;
    vec4 h = texture2D(uH, q.zy) * w.x + texture2D(uH, q.xz) * w.y + texture2D(uH, q.xy) * w.z, m = texture2D(uH, q.zy * .19 + .4) * w.x + texture2D(uH, q.xz * .19 + .4) * w.y + texture2D(uH, q.xy * .19 + .4) * w.z;
    vec4 nx = texture2D(uNB, q.zy) * 2. - 1., ny = texture2D(uNB, q.xz) * 2. - 1., nz = texture2D(uNB, q.xy) * 2. - 1.;
    rkN = (vec3(0., nx.y, nx.x) * w.x + vec3(ny.x, 0., ny.y) * w.y + vec3(nz.x, nz.y, 0.) * w.z) * 1.1;
    float band = texture2D(uH, vec2(vWP.y * uRS * .33 + m.r * .22, .37)).r;
    diffuseColor.rgb *= mix(.5, 1.35, smoothstep(.15, .75, h.b * .7 + m.g * .4)) * mix(.74, 1.22, smoothstep(.3, .65, band));
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .72, .46), smoothstep(.6, .9, vWN2.y) * smoothstep(.42, .6, m.a) * .5); }`,c7=`vec3 rkN = vec3(0.);
  { vec3 w = pow(abs(vWN2), vec3(6.)); w /= w.x + w.y + w.z; vec3 q = vWP * .58 + vSf.w * 7.; vec2 a, b, c;
    vec4 t = surfaceAt(q.zy, ${d6}., a) * w.x + surfaceAt(q.xz, ${d6}., b) * w.y + surfaceAt(q.xy, ${d6}., c) * w.z;
    rkN = -(vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., b.y) * w.y + vec3(c.x, c.y, 0.) * w.z) * 5.5;
    float big = vn3(vWP * .7), bed = vn3(vec3(vWP.x * .25, vWP.y * 4.2 + big * 1.4, vWP.z * .25));
    diffuseColor.rgb *= t.rgb * (.82 + .3 * vSf.w) * (.8 + .4 * big) * mix(1., .62 + .76 * smoothstep(.25, .75, bed), uCover.y);
    grit = .1 - t.a * .2;
    // dirt or moss lies on flat tops and against the ground
    float up = smoothstep(.35, 1.05, vWN2.y * .75 + (t.a - .5) * .7 + (big - .5) * .9 + (vn3(vWP * 5.) - .5) * .5) * uCover.x, foot = smoothstep(.3, -.1, vSf.z + (t.a - .5) * .2) * .6;
    diffuseColor.rgb = mix(mix(diffuseColor.rgb, uTop * (.55 + .7 * t.a) * vSf.y, up), uDust * .5 * vSf.y, foot); dusty = max(up, foot); }`,l7=`vec2 sfG;
  { vec4 t = surfaceAt(vSfUv, floor(vSf.x + .5), sfG); float big = vn3(vWP * 1.3 + vSf.w * 9.), fine = vn3(vWP * 9.);
    #ifdef USE_MAP
      t = vec4(1., 1., 1., .5); sfG = vec2(0.);
    #endif
    diffuseColor.rgb *= t.rgb; grit = (.5 - t.a) * .22; bare = smoothstep(.3, .62, dot(t.rgb, vec3(.333)));
    // dust: thrown up from the ground, lying on ledges, packed into corners
    float low = smoothstep(1.1, 0., vSf.z + (big - .5) * .9), ledge = smoothstep(.7, 1., vWN2.y) * .4, nook = smoothstep(.8, .3, vSf.y);
    dusty = clamp((low * .42 + ledge * .8 + nook * .12) * smoothstep(.2, .75, big * .7 + fine * .45), 0., .6) * (1. - uWet * .8) * step(-.5, vAux.x);
    // glass and chrome stay clean
    float slick = smoothstep(.22, .08, abs(vAux.x)); dusty *= 1. - .8 * slick; sfG *= 1. - slick; grit *= 1. - slick;
    diffuseColor.rgb = mix(diffuseColor.rgb, uDust * (.5 + .5 * vSf.y), dusty); }`,u7=`
vec3 pick6(float f, vec3 a, vec3 b, vec3 c, vec3 d, vec3 e, vec3 g) { f *= 6.; return f < 1. ? a : f < 2. ? b : f < 3. ? c : f < 4. ? d : f < 5. ? e : g; }
vec3 person(float who, float seed) {
  float f = fract(seed * (who * 37.7 + 5.3));
  if (who == 2.) return pick6(f, vec3(.61, .36, .24), vec3(.52, .28, .17), vec3(.35, .17, .09), vec3(.68, .43, .31), vec3(.2, .09, .05), vec3(.45, .23, .13));
  if (who == 3.) return pick6(f, vec3(.05, .09, .17), vec3(.3, .23, .14), vec3(.03, .035, .045), vec3(.11, .17, .26), vec3(.13, .14, .1), vec3(.21, .2, .19));
  return pick6(f, vec3(.035, .022, .015), vec3(.11, .06, .03), vec3(.32, .2, .09), vec3(.02, .018, .018), vec3(.3, .27, .25), vec3(.18, .07, .03));
}`,d7=`
  vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
  {
    vec3 org = instanceMatrix[3].xyz; float ph = fract(sin(dot(org.xz, vec2(12.98, 78.23))) * 43758.5);
    float hype = smoothstep(.35, 1., sin(uTime * .37 + org.x * .05 + org.z * .04) * .5 + .5);
    float hop = abs(sin(uTime * (3.4 + ph * 1.7) + ph * 20.)) * hype * step(.35, ph);
    transformed.y += hop * .2;
    // raised hands wave, heads stay put
    float arm = smoothstep(1.2, 1.75, position.y) * smoothstep(.17, .3, max(abs(position.x), abs(position.z)));
    transformed.x += arm * sin(uTime * (4. + ph * 3.) + ph * 9.) * .09 * (.3 + hype);
    transformed.z += sin(uTime * .8 + ph * 30.) * .02 * position.y;
  }
  #endif`,f7=`
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,p7=new q,m7=new pa,h7=new _o,g7=new W,_7=new W;function v7(e,t){return h7.set(e.tilt,e.yaw,e.tilt*.7,`YXZ`),t.compose(g7.set(e.x,e.y,e.z),m7.setFromEuler(h7),_7.setScalar(e.s))}var y7=class{cap;meshes;count=0;casters=0;mat;constructor(e,t,n,r){this.cap=t,this.mat=new Float32Array(t*16);let i=new Tu(this.mat,16);i.setUsage(yi),this.meshes=e.map(e=>{let t=new od(e.geo,e.mat,0);return t.instanceMatrix=i,t.frustumCulled=!1,t.castShadow=n,t.receiveShadow=!0,t.onBeforeShadow=()=>void(t.count=this.casters),t.onAfterShadow=()=>void(t.count=this.count),!t.material.alphaTest&&!t.material.alphaToCoverage&&xx(t),r.add(t),t})}add(e,t){if(this.count>=this.cap)return;let n=this.mat;for(let r=this.count++*16,i=t+16;t<i;)n[r++]=e[t++]}addAll(e,t=e.length/16){(t=Math.min(t,this.cap-this.count))<=0||(this.mat.set(t*16===e.length?e:e.subarray(0,t*16),this.count*16),this.count+=t)}flush(){let e=this.meshes[0].instanceMatrix;e.clearUpdateRanges(),e.addUpdateRange(0,this.count*16),e.needsUpdate=!0;for(let e of this.meshes)e.count=this.count,e.visible=this.count>0}},b7=class{scenery;group=new t7;cells=[];shadowFar;near=new Map;far=new Map;grass=new Map;grassCells=new Map;mats=[];last=new W(1e9,0,0);lastYaw=0;nz;range=420;detail=1;constructor(e,t,n){this.scenery=t;let r=t.course.def.id;this.range=n.range,this.shadowFar=n.shadowFar,this.detail=n.grass,this.nz=new u(t.course.def.seed+11);let i=r7(e.foliage,.011,n.a2c,{QUARRY:0xd0cdb8,PINE:0xf2e9c4,MESA:0xe2dcc0}[r]),a=r7(e.foliage,.16,n.a2c,r===`PINE`?0x9aa070:0xe9dfb6),o=o7({sway:.011}),[s,c,l,d]={QUARRY:[0xa89a86,0x9a7a55,.6,.35],PINE:[9409676,4148514,.85,0],MESA:[0xa4705a,0xa06a4c,.4,.8]}[r],f=o7({boulder:{top:c,cover:l,beds:d}});f.color.set(s).multiplyScalar(2.6),this.mats.push(i,a,o,f);let p=new Map;for(let[e,n]of t.plants){let t=Math.floor(e/4096)-2048,r=e%4096-2048,i=new Map;for(let e of n)(i.get(e.k)??i.set(e.k,[]).get(e.k)).push(e);let a=new Map;for(let[e,t]of i){let n=new Float32Array(t.length*16);t.forEach((e,t)=>v7(e,p7).toArray(n,t*16)),a.set(e,n),p.set(e,(p.get(e)??0)+t.length)}this.cells.push({cx:(t+.5)*h.CELL,cz:(r+.5)*h.CELL,items:a})}let m=(t,n=!1)=>{let r=e.nature[t],s=[];return r.leaf&&s.push({geo:r.leaf,mat:n?a:i}),r.solid&&s.push({geo:r.solid,mat:t.startsWith(`rock`)||t===`pebbles`?f:o}),s};for(let[t,r]of p){let i=e.nature[t+`_lod`],a=m(t,t===`sage`||t===`fern`),o=Math.max(...a.map(({geo:{boundingBox:e}})=>Math.max(e.max.x-e.min.x,e.max.z-e.min.z)*e.max.y))>=n.shadowMin;this.near.set(t,new y7(a,i?Math.min(r,420):r,o,this.group)),i&&this.far.set(t,new y7(m(t+`_lod`),r,o,this.group))}for(let e of r===`PINE`?[`grass`,`fern2`,`pebbles`]:[`drygrass`,`sage2`,`pebbles`,`deadbush`])this.grass.set(e,new y7(m(e.replace(`2`,``),!0),16e3,!1,this.group))}grassCell(e,t){let n=e+`,`+t,r=this.grassCells.get(n);if(r)return r;r=new Map;let i=this.scenery,a=i.terrain,s=i.course.def.id,l=i.course.hw,u=d(o(n)^i.course.def.seed),f=[...this.grass.keys()],p=f.map(()=>[]),m=s===`PINE`?330:s===`QUARRY`?70:38,h={k:``,v:0,x:0,y:0,z:0,yaw:0,s:1,tilt:0},_={x:0,y:1,z:0};for(let n=0;n<m;n++){let n=(e+u.next())*n7,r=(t+u.next())*n7,i=u.next(),o=u.range(.55,1.35),d=u.range(0,6.28),f=a.tileAt(n,r);if(!f?.lat)continue;let m=c(Math.round((n-f.x)/g),0,128),v=c(Math.round((r-f.z)/g),0,128),y=Math.abs(f.lat[v*129+m]);if(y<l+1.5)continue;let b=this.nz.fbm(n/14,r/14,3);if(b<(s===`PINE`?-.42:-.02)||y<l+3&&i>.35||(a.normal(n,r,_,.8),_.y<.8))continue;h.x=n,h.z=r,h.y=a.height(n,r)-.02,h.yaw=d,h.tilt=(_.x+_.z)*.4;let x=i>.93?1:i<(s===`PINE`?.03:.12)?2:p[3]&&i<.19?3:0;h.s=x===1?o*.62:x===2?o*.8:o*(s===`PINE`?.82:.95)*(.8+b*.6),v7(h,p7);let S=p[x];for(let e=0;e<16;e++)S.push(p7.elements[e])}return f.forEach((e,t)=>r.set(e,new Float32Array(p[t]))),this.grassCells.set(n,r),this.grassCells.size>900&&this.grassCells.delete(this.grassCells.keys().next().value),r}update(e,t=!1){let n=e.position,r=Math.atan2(-e.matrixWorld.elements[8],-e.matrixWorld.elements[10]),i=Math.abs(r-this.lastYaw);if(i>Math.PI&&(i=Math.PI*2-i),!t&&n.distanceToSquared(this.last)<9&&i<.1)return this.grow();this.last.copy(n),this.lastYaw=r;let a=Math.sin(r),o=Math.cos(r);for(let e of this.near.values())e.count=0;for(let e of this.far.values())e.count=0;let s=this.range,l=42*this.detail,u=this.shadowFar+h.CELL*.75;for(let e of[0,1]){for(let t of this.cells){let r=t.cx-n.x,i=t.cz-n.z,c=Math.hypot(r,i);if(!(c>s||c<u!=!e)&&!(c>62&&r*a+i*o<c*.36-24))for(let[e,r]of t.items){let t=this.near.get(e),i=this.far.get(e);if(!i){if(c>(e===`fern`?75:e===`sage`?190:330))continue;t.addAll(r);continue}let a=e.startsWith(`rock`)?l*.8:l;if(c-h.CELL*.71>=a)i.addAll(r);else for(let e=0;e<r.length;e+=16){let o=r[e+12]-n.x,s=r[e+14]-n.z;o*o+s*s<a*a&&t.count<t.cap?t.add(r,e):i.add(r,e)}}}if(!e)for(let e of[this.near,this.far])for(let t of e.values())t.casters=t.count}for(let e of this.near.values())e.flush();for(let e of this.far.values())e.flush();if(this.detail<=0)return;for(let e of this.grass.values())e.count=0;let d=58*Math.min(1.25,this.detail),f=Math.ceil(d/n7),p=Math.floor(n.x/n7),m=Math.floor(n.z/n7);for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++){let r=(p+e+.5)*n7-n.x,i=(m+t+.5)*n7-n.z,s=Math.hypot(r,i);if(s>d||s>16&&r*a+i*o<s*.4-8)continue;let l=this.grassCell(p+e,m+t),u=c(1.35-s/d*1.25,.08,1);for(let[e,t]of l)this.grass.get(e).addAll(t,Math.floor(t.length/16*u))}for(let e of this.grass.values())e.flush();this.lookAhead(p,m,f+1)}ahead=[];lookAhead(e,t,n){this.ahead.length=0;for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)this.grassCells.has(`${e+r},${t+i}`)||this.ahead.push([e+r,t+i])}grow(){let e=this.ahead.pop();e&&this.grassCell(...e)}dispose(){this.mats.forEach(e=>e.dispose());for(let e of[this.near,this.far,this.grass])for(let t of e.values())for(let e of t.meshes)e.dispose()}},x7=`
attribute vec4 aP, aV, aC, aD;
uniform float uTime, uWind; uniform vec3 uRight, uUp;
varying vec2 vUv; varying vec4 vC; varying float vK; varying float vFog; varying float vSeed; varying float vLift;
void main() {
  float age = uTime - aP.w, t = age / aV.w;
  if (t < 0. || t >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  // 0 dust, 1 lumps of soil, 2 scraps of paper
  bool paper = aD.y > 1.5;
  float drag = aD.y < .5 ? 2.2 : paper ? 1.5 : .45;
  vec3 p = aP.xyz + aV.xyz * (1. - exp(-drag * age)) / drag;
  p.y += aD.y < .5 ? aD.w * age : paper ? -aD.w * age * age / (age + .7) : -.5 * aD.w * age * age;
  if (paper) p.xz += vec2(sin(age * 4.3 + aD.z * 40.), cos(age * 3.7 + aD.z * 61.)) * .16 * min(age, 1.) + vec2(.9, .45) * uWind * age * .5;
  if (aD.y < .5) p.xz += vec2(.9, .45) * uWind * age;
  float size = mix(aC.w, aD.x, aD.y < .5 ? sqrt(t) : 0.);
  float rot = aD.z * 6.28 + (aD.y < .5 ? (aD.z - .5) * age * 1.2 : age * 14. * (aD.z - .5));
  vec2 q = position.xy; if (paper) q *= vec2(.6, cos(age * 12. * (.6 + aD.z) + aD.z * 40.)); q = mat2(cos(rot), sin(rot), -sin(rot), cos(rot)) * q;
  vec3 w = p + (uRight * q.x + uUp * q.y) * size;
  // height over the ground it came from, as a share of its own size: hides where the card cuts the dirt
  vLift = (w.y - aP.y + .12) / max(size * .42, .1);
  vec4 mv = viewMatrix * vec4(w, 1.);
  gl_Position = projectionMatrix * mv;
  vUv = (position.xy + .5) * .5 + vec2(floor(fract(aD.z * 7.) * 2.), floor(fract(aD.z * 13.) * 2.)) * .5;
  vSeed = aD.z;
  vFog = -mv.z;
  float a = aD.y < .5 ? smoothstep(0., .07, t) * pow(max(1. - t, 0.), 1.5) * smoothstep(.8, 3.2, -mv.z) : 1.;
  vC = vec4(aC.rgb, a); vK = aD.y;
}`,S7=`
uniform sampler2D uTex; uniform vec3 uLit, uAmb, fogColor; uniform float fogDensity, uAlpha;
varying vec2 vUv; varying vec4 vC; varying float vK; varying float vFog; varying float vSeed; varying float vLift;
void main() {
  float f = 1. - exp(-fogDensity * fogDensity * vFog * vFog);
  if (vK > 1.5) {
    gl_FragColor = vec4(mix(vC.rgb * (uAmb + uLit), fogColor, f), 1.);
    return;
  }
  if (vK > .5) {
    // a lump of soil: an uneven outline, lit as if it were round
    vec2 q = (fract(vUv * 2.) - .5) * 2.; float an = atan(q.y, q.x), r = length(q) * (1.18 + .13 * sin(an * 2. + vSeed * 20.) + .09 * sin(an * 5. + vSeed * 47.) + .05 * sin(an * 9. + vSeed * 91.));
    if (r > 1.) discard;
    vec3 c = vC.rgb * (uAmb * .8 + uLit * 1.1 * max(0., dot(vec3(q * r, sqrt(1. - r * r)), vec3(.32, .72, .45))));
    gl_FragColor = vec4(mix(c, fogColor, f), 1.);
    return;
  }
  vec4 s = texture2D(uTex, vUv);
  float a = s.a * vC.a * uAlpha * smoothstep(0., 1., vLift);
  if (a < .004) discard;
  gl_FragColor = vec4(mix(vC.rgb * (uAmb + uLit * s.r * .75), fogColor, f * .8), a * (1. - f));
}`,C7=class{n;mesh;at;next=0;from=-1;wrote=0;constructor(e,t,n){this.n=e;let r=new im;r.setAttribute(`position`,new Cc(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),r.setIndex([0,1,2,0,2,3]),this.at=[`aP`,`aV`,`aC`,`aD`].map(t=>{let n=new Tu(new Float32Array(e*4),4);if(n.setUsage(yi),t===`aP`)for(let t=0;t<e;t++)n.array[t*4+3]=-1e3;if(t===`aV`)for(let t=0;t<e;t++)n.array[t*4+3]=1;return r.setAttribute(t,n),n}),r.instanceCount=e,this.mesh=new cu(r,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n}emit(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.next*4,[p,m,h,g]=this.at.map(e=>e.array);p[f]=e,p[f+1]=t,p[f+2]=n,p[f+3]=h3.uTime.value,m[f]=r,m[f+1]=i,m[f+2]=a,m[f+3]=o,h[f]=s.r,h[f+1]=s.g,h[f+2]=s.b,h[f+3]=c,g[f]=l,g[f+1]=u,g[f+2]=Math.random(),g[f+3]=d,this.from<0&&(this.from=this.next),this.wrote++,this.next=(this.next+1)%this.n}clear(){let e=this.at[0].array;for(let t=0;t<this.n;t++)e[t*4+3]=-1e3;this.from=0,this.wrote=this.n}flush(){if(!(this.from<0)){for(let e of this.at){e.clearUpdateRanges();let t=this.from+this.wrote;this.wrote>=this.n?e.addUpdateRange(0,this.n*4):t<=this.n?e.addUpdateRange(this.from*4,this.wrote*4):(e.addUpdateRange(this.from*4,(this.n-this.from)*4),e.addUpdateRange(0,(t-this.n)*4)),e.needsUpdate=!0}this.from=-1,this.wrote=0}}dispose(){this.mesh.geometry.dispose()}},w7=class{n;mesh;pos;data;next=0;dirty0=-1;wrote=0;last=new Map;constructor(e){this.n=e;let t=new dl;this.pos=new Cc(new Float32Array(e*12),3),this.data=new Cc(new Float32Array(e*12),3),this.pos.setUsage(yi),this.data.setUsage(yi),t.setAttribute(`position`,this.pos),t.setAttribute(`aM`,this.data);let n=new Uint32Array(e*6);for(let t=0;t<e;t++)n.set([t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2],t*6);t.setIndex(new Cc(n,1));let r=new lf({uniforms:{fogColor:{value:new J},fogDensity:{value:0}},fog:!1,toneMapped:!1,vertexShader:`attribute vec3 aM; varying vec3 vM; varying float vD; void main(){ vM = aM; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vM; varying float vD; void main(){
        float e = smoothstep(1., .55, abs(vM.x)); float fade = 1. - smoothstep(35., 90., vD);
        float knob = mix(1., .45 + .55 * smoothstep(-.1, .35, sin(vM.y * 34. + sign(vM.x) * step(.33, abs(vM.x)) * 1.6)), 1. - smoothstep(6., 22., vD));
        gl_FragColor = vec4(mix(vec3(1.), vec3(.56, .5, .46), e * vM.z * knob * fade), 1.); }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:2});this.mesh=new cu(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}add(e,t,n,r,i,a,o,s){let c=this.last.get(e);if(s<=.02){c&&(c.live=!1);return}if(!c){this.last.set(e,{x:t,y:n,z:r,lx:i*o,lz:a*o,u:0,a:s,live:!0});return}let l=Math.hypot(t-c.x,r-c.z);if(!(l<.28)){if(c.live&&l<3){let e=this.next,u=this.pos.array,d=this.data.array,f=e*12,p=c.u+l;u.set([c.x-c.lx,c.y,c.z-c.lz,c.x+c.lx,c.y,c.z+c.lz,t-i*o,n,r-a*o,t+i*o,n,r+a*o],f),d.set([-1,c.u,c.a,1,c.u,c.a,-1,p,s,1,p,s],f),this.dirty0<0&&(this.dirty0=e),this.wrote++,this.next=(e+1)%this.n,c.u=p%1e3}c.x=t,c.y=n,c.z=r,c.lx=i*o,c.lz=a*o,c.a=s,c.live=!0}}flush(){if(!(this.dirty0<0)){for(let e of[this.pos,this.data])e.clearUpdateRanges(),this.dirty0+this.wrote<=this.n?e.addUpdateRange(this.dirty0*12,this.wrote*12):e.addUpdateRange(0,this.n*12),e.needsUpdate=!0;this.dirty0=-1,this.wrote=0}}clear(){this.pos.array.fill(0),this.pos.clearUpdateRanges(),this.pos.needsUpdate=!0,this.last.clear()}},T7=class{mesh;mat;constructor(e){let t=new im;t.setAttribute(`position`,new Cc(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(e*4);for(let t=0;t<e*4;t++)n[t]=Math.random();t.setAttribute(`aR`,new Tu(n,4)),this.mat=new lf({uniforms:{uTime:h3.uTime,uWind:h3.uWind,uAmt:{value:0},uCol:{value:new J(0xc4d2dc)}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 aR; uniform float uTime, uWind, uAmt; varying float vA; varying vec2 vU;
        void main(){ vec3 box = vec3(34., 18., 34.); float sp = 19. + aR.w * 6.; vec3 vel = vec3(uWind * 2.6, -sp, uWind * 1.3);
        vec3 p = aR.xyz * box + vel * uTime; p = mod(p - cameraPosition + box * .5, box) - box * .5 + cameraPosition;
        vec3 dir = normalize(vel); vec3 side = normalize(cross(dir, p - cameraPosition));
        p += dir * position.y * -.62 + side * position.x * .0052; vec4 mv = viewMatrix * vec4(p, 1.);
        vA = step(aR.w, uAmt) * smoothstep(.6, 3., -mv.z) * smoothstep(17., 9., -mv.z); vU = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uCol; varying float vA; varying vec2 vU; void main(){ float a = vA * (1. - abs(vU.x)) * sin(vU.y * 3.1416) * .42; if (a < .01) discard; gl_FragColor = vec4(uCol, a); }`}),this.mesh=new cu(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,this.mesh.visible=!1}},E7=class{group=new cs;dust;clods;marks;rain;mat;matC;tex=function(){let e=new Uint8Array(262144),t=new u(99);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=r%128/64-1+1/128,a=n%128/64-1+1/128,o=Math.hypot(i,a),s=t.fbm(r/26,n/26,5)*.75,c=z((1-o)*1.5+s*(1.15-o*.4)-.18)*z((1-o)*3.2),l=z(.62+t.fbm(r/20+5,n/20+9,4)*.7-a*.3),u=(n*256+r)*4;e[u]=e[u+1]=e[u+2]=l*255,e[u+3]=c*255}let n=new xu(e,256,256);return n.magFilter=Ct,n.minFilter=Tt,n.generateMipmaps=!0,n.needsUpdate=!0,n}();density=1;dustiness=1;c=new J;constructor(e){this.density=e;let t=()=>({uTex:{value:this.tex},uTime:h3.uTime,uWind:h3.uWind,uRight:{value:new W},uUp:{value:new W},uLit:{value:new J},uAmb:{value:new J},fogColor:{value:new J},fogDensity:{value:0},uAlpha:{value:.5}});this.mat=new lf({vertexShader:x7,fragmentShader:S7,uniforms:t(),transparent:!0,depthWrite:!1}),this.matC=new lf({vertexShader:x7,fragmentShader:S7,uniforms:t()}),this.dust=new C7(Math.round(2600*Math.max(.4,e)),this.mat,10),this.clods=new C7(Math.round(2600*Math.max(.3,e)),this.matC,2),this.marks=new w7(6e3),this.rain=new T7(Math.round(5200*Math.max(.35,e))),this.group.add(this.marks.mesh,this.dust.mesh,this.clods.mesh,this.rain.mesh)}clear(){this.dust.clear(),this.clods.clear(),this.marks.clear()}setLight(e,t,n,r,i,a){for(let a of[this.mat,this.matC])a.uniforms.uLit.value.copy(e).multiplyScalar(t*.3),a.uniforms.uAmb.value.copy(n).multiplyScalar(r*.62),a.uniforms.fogColor.value.copy(i.color),a.uniforms.fogDensity.value=i.density;this.rain.mat.uniforms.uAmt.value=a,this.rain.mat.uniforms.uCol.value.copy(n).multiplyScalar(.9).addScalar(.12),this.rain.mesh.visible=a>.01}roost(e,t,n,r,i,a){let o=n*150*a*this.density;for(let i=o+Math.random();i>=1;i--){let i=3+Math.random()*8*n,a=()=>(Math.random()-.5)*2.4;this.c.copy(r).multiplyScalar(.34+Math.random()*.4);let o=Math.random();this.clods.emit(e.x+a()*.05,e.y+.04,e.z+a()*.05,t.x*i+a(),(.7+Math.random()*.9)*(2+n*4.2),t.z*i+a(),.5+Math.random()*.6,this.c,.025+o*o*.085,0,1,13)}i>.03&&this.puff(e,t,n*i,r,a,1.5+n*1.8)}puff(e,t,n,r,i,a=1){let o=n*46*i*this.density*this.dustiness;for(let i=o+Math.random();i>=1;i--){let i=()=>Math.random()-.5;this.c.copy(r).lerp(e9,.24).multiplyScalar(1.15+Math.random()*.25),this.dust.emit(e.x+i()*.3,e.y+.12,e.z+i()*.3,t.x*a+i(),.5+Math.random()*.9,t.z*a+i(),.9+Math.random()*1.5,this.c,.35,2+n*2.8+Math.random()*1.2,0,.28)}}burst(e,t,n,r){let i=Math.round(10+t*26*this.density);for(let a=0;a<i;a++){let i=Math.random()*6.28,o=(1+Math.random()*3.4)*(.5+t);this.c.copy(n).multiplyScalar(.36+Math.random()*.42),this.clods.emit(e.x,e.y+.05,e.z,Math.cos(i)*o,1+Math.random()*3.6*t,Math.sin(i)*o,.5+Math.random()*.5,this.c,.03+Math.random()*.07,0,1,13),a%2==0&&r>.05&&(this.c.copy(n).lerp(e9,.24).multiplyScalar(1.2),this.dust.emit(e.x+Math.cos(i)*.4,e.y+.15,e.z+Math.sin(i)*.4,Math.cos(i)*o*1.1,.4+Math.random()*.8,Math.sin(i)*o*1.1,(.8+Math.random()*1.2)*(.6+r*.4),this.c,.5,1.8+t*2.2,0,.25))}}confetti(e,t,n,r){let i=()=>(Math.random()-.5)*5;for(let a=230*r*Math.max(.4,this.density)+Math.random();a>=1;a--){let r=1+Math.random()*9;this.c.set(t9[Math.floor(Math.random()*t9.length)]),this.clods.emit(e.x,e.y,e.z,t*r+i(),6+Math.random()*11,n*r+i(),3+Math.random()*2,this.c,.1+Math.random()*.09,0,2,1.7+Math.random())}}splash(e,t){let n=Math.round(40*t*this.density);this.c.set(0xbfd0d4);for(let r=0;r<n;r++){let n=Math.random()*6.28,i=1+Math.random()*4*t;this.clods.emit(e.x,e.y,e.z,Math.cos(n)*i,2+Math.random()*4*t,Math.sin(n)*i,.4+Math.random()*.5,this.c,.02+Math.random()*.05,0,1,13),r%5==0&&this.dust.emit(e.x,e.y+.2,e.z,Math.cos(n)*i*.6,1.2,Math.sin(n)*i*.6,.5,this.c,.3,1.6,0,0)}}drift(e,t,n,r,i){for(let a=t*14*r*this.density+Math.random();a>=1;a--){let t=Math.random()*6.28,r=8+Math.random()*34,a=e.x+Math.cos(t)*r,o=e.z+Math.sin(t)*r;this.c.copy(n).lerp(e9,.3).multiplyScalar(1.1),this.dust.emit(a,i(a,o)+.3,o,5,.2,2.5,2.4+Math.random()*1.5,this.c,1.2,5.5,0,.05)}}update(e){let t=e.matrixWorld.elements;for(let e of[this.mat,this.matC])e.uniforms.uRight.value.set(t[0],t[1],t[2]),e.uniforms.uUp.value.set(t[4],t[5],t[6]);this.dust.flush(),this.clods.flush(),this.marks.flush()}dispose(){this.dust.dispose(),this.clods.dispose(),this.mat.dispose(),this.matC.dispose(),this.tex.dispose(),this.marks.mesh.geometry.dispose(),this.marks.mesh.material.dispose(),this.rain.mesh.geometry.dispose(),this.rain.mat.dispose()}},e9=new J(1,1,1),t9=[0xe4322b,0xffc61a,0xf6f4ec,2056150,3526842],n9={QUARRY:{dirt:[5585446,8740927,0xb08a60],line:4731167,off:[7627852,0x9c8a6c],grass:[6251571,9208903],rock:[9073494,0xc0a47c,0xdfcaa4],sand:0xc9a473,cover:.34,cut:1},PINE:{dirt:[3483678,5718831,8349258],line:2826264,off:[4141602,5982768],grass:[2899226,5596460],rock:[5198672,7764853,9804432],sand:9073747,cover:.8,cut:0},MESA:{dirt:[6697757,9982511,0xc27e52],line:5581592,off:[0xb0714b,0xd29c74],grass:[8354367,0xa9984f],rock:[7617060,10771e3,0xc4825a],sand:0xdca169,cover:.12,cut:0}};function r9(e,t,n=1){let r=t=>{let n=e-1;return t<n?t:t<2*n?(t-n)*e+n:t<3*n?n*e+(n-(t-2*n)):(n-(t-3*n))*e};return t.map(t=>{let i=[];for(let n=0;n<e-1;n+=t*14)for(let r=0;r<e-1;r+=t)for(let a=n;a<Math.min(n+t*14,e-1);a+=t){let n=r*e+a,o=n+t,s=n+t*e,c=s+t;a/t+r/t&1?i.push(n,s,c,n,c,o):i.push(n,s,o,o,s,c)}let a=4*(e-1),o=e*e;for(let e=0;e<a;e+=t){let n=(e+t)%a,s=r(e),c=r(n);i.push(s,c,o+e,c,o+n,o+e)}let s=new Uint16Array(i.length*n);for(let t=0,r=0;t<n;t++)for(let n of i)s[r++]=n+t*(e*e+a);return new Cc(s,1)})}var i9=2;function a9(e){let t=new Map,n=64*i9;for(let r of e){let e=`${Math.floor(r.x/n)},${Math.floor(r.z/n)}`;(t.get(e)??t.set(e,[]).get(e)).push(r)}return[...t.values()]}function o9(e){let[t]=e,n=t.pos.length/3,r=n*e.length,i={pos:new Float32Array(r*3),nor:new Int8Array(r*4),aT:new Float32Array(r*4),aK:new Uint8Array(r*4),min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]};return e.forEach((e,r)=>{let a=[e.x-t.x,0,e.z-t.z];i.pos.set(e.pos,r*n*3);for(let e=r*n*3;e<(r+1)*n*3;e+=3)i.pos[e]+=a[0],i.pos[e+2]+=a[2];i.nor.set(e.nor,r*n*4),i.aT.set(e.aT,r*n*4),i.aK.set(e.aK,r*n*4);for(let t=0;t<3;t++)i.min[t]=Math.min(i.min[t],e.min[t]+a[t]),i.max[t]=Math.max(i.max[t],e.max[t]+a[t])}),i}var s9=24;function c9(e){let t=new df({roughness:.95,metalness:0});return t.customProgramCacheKey=()=>`ground`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aT; attribute vec4 aK; uniform vec4 uLamps[LAMPS]; uniform vec2 uLampTo[LAMPS]; uniform int uLampN; varying vec3 vLamp; varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN;`.replaceAll(`LAMPS`,String(s9))).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vT = aT; vK = aK; vW = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normal; vLamp = vec3(0.);
      for (int i = 0; i < LAMPS; i++) {
        if (i >= uLampN) break;
        vec3 l = uLamps[i].xyz - vW; float d = length(l); l /= d;
        vec3 ax = normalize(vec3(uLamps[i].x - uLampTo[i].x, 13.5, uLamps[i].z - uLampTo[i].y));
        float w = max(0., 1. - pow(d / 130., 4.));
        vLamp += uLamps[i].w * pow(d, -.45) * w * w * smoothstep(.267, .981, dot(l, ax)) * max(0., dot(normal, l));
      }
      vLamp = 16. * (1. - exp(-vLamp / 16.)); // a pack of headlights on one bank must not burn it out`.replaceAll(`LAMPS`,String(s9))),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+d9).replace(`#include <map_fragment>`,f9).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);`).replace(`#include <lights_fragment_begin>`,X.lights_fragment_begin.replace(`getSunLightInfo( sunLight, directLight );`,`getSunLightInfo( sunLight, directLight ); directLight.color *= vT.z * mix(1., vT.w, smoothstep(uFar * .8, uFar, vFogDepth));`)).replace(`#include <aomap_fragment>`,`reflectedLight.directDiffuse += vLamp * vec3(1., .81, .565) * diffuseColor.rgb * RECIPROCAL_PI; reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO;`)},t}var l9=1,u9=class{terrain;group=new t7;material;tiles=[];waiting=[];going=null;fineIdx=r9(129,[1,2,4,8]);coarseIdx=r9(33,[1,2,4],4);uniforms;lodScale=1;constructor(e,t){this.terrain=e;let n=n9[e.course.def.id],r=e=>({value:new J(e)});this.uniforms={uH:{value:t.height},uNA:{value:t.nrmA},uNB:{value:t.nrmB},cD0:r(n.dirt[0]),cD1:r(n.dirt[1]),cD2:r(n.dirt[2]),cLine:r(n.line),cO0:r(n.off[0]),cO1:r(n.off[1]),cG0:r(n.grass[0]),cG1:r(n.grass[1]),cR0:r(n.rock[0]),cR1:r(n.rock[1]),cR2:r(n.rock[2]),cS:r(n.sand),uHw:{value:e.course.hw},uCover:{value:n.cover},uCut:{value:n.cut},uWet:h3.uWet,uTime:h3.uTime,uFar:{value:170},uLamps:{value:Array.from({length:s9},()=>new no)},uLampTo:{value:Array.from({length:s9},()=>new U)},uLampN:{value:0}},this.material=c9(this.uniforms)}setLamps(e){let t=this.uniforms.uLampN.value=Math.min(s9,e.length),n=this.uniforms.uLamps.value,r=this.uniforms.uLampTo.value;for(let i=0;i<t;i++)n[i].set(e[i].x,e[i].y,e[i].z,e[i].share),r[i].set(e[i].tx,e[i].tz)}fill(e){let t=(e,t,n)=>{let r=this.mesh(t,(n?this.fineIdx:this.coarseIdx)[2]),i={mesh:r,fine:n,at:e.map(e=>[e.x+32,e.z+32]),lod:2,sent:!1};r.position.set(e[0].x,0,e[0].z),r.receiveShadow=!0,r.onBeforeRender=()=>void(i.sent=!0),this.tiles.push(i),this.waiting.push(i),this.show(i,2)};for(let n of e.tiles)n.fine&&t([n],n,!0);for(let n of a9(e.tiles.filter(e=>!e.fine)))t(n,o9(n),!1);let n=e.far&&[this.mesh(e.far,new Cc(e.far.idx,1))];this.group.add(...this.tiles.map(e=>e.mesh),...n??[])}show(e,t){let n=e.mesh.geometry,r=(e.fine?this.fineIdx:this.coarseIdx)[t];e.lod=t,n.setIndex(r),e.fine||n.setDrawRange(0,r.count/4*e.at.length)}mesh(e,t){let n=new dl;n.setAttribute(`position`,new Cc(e.pos,3)),n.setAttribute(`normal`,new Cc(e.nor,4,!0)),n.setAttribute(`aT`,new Cc(e.aT,4)),n.setAttribute(`aK`,new Cc(e.aK,4,!0)),n.setIndex(t),n.boundingBox=new ac(new W(...e.min),new W(...e.max)),n.boundingSphere=n.boundingBox.getBoundingSphere(new rl);let r=new cu(n,this.material);return r.renderOrder=l9,r}update(e){let t=this.lodScale;for(let n of this.tiles){let r=Math.max(0,this.reach(n,e)-44.8),i=n.fine?r<34*t?0:r<105*t?1:r<260*t?2:3:r<60*t?0:r<260*t?1:2;i!==n.lod&&this.show(n,i)}this.waiting.length&&this.send(e)}reach(e,t){let n=1/0;for(let[r,i]of e.at)n=Math.min(n,Math.hypot(t.x-r,t.z-i));return n}send(e){this.going&&(this.going.mesh.frustumCulled=!0),this.waiting=this.waiting.filter(e=>!e.sent),this.going=null;let t=1/0;for(let n of this.waiting){let r=this.reach(n,e);r<t&&([t,this.going]=[r,n])}this.going&&(this.going.mesh.frustumCulled=!1)}dispose(){for(let e of this.group.children)e.geometry.dispose();this.material.dispose()}},d9=`
varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN; varying vec3 vLamp;
uniform sampler2D uH, uNA, uNB;
uniform vec3 cD0, cD1, cD2, cLine, cO0, cO1, cG0, cG1, cR0, cR1, cR2, cS;
uniform float uHw, uCover, uCut, uWet, uTime, uFar;
float gRough; vec3 gN; float gAO;
float gs(float x, float w) { x /= w; return exp(-x * x); }
float ruts(float a, float n1, float n2) {
  return -gs(a, .17) * n1 - gs(a - .85, .14) * n2 * .8 - gs(a + .95, .15) * (1. - n1) * .9 - gs(a + 2.2, .16) * n2 * .6 - gs(a - 2.1, .13) * n1 * .6
    + (gs(a - .36, .19) + gs(a + .36, .19)) * n1 * .5 + gs(a - 1.2, .18) * n2 * .35;
}
`,f9=`
{
  vec3 N = normalize(vWN);
  vec2 P = vW.xz;
  float dist = vFogDepth;
  float nearK = 1. - smoothstep(18., 60., dist), midK = 1. - smoothstep(90., 320., dist);
  vec4 hA = texture2D(uH, P * .37), hB = texture2D(uH, P * .071 + .3), hC = texture2D(uH, P * .0117 + .7);
  vec4 nA = texture2D(uNA, P * .37) * 2. - 1., nA2 = texture2D(uNA, P * 1.13 + .5) * 2. - 1., nA3 = texture2D(uNA, P * .093) * 2. - 1.;
  vec4 nB = texture2D(uNB, P * .41) * 2. - 1.;
  float macro = hC.g * .55 + hB.g * .45;
  float ad = vT.x;
  float edge = (hB.r - .5) * 2.2 + (hA.g - .4) * .9;
  float track = 1. - smoothstep(uHw - .1, uHw + .9, ad + edge * .8);
  float shoulder = (1. - track) * (1. - smoothstep(uHw + 1.9, uHw + 4.6, ad + edge * 1.6));
  float steep = 1. - N.y;

  // ---- prepared dirt: polished line, chewed-up edges
  float ln = vT.y, wob = (hB.r - .5) * 1.5 + (hC.r - .5) * 2.4;
  float groove = gs(ln + wob * .5, 1.35);
  float dry = smoothstep(.25, .75, macro + (hA.g - .45) * .5);
  vec3 dirt = mix(cD0, cD1, smoothstep(.1, .56, hA.g * .6 + hA.r * .3 + hB.g * .15));
  dirt = mix(dirt, cD2, dry * .42 * (1. - groove * .75) + smoothstep(.62, .95, hA.g) * .1);
  dirt = mix(dirt, cLine, groove * (.42 + .25 * hA.r) );
  dirt = mix(dirt, cD2 * 1.04, .28 * smoothstep(2.5, uHw, abs(ln)) * dry);
  float rutH = 0., rutD = 0.;
  if (nearK * track > .01) {
    float a = ln + wob * .7, n1 = smoothstep(.35, .7, hB.g), n2 = smoothstep(.42, .75, hC.g + hB.r * .2);
    rutH = ruts(a, n1, n2) * track * nearK;
    rutD = (ruts(a + .03, n1, n2) - ruts(a - .03, n1, n2)) / .06 * track * nearK;
    dirt *= 1. + rutH * .34;
  }
  // long tyre streaks running with the course
  float stU = ln * .4 + wob * .05, stV = (P.x + P.y * .7) * .016, stK = track * midK * smoothstep(uHw + .5, uHw - 2.5, abs(ln));
  float st0 = texture2D(uH, vec2(stU, stV)).g, st1 = texture2D(uH, vec2(stU + .012, stV)).g;
  dirt *= mix(1., .62 + .78 * st0, stK * (.55 + .45 * groove));
  rutD += (st1 - st0) * 34. * stK * (1. - .6 * groove);
  float mud = vK.x * track, sand = vK.y, loose = max(vK.z, shoulder * .85), rockT = vK.w * track;
  vec3 sandC = cS * (.8 + .3 * hA.r + .14 * hB.g);
  vec3 mudC = mix(cD0 * .5, cD0 * .85, hA.g) * (.8 + .4 * hB.r);
  vec3 gravel = mix(cD0 * .9, mix(cR1, cR2, hA.g), smoothstep(.36, .62, hA.g));
  dirt = mix(dirt, mix(cD1, cD2, hA.g) * (.62 + .6 * hA.g), clamp(loose, 0., 1.) * .7);
  dirt = mix(dirt, gravel, vK.w > .05 ? vK.z * .6 : max(0., vK.z - .8) * 3.);
  dirt = mix(dirt, sandC, sand);
  dirt = mix(dirt, mudC, mud);

  // ---- wild ground
  float cover = smoothstep(.62 - uCover * .5, .82 - uCover * .45, macro + (hA.a - .4) * .35) * (1. - smoothstep(.12, .34, steep));
  vec3 off = mix(cO0, cO1, hA.g * .55 + hB.r * .6) * (.72 + .5 * hA.r);
  vec3 grass = mix(cG0, cG1, hA.a * .65 + hC.r * .45) * (.55 + .75 * hA.a);
  off = mix(off, grass, cover);
  off = mix(off, mix(cD1, cD2, hA.g) * (.7 + .5 * hA.g), shoulder * .9);

  // ---- exposed rock on steep faces, projected from the side
  float rk = smoothstep(.16, .36, steep + (hB.b - .5) * .16) * (1. - track);
  vec3 rockN = vec3(0.);
  vec3 rockC = vec3(0.);
  if (rk + rockT > .01) {
    vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z;
    vec4 rx = texture2D(uH, vW.zy * .17), ry = texture2D(uH, P * .17), rz = texture2D(uH, vW.xy * .17);
    vec4 r = rx * w.x + ry * w.y + rz * w.z;
    vec4 nx = texture2D(uNB, vW.zy * .17) * 2. - 1., ny = texture2D(uNB, P * .17) * 2. - 1., nz = texture2D(uNB, vW.xy * .17) * 2. - 1.;
    rockN = vec3(0., nx.y, nx.x) * w.x + vec3(ny.x, 0., ny.y) * w.y + vec3(nz.x, nz.y, 0.) * w.z;
    float band = texture2D(uH, vec2(vW.y * .05 + hC.r * .15, .37)).r * .6 + texture2D(uH, vec2(vW.y * .21, .11)).r * .4;
    rockC = mix(cR0, cR1, smoothstep(.2, .65, r.b)); rockC = mix(rockC, cR2, smoothstep(.45, .7, band) * .7); rockC *= .62 + .55 * r.b;
    if (uCut > 0.) {
      // half-round scars left by the blast holes, on the clean parts of a face
      bool ex = abs(N.x) > abs(N.z);
      float c = fract((ex ? vW.z : vW.x) / 1.9 + hC.b * .3) - .5, k = uCut * smoothstep(.3, .55, steep) * smoothstep(.36, .56, hC.g + (hB.g - .5) * .5) * midK, l = exp(-c * c * 170.) * k;
      rockC *= 1. - .3 * l;
      rockN += (ex ? vec3(0., 0., 1.) : vec3(1., 0., 0.)) * c * l * 9.;
    }
  }
  vec3 col = mix(off, dirt, max(track, 0.));
  col = mix(col, rockC, rk);
  float slab = rockT * smoothstep(.42, .6, hB.g * .6 + hC.r * .5 + hA.b * .12);
  col = mix(col, rockC * vec3(1.02, .98, .92) * .82, slab);

  // ---- relief
  float tk = track + shoulder;
  vec2 bump = nA.xy * (.55 * mix(.55, 1.25, loose) * mix(1., .6, groove * track)) * midK + nA2.xy * .34 * nearK + nA3.xy * .3 * (1. - tk * .5) + nA2.zw * .2 * nearK;
  bump = mix(bump, nB.zw * 1.25 * midK + nA3.xy * .35, cover * (1. - track));
  bump *= 1. - mud * .45;
  bump += sand * vec2(cos((P.x * .8 + P.y * .35 + hB.r * 3.) * 9.), .4 * cos((P.x * .8 + P.y * .35 + hB.r * 3.) * 9.)) * .12 * nearK;
  vec3 n = N + vec3(bump.x, 0., bump.y);
  n = mix(n, N + rockN * 1.2, max(rk, slab * .85));
  if (abs(rutD) > .001 && dist < 220.) {
    // tilt across the lane: world-space gradient of the (piecewise linear) lateral coordinate
    vec3 dpx = dFdx(vW), dpy = dFdy(vW), r1 = cross(dpy, N), r2 = cross(N, dpx); float det = dot(dpx, r1);
    vec3 g = (dFdx(vT.y) * r1 + dFdy(vT.y) * r2) / (abs(det) < 1e-9 ? 1e-9 : det);
    n -= g / max(length(g), 1e-4) * clamp(rutD * .07, -.75, .75);
  }
  n = normalize(n);

  // ---- water on the ground
  float flat_ = smoothstep(.06, .012, steep);
  float damp_ = max(uWet, mud * .75);
  float pud = smoothstep(.5, .36, macro + (hA.g - .45) * .22 + mud * mix(.05, -.1, uWet)) * flat_ * max(smoothstep(.45, 1., uWet) * .95, mud * .85) * (1. - rk) * (track * .7 + .3);
  col *= mix(1., .52, damp_ * (1. - pud * .5));
  col = mix(col, col * mix(.75, .42, uWet), pud);
  gRough = mix(.96, .58, damp_ * (1. - cover * .6)); gRough = mix(gRough, .82, groove * track * .5 * (1. - uWet)); gRough = mix(gRough, .06, pud);
  if (pud > .01) { vec2 rp = (texture2D(uNA, P * .55 + uTime * vec2(.07, .05)).xy + texture2D(uNA, P * .8 - uTime * vec2(.06, -.08)).xy - 1.) * .12 * (.4 + uWet) * nearK; n = normalize(mix(n, vec3(rp.x, 1., rp.y), pud)); }
  gN = n;
  gAO = mix(1., .55 + .6 * hA.g, .65 * midK) * (1. + rutH * .5);
  gAO *= mix(.62, 1., vT.w) * (1. - .5 * pud * (1. - uWet)); // muddy water does not mirror a clear sky
  diffuseColor.rgb = col;
}
`,p9=new Cp,m9=(...e)=>{let t=new dl;for(let n of e)t.setAttribute(n,new Cc(new Float32Array(9),3));return t},h9=m9(`position`,`normal`),g9=m9(`position`);function _9(e,t,n,r=h9){let i=new _s;for(let e of t)i.add(new cu(r,e));return v9(e,i,p9,n)}function v9(e,t,n,r,i=null){let a=e.getRenderTarget();e.setRenderTarget(r);let o=e.compileAsync(t,n,i);return e.setRenderTarget(a),o.then(()=>void 0,()=>void 0)}var y9={0:1,1:0,2:2},b9=new Map;function x9(e){let t=e.alphaToCoverage?.5:e.alphaTest,n=`${e.side}/${e.map?.channel??`-`}/${t>0}`,r=b9.get(n);return r||b9.set(n,r=new ff({side:y9[e.side],map:e.map,alphaTest:t})),r}async function S9(e,t,n,r){let i=[v9(e,t,n,r)],a=[];e.shadowMap.enabled&&t.traverse(e=>{e.isMesh&&e.castShadow&&!Array.isArray(e.material)&&a.push([e,e.material])});let o=t.fog;t.fog=null;for(let[e,t]of a)e.material=x9(t);let s=new _s;s.children=a.map(([e])=>e),i.push(v9(e,s,n,r,t)),t.fog=o;for(let[e,t]of a)e.material=t;(function(e){for(let t of e.info.programs??[])C9.has(t)||t.type===`ShaderMaterial`||(C9.add(t),t.usedTimes++)})(e),await Promise.all(i)}var C9=new WeakSet,w9=`
precision highp float;
varying vec2 vUv;
uint h1(uvec2 q) { q = 1103515245u * ((q >> 1u) ^ (q.yx)); return 1103515245u * ((q.x) ^ (q.y >> 3u)); }
float rnd(vec2 p, float per, float seed) { p = mod(p, per); return float(h1(uvec2(p + vec2(seed * 17. + 11., seed * 5. + 3.))) & 0xffffffu) / float(0xffffff); }
float vn(vec2 p, float per, float seed) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(rnd(i, per, seed), rnd(i + vec2(1, 0), per, seed), f.x), mix(rnd(i + vec2(0, 1), per, seed), rnd(i + vec2(1, 1), per, seed), f.x), f.y);
}
float fbm(vec2 uv, float per, float seed, int oct) { float s = 0., a = .5, n = 0.; for (int i = 0; i < oct; i++) { s += vn(uv * per, per, seed + float(i)) * a; n += a; a *= .5; per *= 2.; } return s / n; }
// x: nearest distance, y: second nearest, z: cell id
vec3 cell(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = fract(p); vec3 r = vec3(9., 9., 0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y); vec2 o = vec2(rnd(i + g, per, seed), rnd(i + g, per, seed + 9.));
    float d = length(g + o - f); float id = rnd(i + g, per, seed + 4.);
    if (d < r.x) r = vec3(d, r.x, id); else if (d < r.y) r.y = d;
  }
  return r;
}
float stones(vec2 uv, float per, float seed, float keep) { vec3 c = cell(uv + (vec2(fbm(uv, 8., seed, 3), fbm(uv, 8., seed + 2., 3)) - .5) * .03, per, seed); float r = .16 + .3 * c.z; return step(1. - keep, fract(c.z * 7.31)) * sqrt(max(0., 1. - (c.x / r) * (c.x / r))) * r * 2.; }
// short bent blades and needles lying every way
float blades(vec2 uv, float seed) {
  float m = 0.;
  for (int k = 0; k < 3; k++) {
    float per = k == 0 ? 25. : k == 1 ? 38. : 54., sd = seed + float(k) * 3.; vec2 p = uv * per, i = floor(p), f = fract(p);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(x, y), q = i + g; float a = rnd(q, per, sd) * 6.2832, r = rnd(q, per, sd + 5.);
      vec2 d = f - g - vec2(rnd(q, per, sd + 1.), rnd(q, per, sd + 2.)), e = vec2(cos(a), sin(a));
      float u = dot(d, e), v = dot(d, vec2(-e.y, e.x)) + (r - .5) * .6 * u * u;
      m = max(m, (1. - smoothstep(.01, .075, abs(v))) * (1. - smoothstep(.45, .95, abs(u))) * (.35 + .65 * r));
    }
  }
  return m;
}
vec4 heights(vec2 uv) {
  float grain = .55 * fbm(uv, 64., 1., 4) + .45 * vn(uv * 256., 256., 8.);
  float clod = fbm(uv, 9., 21., 6) * .62 + stones(uv, 26., 31., .16) * .42 + stones(uv, 60., 41., .3) * .22 + grain * .16;
  vec3 c = cell(uv + (vec2(fbm(uv, 6., 51., 4), fbm(uv, 6., 61., 4)) - .5) * .16, 7., 71.);
  float crack = smoothstep(0., .11, c.y - c.x);
  float strata = fbm(uv * vec2(1., 1.), 5., 81., 6);
  float rock = crack * .35 + c.z * .28 * crack + strata * .5 + grain * .08;
  float litter = fbm(uv, 14., 91., 4) * .4 + blades(uv, 2.) * .6;
  return clamp(vec4(grain, clod, rock, litter), 0., 1.);
}void main() { gl_FragColor = heights(vUv); }`,T9=`
precision highp float;
uniform float uMode; uniform sampler2D uSrc; uniform int uSize;
vec4 at(ivec2 p) { return texelFetch(uSrc, ivec2((p.x + uSize) % uSize, (p.y + uSize) % uSize), 0); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (uMode > 1.5) { gl_FragColor = at(p); return; }
  vec4 dx = at(p - ivec2(1, 0)) - at(p + ivec2(1, 0)), dy = at(p - ivec2(0, 1)) - at(p + ivec2(0, 1));
  vec2 a = uMode < .5 ? vec2(dx.g, dy.g) * 9. : vec2(dx.b, dy.b) * 9.;
  vec2 b = uMode < .5 ? vec2(dx.r, dy.r) * 4. : vec2(dx.a, dy.a) * 4.;
  a /= sqrt(1. + dot(a, a)); b /= sqrt(1. + dot(b, b));
  gl_FragColor = vec4(a * .5 + .5, b * .5 + .5);
}`;async function E9(e,t=1024){let n=(e,n=0,r=null)=>new lf({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:e,uniforms:{uMode:{value:n},uSrc:{value:r},uSize:{value:t}},toneMapped:!1,depthTest:!1}),r=()=>new io(t,t,{wrapS:vt,wrapT:vt,generateMipmaps:!0,minFilter:Tt,magFilter:Ct,anisotropy:Math.min(8,e.capabilities.getMaxAnisotropy()),depthBuffer:!1}),i=new io(t,t,{minFilter:R,magFilter:R,depthBuffer:!1,type:on}),a=[r(),r(),r()],o=[i,...a],s=[n(w9),n(T9,2,i.texture),n(T9,0,i.texture),n(T9,1,i.texture)];await _9(e,s,i);let c=new rm(-1,1,1,-1,0,1),l=new _s,u=new cu(new Ed(2,2)),d=e.getRenderTarget();return l.add(u),s.forEach((t,n)=>{u.material=t,e.setRenderTarget(o[n]),e.render(l,c),t.dispose()}),e.setRenderTarget(d),u.geometry.dispose(),i.dispose(),{height:a[0].texture,nrmA:a[1].texture,nrmB:a[2].texture,dispose:()=>a.forEach(e=>e.dispose())}}function eS(e,t=[]){for(let n of e.children)if(n.visible){if(n.isLight)t.push(n);else if(n.isGroup&&n.renderOrder){t.push(n);continue}else if(n.material){(!Array.isArray(n.material)&&n.material.transparent&&!n.userData.treatAsOpaque||n.userData.cannotReceiveAO)&&t.push(n);continue}n.isLight||eS(n,t)}return t}var tS={LOW:{shadow:1536,shadowFar:45,shadowMaps:1,shadowMin:4.5,shadowRider:28,msaa:0,ao:0,scale:.8,grass:.35,range:230,particles:.45,crowd:.4,lod:.7},MEDIUM:{shadow:2048,shadowFar:130,shadowMaps:2,shadowMin:0,shadowRider:1/0,msaa:0,ao:0,scale:1,grass:.65,range:320,particles:.7,crowd:.7,lod:.85},HIGH:{shadow:2048,shadowFar:170,shadowMaps:2,shadowMin:0,shadowRider:1/0,msaa:4,ao:1,scale:1,grass:1,range:440,particles:1,crowd:1,lod:1},ULTRA:{shadow:4096,shadowFar:230,shadowMaps:2,shadowMin:0,shadowRider:1/0,msaa:4,ao:2,scale:1.25,grass:1.25,range:640,particles:1.3,crowd:1,lod:1.4}},nS=class extends cy{constructor(){super(`SpeedEffect`,`
      uniform float uAmt; uniform vec2 uC;
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec2 d = uv - uC; float r = dot(d, d); float k = uAmt * smoothstep(.09, .55, r);
        if (k < .0015) { outputColor = inputColor; return; }
        vec3 s = inputColor.rgb; float j = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))));
        for (int i = 1; i < 9; i++) s += texture2D(inputBuffer, uv - d * k * ((float(i) + j - .5) / 9.)).rgb;
        outputColor = vec4(s / 9., inputColor.a);
      }`,{attributes:Ev.CONVOLUTION,uniforms:new Map([[`uAmt`,new Y(0)],[`uC`,new Y(new U(.5,.52))]])})}},rS=class extends cy{constructor(){super(`GradeEffect`,`
      uniform float uExp, uSat, uCon, uVig, uGrain, uT, uFade; uniform vec3 uShadow, uHigh;
      vec3 filmic(vec3 x) { x = max(x, 0.); return clamp(x * (1. + x / 14.) / (1. + x), 0., 1.); }
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec3 c = min(inputColor.rgb, vec3(60.)) * uExp;
        float pk = max(c.r, max(c.g, c.b));
        c = mix(c, vec3(dot(c, vec3(.2126, .7152, .0722))), smoothstep(1.2, 9., pk) * .55);
        c = filmic(c * 1.5);
        float l = dot(c, vec3(.2126, .7152, .0722));
        c = mix(vec3(l), c, uSat);
        c = mix(c * uShadow, c * uHigh, smoothstep(.04, .7, l));
        c = clamp((c - .18) * uCon + .18, 0., 1.);
        vec2 q = uv - .5; q.x *= .82;
        c *= mix(1., smoothstep(.86, .28, length(q)), uVig);
        c += (fract(sin(dot(uv * (1. + uT), vec2(12.9898, 78.233))) * 43758.5) - .5) * uGrain * (1. - l);
        outputColor = vec4(c * uFade, inputColor.a);
      }`,{blendFunction:Q.NORMAL,uniforms:new Map([[`uExp`,new Y(1)],[`uSat`,new Y(1.2)],[`uCon`,new Y(1.16)],[`uVig`,new Y(.34)],[`uGrain`,new Y(.012)],[`uT`,new Y(0)],[`uFade`,new Y(1)],[`uShadow`,new Y(new W(.94,.98,1.06))],[`uHigh`,new Y(new W(1.03,1,.965))]])})}},iS=null,aS=class{renderer;q;composer;refit=null;renderPass;ao=null;fetched;gone=!1;speed=new nS;grade=new rS;bloom;constructor(e,t,n,r){this.renderer=e,this.q=r,this.composer=new Tv(e,{frameBufferType:sn,multisampling:r.msaa}),this.composer.outputBuffer.samples=0,this.renderPass=new t2(t,n),this.composer.addPass(this.renderPass),this.bloom=new Ey({intensity:.5,luminanceThreshold:1.15,luminanceSmoothing:.5,mipmapBlur:!0,radius:.72}),this.composer.addPass(new S2(n,this.speed,this.bloom,this.grade));let i=[];if(r.ao&&i.push((iS??=re(()=>import(`./N8AO-Dt5HMbNG.js`).then(e=>()=>e.N8AOPostPass),[],import.meta.url).catch(e=>(console.warn(`Playing without shading in corners:`,e),iS=null))).then(e=>e&&!this.gone&&this.addCorners(new e(t,n,1,1)))),!r.msaa){let e=new h2({preset:r.scale<1?i2.LOW:i2.HIGH});this.composer.addPass(new S2(n,e)),i.push(new Promise(t=>(e.addEventListener(`load`,()=>t()),setTimeout(t,5e3))))}this.fetched=Promise.all(i)}addCorners(e){for(;this.refit&&!this.refit.next().done;);this.refit=null,e.configuration.aoRadius=1.6,e.configuration.distanceFalloff=.7,e.configuration.intensity=2.6,e.configuration.color.set(1707784),e.configuration.gammaCorrection=!1,e.configuration.halfRes=this.q.ao===1,e.setQualityMode(this.q.ao===1?`Low`:`Medium`),function(e){let t=e.renderTransparency;e.configuration.transparencyAware=!0,e.renderTransparency=function(e){let{scene:n}=this,r=n.children;n.children=eS(n);try{t.call(this,e)}finally{n.children=r}}}(e),this.composer.addPass(e,1),this.ao=e}precompile(){return Promise.all([this.compile(this.composer.passes),this.fetched.then(()=>this.ao&&this.compile([this.ao]))])}compile(e){let t=new Set,n=new Set([this.renderer]),r=[],i=e=>{if(e&&typeof e==`object`&&!n.has(e)){if(n.add(e),e.isMaterial)return void t.add(e);if(e.isMesh)return i(e.material);if(!(e.isObject3D||e.isTexture||e.isRenderTarget||e.isWebGLRenderer||ArrayBuffer.isView(e)))for(let t of e instanceof Map?e.values():Object.values(e))i(t)}};for(let n of e)n!==this.renderPass&&(i(n),n.renderToScreen&&t.delete(n.fullscreenMaterial)&&r.push(n.fullscreenMaterial));return Promise.all([_9(this.renderer,t,this.composer.inputBuffer,g9),_9(this.renderer,r,null,g9)])}setScene(e,t){if(this.renderPass.mainScene=e,this.renderPass.mainCamera=t,this.ao){let n=this.ao;n.scene=e,n.camera=t}}set(e,t,n,r,i=.5,a=.52){let o=this.grade.uniforms;o.get(`uExp`).value=e,o.get(`uT`).value=r%7,this.bloom.intensity=t,this.speed.uniforms.get(`uAmt`).value=n,this.speed.uniforms.get(`uC`).value.set(i,a)}tune(e){let t=this.grade.uniforms;e.sat!==void 0&&(t.get(`uSat`).value=e.sat),e.con!==void 0&&(t.get(`uCon`).value=e.con),e.vig!==void 0&&(t.get(`uVig`).value=e.vig),e.fade!==void 0&&(t.get(`uFade`).value=e.fade),e.grain!==void 0&&(t.get(`uGrain`).value=e.grain)}setSize(e,t){this.refit?.return(),this.composer.setSize(e,t)}fit(e){this.refit?.return(),this.refit=this.resizeSlowly(e)}*resizeSlowly(e){let t=this.renderer,n=this.composer,{x:r,y:i}=t.getSize(new U).multiplyScalar(e).floor(),a=[],o=e=>{let n=e.clone();return n.setSize(r,i),a.push(n),t.setRenderTarget(n),t.clear(),t.setRenderTarget(null),n};try{let s=o(n.inputBuffer);yield;let c=o(n.outputBuffer);yield;let l=n.depthRenderTarget&&o(n.depthRenderTarget);l&&(yield);for(let e of[n.inputBuffer,n.outputBuffer,n.depthRenderTarget])e?.dispose();Object.assign(n,{inputBuffer:s,outputBuffer:c,depthRenderTarget:l}),a.length=0;for(let e of this.composer.passes)e.needsDepthTexture&&(e.setDepthTexture(l.depthTexture),e.setSize(r,i));for(let e of this.composer.passes)e.needsDepthTexture||(e!==this.renderPass&&(yield),e.setSize(r,i));yield,t.setPixelRatio(e)}finally{for(let e of a)e.dispose()}}render(e){this.refit?.next().done&&(this.refit=null),this.composer.render(e)}dispose(){this.gone=!0,this.refit?.return(),this.composer.dispose()}};function oS(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new dl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=sS(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=sS(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function sS(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var cS=new WeakMap;function lS(e){let t=cS.get(e);if(t)return t;let n=e.index,r=e.getAttribute(`position`).array,[i,a]=e.userData.lod??[0,(n??e.getAttribute(`position`)).count],o=new Int32Array(r.buffer,r.byteOffset,r.length),s=2**Math.ceil(Math.log2(a*2+2)),c=new Int32Array(s).fill(-1),l=[],u=new Uint32Array(a);for(let e=0;e<a;e++){let t=(n?n.getX(i+e):i+e)*3,r=o[t],a=o[t+1],d=o[t+2],f=Math.imul(r,73856093)^Math.imul(a,19349663)^Math.imul(d,83492791);for(f=Math.imul(f^f>>>16,73244475),f=(f^f>>>16)&s-1;;f=f+1&s-1){let n=c[f];if(!(n>=0&&(o[l[n]]!==r||o[l[n]+1]!==a||o[l[n]+2]!==d))){u[e]=n<0?c[f]=l.push(t)-1:n;break}}}let d=new Float32Array(l.length*3);l.forEach((e,t)=>d.set(r.subarray(e,e+3),t*3));let f={pos:d,idx:u};return cS.set(e,f),f}function uS(e){let t=0,n=0;for(let{shape:r,mats:i,both:a}of e)t+=r.pos.length*i.length/16,n+=r.idx.length*(a?2:1)*i.length/16;let r=new Float32Array(t),i=t/3>65535?new Uint32Array(n):new Uint16Array(n),a=0,o=0;for(let{shape:{pos:t,idx:n},mats:s,both:c}of e)for(let e=0;e<s.length;e+=16){let l=a/3,u=s[e],d=s[e+1],f=s[e+2],p=s[e+4],m=s[e+5],h=s[e+6],g=s[e+8],_=s[e+9],v=s[e+10],y=s[e+12],b=s[e+13],x=s[e+14];for(let e=0;e<t.length;e+=3,a+=3){let n=t[e],i=t[e+1],o=t[e+2];r[a]=u*n+p*i+g*o+y,r[a+1]=d*n+m*i+_*o+b,r[a+2]=f*n+h*i+v*o+x}for(let e=0;e<n.length;e++)i[o++]=l+n[e];if(c)for(let e=n.length-1;e>=0;e--)i[o++]=l+n[e]}let s=new dl,[c,l,u,d]=e6(r).ball,f=new Cc(r,3);return s.setAttribute(`position`,f),s.setAttribute(`normal`,f),s.setIndex(new Cc(i,1)),s.boundingSphere=new rl(new W(c,l,u),d),s}var dS=[0xe4322b,0xf6f4ec,2056150,0xffc61a,2896184,3520676,0xd97a2b,7045007,9191278,5077572,0xdad3c0,2573151],fS=[3104655,0xb5402c,3959627,0xc99a2e,9080208,3817544],pS=60,mS=110,hS=56,gS=150,_S=(e,t)=>e.startsWith(`fan_`)?hS:t.userData.lod?mS:pS,vS=class{near;meshes;lots;mats;tints;constructor(e,t,n,r,i,a,o){this.near=o;let s=r.flat().length,c=new q,l=new J,u=new rl;this.mats=new Float32Array(s*16),this.tints=a&&new Float32Array(s*3);let d=0;this.lots=r.map(e=>{let n={ball:new rl().makeEmpty(),from:d,n:e.length,way:i(e[0]),far:!1,d:0,on:0};for(let r of e)v7(r,c).toArray(this.mats,d*16),a&&l.set(a(r)).toArray(this.tints,d*3),n.ball.union(u.copy(t.boundingSphere).applyMatrix4(c)),d++;return n}),this.meshes=(t.userData.lod?[0,1]:[0]).map(r=>{let i=new od(t,n,s);return i.instanceMatrix.setUsage(yi),a&&(i.instanceColor=new Tu(new Float32Array(s*3),3)).setUsage(yi),i.name=e,i.count=0,i.visible=i.frustumCulled=!1,i.receiveShadow=!0,i.boundingSphere=new rl,t.userData.lod&&(i.onBeforeRender=()=>m6(t,r)),i})}places(e){return this.mats.subarray(e.from*16,(e.from+e.n)*16)}update(e,t,n){let r=0;for(let i of this.lots){i.d=t.distanceTo(i.ball.center)-i.ball.radius,this.meshes[1]&&(i.far=i.d>this.near*(i.far?.9:1));let a=i.way>=0&&i.way!==n||!e.intersectsSphere(i.ball)?0:i.far?2:1;a!==i.on&&(r|=a|i.on,i.on=a)}r&1&&this.fill(this.meshes[0],1),r&2&&this.fill(this.meshes[1],2)}fill(e,t){let n=this.lots.filter(e=>e.on===t).sort((e,t)=>e.d-t.d),r=(e,t,r)=>{let i=0;for(let a of n)e.array.set(t.subarray(a.from*r,(a.from+a.n)*r),i*r),i+=a.n;return e.clearUpdateRanges(),e.addUpdateRange(0,i*r),e.needsUpdate=!0,i};e.visible=n.length>0,e.visible&&(e.count=r(e.instanceMatrix,this.mats,16),this.tints&&r(e.instanceColor,this.tints,3),e.boundingSphere.copy(n[0].ball))}};function yS(e,t){let n=e.clone(),r=n.getAttribute(`uv`),{across:i,down:a}=nb,o=Math.floor(t/i);for(let e=0;e<r.count;e++)r.setXY(e,(t%i+r.getX(e))/i,(o+r.getY(e))/a);return n}var bS=class{assets;scenery;group=new t7;lamp={value:0};solid;crowd;vinyl=new Map;gateUp=[];gateBars=[];spare=[];kinds=[];wayShadows=[];way=0;waiting=[];going=null;gateT=0;constructor(e,t,n,r=1,i=0){this.assets=e,this.scenery=t,this.solid=o7({lamp:this.lamp}),this.crowd=o7({crowd:!0});let a=new Map,o=new Map,s=e=>void(a.get(e.k)??a.set(e.k,[]).get(e.k)).push(e);t.props.forEach(s),t.fans.forEach((e,t)=>t%10<n*10&&s(e));for(let[n,s]of a){let a=e.props[n],c=n.startsWith(`fan_`),l=c?dS:fS,u=Math.max(a.size.x,a.size.z)*a.size.y>=i,d=e=>n===`arrow`?e.v<2?0:1:-1,f=(e,i)=>{e.boundingSphere||e.computeBoundingSphere();let f=u&&n!==`stake`&&n!==`gate_base`&&!(n===`banner`&&!i),p=_S(n,e),m=new Map,h=new Map,g=t=>i||a.vinyl&&e.userData.lod?t.v:d(t);for(let e of s){let t=`${g(e)}|${Math.floor(e.x/p)}|${Math.floor(e.z/p)}`;(m.get(t)??m.set(t,[]).get(t)).push(e)}for(let e of m.values()){let r=i?this.vinylMat(eb(n,e[0].v,t.course.def)):c?this.crowd:this.solid;(h.get(r)??h.set(r,[]).get(r)).push(e)}for(let[t,a]of h){let s=new vS(n,e,t,a,d,i?null:e=>l[(c?e.v:Math.floor(Math.abs(e.x*3+e.z*7)))%l.length],(17+5*e.boundingSphere.radius)*r);if(this.kinds.push(s),this.group.add(...s.meshes),f)for(let t of s.lots){let n=t.way<0?`${Math.floor(t.ball.center.x/gS)}|${Math.floor(t.ball.center.z/gS)}`:`way ${t.way}`;(o.get(n)??o.set(n,[]).get(n)).push({shape:lS(e),mats:s.places(t),both:i})}}};a.solid&&f(a.solid,!1),a.vinyl&&f(a.vinyl,!0)}for(let[e,t]of o){let n=uS(t),r=xx(new cu(n,this.solid));r.name=`shadows`,r.castShadow=!0,r.layers.set(2),e.startsWith(`way`)&&(this.wayShadows[Number(e.slice(4))]=r),this.spare.push(n),this.waiting.push(r),this.group.add(r)}this.buildGate(i)}view=new ud;lens=new q;update(e){this.view.setFromProjectionMatrix(this.lens.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let t of this.kinds)t.update(this.view,e.position,this.way);this.going&&(this.going.frustumCulled=!0),this.going=this.waiting.pop()??null,this.going&&(this.going.frustumCulled=!1)}vinylMat(e){let t=this.vinyl.get(e);return t||(t=o7({map:e}),t.side=2,this.vinyl.set(e,t)),t}buildGate(e){let t=this.scenery.course,n=this.assets.props.gate_bar,r=n.size.x*n.size.y>=e,i=(t.hw*2-.4)/12,a=t.yawAt(t.startS),o=new W(i/.98,1.15,1.15),s=Array.from({length:12},(e,n)=>{let r=t.pointAt(t.startS+.35,-t.hw+.2+i*(n+.5),{x:0,z:0});return new W(r.x,this.scenery.terrain.height(r.x,r.z)+.05,r.z)}),c=(e,t)=>(e.position.copy(t),e.rotation.set(0,a,0,`YXZ`),e.scale.copy(o),e),l=(e,t)=>{let n=xx(new cu(e,t));return n.castShadow=r,n.receiveShadow=!0,n.name=`gate_bar`,n};this.gateBars.push(...s.map(e=>c(new cs,e)));for(let[e,t]of[[n.solid,!1],[n.vinyl,!0]]){if(!e)continue;let n=o7(t?{map:ib()}:{lamp:this.lamp}),r=s.map((n,r)=>t?yS(e,r):e);r.forEach((e,t)=>this.gateBars[t].add(l(e,n)));let i=oS(r.map((e,t)=>{let n=s[t].clone().sub(s[0]).applyAxisAngle(new W(0,1,0),-a).divide(o);return e.clone().translate(n.x,n.y,n.z)}));this.gateUp.push(c(l(i,n),s[0])),this.spare.push(i,n,...t?r:[])}this.group.add(...this.gateUp,...this.gateBars),this.setGate(0),this.setWay(!1)}setWay(e){this.way=+!!e,this.wayShadows.forEach((e,t)=>e.visible=t===this.way)}setGate(e){this.gateT=e;for(let t of this.gateUp)t.visible=e===0;for(let t of this.gateBars)t.visible=e>0&&e<.995,t.visible&&(t.rotation.x=-e*1.5,t.updateMatrix(),t.updateMatrixWorld(!0))}get gate(){return this.gateT}dispose(){for(let e of this.group.children)e.isInstancedMesh&&e.dispose();for(let e of[this.solid,this.crowd,...this.vinyl.values(),...this.spare])e.dispose()}};function xS(e){let t=new df({color:2830114,roughness:.06,metalness:0,transparent:!0});return t.customProgramCacheKey=()=>`water`,t.onBeforeCompile=t=>{t.uniforms.uTime=h3.uTime,t.uniforms.uNA={value:e.nrmA},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aE; varying float vE; varying vec3 vWp;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vE = aE; vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vE; varying vec3 vWp; uniform float uTime; uniform sampler2D uNA;`).replace(`#include <normal_fragment_maps>`,`{ vec2 p = vWp.xz; float t = uTime;
        vec2 g = (texture2D(uNA, p * .21 + t * vec2(.05, .03)).xy + texture2D(uNA, p * .34 - t * vec2(.04, -.06)).xy + texture2D(uNA, p * .83 + t * vec2(.09, -.07)).xy - 1.5) * .34;
        normal = normalize((viewMatrix * vec4(g.x, 1., g.y, 0.)).xyz); }`).replace(`#include <opaque_fragment>`,`float fr = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.); diffuseColor.a = (.62 + .36 * fr) * smoothstep(0., .22, vE);
#include <opaque_fragment>`)},t.side=2,t}var SS=new to,CS={height:SS,nrmA:SS,nrmB:SS},wS=h9.clone();for(let[e,t]of[[`color`,3],[`uv`,2],[`skinIndex`,4],[`skinWeight`,4],[`aAux`,2],[`aSurf`,2]])wS.setAttribute(e,new Cc(new Float32Array(t*3),t));function TS(e){let t=new cs,n=(e,n=!0)=>{e.castShadow=n,t.add(e)},r=(e,t=!1)=>{let r=new od(wS,e,1);t&&(r.instanceColor=new Tu(new Float32Array(3),3)),n(r)};n(new cu(h9,c9({uH:{value:SS},uNA:{value:SS},uNB:{value:SS}})),!1),n(new cu(h9,xS(CS)),!1),r(r7(SS,.011,e,0)),r(r7(SS,.16,e,0)),r(o7({sway:.011})),r(o7({boulder:{top:0,cover:0,beds:0}})),r(o7(),!0),r(o7({crowd:!0}),!0);let i=o7({map:SS});i.side=2,r(i),n(new cu(wS,o7())),n(new cu(wS,o7({map:SS}))),n(new cu(wS,o7({rock:CS})),!1);for(let e of[!1,!0]){let t=new yu(wS,s5({},SS,e).m);t.bind(new wu([new bu])),n(t,!e)}return t}var ES={QUARRY:0xb08455,PINE:8019008,MESA:0xc4743f},eC=5,tC={colour:0xffe9c6,distance:130,angle:1.3,penumbra:.85,decay:.45},nC={colour:0xfff4e2,distance:120,angle:.62,penumbra:1,decay:.6},rC=27,iC=26,aC=44,oC=17,sC=class{world;root=new cs;ground;flora;props;dirt;rest=new t7;water=[];lamps=[];beams=[];mats=[];constructor(e,t,n,r){this.world=e;let i=t.quality;if(this.dirt=new J(ES[e.id]),h3.uDust.value.copy(this.dirt).multiplyScalar(.85),this.ground=new u9(e.terrain,t.tex),this.ground.lodScale=i.lod,this.flora=new b7(t.assets,e.scenery,{a2c:i.msaa>0,range:i.range,grass:i.grass,shadowFar:i.shadowFar,shadowMin:i.shadowMin}),this.props=new bS(t.assets,e.scenery,i.crowd,i.lod,i.shadowMin),this.props.lamp.value=n.lamps*9,this.root.matrixAutoUpdate=!1,this.root.add(this.ground.group,this.flora.group,this.props.group,this.rest),this.makeWater(t.tex),this.horizon(t.assets,t.tex),r)for(let e=0;e<eC;e++){let e=new nm(tC.colour,0,tC.distance,tC.angle,tC.penumbra,tC.decay);this.lamps.push(e),this.root.add(e,e.target)}}makeWater(e){let{course:t,terrain:n,scenery:r}=this.world;if(!r.water.length)return;let i=xS(e);this.mats.push(i);for(let e of r.water){let r=e.s0-9,a=e.s1+9,o=Math.round(a-r),s=1e9;for(let r=e.s0;r<e.s1;r++){let e=t.pointAt(r,0,{x:0,z:0});s=Math.min(s,n.height(e.x,e.z))}s+=.26;let c=[],l=[],u=[];for(let e=0;e<=o;e++)for(let i=0;i<=24;i++){let a=i/24*2-1,d=t.pointAt(r+e,a*(t.hw+3.4),{x:0,z:0});if(c.push(d.x,s,d.z),l.push(Math.min(1-Math.abs(a),Math.min(e,o-e)/5,(s-n.height(d.x,d.z))*1.6)),e<o&&i<24){let t=e*25+i;u.push(t,t+1,t+24+1,t+1,t+24+2,t+24+1)}}let d=new dl;d.setAttribute(`position`,new Ec(c,3)),d.setAttribute(`normal`,new Ec(c.map((e,t)=>+(t%3==1)),3)),d.setAttribute(`aE`,new Ec(l,1)),d.setIndex(u);let f=new cu(d,i);f.receiveShadow=!0,f.renderOrder=3,this.water.push(f),this.rest.add(f)}}horizon(e,t){let{terrain:n,course:r,id:i}=this.world;if(i===`PINE`)return;let a=d(r.def.seed+3),o=o7({rock:t,rockScale:.022});o.color.set(i===`MESA`?0xb8603a:9404267).multiplyScalar(1.35),this.mats.push(o);let s=(n.x0+n.nx/2)*64,c=(n.z0+n.nz/2)*64,l=Math.max(n.nx,n.nz)*64/2,u=i===`MESA`?15:8;for(let t=0;t<u;t++){let r=t/u*6.283+a.range(-.2,.2),d=l+a.range(150,900),f=s+Math.cos(r)*d,p=c+Math.sin(r)*d,m=new cu(e.nature[a.pick(i===`MESA`?[`butte_a`,`butte_b`,`butte_c`,`butte_a`]:[`butte_c`,`butte_c`,`butte_a`])].solid,o),h=a.range(.75,1.7)*(i===`MESA`?1:.8),g=i===`MESA`?1:2.6;m.scale.set(h*g*a.range(.9,1.3),h*(i===`MESA`?1:.6),h*g*a.range(.9,1.3)),m.rotation.y=a.range(0,6.28),m.position.set(f,n.land(f,p)-6*h,p),this.rest.add(m)}}updateLamps(e,t){if(!this.lamps.length)return;let n=this.world.scenery.lamps.map(n=>({...n,share:rC*t,d:Math.hypot(n.x-e.x,n.z-e.z)})).sort((e,t)=>e.d-t.d),r=this.beams[0],i=r?this.lamps[4]:null;if(r&&i){let e=r.x+r.fx*22,t=r.z+r.fz*22;i.position.set(r.x-r.fx*1.2,r.y+2.3,r.z-r.fz*1.2),i.target.position.set(e,Math.max(r.y-4,Math.min(r.y+4,this.world.terrain.height(e,t)+.4)),t),i.color.set(nC.colour),Object.assign(i,{distance:nC.distance,angle:nC.angle,penumbra:nC.penumbra,decay:nC.decay,intensity:r.fx||r.fz?iC:0})}this.lamps.forEach((e,r)=>{let a=n[r];e!==i&&a&&(e.position.set(a.x,a.y,a.z),e.target.position.set(a.tx,a.y-13.5,a.tz),e.intensity=rC*t*(1-oo(120,190,a.d)),a.share-=e.intensity)});let a=this.beams.filter(e=>e.fx||e.fz).map(e=>({x:e.x,y:e.y+1.9,z:e.z,tx:e.x+e.fx*46,tz:e.z+e.fz*46,share:e===r?aC:oC}));this.ground.setLamps([...n,...a])}dispose(){this.ground.dispose(),this.flora.dispose(),this.props.dispose();for(let e of this.water)e.geometry.dispose();this.mats.forEach(e=>e.dispose()),this.lamps.forEach(e=>e.dispose())}},cC=class{canvas;renderer;scene=new _s;camera=new em(62,1,.12,5200);assets=new y6;sky;tex;post;fx;view=null;quality;qualityId;time=0;speedBlur=0;fade=1;flash=0;pace=new e7;fitted=1;effects=Promise.resolve();amb=new J;constructor(e,t){this.canvas=e,function(){if(m3)return;m3=!0;let e=X;e.fog_fragment=`
#ifdef USE_FOG
  float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  vec3 fogTint = fogColor;
  #if defined(STANDARD) && NUM_SUN_LIGHTS > 0
    float fogMu = max(dot(-normalize(vViewPosition), sunLights[0].direction), 0.0);
    fogTint += min(sunLights[0].color, vec3(3.4)) * 0.09 * pow(fogMu, 6.0);
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint, fogFactor);
#endif`;let[t,n]=e.lights_fragment_begin.split(`SpotLight spotLight;`);n&&(e.lights_fragment_begin=`${t}SpotLight spotLight;${n.replace(`RE_Direct( directLight,`,`if ( directLight.visible ) RE_Direct( directLight,`)}`)}(),this.scene.matrixAutoUpdate=this.scene.matrixWorldAutoUpdate=!1,this.camera.layers.enable(1),this.renderer=new dv({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=0,this.renderer.info.autoReset=!1,this.renderer.debug.checkShaderErrors=!1;let n=this.renderer.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);for(let e of[n.UNPACK_ROW_LENGTH,n.UNPACK_IMAGE_HEIGHT,n.UNPACK_SKIP_PIXELS,n.UNPACK_SKIP_ROWS,n.UNPACK_SKIP_IMAGES])this.renderer.state.pixelStorei(e,0);let i=t(String(r&&n.getParameter(r.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)||``));this.qualityId=i,this.quality=tS[i],this.sky=new p3(this.renderer,this.scene),addEventListener(`resize`,()=>{this.resize(),this.pace.settle()})}async init(e){this.setQuality(this.qualityId,!0),this.effects=Promise.all([this.effects,_9(this.renderer,[this.sky.mat],this.post.composer.inputBuffer)]);let t=E9(this.renderer,this.quality.shadow>=2048?1024:512),n=this.assets.load(e);this.effects=Promise.all([this.effects,_9(this.renderer,this.sky.filters(),this.post.composer.inputBuffer),this.warmStandIns()]).then(()=>this.rehearse()),await Promise.all([n,document.fonts?.load(`900 40px "Archivo Variable"`).catch(()=>null)]),this.tex=await t}setQuality(e,t=!1){(e!==this.qualityId||t)&&(this.qualityId=e,this.quality=tS[e],this.sky.setShadow(this.quality.shadow,this.quality.shadowFar,this.quality.shadowMaps),this.post?.dispose(),this.renderer.setPixelRatio(this.pixelRatio()),this.renderer.setSize(innerWidth,innerHeight,!1),this.post=new aS(this.renderer,this.scene,this.camera,this.quality),this.effects=this.post.precompile(),this.fx&&(this.scene.remove(this.fx.group),this.fx.dispose()),this.fx=new E7(this.quality.particles),this.scene.add(this.fx.group),this.resize(),this.sky.look&&this.setLook(this.sky.look,!1))}pixelRatio(){let e=this.quality.scale;return Math.min(devicePixelRatio,2)*(e>1&&devicePixelRatio>=1.5?1:e)*this.pace.scale}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fitted=this.pace.scale,this.renderer.setPixelRatio(this.pixelRatio()),this.renderer.setSize(e,t,!1),this.post?.setSize(e,t)}setLook(e,t=!0){this.sky.apply(e,t),h3.uWet.value=e.wet,h3.uWind.value=e.wind,this.amb.set(e.horizon).lerp(new J(e.zenith),.4),e.flood>0&&this.amb.lerp(new J(9073760),e.flood),this.fx.setLight(this.sky.sun.color,e.sunI,this.amb,e.stars>.5?1.24:e.envI*1.5,this.scene.fog,e.rain),this.fx.dustiness=e.dust,this.view&&(this.view.props.lamp.value=e.lamps*9)}blendLook(e,t,n,r){this.setLook(function(e,t,n){let r={...e};for(let i of Object.keys(e))r[i]=l3.has(i)?s3.set(e[i]).lerp(c3.set(t[i]),n).getHex():e[i]+(t[i]-e[i])*n;return r}(e,t,n),r)}prepare(e){return p(function(e,t){let n=new Map;for(let r of t.props)e.props[r.k].vinyl&&n.set(`${r.k}|${r.v}`,()=>eb(r.k,r.v,t.course.def));return[...n.values(),ib]}(this.assets,e.scenery).map(e=>()=>this.renderer.initTexture(e())))}send(e){return p(e.map(e=>()=>this.renderer.initTexture(e)))}enter(e,t,n=t.lamps>.3){return this.leave(),this.setLook(t),this.view=new sC(e,this,t,n),this.scene.add(this.view.root),this.fx.marks.clear(),this.view}leave(){this.view&&=(this.scene.remove(this.view.root),this.view.dispose(),null)}async warm(){this.camera.updateMatrixWorld(),this.view?.flora.update(this.camera,!0),await Promise.all([this.effects,S9(this.renderer,this.scene,this.camera,this.post.composer.inputBuffer)])}rehearse(){if(this.view)return;this.sky.prime();let e=TS(this.quality.msaa>0);e.traverse(e=>e.frustumCulled=!1),this.scene.add(e),this.scene.updateMatrixWorld(),this.post.render(0),this.scene.remove(e)}async warmStandIns(e=!1){let t=TS(this.quality.msaa>0);e&&t.add(...Array.from({length:eC},()=>new nm)),this.scene.add(t);let n=S9(this.renderer,this.scene,this.camera,this.post.composer.inputBuffer);this.scene.remove(t),await n}render(e,t){this.time+=e,h3.uTime.value=this.time,this.camera.updateMatrixWorld(),this.sky.update(this.time,this.camera),this.view&&(this.view.ground.update(this.camera.position),this.view.flora.update(this.camera),this.view.props.update(this.camera),this.view.updateLamps(t,z(this.sky.look.lamps))),this.fx.update(this.camera),this.post.set(this.sky.look.exposure*(1+this.flash*1.6),this.sky.look.bloom,this.speedBlur,this.time),this.post.tune({fade:this.fade}),this.renderer.info.reset(),this.fitted!==this.pace.scale&&this.post.fit(this.pixelRatio()),this.fitted=this.pace.scale,this.scene.updateMatrixWorld(),this.post.render(e)}},lC=class{bike;skill;reverse;lane=0;laneTarget=0;push=0;stuck=0;mistake=0;hold=0;out=oe();seed;constructor(e,t,n=1,r=!1){this.bike=e,this.skill=t,this.reverse=r,this.seed=n}rand(){return this.seed=Math.imul(this.seed,1664525)+0x3c6ef35f>>>0,this.seed/4294967296}update(e,t){let n=this.bike,r=n.course,i=this.out,a=this.skill,o=this.reverse?-1:1;i.flow=i.tech=i.kick=!1,i.trick=null,i.shift=0,i.lean=0,this.lane+=c(this.laneTarget-this.lane,-2.6*e,2.6*e);let u=Math.max(n.vT,0),d=c(3.5+u*.42,5,17),f=n.proj.s,p=r.hw-1.1,m=c(r.sample(r.line,f+d*o)+this.lane,-p,p),h=r.pointAt(f+d*o,m,uC),g=Math.atan2(-(h.x-n.x),-(h.z-n.z)),_=s(g-n.yaw),v=2*Math.sin(_)/d,y=15*n.spec.grip*n.gripMod,b=Math.min(u/3.6,y/Math.max(u,3.5),3);i.steer=c(-v*Math.max(u,3)/Math.max(b,.2),-1,1)*+!!n.grounded,this.mistake>0?this.mistake-=e:this.rand()<(1-a.consistency)*.055*e&&(this.mistake=.5+this.rand()*.8);let x=this.mistake>0?.8:1,S=r.sample(t,f+(4+u*.22)*o),C=r.sample(t,f),w=Math.min(S,C*1.06)*x*l(.94,1,a.corner)*Math.sqrt(n.gripMod)+this.push-u;i.throttle=n.grounded?z(.5+w*.7):.3,i.brake=n.grounded&&w<-1.2?z((-w-1.2)*.4):0;let T=r.sample(r.relief,f+o*(3+u*.1))-r.sample(r.relief,f);return n.grounded&&T>.35&&a.jump>.8&&u>12&&(this.hold=.12),this.hold-=e,i.preload=this.hold>0&&n.grounded&&n.slopePitch<.3,u<1.6&&n.grounded&&!n.frozen?this.stuck+=e:this.stuck=0,i}get isStuck(){return this.stuck>2.2||Math.abs(this.bike.proj.d)>this.bike.course.hw+9&&this.bike.speed<9}clearStuck(){this.stuck=0}},uC={x:0,z:0},dC={NO_HANDER:[`No-hander`,420],CAN_CAN:[`Can-can`,480],SEAT_GRAB:[`Seat grab`,520],SUPERMAN:[`Superman`,620],SPIN:[`360`,900]},fC=[1,.72,.5,.35],pC={perfect:1.3,clean:1,rough:.55},mC=class{score=0;chain=1;bestChain=1;best=null;log=[];counts=new Map;recent=[];land(e){let t=[],n=0,r=Math.abs(e.flips),i=Math.abs(e.spins);if(r&&(t.push((r>1?[``,``,`Double `,`Triple `][Math.min(3,r)]:``)+(e.flips>0?`backflip`:`frontflip`)),n+=(e.flips>0?760:860)*(r*1.25-.25)),i&&(t.push(String(i*360)),n+=900*i),e.trick&&e.trick!==`SPIN`&&(t.push(dC[e.trick][0].toLowerCase()),n+=dC[e.trick][1]),e.whip>.42&&!i&&(t.push(e.whip>.62?`big whip`:`whip`),n+=300*(.6+e.whip)),e.scrub&&!t.length&&(t.push(`scrub`),n+=260),!t.length){if(e.air<.75)return null;t.push(e.air>1.5?`big air`:`air`),n+=120}let a=t.join(` + `).replace(/^./,e=>e.toUpperCase()),o=this.counts.get(a)??0,s=!this.recent.includes(a)&&n>200;e.grade===`rough`&&(this.chain=1);let c=(n+e.air*420+(r+i)*260)*fC[Math.min(3,o)]*(s?1.15:1)*pC[e.grade]*(1+(this.chain-1)*.2),l={name:a,points:Math.max(40,Math.round(c/10)*10),chain:this.chain,fresh:s};return e.grade!==`rough`&&(this.chain=Math.min(6,this.chain+1)),this.bestChain=Math.max(this.bestChain,this.chain),this.counts.set(a,o+1),this.recent.push(a),this.recent.length>4&&this.recent.shift(),this.score+=l.points,(!this.best||l.points>this.best.points)&&(this.best=l),this.log.push(l),l}bonus(e,t){let n={name:e,points:Math.round(t*(1+(this.chain-1)*.1)/10)*10,chain:this.chain,fresh:!1};return this.score+=n.points,n}crash(){this.chain=1}},hC=1/120,gC={RAIN:.75,STORM:1,MIST:.15},_C=[.755,.84,.925],vC=[.5,1.5,2.2],yC=[.1,.35,.8],bC=e=>e.name.split(` `)[1]??e.name;function xC(e,t={},n=0){let r=(e.featured??[]).map(e=>E.find(t=>t.id===e)).filter(Boolean),i=E.filter(e=>t[e.id]>0&&!r.includes(e)).sort((e,n)=>t[n.id]-t[e.id]),a=E.filter(e=>!r.includes(e)&&!i.includes(e));return[...r,...i,...a.slice(n),...a.slice(0,n)].slice(0,e.rivals)}var SC=(e,t)=>e.format===`LESSON`||e.format===`TAKEDOWN`?[]:xC(e,t).filter(e=>t[e.id]>0),CC=class{opt;course;terrain;colliders;entrants=[];player;state=`GATE`;time=0;clock=0;dropAt=0;revs=0;gate=0;events=[];bikeEvents=[];style=new mC;poses=[];prev=[];totalLaps;lapLength;startS;weathers;weatherIx=0;weatherT=1;grip=1;crashes=0;perfects=0;topSpeed=0;bestAir=0;passes=0;bestPlace=1;waited=0;contacts=0;kicks=0;knockoffs=0;floored=0;counter=0;goalDone=!1;overAt=1/0;aborted=!1;crates=[];solo;r;rk;lastPlace=0;placeHold=0;wrongT=0;offT=0;dir;warned=!1;elimLap=1;constructor(e,t,n,r){this.opt=e,this.course=t,this.terrain=n,this.colliders=r;let i=e.event,a=t;this.r=d(e.seed),this.rk=d((e.seed^438725)>>>0),this.dir=i.reverse?-1:1,r&&(r.way=i.reverse?-1:1),this.totalLaps=a.closed?i.laps:1;let s=i.lesson;this.lapLength=s?s.s1-s.s0:a.closed?a.length:a.finishS-a.startS,this.startS=i.startAt??(i.reverse?a.finishS:a.startS),this.weathers=Array.isArray(i.weather)?i.weather:[i.weather],this.solo=i.rivals===0;let u=this.pickField(),f=u.length+1,p=(a.hw*2-.4)/12,m=[5,6,4,7,3,8,2,9,1,10,0,11].slice(0,Math.max(f,1)),h=c(e.gatePick,0,m.length-1),g=m.splice(h,1)[0],_=(t,c,l,u,d,f,m)=>{let h=new ce(d,a,n,r);h.dir=this.dir;let g=this.rolling?0:-a.hw+.2+p*(f+.5),_=s?.goal===`pass`&&m?10+m*15:s?.goal===`knock`&&m?5+m*7:0,v=this.startS-this.dir*(_?-_:this.rolling?1+m*5:1.35);h.place(v,g,this.rolling&&s&&!s.manual?11:0),i.format===`SALVAGE`&&h.place(v,0,0);let y=u?this.paceOf(u):.95,b=new lC(h,{...u?.skill??{corner:.95,jump:.9,aggression:.5,consistency:1,start:.9},pace:y},o(t)^e.seed,this.dir<0);b.lane=g-a.sample(a.line,v),b.laneTarget=b.lane;let x={id:t,name:c,number:l,rider:u,bike:h,driver:b,profile:a.speedProfile(y,this.dir<0),prog:-1.35,lastS:h.proj.s,lap:1,lapStart:0,laps:[],best:null,place:1,finish:null,out:0,drive:1,driveT:0,draft:0,think:this.r.next(),spec:d,foe:null,grudge:0,feud:0,downs:0,downAt:0,hurt:0,got:0};this.entrants.push(x);let S=he(h,new Float32Array(31));return this.poses.push(S),this.prev.push(S.slice()),x};if(this.player=_(`PLAYER`,e.name,e.number,null,e.spec,g,0),u.forEach((t,n)=>{let r={...se,accel:l(8.3+i.difficulty*.3,e.spec.accel,.5),vmax:l(26.8+i.difficulty*.5,e.spec.vmax,.5)+(t.skill.pace-.86)*5,assist:.7,grip:1,susp:1.15,stability:1.1};_(t.id,t.name,t.number,t,r,m[n]??0,n+1)}),i.format===`SALVAGE`&&this.placeCrates(),this.rolling){this.state=`RUN`,this.gate=1;for(let e of this.entrants)e.prog=s?.goal===`pass`||s?.goal===`knock`?a.wrap(e.bike.proj.s-this.startS+5)-5:0}else{this.dropAt=3.1+this.r.next()*1.3,this.time=-this.dropAt;for(let e of this.entrants)e.bike.frozen=!0}this.setGrip(),this.rank(),this.lastPlace=this.bestPlace=this.player.place;let v=e.feuds?SC(i,e.feuds):[];for(let t of v){let n=this.entrants.find(e=>e.id===t.id);n&&(n.feud=Math.min(3,e.feuds[t.id]))}v.length&&this.say(v.length>2?`${v.length} riders are after you`:`${v.map(bC).join(` and `)} ${v.length>1?`are`:`is`} after you`,`bad`,`They remember being kicked off`,3.4,2)}get rolling(){let e=this.opt.event;return e.format===`LESSON`&&!e.lesson?.gate||e.format===`FREESTYLE`||e.format===`SALVAGE`}pickField(){let e=this.opt.event;return e.rivals?xC(e,this.opt.feuds,this.r.int(0,E.length-1-(e.featured?.length??0))):[]}paceOf(e){let t=this.opt.event;return Math.min(1.02,_C[this.opt.level]+(t.difficulty-1.2)*.03+(e.skill.pace-.86)*1.15+(this.r.next()-.5)*.014-(t.format===`LESSON`?.09:0))}placeCrates(){let e=this.course,t=this.terrain,n={x:0,y:1,z:0},r={x:0,z:0};for(let i=0;i<6;i++){let a={x:0,z:0},o=0,s=-1e9;for(let c=0;c<40;c++){let c=l(e.startS+90,e.finishS-160,(i+this.r.range(.2,.8))/6),u=this.r.sign()*(e.hw+this.r.range(9,30)),d=e.pointAt(c,u,{x:0,z:0});t.normal(d.x,d.z,n,1.5);let f=this.colliders?.near(d.x,d.z).some(e=>Math.hypot(e.x-d.x,e.z-d.z)<e.r+1.6),p=n.y*10+Math.abs(u)*.05-(f?9:0);for(let i=e.hw+3;i<Math.abs(u);i+=2)e.pointAt(c,Math.sign(u)*i,r),t.normal(r.x,r.z,n,1),p-=Math.max(0,.86-n.y)*40;p>s&&(s=p,a=d,o=c)}this.crates.push({x:a.x,z:a.z,y:t.height(a.x,a.z),s:o,got:!1})}}say(e,t=`info`,n,r=1.8,i=1){this.events.push({type:`msg`,text:e,sub:n,tone:t,hold:r,prio:i})}weather(){return{from:this.weathers[Math.max(0,this.weatherIx-1)],to:this.weathers[this.weatherIx],t:this.weatherT}}setGrip(){let e=this.weather(),t=l(gC[e.from]??0,gC[e.to]??0,e.t);this.grip=1-t*(this.opt.wetTires?.1:.17);for(let e of this.entrants)e.bike.gripMod=e.rider?1-t*.14:this.grip}step(e){let t=hC;this.clock+=t;for(let e=0;e<this.poses.length;e++)this.prev[e].set(this.poses[e]);this.state===`GATE`?this.stepGate(e):this.time+=t,this.weatherT<1&&(this.weatherT=Math.min(1,this.weatherT+t/14),this.setGrip());let n=this.player,r=n.finish!==null||n.out>0||this.state===`OVER`;for(let i of this.entrants){i.driveT>0&&(i.driveT-=t,i.driveT<=0&&(i.drive=1)),i.bike.drive=i.drive*(1+.09*i.draft);let o;i===n&&!r&&!this.opt.autopilot?o=e:((i.finish!==null||i.out||i===n&&r)&&(i.driver.push=a(i.driver.push,-11,4*t)),o=i.driver.update(t,i.profile),i===n?(o.flow=o.tech=o.kick=!1,this.opt.autopilot&&i.bike.flow>60&&i.bike.grounded&&Math.abs(i.bike.steer)<.2&&(o.flow=!0)):i.finish===null&&this.think(i,t)),o.kick&&this.state===`RUN`&&this.boot(i,o.steer),i.bike.step(t,o),this.collect(i,t)}this.contacts_(),this.kicks_(),this.state!==`GATE`&&(this.progress(t),this.rank(),this.rules(t));for(let e=0;e<this.entrants.length;e++)he(this.entrants[e].bike,this.poses[e])}stepGate(e){this.time+=hC;let t=e.throttle>.1;if(this.revs=t?Math.min(1.12,this.revs+hC*.74*e.throttle):Math.max(0,this.revs-hC*1.25),this.revs>=1.12&&(this.revs=1.02),this.time<0)return;this.state=`RUN`,this.time=0,this.events.push({type:`gate`});let n=TC(this.revs);this.launchQ=n,this.events.push({type:`launch`,quality:n}),this.say(n>.92?`Perfect launch`:n>.6?`Good launch`:this.revs>.84?`Too many revs`:`Bogged down`,n>.6?`good`:`bad`,void 0,1.3,2);for(let e of this.entrants)e.bike.frozen=!1,e.drive=.72+.72*(e.rider?z(e.rider.skill.start-.1+(this.r.next()-.5)*.3)*.85:n),e.driveT=2.1,e===this.player&&n>.92&&e.bike.addFlow(20)}launchQ=0;think(e,t){e.think-=t;let n=e.driver,r=this.player;if(e.think>0)return;e.think=.2;let i=this.opt.level,a=e.prog-r.prog,o=[1.9,1.25,.55][i],s=0;r.finish===null&&!r.out&&this.time>8&&(s=a>18?-Math.min(1.9,(a-18)/45)*o:a<-30?Math.min(1.1,(-a-30)/70):0);let u=this.opt.event.format===`TAKEDOWN`,d=this.ahead(r,e);if(u)s=d>5?-Math.min(8,(d-5)*.25):d<-5?Math.min(5,(-d-5)*.2):0;else if(this.opt.event.lesson?.goal===`knock`){let t=d-(this.sparring===e?.3:12);s=c(-t*.9+(r.bike.vT-e.bike.vT)*.9,-9,9)}else e.feud&&this.time>8&&r.finish===null&&Math.abs(d)<45&&(s+=d>3?-.45*e.feud:d<-3?.35*e.feud:0);this.time>0&&!u&&e.prog>this.lapLength*this.totalLaps*.75&&(e.id===`JETT`||e.id===`MICA`)&&(s+=.5),n.push=s;let f=(e.rider?.lane??0)*.55;e.prog<40&&(f=l(n.lane,f,z((e.prog-12)/40)));let p=null,m=10;for(let t of this.entrants){if(t===e||t.out)continue;let n=this.ahead(e,t);n>.5&&n<m&&Math.abs(t.bike.proj.d-e.bike.proj.d)<1.5&&(p=t,m=n)}if(p&&(p.bike.vT<e.bike.vT+1.2||p.bike.crashed)){let t=p.bike.proj.d>0?-1:1;f=p.bike.proj.d-this.course.sample(this.course.line,p.bike.proj.s)+t*(2.1+(e.rider?.skill.aggression??.5)*.3)}e.grudge=Math.max(0,e.grudge-.2);let h=e.grudge>0?e.foe:e.feud&&this.time>5?r:u&&this.time>5?this.prey(e):null;if(h&&!h.out&&h.finish===null&&!h.bike.crashed&&Math.abs(this.ahead(e,h))<(u?9:6)){let t=h.bike.proj;f=t.d-this.course.sample(this.course.line,t.s)+(e.bike.proj.d>=t.d?1.15:-1.15)}if(this.sparring===e&&Math.abs(d)<10){let t=r.bike.proj;f=t.d-this.course.sample(this.course.line,t.s)+(e.bike.proj.d>=t.d?1.35:-1.35)}this.brawl(e),n.laneTarget=c(f,-this.course.hw*.85,this.course.hw*.85)}get sparring(){if(this.opt.event.lesson?.goal!==`knock`)return null;let e=this.player,t=t=>Math.abs(this.ahead(e,t)-1);return this.entrants.filter(t=>t!==e&&!t.bike.crashed&&!t.bike.safe).reduce((e,n)=>e&&t(e)<=t(n)?e:n,null)}prey(e){let t=null,n=14;for(let r of this.entrants){if(r===e||r.out||r.bike.crashed||r.bike.safe)continue;let i=Math.abs(this.ahead(e,r))+Math.abs(r.bike.proj.d-e.bike.proj.d)*.5;i<n&&(t=r,n=i)}return t}brawl(e){if(this.time<5||this.opt.event.format===`LESSON`)return;let t=e.rider.skill.aggression,n=this.player,r=this.opt.level;for(let i of this.entrants){let a=this.beside(e,i);if(!a||i.finish!==null)continue;let o=e.grudge>0&&e.foe===i?1:i===n?e.feud*.24:0,s=Math.max(o*(.2+.4*t),this.opt.event.format===`TAKEDOWN`?.05+.12*t:.12*t*t*t);if(i===n&&(s*=vC[r]*(i.bike.unsteady?yC[r]:1)),this.rk.next()<s){e.bike.startKick(a);return}}}beside(e,t,n=0){let r=e.bike,i=t.bike;if(t===e||t.out||r.crashed||i.crashed||i.safe||Math.abs(i.y-r.y)>1)return 0;let a=i.x-r.x,o=i.z-r.z,s=Math.cos(r.yaw),c=Math.sin(r.yaw),l=a*s-o*c;return Math.abs(-a*c-o*s)>1.25+n||Math.abs(l)>1.65+n?0:l>=0?1:-1}get target(){return this.state===`RUN`&&this.player.finish===null?this.nearest(this.player,0):null}nearest(e,t,n=0){let r=null,i=9;for(let a of this.entrants){let o=this.beside(e,a,t);if(!o||n&&o!==n)continue;let s=Math.hypot(a.bike.x-e.bike.x,a.bike.z-e.bike.z);s<i&&(r=a,i=s)}return r}boot(e,t){let n=this.nearest(e,.7);e.bike.startKick(n&&this.beside(e,n,.7)||(t<0?-1:t>0?1:e.bike.kickSide))}kicks_(){for(let e of this.entrants){let t=e.bike;if(!t.kickLive||t.kickT<ue.HIT)continue;t.kickT>ue.LATE&&(t.kickLive=!1);let n=this.nearest(e,0,t.kickSide);if(!n)continue;t.kickLive=!1;let r=n.bike,i=e===this.player,a=Math.hypot(r.x-t.x,r.z-t.z)||1,o=Math.cos(t.yaw)*t.kickSide+(r.x-t.x)/a*.6,s=-Math.sin(t.yaw)*t.kickSide+(r.z-t.z)/a*.6,l=Math.hypot(o,s)||1;o/=l,s/=l;let u=1+c(((t.vx-r.vx)*o+(t.vz-r.vz)*s)/7,0,.5),d=n.rider?.72+n.rider.skill.aggression*.42:.9+.12*r.spec.stability;t.vx-=o*.9,t.vz-=s*.9;let f=e.feud>0||e.grudge>0&&e.foe===this.player,p=r.takeKick(o,s,u,d,f?`${bC(e)} got you back`:`${bC(e)} kicked you off`);n.foe=e,n.grudge=p?22:12,this.events.push({type:`kick`,by:e,to:n,down:p}),p&&(e.downs++,e.downAt=this.time),i?(this.kicks++,t.addFlow(p?18:4),p&&(this.knockoffs++,n.hurt++,this.events.push({type:`style`,scored:this.style.bonus(`${bC(n)} is off`,300),grade:`perfect`}),this.opt.event.lesson?.goal===`knock`&&this.tick())):n===this.player&&p&&(this.floored++,e.got++,e.feud=e.grudge=0)}}ahead(e,t){let n=(t.bike.proj.s-e.bike.proj.s)*this.dir;if(this.course.closed){let e=this.course.length;n<-e/2&&(n+=e),n>e/2&&(n-=e)}return n}collect(e,t){let n=e.bike,r=e===this.player,i=0;if(n.vT>13&&n.grounded){for(let t of this.entrants)if(t!==e&&!t.out){let r=this.ahead(e,t);r>2&&r<15&&Math.abs(t.bike.proj.d-n.proj.d)<1.3&&(i=Math.max(i,1-r/22))}}if(e.draft+=(i-e.draft)*Math.min(1,t*3),r){e.draft>.4&&n.addFlow(3.5*t),n.grounded&&n.slide>.5&&n.addFlow(5*t);let r=this.course.sample(this.course.berm,n.proj.s);n.grounded&&Math.abs(r)>.7&&n.proj.d*Math.sign(r)>this.course.hw*.35&&n.vT>9&&n.addFlow(9*t),this.topSpeed=Math.max(this.topSpeed,n.speed),this.bestAir=Math.max(this.bestAir,n.air)}for(let t of n.events)this.bikeEvents.push({e:t,who:e}),r&&this.playerEvent(t);n.events.length=0,n.crashed>(r?1.7:2.3)&&n.respawn(r?8:9),!r&&e.driver.isStuck&&this.state===`RUN`&&(n.respawn(8),e.driver.clearStuck())}playerEvent(e){let t=this.player.bike,n=this.opt.event.lesson;switch(e.type){case`land`:{e.grade===`perfect`&&e.air>.45&&this.perfects++,e.air>.4&&t.addFlow(e.grade===`perfect`?11+e.air*4:e.grade===`clean`?6:0);let r=this.style.land(e);r?(t.addFlow(Math.min(14,r.points/120)),this.events.push({type:`style`,scored:r,grade:e.grade})):e.air>.5&&this.events.push({type:`style`,scored:{name:e.grade===`perfect`?`Perfect landing`:e.grade===`clean`?`Clean landing`:`Heavy landing`,points:0,chain:this.style.chain,fresh:!1},grade:e.grade}),n?.goal===`perfect`&&e.grade===`perfect`&&e.air>.45&&this.tick();break}case`crash`:e.kicked||this.crashes++,this.style.crash(),this.say(e.reason,`bad`,void 0,1.6,3);break;case`wheelie`:this.events.push({type:`style`,scored:this.style.bonus(`Wheelie`,60+e.time*110),grade:`clean`}),t.addFlow(e.time*4);break;case`slide`:this.events.push({type:`style`,scored:this.style.bonus(`Brake slide`,50+e.time*90),grade:`clean`});break;case`shift`:n?.goal===`shift`&&e.clean&&e.gear>1&&this.tick();break;case`boost`:n?.goal===`compose`&&e.mode===`COMPOSE`&&this.tick(),n?.goal===`rail`&&e.mode===`RAIL`&&this.tick();break;case`tech`:n?.goal===`dab`&&e.kind===`dab`&&this.tick()}n&&(n.goal===`compose`||n.goal===`rail`)&&(t.flow=Math.max(t.flow,rt.RAIL+4))}tick(){let e=this.opt.event.lesson;this.goalDone||(this.counter++,this.counter>=e.count?this.finishPlayer():this.say(`${this.counter} of ${e.count}`,`good`,void 0,1.2,2))}contacts_(){let e=this.entrants;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t].bike,i=e[n].bike;if(r.crashed||i.crashed||r.frozen||e[t].out||e[n].out)continue;let a=i.x-r.x,o=i.z-r.z;if(Math.abs(a)>2.2||Math.abs(o)>2.2||Math.abs(r.y-i.y)>1.1)continue;let s=-Math.sin(r.yaw),l=-Math.cos(r.yaw),u=-Math.sin(i.yaw),d=-Math.cos(i.yaw),f=c(a*s+o*l,-.7,.7),p=c(-(a*u+o*d)+f*(s*u+l*d),-.7,.7),m=a+u*p-s*f,h=o+d*p-l*f,g=Math.hypot(m,h)||.01;if(g>=.72)continue;let _=m/g,v=h/g,y=(.72-g)*.5;r.x-=_*y,r.z-=v*y,i.x+=_*y,i.z+=v*y;let b=(i.vx-r.vx)*_+(i.vz-r.vz)*v;if(b>=0)continue;let x=-b*.6;if(r.vx-=_*x,r.vz-=v*x,i.vx+=_*x,i.vz+=v*x,-b>2)for(let[r,i]of[[e[t],e[n]],[e[n],e[t]]]){let e=.8+(r.rider?.skill.aggression??.6)*.4;r.bike.wobble=Math.max(r.bike.wobble,Math.min(.7,-b/14/e)),-b>(r===this.player?10.5:9)*e&&r.bike.grounded&&r.bike.crash(`Taken out`),r===this.player&&(this.contacts++,this.events.push({type:`contact`,speed:-b}))}}}progress(e){let t=this.course,n=t.length,r=this.opt.event.format,i=r===`SALVAGE`||r===`FREESTYLE`;for(let e of this.entrants){let a=(e.bike.proj.s-e.lastS)*this.dir;t.closed&&(a=a<-n/2?a+n:a>n/2?a-n:a),Math.abs(a)>32&&!i&&(e.bike.crashed||(e.bike.respawn(8),e===this.player&&this.say(`Back on course`,`info`,`Cutting the track does not count`,1.8,2),a=0)),e.lastS=e.bike.proj.s,Math.abs(a)<32&&(e.prog+=a),e.finish!==null||e.out||Math.floor(e.prog/this.lapLength)+1>e.lap&&e.prog>0&&!i&&r!==`TAKEDOWN`&&this.opt.event.lesson?.goal!==`knock`&&this.lapDone(e)}let a=this.player,o=a.bike;if(a.finish!==null||i)return;let s=(o.vx*t.tx[o.proj.i]+o.vz*t.tz[o.proj.i])*this.dir;this.wrongT=s<-3&&!o.crashed?this.wrongT+e:0,this.wrongT>1.1&&(this.say(`Wrong way`,`bad`,void 0,1,3),this.wrongT=0);let c=Math.abs(o.proj.d)>t.hw+7;this.offT=c?this.offT+e:0,this.offT>1.4&&!this.warned&&(this.warned=!0,this.say(`Off course`,`bad`,`Press R to reset`,1.6,2)),c||(this.warned=!1)}lapDone(e){let t=this.time-e.lapStart,n=e===this.player;e.lapStart=this.time,e.laps.push(t);let r=e.best===null||t<e.best;r&&(e.best=t),e.lap++;let i=this.opt.event.lesson;if(e.lap>this.totalLaps){if(e.lap=this.totalLaps,i&&i.goal!==`finish`&&i.goal!==`launch`){n&&!this.goalDone&&this.fail(`Out of road`);return}n?this.finishPlayer():e.finish=this.time;return}if(!n)return;this.events.push({type:`lap`,lap:e.lap,time:t,best:r});let a=this.totalLaps-e.lap;if(this.say(a===0?`Final lap`:`Lap ${e.lap} of ${this.totalLaps}`,`flag`,void 0,1.8,2),this.weathers.length>1){let t=Math.min(this.weathers.length-1,e.lap-1);t!==this.weatherIx&&(this.weatherIx=t,this.weatherT=0)}}finishPlayer(){let e=this.player;e.finish===null&&(this.goalDone=!0,e.finish=this.time,this.rank(),this.events.push({type:`finish`,place:e.place}),this.overAt=this.clock+3.2)}fail(e){this.goalDone||(this.goalDone=!0,this.aborted=!0,this.say(e,`bad`,void 0,2,3),this.overAt=this.clock+1.8)}rank(){let e=this.opt.event.format===`TAKEDOWN`,t=t=>e?t.downs?t.downs*1e4-t.downAt:t===this.player?-1:0:t.out?-1e6-t.out:t.finish===null?t.prog:1e6-this.adjusted(t);[...this.entrants].sort((e,n)=>t(n)-t(e)).forEach((e,t)=>e.place=t+1)}adjusted(e){return(e.finish??0)-(e===this.player&&this.opt.event.airBonus?this.perfects*.5:0)}rules(e){let t=this.player,n=this.opt.event;if(t.finish===null&&!t.out&&this.entrants.length>1&&this.time>4){if(t.place!==this.lastPlace){if(this.placeHold+=e,this.placeHold>.55){let e=t.place<this.lastPlace,r=this.entrants.find(n=>n.place===t.place+(e?1:-1));if(e&&(this.passes+=this.lastPlace-t.place,t.bike.addFlow(6),n.lesson?.goal===`pass`))for(;this.bestPlace>t.place;this.bestPlace--)this.tick();this.events.push({type:`pass`,up:e,place:t.place,who:r?.name??``}),this.lastPlace=t.place,this.placeHold=0}}else this.placeHold=0}else this.time<=4&&(this.lastPlace=t.place);if(n.format===`ELIMINATION`){let e=this.entrants.filter(e=>!e.out),n=e.filter(e=>e.prog>=this.elimLap*this.lapLength).length;if(e.length>1&&n>=e.length-1){let n=e.reduce((e,t)=>e.prog<t.prog?e:t);n.out=e.length,this.elimLap++,n===t?(this.say(`Eliminated`,`bad`,void 0,2.4,4),this.overAt=Math.min(this.overAt,this.clock+2.4)):this.say(`${n.name} is out`,`flag`,`${e.length-1} riders left`,2,3),e.length===2&&n!==t&&this.finishPlayer()}}if(n.format===`FREESTYLE`&&this.time>=(n.duration??60)&&!this.goalDone&&t.bike.grounded&&this.finishPlayer(),n.format===`TAKEDOWN`&&!this.goalDone){let r=(n.duration??90)-this.time,i=!this.course.closed&&t.prog>this.lapLength;if(r<=10&&r+e>10&&this.say(`Ten seconds`,`flag`,void 0,1.4,2),r<=0||i){for(let e of this.entrants)e!==t&&(e.finish=this.time);this.finishPlayer()}}if(n.format===`FREESTYLE`&&t.prog>this.course.finishS-this.startS+20&&!t.bike.crashed&&(t.bike.safeS=this.startS,t.bike.respawn(14),t.lastS=t.bike.proj.s,t.prog=0),n.format===`SALVAGE`&&!this.goalDone)for(let e of this.crates){if(e.got||Math.hypot(e.x-t.bike.x,e.z-t.bike.z)>2.7||Math.abs(t.bike.y-e.y)>3)continue;e.got=!0;let n=this.crates.filter(e=>e.got).length;t.bike.addFlow(20),this.events.push({type:`pickup`,n,of:this.crates.length}),n===this.crates.length?this.finishPlayer():this.say(`Crate ${n} of ${this.crates.length}`,`good`,void 0,1.6,2)}if(!this.solo&&n.format!==`LESSON`&&n.format!==`ELIMINATION`&&t.finish===null&&!this.goalDone){let n=this.entrants.every(e=>e===t||e.finish!==null||e.out);this.waited=n?this.waited+e:0,this.waited>30&&(this.goalDone=!0,this.say(`Out of time`,`bad`,void 0,2,4),this.overAt=this.clock+2)}let r=n.lesson;r&&!this.goalDone&&this.time>r.times[2]*1.6&&this.fail(`Time is up`),this.clock>this.overAt&&this.state!==`OVER`&&(this.state=`OVER`,this.events.push({type:`over`}))}reset(){let e=this.player.bike;this.state===`RUN`&&this.player.finish===null&&(this.opt.event.format===`SALVAGE`&&(e.safeS=e.proj.s),e.respawn(8),this.style.crash())}gaps(){let e=this.player,t=this.opt.event.format===`TAKEDOWN`,n=Math.max(8,e.bike.vT),r=e=>this.entrants.find(t=>t.place===e&&!t.out)??null,i=t?e.place>1?r(1):null:r(e.place-1),a=t&&e.place>1?null:r(e.place+1),o=t=>({name:t.name,number:t.number,gap:Math.abs(t.prog-e.prog)/n,color:t.rider?.livery.paint??``,mad:this.angry(t),downs:t.downs});return{ahead:i&&(i.finish===null||t)?o(i):null,behind:a?o(a):null}}angry(e){return e.feud>0||e.grudge>0&&e.foe===this.player}nearestCrate(){let e=this.player.bike,t=this.course,n=t.length,r=null,i=1/0,a=-1;for(let o=0;o<this.crates.length;o++){let s=this.crates[o];if(s.got)continue;let c=Math.hypot(s.x-e.x,s.z-e.z),l=c<150&&this.rideable(e.x,e.z,s.x,s.z),u=s.s-e.proj.s;t.closed&&(u-=Math.round(u/n)*n);let d=(l?c:Math.max(c,Math.abs(u)+40))-(o===this.aim?20:0);if(d>=i)continue;i=d,a=o;let f=Math.abs(e.proj.d)<t.hw+2;r={x:s.x,z:s.z,d:c,to:l?s:t.pointAt(e.proj.s+Math.max(-1,Math.min(1,u/12))*(f?26:10),0,{x:0,z:0})}}return this.aim=a,r}aim=-1;rideable(e,t,n,r){let i=Math.ceil(Math.hypot(n-e,r-t)/2),a={x:0,y:1,z:0};for(let o=1;o<=i;o++)if(this.terrain.normal(e+(n-e)*o/i,t+(r-t)*o/i,a,1),a.y<.84)return!1;return!0}classify(){let e=this.lapLength*this.totalLaps,t=this.opt.event.format===`TAKEDOWN`,n=n=>t?null:n.finish===null?n.out?null:this.time+Math.max(0,e-n.prog)/Math.max(12,n.prog/Math.max(this.time,1)||12)+.4:this.adjusted(n),r=this.entrants.map(e=>({e,t:n(e)}));return t?r.sort((e,t)=>e.e.place-t.e.place):r.sort((e,t)=>e.e.out&&t.e.out?e.e.out-t.e.out:e.e.out?1:t.e.out?-1:(e.t??1e9)-(t.t??1e9)),r.map(({e,t},n)=>({id:e.id,name:e.name,number:e.number,place:n+1,time:t,best:e.best,points:w[n]??0,player:e===this.player,out:e.out>0,downs:e.downs}))}goal(){let e=this.opt.event,[t,n,r]=e.medals,i=this.player;if(e.medalBy===`place`||e.custom||i.finish!==null||this.goalDone)return null;if(e.medalBy===`time`)return this.time<=t?{medal:3,at:t}:this.time<=n?{medal:2,at:n}:this.time<=r?{medal:1,at:r}:null;let a=e.medalBy===`score`?this.style.score:-(i.best??1e9),o=e.medalBy===`score`?1:-1;return a<r*o?{medal:1,at:r}:a<n*o?{medal:2,at:n}:a<t*o?{medal:3,at:t}:null}get left(){return this.entrants.filter(e=>!e.out).length}get doomed(){return this.opt.event.format===`ELIMINATION`&&this.time>5&&this.state===`RUN`&&!this.player.out&&this.player.finish===null&&this.player.place===this.left}medal(){let e=this.opt.event,t=this.player;if(this.aborted||t.finish===null&&!t.out)return 0;let n=e.medalBy===`place`?this.classify().find(e=>e.player).place:e.medalBy===`lap`?t.best??1e9:e.medalBy===`score`?this.style.score:t.finish??1e9,r=t=>e.medalBy===`score`?n>=t:n<=t;return r(e.medals[0])?3:r(e.medals[1])?2:+!!r(e.medals[2])}result(){let e=this.opt.event,t=this.player;return this.aborted||t.finish===null&&e.medalBy!==`place`?null:e.format===`TAKEDOWN`?t.downs:e.medalBy===`score`?this.style.score:e.medalBy===`lap`?t.best:t.finish}describe(){let e=this.player.place;return`${i(e)} of ${this.entrants.length}`}},wC=[.62,.84],TC=e=>e<wC[0]?.25+.7*oo(.1,wC[0],e):e<=wC[1]?1:.35+.4*(1-z((e-wC[1])/.2));function $(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);if(i.length&&(a.className=i.join(` `)),t&&typeof t==`object`&&!(t instanceof Node)&&!Array.isArray(t))for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`class`?a.className+=` ${n}`:e===`style`?a.setAttribute(`style`,String(n)):e.startsWith(`on`)||e in a&&e!==`list`&&!e.startsWith(`aria`)?a[e]=n:a.setAttribute(e,n===!0?``:String(n)));else n.unshift(t);for(let e of n.flat())e!=null&&e!==!1&&a.append(e instanceof Node?e:String(e));return a}var EC=e=>e.replaceChildren(),ew=new Map,tw=e=>{let t=ew.get(e);return t||ew.set(e,t=new ot(m[e])),t};function nw(e,t,n,r){let i=1e9,a=-1e9,o=1e9,s=-1e9,c=Math.floor(e.startS),l=Math.ceil(e.finishS);for(let t=e.closed?0:c;t<(e.closed?e.n:Math.min(e.n,l));t++)i=Math.min(i,e.x[t]),a=Math.max(a,e.x[t]),o=Math.min(o,e.z[t]),s=Math.max(s,e.z[t]);let u=Math.min((t-r*2)/(a-i),(n-r*2)/(s-o));return{k:u,x:(t-(i+a)*u)/2,y:(n-(o+s)*u)/2}}function rw(e,t,n=e.closed?0:e.startS,r=e.closed?e.length:e.finishS){let i=``;for(let a=n;a<=r;a+=6){let n=e.pointAt(a,0,{x:0,z:0});i+=`${i?`L`:`M`}${(n.x*t.k+t.x).toFixed(1)} ${(n.z*t.k+t.y).toFixed(1)}`}return e.closed&&n===0?`${i}Z`:i}function iw(e,t=320,n=220,r,i=!1){let a=tw(e),o=nw(a,t,n,18),s=rw(a,o),c=e=>{let t=a.pointAt(e,0,{x:0,z:0});return[t.x*o.k+o.x,t.z*o.k+o.y]},l=c(r?r[0]:i?a.finishS:a.startS),u=c(r?r[1]:i?a.startS:a.finishS),d=$(`div.trackmap`);return d.innerHTML=`<svg viewBox="0 0 ${t} ${n}" role="img" aria-label="Track map"><path class="tm-base" d="${s}"/><path class="tm-line" d="${r?rw(a,o,r[0],r[1]):s}"/>
  <circle class="tm-start" cx="${l[0]}" cy="${l[1]}" r="6"/>${a.closed&&!r?``:`<rect class="tm-end" x="${u[0]-5}" y="${u[1]-5}" width="10" height="10"/>`}</svg>`,d}function aw(e,t=320,n=46,r=!1){let i=tw(e),a=i.closed?0:i.startS,o=i.closed?i.length:i.finishS,s=[];for(let e=0;e<=120;e++)s.push(i.sample(i.y,a+(o-a)*e/120)+i.sample(i.relief,a+(o-a)*e/120)*1.4);r&&s.reverse();let c=Math.min(...s),l=Math.max(...s,c+12),u=s.map((e,r)=>`${r?`L`:`M`}${(r/120*t).toFixed(1)} ${(n-3-(e-c)/(l-c)*(n-8)).toFixed(1)}`).join(``),d=$(`div.profile`);return d.innerHTML=`<svg viewBox="0 0 ${t} ${n}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-fill" d="${u}L${t} ${n}L0 ${n}Z"/><path class="pf-line" d="${u}"/></svg>`,d}var ow=e=>`$${Math.round(e).toLocaleString(`en`)}`,sw={CLEAR:`Clear`,MIST:`Morning mist`,WIND:`Windy`,CLOUD:`Overcast`,DUSK:`Dusk`,SUNSET:`Sunset`,NIGHT:`Under lights`,RAIN:`Rain`,STORM:`Storm`},cw=(e,t)=>e===`NIGHT`&&t!==`MESA`?`Night`:sw[e],lw=e=>`${e} rider${e===1?``:`s`} off`,uw=[`SUPERMAN`,`NO_HANDER`,`CAN_CAN`,`SEAT_GRAB`],dw=class{root=$(`div.touch`);knob=$(`i`);stick=$(`div.t-stick`,this.knob);tech=$(`button.t-btn.t-tech`,`Tech`);kick=$(`button.t-btn.t-kick`,`Kick`);shift=$(`div.t-shift`);stickId=-1;ox=0;oy=0;n=0;air=!1;constructor(e){let t=e.touch,n=(e,t)=>{let n=n=>{n.preventDefault(),e.classList.remove(`on`),t(!1)};return e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add(`on`),t(!0)}),e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e},r=$(`div.t-zone`,this.stick);r.addEventListener(`pointerdown`,e=>{if(e.preventDefault(),this.stickId>=0)return;r.setPointerCapture(e.pointerId),this.stickId=e.pointerId;let t=r.getBoundingClientRect();this.ox=e.clientX,this.oy=e.clientY,this.stick.style.left=`${e.clientX-t.left}px`,this.stick.style.top=`${e.clientY-t.top}px`,this.stick.classList.add(`on`)}),r.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stickId)return;let n=c((e.clientX-this.ox)/52,-1,1),r=c((e.clientY-this.oy)/52,-1,1);t.x=Math.abs(n)<.1?0:Math.sign(n)*Math.abs(n)**1.25,t.y=Math.abs(r)<.32?0:r,this.knob.style.transform=`translate(${n*40}px,${r*40}px)`});let i=e=>{e.pointerId===this.stickId&&(this.stickId=-1,t.x=t.y=0,this.knob.style.transform=``,this.stick.classList.remove(`on`))};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),this.shift.append(n($(`button.t-btn.t-sm`,{"aria-label":`Shift up`},`+`),t=>t&&e.fire(`up`)),n($(`button.t-btn.t-sm`,{"aria-label":`Shift down`},`−`),t=>t&&e.fire(`down`))),n(this.tech,e=>{this.air?t.trick=e?uw[this.n++%uw.length]:null:e&&(t.tech=!0),e||(t.trick=null)}),this.root.append(r,n($(`button.t-btn.t-gas`,`Gas`),e=>t.gas=+!!e),n($(`button.t-btn.t-brake`,`Brake`),e=>t.brake=+!!e),n($(`button.t-btn.t-jump`,`Jump`),e=>t.preload=e),n($(`button.t-btn.t-flow`,`Flow`),e=>e&&(t.flow=!0)),this.tech,n(this.kick,e=>e&&(t.kick=!0)),this.shift,n($(`button.t-btn.t-sm.t-pause`,{"aria-label":`Pause`},`II`),t=>t&&e.fire(`pause`)),n($(`button.t-btn.t-sm.t-reset`,{"aria-label":`Reset to track`},`↺`),t=>t&&e.fire(`reset`)))}show(e){this.root.hidden=!e}update(e,t,n,r,i){this.root.hidden||(this.kick.hidden=r||t,this.kick.classList.toggle(`reach`,i),this.air===e&&(this.air=!e,this.tech.textContent=this.air?`Trick`:`Tech`,this.tech.classList.toggle(`air`,this.air)),this.shift.hidden=!n||t)}},fw={SURGE:`Surge`,RAIL:`Rail`,COMPOSE:`Compose`},pw=e=>e.split(` `)[1]??e,mw=new W,hw=class{input;root=$(`div.hud`,{"aria-hidden":`true`});live=$(`div.sr`,{"aria-live":`polite`});place=$(`b`);of=$(`span`);plate=$(`div.h-place`,this.place,this.of);ahead=$(`div.h-gap`);behind=$(`div.h-gap`);time=$(`div.h-clock`);lap=$(`div.h-lap`);delta=$(`div.h-delta`);goalIcon=$(`i.medal`);goalText=$(`span`);goal=$(`div.h-goal`,this.goalIcon,this.goalText);won=0;speed=$(`b`);unit=$(`span`);gear=$(`i`);rpm=$(`div.h-rpm`,$(`div`));flowBar=$(`div.h-flowbar`,$(`div`),$(`u`));flowName=$(`span`);flowKey=$(`kbd`);flowBox=$(`div.h-flow`,$(`div.h-flowhead`,this.flowName,this.flowKey),this.flowBar);boardMain=$(`b`);boardSub=$(`span`);board=$(`div.board`,this.boardMain,this.boardSub);trickName=$(`span`);trickPts=$(`b`);trickChain=$(`i`);trick=$(`div.h-trick`,this.trickPts,this.trickName,this.trickChain);launchFill=$(`div.lf`);launchText=$(`span`);launch=$(`div.h-launch`,$(`div.lb`,this.launchFill,$(`div.lz`,{style:`left:${wC[0]/1.12*100}%;width:${(wC[1]-wC[0])/1.12*100}%`})),this.launchText);balance=$(`div.h-balance`,$(`span`,`Balance`),$(`div`,$(`i`)));task=$(`div.h-task`);arrow=$(`div.h-arrow`,$(`div`),$(`span`));hint=$(`div.h-hint`);title=$(`div.h-title`,$(`b`),$(`span`));kickTag=$(`kbd.h-tag`);madTags=[0,1,2].map(()=>$(`div.h-tag.mad`));lifts=new Map;em=16;map=document.createElement(`canvas`);touch;cache=new Map;msg=null;queue=[];trickT=0;gapT=0;fit=null;path=null;hintT=0;hints=[];curHint=``;taskKey=``;units=`KMH`;constructor(e,t){this.input=t,this.touch=new dw(t),this.map.className=`h-map`,this.map.width=this.map.height=320,this.root.append(...this.madTags,this.kickTag,this.title,$(`div.h-tl`,this.plate,$(`div.h-gaps`,this.ahead,this.behind)),$(`div.h-tr`,this.time,this.lap,this.goal,this.delta),this.map,$(`div.h-br`,$(`div.h-speed`,this.gear,this.speed,this.unit),this.rpm,this.flowBox),this.board,this.trick,this.launch,this.balance,this.task,this.arrow,this.hint,this.touch.root),e.append(this.root,this.live),this.root.hidden=!0}set(e,t){this.cache.get(e)!==t&&(this.cache.set(e,t),e.textContent=t)}on(e,t,n){e.classList.contains(t)!==n&&e.classList.toggle(t,n)}start(e){this.root.hidden=!1,this.root.classList.remove(`off`),this.cache.clear(),this.msg=null,this.queue=[],this.trickT=0,this.board.className=`board`,this.on(this.trick,`in`,!1),this.on(this.balance,`in`,!1);let t=e.profile.settings,n=e.race.opt.event;this.units=t.units,this.root.classList.toggle(`calm`,!t.motion),this.plate.hidden=e.race.solo,this.ahead.parentElement.hidden=e.race.solo,this.lap.hidden=e.race.totalLaps<2&&n.medalBy!==`score`&&n.format!==`SALVAGE`&&n.format!==`TAKEDOWN`,this.gear.hidden=!e.race.opt.spec.manual,this.set(this.unit,t.units===`KMH`?`km/h`:`mph`),this.arrow.hidden=n.format!==`SALVAGE`,this.launch.hidden=e.race.state!==`GATE`,this.set(this.title.firstChild,n.name);let r=e.race.weathers,i=m[n.track].name+(n.reverse?` backwards`:``),a=[i===n.name?``:i,e.race.totalLaps>1?`${e.race.totalLaps} laps`:n.duration?`${n.duration} seconds`:``,e.race.solo?``:`${e.race.entrants.length} riders`,r.length>1?`changing weather`:cw(r[0],n.track).toLowerCase()].filter(Boolean).join(`, `);this.won=0,this.set(this.title.lastChild,a[0].toUpperCase()+a.slice(1)),this.on(this.root,`pre`,e.race.state===`GATE`),this.taskKey=``,this.buildTask(e),this.setupMap(e),this.device(),this.setupHints(e)}stop(){this.root.hidden=!0}hide(e){this.root.classList.toggle(`off`,e)}device(){this.touch.show(this.input.device===`touch`),this.set(this.flowKey,this.input.label(`flow`)),this.flowKey.hidden=!this.input.label(`flow`),this.curHint=``}setupMap(e){let t=e.world.course;e.race.opt.event.lesson,this.fit=nw(t,320,320,26),this.path=new Path2D(rw(t,this.fit))}setupHints(e){let t=e=>$(`kbd`,this.input.label(e)||e),n=e.profile,r=()=>this.input.device===`touch`,i=()=>e.race.player.bike,a=e.race.opt.event,o=(e,n)=>this.input.label(e)===this.input.label(n)?[t(e)]:[t(e),` `,t(n)],s=[{id:`gate`,when:()=>e.race.state===`GATE`,text:()=>r()?[`Hold the throttle. Keep the bar in the green when the gate drops.`]:[`Hold `,t(`gas`),` and keep the bar in the green when the gate drops`]},{id:`steer`,when:()=>e.race.time>1.5&&e.race.time<9,text:()=>r()?[`Steer with your left thumb. Ease off before a corner.`]:[`Steer with `,...o(`left`,`right`),`. Brake with `,t(`brake`),` before the corner`]},{id:`kick`,when:()=>e.race.time>5&&!!e.race.target,text:()=>r()?[`Tap Kick to boot the rider beside you. Catch them off balance and they go down.`]:[`Press `,t(`kick`),` to kick the rider beside you. Catch them off balance and they go down`]},{id:`preload`,when:()=>e.race.time>9&&i().grounded&&i().speed>9,text:()=>r()?[`Hold Jump up a face and let go at the lip`]:[`Hold `,t(`preload`),` up the face of a jump and let go at the lip`]},{id:`air`,when:()=>!i().grounded&&i().air>.3,text:()=>r()?[`Pull back or push forward to match the landing slope`]:[`Lean with `,...o(`forward`,`back`),` so the wheels match the landing`]},{id:`flow`,when:()=>i().flow>45&&i().grounded,text:()=>r()?[`Flow is ready. Tap Flow to surge.`]:[`Flow is ready. Press `,t(`flow`),` to surge, rail a corner or settle a jump`]},{id:`trick`,when:()=>a.format===`FREESTYLE`&&e.race.time>2,text:()=>r()?[`Tap Trick in the air. Pull back for a backflip.`]:[`In the air hold `,t(`nohander`),` `,t(`cancan`),` `,t(`seatgrab`),` `,t(`superman`),` for tricks, or lean back for a flip`]}];this.hints=n.settings.hints?s.filter(e=>!n.hintsSeen.includes(e.id)):[],this.hintT=0,this.curHint=``,this.on(this.hint,`in`,!1)}buildTask(e){let t=e.race.opt.event.lesson;this.task.hidden=!t,t&&this.task.replaceChildren($(`b`,t.brief),$(`ul`,...t.steps.map(e=>$(`li`,this.keyed(e)))))}keyed(e){let t=this.input.device;return e=e.replace(`{kick}`,t===`touch`?`Tap Kick`:`Press ${this.input.label(`kick`)||`your kick key`}`),t===`keys`?e.replace(`E shifts up, Q shifts down`,`${this.input.label(`up`)} shifts up, ${this.input.label(`down`)} shifts down`):e.replace(`E shifts up, Q shifts down`,t===`pad`?`RB shifts up, LB shifts down`:`Use the + and − buttons to shift`)}say(e){this.msg&&this.msg.prio>e.prio&&this.msg.t<this.msg.hold?this.queue.length<2&&this.queue.push(e):(this.msg={...e,t:0},this.set(this.boardMain,e.text),this.set(this.boardSub,e.sub??``),this.board.className=`board ${e.tone}`,this.board.offsetWidth,this.board.classList.add(`in`),this.live.textContent=e.text+(e.sub?`. ${e.sub}`:``))}event(e,t){switch(e.type){case`msg`:this.say(e);break;case`style`:this.trickT=1.7,this.set(this.trickName,e.scored.name),this.set(this.trickPts,e.scored.points?`+${e.scored.points.toLocaleString(`en`)}`:``),this.set(this.trickChain,e.scored.chain>1?`×${(1+(e.scored.chain-1)*.2).toFixed(1)}`:``),this.trick.className=`h-trick ${e.grade}`,this.trick.offsetWidth,this.trick.classList.add(`in`);break;case`lap`:{let n=it(e.time);(t.race.opt.event.medalBy===`lap`||e.best)&&this.say({text:n,sub:e.best&&e.lap>2?`Best lap`:`Lap ${e.lap-1}`,tone:`good`,hold:1.7,prio:2});break}case`kick`:{let n=t.race.player;if(e.by!==n&&e.to!==n)break;if(e.down){this.trickT=0,this.trick.classList.remove(`in`);break}this.note(e.by===n?`${pw(e.to.name)} is ${e.to.bike.shaken>.66?`barely hanging on`:e.to.bike.shaken>.33?`shaken`:`rocked`}`:`${pw(e.by.name)} kicked you`,e.by===n?`clean`:`rough`);break}case`pass`:this.on(this.plate,`up`,!1),this.on(this.plate,`down`,!1),this.plate.offsetWidth,this.plate.classList.add(e.up?`up`:`down`);break;case`finish`:{let n=t.race.opt.event,r=n.medalBy===`place`?e.place===1?`You won`:i(e.place):n.medalBy===`score`?t.race.style.score.toLocaleString(`en`):n.format===`LESSON`?`Lesson done`:it(t.race.result());this.say({text:r,sub:n.format===`TAKEDOWN`?lw(t.race.player.downs):n.medalBy===`place`?it(t.race.player.finish):void 0,tone:`flag`,hold:4,prio:9})}}}flow(e){this.on(this.flowBox,`fire`,!1),this.flowBox.offsetWidth,this.flowBox.classList.add(`fire`)}flowDenied(){this.on(this.flowBox,`no`,!1),this.flowBox.offsetWidth,this.flowBox.classList.add(`no`)}tech(e){this.note({pump:`Pump`,clutch:`Clutch pop`,dab:`Foot dab`}[e]??e,`clean`)}note(e,t){this.trickT=1,this.set(this.trickName,e),this.set(this.trickPts,``),this.set(this.trickChain,``),this.trick.className=`h-trick ${t}`,this.trick.offsetWidth,this.trick.classList.add(`in`)}update(e,t){let n=e.race,r=n.player,i=r.bike,a=n.opt.event;if(this.on(this.root,`pre`,n.state===`GATE`),this.tags(e),!n.solo&&(this.set(this.place,String(r.place)),this.set(this.of,`of ${a.format===`ELIMINATION`&&!r.out?n.left:n.entrants.length}`),this.on(this.plate,`doomed`,n.doomed),this.on(this.plate,`lead`,r.place===1),this.gapT-=t,this.gapT<=0)){this.gapT=.25;let e=n.gaps();for(let[t,n,r]of[[this.ahead,e.ahead,`−`],[this.behind,e.behind,`+`]]){let e=n?a.format===`TAKEDOWN`?String(n.downs):`${r}${n.gap.toFixed(1)}`:``,i=n?`${n.number}|${n.name}|${e}|${n.mad}`:``;this.cache.get(t)!==i&&(this.cache.set(t,i),this.on(t,`mad`,!!n?.mad),t.replaceChildren(...n?[$(`i`,{style:`--c:${n.color}`},n.number),$(`span`,n.name.split(` `)[1]),$(`b`,e)]:[]))}}let o=a.duration!==void 0&&n.state!==`GATE`,s=o?Math.max(0,a.duration-n.time):n.state===`GATE`?0:r.finish??n.time;this.set(this.time,it(s,1)),this.on(this.time,`hot`,o&&s<10),a.format===`FREESTYLE`?this.set(this.lap,`${n.style.score.toLocaleString(`en`)} points`):a.format===`TAKEDOWN`?this.set(this.lap,lw(r.downs)):a.format===`SALVAGE`?this.set(this.lap,`${n.crates.filter(e=>e.got).length} of ${n.crates.length} crates`):n.totalLaps>1&&this.set(this.lap,`Lap ${r.lap} of ${n.totalLaps}`);let c=n.goal();if(this.on(this.root,`aim`,!!c||n.doomed),this.on(this.goal,`bad`,n.doomed),c){this.set(this.goalText,`${[`Bronze`,`Silver`,`Gold`][c.medal-1]} ${a.medalBy===`score`?`at ${c.at.toLocaleString(`en`)}`:`under ${it(c.at,1)}`}`);for(let e of[1,2,3])this.on(this.goalIcon,`m${e}`,e===c.medal)}else n.doomed&&this.set(this.goalText,`Last at the line is out`);if(a.medalBy===`score`){let e=a.medals.filter(e=>n.style.score>=e).length;e>this.won&&this.say({text:[`Bronze`,`Silver`,`Gold`][e-1],sub:c?`Next: ${c.at.toLocaleString(`en`)}`:`Top medal won`,tone:`good`,hold:1.8,prio:3}),this.won=e}let l=e.ghostDelta;this.set(this.delta,l===null||r.finish!==null?r.best&&a.medalBy===`lap`?`Best ${it(r.best)}`:``:`${l<0?`−`:`+`}${Math.abs(l).toFixed(2)}`),this.on(this.delta,`fast`,l!==null&&l<0),this.on(this.delta,`slow`,l!==null&&l>=0);let u=Math.abs(i.speed)*(this.units===`KMH`?3.6:2.237);this.set(this.speed,String(Math.round(u))),this.set(this.gear,String(i.gear));let d=n.state===`GATE`?.1+n.revs*.8:i.rpm;this.rpm.firstChild.style.transform=`scaleX(${z(d).toFixed(3)})`,this.on(this.rpm,`red`,d>.94),this.on(this.rpm,`amber`,d>.72&&d<=.94);let f=i.flowMode(),p=rt[f],m=this.flowBar;m.firstChild.style.transform=`scaleX(${(i.flow/100).toFixed(3)})`,m.lastChild.style.left=`${p}%`,this.set(this.flowName,i.flow>=p?fw[f]:`Flow`),this.on(this.flowBox,`ready`,i.flow>=p);let h=1-i.shaken;if(this.on(this.balance,`in`,i.shaken>.01&&r.finish===null),i.shaken>.01&&(this.balance.lastChild.firstChild.style.transform=`scaleX(${h.toFixed(3)})`),this.on(this.balance,`low`,h<.4),n.state===`GATE`){this.launch.hidden=!1,this.launchFill.style.transform=`scaleX(${(n.revs/1.12).toFixed(3)})`;let e=n.revs>=wC[0]&&n.revs<=wC[1];this.on(this.launch,`ok`,e),this.set(this.launchText,n.revs<.05?`Hold throttle`:n.revs>wC[1]?`Ease off`:e?`Hold it there`:`More revs`)}else!this.launch.hidden&&n.time>.35&&(this.launch.hidden=!0);if(this.msg&&(this.msg.t+=t,this.msg.t>this.msg.hold)){this.msg=null,this.board.classList.remove(`in`);let e=this.queue.shift();e&&this.say(e)}this.trickT>0&&(this.trickT-=t)<=0&&this.trick.classList.remove(`in`);let g=a.lesson;if(g&&g.count>1){let e=`${n.counter}`;if(e!==this.taskKey){this.taskKey=e;let t=this.task.querySelector(`.count`);t||this.task.append(t=$(`div.count`)),t.replaceChildren(...Array.from({length:g.count},(e,t)=>$(t<n.counter?`i.on`:`i`)))}}if(!this.arrow.hidden){let t=n.nearestCrate();if(this.on(this.arrow,`in`,!!t),t){let n=Math.atan2(-(t.to.x-i.x),-(t.to.z-i.z)),r=e.stage.camera.matrixWorld.elements,a=Math.atan2(r[8],r[10]);this.arrow.firstChild.style.transform=`rotate(${((a-n)*180/Math.PI).toFixed(1)}deg)`,this.set(this.arrow.lastChild,`${Math.round(t.d)} m`)}}this.tickHints(e,t),this.drawMap(e),this.touch.update(i.grounded,n.state===`GATE`,n.opt.spec.manual,n.solo,!!n.target)}tags(e){let t=e.race,n=t.state===`RUN`&&t.player.finish===null&&!t.solo,r=[];if(n)for(let e of t.entrants)e!==t.player&&!e.out&&!e.bike.crashed&&t.angry(e)&&r.push(e);let i=r.flatMap(n=>{let r=this.spot(e,e.shown[t.entrants.indexOf(n)],1.5);return r&&r.far<55?[{e:n,at:r}]:[]}).sort((e,t)=>e.at.far-t.at.far).slice(0,3),a=n&&this.input.device!==`touch`&&t.player.bike.canKick?t.target:null,o=a&&(i.find(e=>e.e===a)?.at??this.spot(e,e.shown[t.entrants.indexOf(a)],1.5));(i.length||o)&&(this.em=parseFloat(getComputedStyle(this.root).fontSize)),this.madTags.forEach((e,t)=>{i[t]&&this.set(e,pw(i[t].e.name)),this.pin(e,i[t]?.at??null,i.slice(0,t).map(e=>e.at),6)}),o&&this.set(this.kickTag,this.input.label(`kick`)),this.pin(this.kickTag,o,i.map(e=>e.at),4)}spot(e,t,n){let r=e.stage.camera,i=mw.set(t[F.X],t[F.Y]+n,t[F.Z]).distanceTo(r.position);return mw.project(r),i<2.2||mw.z>1||Math.abs(mw.x)>.96||Math.abs(mw.y)>.9?null:{x:(mw.x*.5+.5)*innerWidth,y:(.5-mw.y*.5)*innerHeight,far:i,up:0}}pin(e,t,n,r){if(this.on(e,`in`,!!t),!t)return void this.lifts.delete(e);let i=0;for(let e=0;e<n.length;e++)for(let e of n)Math.abs(e.x-t.x)<r*this.em&&Math.abs(e.y-e.up-t.y+i)<1.9*this.em&&(i=t.y-e.y+e.up+1.9*this.em);e!==this.kickTag&&(t.up=i);let a=this.lifts.get(e)??i,o=a+(i-a)*.25;this.lifts.set(e,o),e.style.transform=`translate(${t.x.toFixed(1)}px, ${(t.y-o).toFixed(1)}px) translate(-50%, -100%)`}tickHints(e,t){if(!this.hints.length||e.race.player.finish!==null){this.curHint&&(this.curHint=``,this.on(this.hint,`in`,!1));return}let n=this.hints.find(e=>e.id===this.curHint);if(n){this.hintT+=t,(this.hintT>5.5||this.hintT>2.6&&!n.when(e))&&(e.profile.hintsSeen.push(n.id),this.hints=this.hints.filter(e=>e!==n),this.curHint=``,this.on(this.hint,`in`,!1),this.hintT=-1.2);return}if((this.hintT=Math.min(0,this.hintT+t))<0)return;let r=this.hints.find(t=>t.when(e));r&&(this.curHint=r.id,this.hintT=0,this.hint.replaceChildren(...r.text()),this.on(this.hint,`in`,!0))}mapT=0;drawMap(e){if(++this.mapT%3||!this.fit||!this.path)return;let t=this.map.getContext(`2d`),n=this.fit;t.clearRect(0,0,320,320),t.lineJoin=t.lineCap=`round`,t.strokeStyle=`rgba(16,22,30,.72)`,t.lineWidth=15,t.stroke(this.path),t.strokeStyle=`#f6f4ec`,t.lineWidth=6,t.stroke(this.path);let r=e.world.course,i=r.pointAt(e.race.opt.event.reverse?r.startS:r.finishS,0,{x:0,z:0});t.fillStyle=`#e4322b`,t.fillRect(i.x*n.k+n.x-7,i.z*n.k+n.y-7,14,14);let a=(e,r,i,a,o=!1)=>{t.beginPath(),t.arc(c(e*n.k+n.x,10,310),c(r*n.k+n.y,10,310),a,0,6.3),t.fillStyle=i,t.fill(),t.lineWidth=o?6:3,t.strokeStyle=o?`#ff3b30`:`#10161e`,t.stroke()};for(let t of e.race.crates)t.got||a(t.x,t.z,`#ffc61a`,9);for(let t=e.race.entrants.length-1;t>=0;t--){let n=e.race.entrants[t];n.out||a(n.bike.x,n.bike.z,t?n.rider?.livery.paint??`#fff`:`#ffffff`,t?8:13,t>0&&e.race.angry(n))}let o=e.race.player.bike;t.save(),t.translate(c(o.x*n.k+n.x,10,310),c(o.z*n.k+n.y,10,310)),t.rotate(-o.yaw),t.fillStyle=`#e4322b`,t.beginPath(),t.moveTo(0,-8),t.lineTo(6,6),t.lineTo(-6,6),t.fill(),t.restore()}},gw=class{onSkip;root=$(`div.film`,{hidden:!0});black=$(`div.f-black`);mark=$(`div.f-title`,{"aria-hidden":`true`},$(`span`,`Riding`),$(`span`,`Dirty`));out;constructor(e,t){this.onSkip=t,this.out=$(`button.f-skip`,{type:`button`,onclick:()=>this.onSkip()},`Skip`),this.root.append(this.black,$(`i.f-bar`),$(`i.f-bar.low`),this.mark,this.out),e.append(this.root)}open(){this.root.hidden=!1,this.dark(!0),this.root.offsetWidth,this.root.classList.add(`on`)}dark(e,t=!1){this.black.classList.toggle(`soft`,t),this.black.classList.toggle(`in`,e)}title(e){this.mark.classList.toggle(`in`,e)}async handOver(e){if(this.root.classList.remove(`on`),this.out.hidden=!0,!e||!this.mark.classList.contains(`in`))return this.dark(!1,!0),await new Promise(e=>setTimeout(e,420)),this.close();let t=this.mark.getBoundingClientRect(),n=e.getBoundingClientRect(),r=n.width/t.width;this.mark.classList.add(`go`),this.mark.style.transform=`translate(${n.left+n.width/2-t.left-t.width/2}px, ${n.top+n.height/2-t.top-t.height/2}px) scale(${r})`,this.dark(!1,!0),await new Promise(e=>setTimeout(e,900)),this.close()}close(){this.root.remove()}},_w=[`No medal`,`Bronze`,`Silver`,`Gold`],vw=e=>`${e} title${e===1?``:`s`}`,yw={RACE:`Race`,PRACTICE:`Practice`,QUALIFY:`Qualifying`,HEAT:`Heat race`,LCQ:`Qualifier`,MAIN:`Main event`,ELIMINATION:`Elimination`,RIVAL:`Head to head`,ENDURANCE:`Endurance`,CLIMB:`Time trial`,LESSON:`Lesson`,TAKEDOWN:`Grudge match`,FREESTYLE:`Freestyle`,SALVAGE:`Search`},bw=class{app;root=$(`div.ui`);load=$(`div.loading`,{hidden:!0});loadBar=null;onBack=null;tabs=[];tabAt=0;open=!1;toastT=0;begin=null;toastEl=$(`div.toast`,{role:`status`});replayUi=null;constructor(e,t){this.app=t,e.append(this.root,this.load,this.toastEl),this.root.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n&&!n.hasAttribute(`data-quiet`)&&t.audio.ui(n.hasAttribute(`data-back`)?`back`:`ok`)})}show(e,t,...n){EC(this.root),this.load.hidden=!0,this.open=!0,this.root.className=`ui open ${e}`,this.root.append(...n.filter(Boolean)),this.onBack=t,this.tabs=[],this.replayUi=null,(this.root.querySelector(`[data-first]`)??this.focusables()[0])?.focus({preventScroll:!0})}close(){EC(this.root),this.root.className=`ui`,this.open=!1,this.load.hidden=!0,this.onBack=null,this.replayUi=null}toast(e){this.toastEl.textContent=e,this.toastEl.classList.add(`in`),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>this.toastEl.classList.remove(`in`),2600)}device(){this.root.dataset.device=this.app.input.device}focusables(){return[...this.root.querySelectorAll(`button:not(:disabled), input, select, [tabindex="0"]`)].filter(e=>e.offsetParent!==null)}nav(e){if(this.begin)return this.begin(),!0;if(!this.open)return!1;let t=document.activeElement,n=t instanceof HTMLInputElement&&t.type===`range`;if(e===`back`)return this.app.audio.ui(`back`),this.onBack?.(),!0;if(e===`tabL`||e===`tabR`)return this.tabs.length&&this.tabs[(this.tabAt+(e===`tabR`?1:this.tabs.length-1))%this.tabs.length].go(),!0;if(e===`ok`)return t&&this.root.contains(t)&&t instanceof HTMLButtonElement&&t.click(),!0;if(n&&(e===`left`||e===`right`))return t.value=String(Number(t.value)+(e===`right`?1:-1)*Number(t.step||1)*(t.classList.contains(`scrub`)?10:1)),t.dispatchEvent(new Event(`input`)),!0;let r=this.focusables();if(!t||!this.root.contains(t))return r[0]?.focus(),!0;let i=t.getBoundingClientRect(),a=i.left+i.width/2,o=i.top+i.height/2,s=null,c=1e9;for(let n of r){if(n===t)continue;let r=n.getBoundingClientRect(),l=r.left+r.width/2-a,u=r.top+r.height/2-o,d=e===`up`||e===`down`,f=e===`down`||e===`right`?1:-1,p=(d?f>0?r.top-i.bottom:i.top-r.bottom:f>0?r.left-i.right:i.left-r.right)+4;if(p<0||(d?u:l)*f<=0)continue;let m=p+(d?Math.max(0,Math.max(r.left-i.right,i.left-r.right)):Math.max(0,Math.max(r.top-i.bottom,i.top-r.bottom)))*3+Math.abs(d?l:u)*.12;m<c&&(c=m,s=n)}return s&&(s.focus(),s.scrollIntoView({block:`nearest`,inline:`nearest`}),this.app.audio.ui(`move`)),!0}btn(e,t,n={}){return $(`button${n.cls?`.${n.cls}`:``}`,{type:`button`,onclick:t,disabled:n.off,"data-first":n.first,"data-back":n.back,"aria-label":n.label},...Array.isArray(e)?e:[e])}head(e,t){return $(`header.bar`,this.btn(`Back`,t,{cls:`back`,back:!0}),$(`h1`,e),$(`div.purse`,$(`b`,ow(this.app.profile.cash)),$(`span`,`${this.app.profile.rep} rep`)))}medal(e,t=!1){return $(`span.medal.m${e}${t?`.big`:``}`,{role:`img`,"aria-label":_w[e],title:_w[e]})}loading(e,t){this.close(),this.loadBar=$(`div`),this.load.replaceChildren($(`div.ld`,$(`h1`,e),$(`p`,t),$(`div.ldbar`,this.loadBar))),this.load.hidden=!1}pressStart(){return new Promise(e=>{let t=this.btn(this.app.input.device===`touch`?`Tap to start`:`Press any key`,()=>void 0,{cls:`primary`}),n=[`keydown`,`pointerdown`],r=t=>{t?.preventDefault(),t?.stopPropagation(),n.forEach(e=>removeEventListener(e,r,!0)),this.begin=null,e()};this.begin=r,this.load.querySelector(`p`)?.replaceChildren(`Best with the sound on`),this.load.querySelector(`.ldbar`)?.replaceWith(t),n.forEach(e=>addEventListener(e,r,!0)),t.focus({preventScroll:!0})})}progress(e){this.loadBar&&(this.loadBar.style.transform=`scaleX(${Math.max(.02,Math.min(1,e))})`)}home(){let{app:e}=this,t=e.profile,n=dt(t),r=t.tour,i=ut(t);e.paddock&&(e.paddock.garage=!1,e.paddock.panel=.36);let a=r&&r.at<r.rounds.length?j(r.rounds[r.at]):void 0;this.show(`home`,null,$(`div.shade`),$(`div.homecol`,$(`h1.wordmark`,{"aria-label":`Riding Dirty`},$(`span`,`Riding`),$(`span`,`Dirty`)),this.btn([$(`b`,`Ride`),$(`span`,n.name)],()=>void e.start(n),{cls:`go`,first:!0}),$(`nav.menu`,this.btn(`Events`,()=>this.events()),this.btn(`Custom race`,()=>this.custom()),this.btn(`Lessons`,()=>this.lessons()),this.btn(a?`Tour, round ${r.at+1} of ${r.rounds.length}`:`Tour`,()=>this.tour()),this.btn(`Garage`,()=>this.garage(`bikes`)),this.btn(`Settings`,()=>this.settings(()=>this.home())))),$(`footer.tag`,$(`i.no${t.toursWon?`.champ`:``}`,t.number),$(`div`,$(`b`,t.name),$(`span`,`${ow(t.cash)}, ${t.rep} rep, ${i.gold+i.silver+i.bronze} of ${i.total} medals${t.toursWon?`, ${vw(t.toursWon)}`:``}`)),e.saved?null:$(`em`,`This browser is not storing your progress`)))}groups(){let e=e=>D.filter(t=>t.track===e);return[[`Open to everyone`,[T(`DAILY`),T(`WEEKLY`)]],[`Quarry`,e(`QUARRY`)],[`Mesa raceway`,e(`MESA`)],[`Pine Ridge`,e(`PINE`)]]}events(e){let{app:t}=this,n=t.profile,r=$(`section.detail`),i=[],a=(e,n)=>{i.forEach(e=>e.classList.toggle(`sel`,e===n)),this.detail(r,e,()=>void t.start(e))},o=this.groups(),s=e??(o.some(([,e])=>e.some(e=>e.id===n.lastEvent))?n.lastEvent:`QUARRY_TRAIL`),c=null,l=$(`div.list`,...o.map(([e,o])=>$(`div.group`,$(`h2`,e),...o.map(e=>{let o=lt(n,e),l=ft(n,e),u=this.btn([$(`b`,e.name),$(`span`,o?`${e.rep} rep`:yw[e.format]),this.medal(l?.medal??0)],()=>{u.classList.contains(`sel`)&&!o&&matchMedia(`(min-width: 901px)`).matches?t.start(e):(a(e,u),r.scrollIntoView({block:`nearest`}))},{cls:`row${o?`.locked`:``}`,first:e.id===s});return u.addEventListener(`focus`,()=>a(e,u)),i.push(u),e.id===s&&(c=[e,u]),u}))));t.paddock&&(t.paddock.panel=0),this.show(`split`,()=>this.home(),$(`div.veil`),this.head(`Events`,()=>this.home()),l,r),c&&(a(c[0],c[1]),c[1].scrollIntoView({block:`nearest`}))}custom(){let{app:e}=this,t=e.profile,n=()=>this.home(),r=$(`section.detail`),i=$(`div.list.build`),a={RACE:[`Race`,`First to the flag. With no rivals it is a time trial.`],ELIMINATION:[`Elimination`,`Whoever is last across the line each lap goes home. One lap for every rival.`],TAKEDOWN:[`Grudge match`,`Ninety seconds. Whoever kicks the most riders off wins.`]},o=n=>{let s=t.custom,c=v(s),l=i.scrollTop,u=(n,r,a,c)=>{a.length&&i.append($(`div.opt`,{role:`group`,"aria-label":n},$(`div`,$(`b`,n),c?$(`span`,c):null),$(`div.chips`,...a.map(([n,i])=>{let a=this.btn(i,()=>{t.custom=y({...s,[r]:n}),e.save(),o(`${r}/${n}`)},{cls:s[r]===n?`chip.sel`:`chip`});return a.setAttribute(`aria-pressed`,String(s[r]===n)),a.dataset.at=`${r}/${n}`,a}))))};EC(i),u(`Track`,`track`,Object.keys(m).map(e=>[e,m[e].name])),u(`Kind`,`kind`,c.kinds.map(e=>[e,a[e][0]]),a[s.kind][1]),u(`Direction`,`reverse`,[[!1,`Normal`],[!0,`Backwards`]]),u(`Laps`,`laps`,c.laps.map(e=>[e,String(e)])),u(`Rivals`,`rivals`,c.rivals.map(e=>[e,e?String(e):`None`])),u(`Weather`,`weather`,[...ee,...c.changing?[`CHANGING`]:[]].map(e=>[e,e===`CHANGING`?`Changes every lap`:cw(e,s.track)]));let d=O(t.custom);this.detail(r,d,()=>void e.start(d)),i.scrollTop=l,n&&i.querySelector(`[data-at="${n}"]`)?.focus({preventScroll:!0})};o(),e.paddock&&(e.paddock.panel=0),this.show(`split`,n,$(`div.veil`),this.head(`Custom race`,n),i,r),r.querySelector(`.primary`)?.focus({preventScroll:!0})}lessons(){let{app:e}=this,t=e.profile,n=$(`section.detail`),r=[],i=A.find(e=>!(t.records[e.id]?.medal??0))??A[0],a=(t,i)=>{r.forEach(e=>e.classList.toggle(`sel`,e===i)),this.detail(n,t,()=>void e.start(t))},o=$(`div.list`,$(`div.group`,$(`h2`,`Riding school`),...A.map(n=>{let o=this.btn([$(`b`,n.name),$(`span`,m[n.track].name),this.medal(t.records[n.id]?.medal??0)],()=>o.classList.contains(`sel`)&&matchMedia(`(min-width: 901px)`).matches?void e.start(n):a(n,o),{cls:`row`,first:n===i});return o.addEventListener(`focus`,()=>a(n,o)),r.push(o),o})));e.paddock&&(e.paddock.panel=0),this.show(`split`,()=>this.home(),$(`div.veil`),this.head(`Lessons`,()=>this.home()),o,n),a(i,r[A.indexOf(i)])}goalText(e){let[t,n,r]=e.medals,a=t=>e.medalBy===`place`&&t>1?`Top ${t}`:e.medalBy===`place`?i(t):e.medalBy===`score`?t.toLocaleString(`en`):it(t,1);return[[`Gold`,a(t)],[`Silver`,a(n)],[`Bronze`,a(r)]].filter((t,n)=>!n||e.medals[n]!==e.medals[n-1])}detail(e,t,n){let r=this.app.profile,a=lt(r,t),o=ft(r,t),s=tw(t.track),c=t.lesson,l=Array.isArray(t.weather)?t.weather:[t.weather],u=c?c.s1-c.s0:s.closed?s.length*t.laps:s.finishS-s.startS,d=[[`Where`,m[t.track].name],t.duration?[`Time`,`${t.duration} seconds`]:[`Distance`,`${(u/1e3).toFixed(1)} km${s.closed&&!c?`, ${t.laps} lap${t.laps>1?`s`:``}`:``}`],[`Field`,t.rivals?`${t.rivals+1} riders`:`Alone`],[`Weather`,l.length>1?`Changes every lap`:cw(l[0],t.track)],[`Prize`,t.custom?ow(t.cash):`${ow(t.cash)}, ${t.repGain} rep`]],f=SC(t,r.feuds);f.length&&d.push([`After you`,f.length>3?`${f.length} riders you kicked off`:f.map(e=>e.name.split(` `)[1]).join(`, `)]),o?.best!=null&&d.push([`Your best`,t.format===`TAKEDOWN`?lw(o.best):t.medalBy===`score`?o.best.toLocaleString(`en`):`${it(o.best)}${t.medalBy===`place`&&o.place?`, ${i(o.place)}`:``}`]),e.replaceChildren($(`div.dhead`,$(`h2`,t.name),t.custom?null:this.medal(o?.medal??0,!0)),...t.blurb?[$(`p.blurb`,t.blurb)]:[],$(`div.dmap`,iw(t.track,340,200,c?[c.s0,c.s1]:t.startAt?[t.startAt,s.finishS]:void 0,t.reverse),c?null:aw(t.track,340,40,t.reverse)),$(`dl.facts`,...d.flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),$(`div.goals`,...this.goalText(t).map(([e,t],n)=>$(`div`,this.medal(3-n),$(`span`,e),$(`b`,t)))),$(`p.tip`,t.tip),t.custom?$(`p`,`Custom races pay a little cash. Rep and medals come from the events.`):``,a?$(`p.lock`,a):this.btn(c?`Start lesson`:`Ride`,n,{cls:`primary`}))}tour(){let{app:e}=this,t=e.profile,n=t.tour;e.paddock&&(e.paddock.panel=0);let r=()=>this.home();if(n&&n.at<n.rounds.length){let i=j(n.rounds[n.at]);this.show(`solo`,r,$(`div.veil`),this.head(`Tour`,r),$(`section.sheet`,$(`h2`,`Round ${n.at+1} of ${n.rounds.length}: ${i.name}`),$(`p`,i.blurb),this.standings(),$(`div.acts`,this.btn(`Ride round`,()=>e.nextRound(),{cls:`primary`,first:!0}),this.btn(`Abandon tour`,()=>{t.tour=null,e.save(),this.tour()},{cls:`quiet`}))));return}let i=3,a=$(`div.rounds`),o=t.rep<60,s=()=>a.replaceChildren(...st.map((e,t)=>{let n=j(e);return $(`div${t<i?``:`.off`}`,iw(n.track,200,120),$(`b`,n.name),$(`span`,Array.isArray(n.weather)?`Changing weather`:cw(n.weather,n.track)))}));s();let c=[2,3,4,5].map(e=>this.btn(`${e} rounds`,()=>{i=e,c.forEach((e,t)=>e.classList.toggle(`sel`,t+2===i)),s()},{cls:e===3?`chip.sel`:`chip`}));this.show(`solo`,r,$(`div.veil`),this.head(`Tour`,r),$(`section.sheet`,$(`h2`,`Race for the district title`),$(`p`,`The same twelve riders at every round. Points go down to last place, and the most points at the end takes the title and a bonus.`),t.toursWon?$(`p.held`,$(`i.no.champ`,t.number),$(`b`,t.toursWon===1?`District champion`:`District champion, ${vw(t.toursWon)}`)):null,$(`div.chips`,...c),a,o?$(`p.lock`,`Reach 60 rep to enter (you have ${t.rep})`):this.btn(`Start tour`,()=>{ht(t,i),e.save(),e.nextRound()},{cls:`primary`,first:!0})))}standings(){let e=this.app.profile,t=e.tour,n=Object.entries(t.points).sort((e,t)=>t[1]-e[1]),r=new Map(this.app.outcome?.rows.map(e=>[e.id,e.name])??[]);return n.length?$(`ol.standings`,...n.map(([t,n])=>$(`li${t===`PLAYER`?`.me`:``}`,$(`span`,t===`PLAYER`?e.name:r.get(t)??t.charAt(0)+t.slice(1).toLowerCase()),$(`b`,n)))):$(`p`,`No points on the board yet.`)}garage(e){let{app:t}=this,n=t.profile,r=()=>this.home();t.paddock&&(t.paddock.garage=!0,t.paddock.panel=.44);let i=$(`div.gbody`),a=[[`bikes`,`Bikes`],[`parts`,`Parts`],[`setup`,`Setup`],[`look`,`Look`],[`sponsors`,`Sponsors`]],o=$(`div.drag`,{"aria-hidden":`true`});o.addEventListener(`pointerdown`,e=>o.setPointerCapture(e.pointerId)),o.addEventListener(`pointermove`,e=>e.buttons&&t.paddock?.spin(-e.movementX));let s=a.map(([t,n])=>({el:this.btn(n,()=>this.garage(t),{cls:t===e?`tab.sel`:`tab`,first:t===e}),go:()=>this.garage(t)})),c=n=>{n?this.toast(n):(t.audio.ui(`buy`),t.save(),this.garage(e))},l=(e,t)=>n.rep<t?`${t} rep`:ow(e);if(e===`bikes`)for(let r of M){let a=n.bikes.includes(r.id),o=n.bike===r.id;i.append($(`article.item${o?`.on`:``}`,$(`div`,$(`h3`,r.name),$(`p`,r.blurb)),this.stats(r),o?$(`span.state`,`Riding this`):a?this.btn(`Ride this`,()=>{n.bike=r.id,t.save(),this.garage(e)},{cls:`act`}):this.btn(l(r.price,r.rep),()=>c(ct(n,`bikes`,r.id,r.price,r.rep)),{cls:`act.buy`,label:`Buy ${r.name} for ${ow(r.price)}, needs ${r.rep} rep`})))}if(e===`parts`){let r=n.fitted[n.bike]??=[];i.append($(`p.note`,`One part per slot, fitted to the ${M.find(e=>e.id===n.bike).name}.`));for(let a of k){let o=n.parts.includes(a.id),s=r.includes(a.id);i.append($(`article.item.slim${s?`.on`:``}`,$(`div`,$(`h3`,a.name),$(`p`,a.effect)),$(`span.slot`,a.slot),o?this.btn(s?`Remove`:`Fit`,()=>{n.fitted[n.bike]=s?r.filter(e=>e!==a.id):[...r.filter(e=>k.find(t=>t.id===e).slot!==a.slot),a.id],t.save(),this.garage(e)},{cls:`act`}):this.btn(l(a.price,a.rep),()=>c(ct(n,`parts`,a.id,a.price,a.rep)),{cls:`act.buy`,label:`Buy ${a.name} for ${ow(a.price)}, needs ${a.rep} rep`})))}}if(e===`setup`)for(let r of C){let a=n.setups.includes(r.id),o=n.setup===r.id;i.append($(`article.item.slim${o?`.on`:``}`,$(`div`,$(`h3`,r.name),$(`p`,r.blurb)),o?$(`span.state`,`In use`):a?this.btn(`Use`,()=>{n.setup=r.id,t.save(),this.garage(e)},{cls:`act`}):this.btn(ow(r.price),()=>c(ct(n,`setups`,r.id,r.price,0)),{cls:`act.buy`})))}if(e===`look`){let r=()=>{t.paddock?.repaint(n),t.save()},a=$(`input`,{type:`text`,maxLength:14,value:n.name,"aria-label":`Rider name`}),o=$(`input`,{type:`text`,inputMode:`numeric`,maxLength:3,value:String(n.number),"aria-label":`Race number`});a.onchange=()=>{n.name=a.value.replace(/[^\p{L}\p{N} .'-]/gu,``).trim()||`Rider`,a.value=n.name,r()},o.onchange=()=>{n.number=Math.max(1,Math.min(999,parseInt(o.value,10)||n.number)),o.value=String(n.number),r()},i.append($(`div.fields`,$(`label`,`Name`,a),$(`label`,`Number`,o)),$(`h3`,`Colours`),$(`div.swatches`,...x.map(t=>this.btn([$(`i`,{style:`background:linear-gradient(115deg,${t.paint} 0 52%,${t.second} 52% 78%,${t.accent} 78%)`}),$(`span`,t.name)],()=>{n.palette=t.id,r(),this.garage(e)},{cls:n.palette===t.id?`sw.sel`:`sw`}))),$(`h3`,`Graphics`),$(`div.chips`,...b.map(t=>this.btn(t.name,()=>{n.decal=t.id,r(),this.garage(e)},{cls:n.decal===t.id?`chip.sel`:`chip`}))))}if(e===`sponsors`){i.append($(`p.note`,`Ride for one sponsor at a time. Meeting their goal pays a bonus and moves you up.`));for(let r of S){let a=n.sponsors[r.id]??0,o=ne(a),s=n.sponsor===r.id,c=_[o+1];i.append($(`article.item.slim${s?`.on`:``}`,$(`div`,$(`h3`,r.name),$(`p`,r.blurb),$(`p.goal`,`${r.goalText} for ${ow(r.payout*(1+o*.35))}. ${_[o].name}${c?`, ${c.at-a} more to ${c.name}`:``}.`)),this.btn(s?`Leave`:`Sign`,()=>{n.sponsor=s?`NONE`:r.id,t.paddock?.repaint(n),t.save(),this.garage(e)},{cls:`act`})))}}this.show(`garage`,r,$(`div.shade`),o,this.head(`Garage`,r),$(`div.tabs`,{role:`tablist`},...s.map(e=>e.el)),i),this.tabs=s,this.tabAt=a.findIndex(([t])=>t===e)}stats(e){let t=this.app.profile,n=te(e.id,t.fitted[e.id]??[],t.setup,.5,!1);return $(`dl.stats`,...[[`Drive`,(n.accel-6)/6],[`Top speed`,(n.vmax-22)/11],[`Grip`,(n.grip-.85)/.3],[`Suspension`,(n.susp-.7)/.8],[`Air`,(n.air-.75)/.5]].flatMap(([e,t])=>[$(`dt`,e),$(`dd`,$(`i`,{style:`width:${Math.round(Math.max(.06,Math.min(1,t))*100)}%`}))]))}settings(e,t=`game`){let{app:n}=this,r=n.profile.settings,i=$(`div.gbody.set`),a=()=>{n.apply(),n.save()},o=(e,t,n,o,s)=>{let c=n.map(([e,i])=>this.btn(i,()=>{r[t]=e,c.forEach((t,r)=>{t.classList.toggle(`sel`,n[r][0]===e),t.setAttribute(`aria-pressed`,String(n[r][0]===e))}),a(),s?.()},{cls:r[t]===e?`chip.sel`:`chip`}));c.forEach((e,i)=>e.setAttribute(`aria-pressed`,String(r[t]===n[i][0]))),i.append($(`div.opt`,{role:`group`,"aria-label":e},$(`div`,$(`b`,e),o?$(`span`,o):null),$(`div.chips`,...c)))},s=(e,t,n,o,s,c)=>{let l=$(`output`,c(r[t])),u=$(`input`,{type:`range`,min:n,max:o,step:s,"aria-label":e});u.value=String(r[t]),u.oninput=()=>{r[t]=Number(u.value),l.textContent=c(r[t]),a()},i.append($(`div.opt`,$(`div`,$(`b`,e)),$(`div.slide`,u,l)))},c=[[!0,`On`],[!1,`Off`]],l=e=>`${Math.round(e*100)}%`;if(t===`game`){o(`Rivals`,`level`,[[0,`Relaxed`],[1,`Standard`],[2,`Pro`]],`Prize money changes with it`),o(`Riding help`,`assist`,[[2,`Strong`],[1,`Standard`],[0,`Off`]],`Steers toward the line and levels the bike in the air`),o(`Throttle`,`autoGas`,[[!1,`Manual`],[!0,`Automatic`]],`Automatic holds the gas until you brake`),o(`Gearbox`,`manual`,[[!1,`Automatic`],[!0,`Manual`]]),o(`Race your best run`,`ghost`,c,`Shows a ghost and a live gap`),o(`Speed in`,`units`,[[`KMH`,`km/h`],[`MPH`,`mph`]]),o(`Riding tips`,`hints`,c),n.session||i.append($(`div.opt`,$(`div`,$(`b`,n.profile.toursWon?`Films`:`Opening film`)),$(`div.chips`,...(n.profile.toursWon?[[`opening`,`Opening`],[`ending`,`Ending`]]:[[`opening`,`Watch it again`]]).map(([e,t])=>this.btn(t,()=>void n.watch(e),{cls:`chip`})))));let r=$(`input`,{type:`file`,accept:`.json,application/json`,hidden:!0,"aria-label":`Save file`}),a=()=>this.settings(e,t);r.onchange=()=>{let e=r.files?.[0];r.value=``,e&&this.loadSave(e,a)},i.append($(`div.opt`,$(`div`,$(`b`,`Save file`),$(`span`,`Progress is kept in this browser only. Keep a copy, or move it to another one`)),$(`div.chips`,this.btn(`Download save`,()=>{n.exportSave(),this.toast(`Save downloaded`)},{cls:`chip`}),this.btn(`Load save`,()=>r.click(),{cls:`chip`}),r))),i.append($(`div.opt`,$(`div`,$(`b`,`Erase progress`),$(`span`,`Bikes, cash, medals and ghosts`)),$(`div.chips`,this.btn(`Erase everything`,()=>this.confirm(`Erase all progress?`,`This deletes your bikes, cash, medals, records and settings from this browser. It cannot be undone.`,`Erase everything`,()=>n.eraseAll(),()=>this.settings(e,t)),{cls:`chip.danger`}))))}if(t===`video`&&(o(`Detail`,`quality`,[[`AUTO`,`Auto`],[`LOW`,`Low`],[`MEDIUM`,`Medium`],[`HIGH`,`High`],[`ULTRA`,`Ultra`]],n.session?`Takes full effect at the next event`:void 0,()=>n.setQuality()),o(`Camera`,`camera`,[[`CHASE`,`Chase`],[`CLOSE`,`Close`],[`HELMET`,`Helmet`]]),s(`Field of view`,`fov`,50,85,1,e=>`${e}°`),s(`Camera shake`,`shake`,0,1,.05,l),o(`Motion effects`,`motion`,c,`Speed blur, slow motion and camera moves`),o(`Lightning flashes`,`flashes`,c),s(`Text size`,`textScale`,.85,1.4,.05,l)),t===`sound`&&(s(`Everything`,`master`,0,1,.05,l),s(`Music`,`music`,0,1,.05,l),s(`Bikes and effects`,`sfx`,0,1,.05,l),o(`Vibration`,`rumble`,c)),t===`keys`){for(let[t,o]of be){let s=this.btn(r.binds[t].map(le).join(` or `),()=>{s.textContent=`Press a key`,s.classList.add(`wait`),n.input.capture=n=>{if(n!==`Escape`||t===`pause`){for(let[e]of be)e!==t&&(r.binds[e]=r.binds[e].filter(e=>e!==n));r.binds[t]=[n];let e=be.find(([e])=>!r.binds[e].length);e&&(r.binds[e[0]]=Te[e[0]].filter(t=>!be.some(([n])=>n!==e[0]&&r.binds[n].includes(t))),r.binds[e[0]].length||this.toast(`${e[1]} has no key now`)),a()}let i=this.root.querySelector(`.set`)?.scrollTop??0;this.settings(e,`keys`);let o=this.root.querySelector(`.set`);o&&(o.scrollTop=i)}},{cls:`key`});i.append($(`div.opt.k`,$(`div`,$(`b`,o)),s))}i.append(this.btn(`Restore default keys`,()=>{r.binds=structuredClone(Te),a(),this.settings(e,`keys`)},{cls:`chip`}),$(`p.note`,`Gamepad: right trigger throttle, left trigger brake, left stick steers and leans, A preloads, X uses Flow, B technique, Y kicks, and in the air the right stick does tricks and Y spins.`))}let u=[[`game`,`Riding`],[`video`,`Picture`],[`sound`,`Sound`],[`keys`,`Controls`]],d=u.map(([n,r])=>({el:this.btn(r,()=>this.settings(e,n),{cls:n===t?`tab.sel`:`tab`,first:n===t}),go:()=>this.settings(e,n)}));n.paddock&&(n.paddock.garage=!1,n.paddock.panel=.44),this.show(`garage settings`,e,$(`div.shade`),this.head(`Settings`,e),$(`div.tabs`,{role:`tablist`},...d.map(e=>e.el)),i),this.tabs=d,this.tabAt=u.findIndex(([e])=>e===t)}async loadSave(e,t){let{app:n}=this,r=e.size>3e7?`That is not a Riding Dirty save file`:await e.text().then(N,()=>`That file could not be read`);if(typeof r==`string`)return this.toast(r);this.toastEl.classList.remove(`in`);let i=e=>{let t=ut(e),n=t.gold+t.silver+t.bronze;return`${e.name}, number ${e.number}: ${ow(e.cash)}, ${e.rep} rep, ${n} medal${n===1?``:`s`}`},a=r.saved?` from ${r.saved.toLocaleDateString(`en`,{day:`numeric`,month:`long`,year:`numeric`})}`:``;this.confirm(`Load this save?`,``,`Replace my progress`,()=>this.toast(n.importSave(r)?`Save loaded`:`This browser would not store that save. Nothing has changed`),t,`Keep what I have`),this.root.querySelector(`.ask p`)?.replaceChildren($(`span.who`,$(`b`,`In the file${a}`),i(r.profile)),$(`span.who`,$(`b`,`Here now`),i(n.profile)),`Loading replaces everything here, including settings. Download your own save first if you want to keep it.`)}confirm(e,t,n,r,i,a=`Keep it`){this.show(`solo`,i,$(`div.veil`),$(`section.sheet.ask`,{role:`alertdialog`,"aria-label":e},$(`h2`,e),$(`p`,t),$(`div.acts`,this.btn(a,i,{cls:`primary`,first:!0,back:!0}),this.btn(n,r,{cls:`quiet.danger`}))))}pause(){let{app:e}=this,t=e.session.race.opt.event;this.show(`paused`,()=>e.resume(),$(`div.shade`),$(`div.homecol`,$(`h1`,`Paused`),$(`p`,t.name),$(`nav.menu`,this.btn(`Resume`,()=>e.resume(),{first:!0}),this.btn(`Start over`,()=>e.restart()),this.btn(`Photo mode`,()=>e.photo()),this.btn(`Settings`,()=>this.settings(()=>this.pause())),this.btn(e.inTour?`Leave round`:`Quit to paddock`,()=>void e.toMenu(),{back:!0})),e.input.device===`touch`?null:$(`dl.keys`,...[[`gas`,`Throttle`],[`brake`,`Brake`],[`preload`,`Preload`],[`flow`,`Flow`],[`tech`,`Technique`],[`kick`,`Kick`],[`reset`,`Reset to track`],[`camera`,`Camera`]].flatMap(([t,n])=>[$(`dt`,$(`kbd`,(t=>e.input.label(t))(t))),$(`dd`,n)]))))}results(){let{app:e}=this,t=e.outcome,n=e.session.race.opt.event,r=e.inTour,a=e.tourResult,o=n.lesson,s=n.medalBy===`place`?i(t.place):n.medalBy===`score`?(t.result??0).toLocaleString(`en`):t.result===null?`No time`:it(t.result),c=t.failed?o?`Not this time. Have another go.`:`Did not finish`:n.format===`TAKEDOWN`?`of ${t.of}, ${lw(t.result??0)}`:n.medalBy===`place`?`of ${t.of}${t.result===null?``:` in ${it(t.result)}`}`:n.medalBy===`lap`?`Best lap`:n.medalBy===`score`?`Points`:`Time`,[l,u,d]=n.medals,f=[d,u,l],p=f[t.medal],m=[[`Top speed`,e.profile.settings.units===`KMH`?`${Math.round(t.topSpeed*3.6)} km/h`:`${Math.round(t.topSpeed*2.237)} mph`],[`Perfect landings`,String(t.perfects)],[`Crashes`,String(t.crashes)]];t.floored&&m.push([`Kicked off by others`,t.floored===1?`Once`:`${t.floored} times`]),t.bestLap&&n.laps>1&&m.unshift([`Best lap`,it(t.bestLap)]);let h=o?A[A.findIndex(e=>e.id===n.id)+1]:void 0,g=[];if(r)g.push(this.btn(a?.done?`Finish tour`:`Next round`,()=>e.nextRound(),{cls:`primary`,first:!0}));else{let r=dt(e.profile);o&&h&&!t.failed?g.push(this.btn(`Next lesson`,()=>void e.start(h),{cls:`primary`,first:!0}),this.btn(`Ride again`,()=>e.restart(),{cls:`second`})):n.custom?g.push(this.btn(`Ride again`,()=>e.restart(),{cls:`primary`,first:!0}),this.btn(`Change race`,()=>void e.toMenu(!1,0,()=>this.custom()),{cls:`second`})):t.medal===3&&!o&&r.id!==n.id?g.push(this.btn([`Next: `,r.name],()=>void e.start(r),{cls:`primary`,first:!0}),this.btn(`Ride again`,()=>e.restart(),{cls:`second`})):g.push(this.btn(`Ride again`,()=>e.restart(),{cls:`primary`,first:!0}))}g.push(this.btn(`Watch replay`,()=>e.replay(),{cls:`second`})),a?.done||g.push(this.btn(`Paddock`,()=>{e.save(),e.toMenu()},{cls:`second`,back:!0}));let _=t.rows[0]?.time??null,v=r?$(`div.board2`,$(`h2`,a?.done?a.won?e.profile.toursWon>1?`District champion, ${vw(e.profile.toursWon)}`:`You are the district champion`:`Final standings`:`Tour standings`),this.standings()):t.of>1&&!o?$(`div.board2`,$(`h2`,n.format===`TAKEDOWN`?`Riders kicked off`:`Finishing order`),$(`ol.standings`,...t.rows.map(e=>$(`li${e.player?`.me`:``}${e.out?`.dim`:``}`,$(`span`,e.name),$(`b`,n.format===`TAKEDOWN`?e.downs:e.out?`Out`:e.time===null?``:e.place===1||_===null?it(e.time,1):`+${(e.time-_).toFixed(1)}`))))):null;this.show(`results`,null,$(`div.veil`),$(`section.score`,$(`div.big`,$(`div.bigno`,$(`b`,s),$(`span`,c)),this.medal(t.medal,!0)),$(`p.evname`,n.name,t.newBest&&t.prevBest!==null?$(`em`,`New best`):null),!t.failed&&t.medal<3?$(`p.next`,`${_w[f.lastIndexOf(p)+1]} needs ${(e=>n.medalBy===`place`?e===1?`a win`:`top ${e}`:n.medalBy===`score`?e.toLocaleString(`en`):it(e,1))(p)}`):null,...t.notes.map(e=>$(`p.newnote`,e)),a?.won?$(`p.newnote`,`Title bonus ${ow(a.prize)}`):null,a?.won&&e.profile.toursWon===1?$(`p.newnote`,`The champion's black and gold plate is yours`):null,t.lines.length?$(`table.pay`,$(`tbody`,...t.lines.map(e=>$(`tr`,$(`td`,e.label),$(`td`,e.cash?ow(e.cash):``),$(`td`,e.rep?`${e.rep} rep`:``))),$(`tr.sum`,$(`td`,`Total`),$(`td`,ow(t.cash)),$(`td`,t.rep?`${t.rep} rep`:``)))):null,$(`dl.facts`,...m.flatMap(([e,t])=>[$(`dt`,e),$(`dd`,t)])),$(`div.acts`,...g)),v),this.onBack=()=>a?.done?e.nextRound():void e.toMenu(!1,0,n.custom&&!r?()=>this.custom():void 0)}replay(){let{app:e}=this,t=e.session,n=$(`input.scrub`,{type:`range`,min:0,max:Math.round(t.rec.duration*10),step:1,"aria-label":`Replay position`}),r=$(`output`),i=$(`b`);n.oninput=()=>t.seek(Number(n.value)/10);let a=this.btn(`Pause`,()=>{t.playing=!t.playing,a.textContent=t.playing?`Pause`:`Play`},{cls:`chip`,first:!0}),o=[.25,.5,1,2],s=this.btn(`1×`,()=>{t.rate=o[(o.indexOf(t.rate)+1)%o.length],s.textContent=`${t.rate}×`},{cls:`chip`});s.textContent=`${t.rate}×`;let c={TV:`Trackside`,CHASE:`Chase`,CLOSE:`Close`,HELMET:`Helmet`},l=this.btn(c[t.rig.mode],()=>l.textContent=c[t.nextCamera()],{cls:`chip`});this.show(`replaybar`,()=>e.endReplay(),$(`div.dock`,$(`div.dockrow`,a,s,l,t.race.entrants.length>1?$(`span.riders`,this.btn(`‹`,()=>t.setFocus(-1),{cls:`chip`,label:`Previous rider`}),i,this.btn(`›`,()=>t.setFocus(1),{cls:`chip`,label:`Next rider`})):null,this.btn(`Photo`,()=>e.photo(),{cls:`chip`}),this.btn(`Done`,()=>e.endReplay(),{cls:`chip`,back:!0})),$(`div.dockrow`,n,r))),this.replayUi={bar:n,time:r,who:i,play:a}}replayTick(){let e=this.replayUi,t=this.app.session;if(!e||!t)return;(document.activeElement!==e.bar||t.playing)&&(e.bar.value=String(Math.round(t.t*10)));let n=it(Math.max(0,t.t-t.race.dropAt),1);e.time.textContent!==n&&(e.time.textContent=n);let r=t.race.entrants[t.focus].name;e.who.textContent!==r&&(e.who.textContent=r)}photo(){let{app:e}=this,t=e.session.photo,n=$(`div.drag.full`,{"aria-hidden":`true`}),r=new Map,i=0;n.addEventListener(`pointerdown`,e=>{n.setPointerCapture(e.pointerId),r.set(e.pointerId,[e.clientX,e.clientY]),i=0}),n.addEventListener(`pointermove`,e=>{let n=r.get(e.pointerId);if(!n)return;let a=e.clientX-n[0],o=e.clientY-n[1];if(r.set(e.pointerId,[e.clientX,e.clientY]),r.size===2){let[e,n]=[...r.values()],a=Math.hypot(e[0]-n[0],e[1]-n[1]);i&&(t.dist=Math.max(1.4,Math.min(16,t.dist*i/a))),i=a}else e.shiftKey||e.buttons===2?(t.x=Math.max(-4,Math.min(4,t.x-Math.cos(t.yaw)*a*.004*t.dist*.4)),t.z=Math.max(-4,Math.min(4,t.z+Math.sin(t.yaw)*a*.004*t.dist*.4)),t.y=Math.max(-1,Math.min(3,t.y+o*.002*t.dist))):(t.yaw-=a*.006,t.pitch=Math.max(-.45,Math.min(1.35,t.pitch+o*.005)))});let a=e=>void r.delete(e.pointerId);n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a),n.addEventListener(`contextmenu`,e=>e.preventDefault()),n.addEventListener(`wheel`,e=>t.dist=Math.max(1.4,Math.min(16,t.dist*Math.exp(e.deltaY*.001))),{passive:!0});let o=(e,t,n,r,i,a)=>{let o=$(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e});return o.value=String(i),o.oninput=()=>a(Number(o.value)),$(`label`,e,o)};this.show(`replaybar`,()=>e.endPhoto(),n,$(`div.dock`,$(`div.dockrow`,o(`Turn`,-3.2,3.2,.05,Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw)),e=>t.yaw=e),o(`Height`,-.4,1.3,.02,t.pitch,e=>t.pitch=e),o(`Distance`,1.4,16,.1,t.dist,e=>t.dist=e),o(`Zoom`,15,75,1,90-t.fov,e=>t.fov=90-e),this.btn(`Save picture`,()=>{e.snapshot(),this.toast(`Picture saved to your downloads`)},{cls:`chip.sel`,first:!0}),this.btn(`Done`,()=>e.endPhoto(),{cls:`chip`,back:!0}))))}},xw=class{stage;world;cache;items=[];yaw=2.5;yawV=0;d=6;garage=!1;panel=.42;pan=.42;t=0;at=new W;constructor(e,t,n,r){this.stage=e,this.world=t,this.cache=r;let i=t.course,a=e.view.dirt.getHex(),o=(i.hw*2-.4)/12,s=(n,s,c)=>{let l=r.get(n);l||r.set(n,l=s());let u=new ce({...se},i,t.terrain,null);u.place(i.startS-1.35,-i.hw+.2+o*(c+.5)),l.mood=`idle`,l.dirt=.05,l.setDirtColour(a),l.root.visible=!0,e.scene.add(l.root),this.items.push({v:l,p:he(u,new Float32Array(31))})};s(`PLAYER`,()=>new l5(e.assets,we(n),{texSize:1024}),7),[2,4,9,11].forEach((t,n)=>{let r=E[(n*3+1)%E.length];s(r.id,()=>new l5(e.assets,r.livery,{texSize:512}),t)}),e.view.props.setGate(0),this.yaw=this.items[0].p[F.YAW]+2.55}get pictures(){return this.items.flatMap(({v:e})=>e.pictures)}repaint(e){this.cache.get(`PLAYER`)?.setLivery(we(e))}spin(e){this.yawV=e*.006,this.yaw+=this.yawV}frame(e,t){this.t+=e;let{stage:n}=this,r=n.camera,i=this.items[0].p;this.items.forEach(({v:t,p:n},r)=>{t.root.visible=r===0||!this.garage,t.root.visible&&t.update(n,e,r?12:0,(e,t)=>this.world.terrain.height(e,t))}),this.yaw+=this.garage&&t?e*.16:0;let a=i[F.YAW]+2.55+(t?Math.sin(this.t*.11)*.22:0);this.garage||(this.yaw+=Math.atan2(Math.sin(a-this.yaw),Math.cos(a-this.yaw))*(1-Math.exp(-2.5*e)));let o=innerHeight>innerWidth;this.d=Sl(this.d,(this.garage?3.5:4.4)*(o?1.35:1),4,e),this.pan=Sl(this.pan,o?0:this.panel,5,e),this.at.set(i[F.X],i[F.Y]+.18,i[F.Z]);let s=this.garage?.75:.42;r.position.set(this.at.x+Math.sin(this.yaw)*this.d,this.at.y+s,this.at.z+Math.cos(this.yaw)*this.d),r.position.y=Math.max(r.position.y,this.world.terrain.height(r.position.x,r.position.z)+.35),r.up.set(0,1,0),r.lookAt(this.at),r.fov=40;let c=innerWidth,l=innerHeight;r.setViewOffset(c,l,-c*this.pan*.5,o?l*.24:0,c,l),n.speedBlur=0,n.render(e,this.at)}dispose(){for(let{v:e}of this.items)this.stage.scene.remove(e.root),e.mood=`ride`;this.stage.camera.clearViewOffset()}},Sw=[`CHASE`,`CLOSE`,`HELMET`,`TV`],Cw=new W,ww=new W,Tw=class{cam;mode=`CHASE`;shakeScale=1;fovBase=62;yaw=0;look=new W;y=0;dist=5;fov=62;trauma=0;kick=0;roll=0;t=0;fresh=!0;tvPos=new W;tvS=-1;lookBack=!1;constructor(e){this.cam=e}reset(){this.fresh=!0,this.trauma=0,this.tvS=-1}shake(e){this.trauma=Math.min(1,this.trauma+e)}punch(e){this.kick=Math.min(1,this.kick+e)}follow(e,t,n,r,i,a=null){this.t+=t,this.trauma=Math.max(0,this.trauma-t*1.7),this.kick=Sl(this.kick,0,3,t);let o=a?oo(0,.4,e[F.CRASH]):0,u=this.cam,d=Math.max(0,e[F.VT]),f=l(e[F.X],a?.x??0,o),p=l(e[F.Y],(a?.y??0)+.2,o),m=l(e[F.Z],a?.z??0,o),h=a?o*Math.min(7,Math.hypot(a.x-e[F.X],a.z-e[F.Z])):0,g=this.lookBack?Math.PI:0,_=this.mode===`HELMET`&&i?.44:.12;if(u.near!==_&&(u.near=_,u.updateProjectionMatrix()),this.mode===`TV`)return this.tv(f,p,m,t,n,r);if(this.mode===`HELMET`&&i){u.rotation.order=`YXZ`,u.position.copy(i),u.position.x+=-Math.sin(e[F.YAW])*.27,u.position.z+=-Math.cos(e[F.YAW])*.27,u.position.y+=.13,this.yaw=this.fresh?e[F.YAW]:this.yaw+s(e[F.YAW]-this.yaw)*(1-Math.exp(-16*t)),u.rotation.set(c(e[F.PITCH]*.55,-.6,.6)-.2,this.yaw+g-e[F.STEER]*.06,-e[F.ROLL]*.42),this.setFov(this.fovBase+16+d*.35,t),this.applyShake(.5),this.fresh=!1;return}let v=this.mode===`CLOSE`,y=e[F.AIR]>.1,b=Math.atan2(e[F.VL],Math.max(d,4)),x=e[F.YAW]-b*.6;this.fresh&&(this.yaw=x),this.yaw=s(this.yaw+s(x-this.yaw)*(1-Math.exp(-(y?1.6:4.6)*(1-o)*t)));let S=this.yaw+g;this.dist=Sl(this.dist,(v?3.15:4.55)+d*.035+(e[F.BOOST]===1?.7:0)+h*.7,4,t);let C=(v?1.25:1.78)+d*.012;this.fresh&&(this.y=p),this.y=Sl(this.y,p,y?7:11,t);let w=this.y,T=Math.sin(S),E=Math.cos(S);Cw.set(f+T*this.dist,w+C,m+E*this.dist);let D=n.height(Cw.x,Cw.z)+.75;D=Math.max(D,n.height((Cw.x+f)/2,(Cw.z+m)/2)+.95),Cw.y=Math.max(Cw.y,D),this.fresh?u.position.copy(Cw):(u.position.x=Cw.x,u.position.z=Cw.z,u.position.y=Sl(u.position.y,Cw.y,13,t),u.position.y=Math.max(u.position.y,D-.2));let O=l(3.6+d*.16,1.2,o);ww.set(f-T*O,w+.62,m-E*O),ww.y+=c(n.height(ww.x,ww.z)+.9-ww.y,-2.4,2.4)*.35,this.fresh&&this.look.copy(ww),this.look.x=ww.x,this.look.z=ww.z,this.look.y=Sl(this.look.y,ww.y,9,t),u.up.set(0,1,0),u.lookAt(this.look),this.roll=Sl(this.roll,-e[F.ROLL]*.1,5,t),u.rotateZ(this.roll),this.setFov(this.fovBase+l(0,15,z((d-8)/24))+(e[F.BOOST]===1?7:0)+this.kick*6,t),this.applyShake(1),this.fresh=!1}tv(e,t,n,r,i,a){let o=a.project(e,n,-1,{s:0,d:0,i:0});Cw.set(e,t+.4,n);let s=this.tvPos.distanceTo(Cw)>58;if(this.tvS<0||this.fresh||s&&o.s>this.tvS){let e=a.wrap(o.s+26),t=a.sample(a.k,e),n=Math.abs(t)>.008?-Math.sign(t):Math.floor(e/50)%2?1:-1,r=a.pointAt(e,n*(a.hw+3.6),{x:0,z:0});this.tvS=e,this.tvPos.set(r.x,i.height(r.x,r.z)+1.5+Math.floor(e/80)%3*.9,r.z),this.look.copy(Cw)}this.cam.position.copy(this.tvPos),this.look.x=Sl(this.look.x,Cw.x,14,r),this.look.y=Sl(this.look.y,Cw.y,10,r),this.look.z=Sl(this.look.z,Cw.z,14,r),this.cam.up.set(0,1,0),this.cam.lookAt(this.look),this.fov=Sl(this.fov,c(2*Math.atan(3.6/Math.max(6,this.tvPos.distanceTo(Cw)))*57.3,13,58),3,r),this.cam.fov=this.fov,this.cam.updateProjectionMatrix(),this.fresh=!1}setFov(e,t){this.fov=this.fresh?e:Sl(this.fov,e,5,t),this.cam.fov=this.fov,this.cam.updateProjectionMatrix()}applyShake(e){let t=this.trauma*this.trauma*this.shakeScale*e;if(t<.001)return;let n=(e,t)=>Math.sin(this.t*e+t)*Math.sin(this.t*e*.73+t*2.1);this.cam.position.y+=n(43,1)*t*.24,this.cam.rotateX(n(37,2)*t*.03),this.cam.rotateY(n(41,5)*t*.024),this.cam.rotateZ(n(31,9)*t*.03)}},Ew=class{mesh;beams;at;face;mat;constructor(e){let t=new dl,n=new Float32Array(e*2).map((e,t)=>t%2);this.at=new Cc(new Float32Array(e*6),3).setUsage(yi),this.face=new Cc(new Float32Array(e*6),3).setUsage(yi),t.setAttribute(`position`,this.at),t.setAttribute(`aFace`,this.face),t.setAttribute(`aTail`,new Cc(n,1)),this.mat=new lf({uniforms:{uFog:{value:.002},uH:{value:720}},transparent:!0,depthWrite:!1,blending:2,premultipliedAlpha:!0,vertexShader:`attribute vec3 aFace; attribute float aTail; uniform float uFog, uH; varying vec3 vC;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.);
        float d = length(mv.xyz), look = max(0., dot(aFace, normalize(cameraPosition - position)));
        // the lens is a narrow beam, the tail light glows all round the back
        float k = aTail > .5 ? sqrt(look) : look * look * look;
        vC = (aTail > .5 ? vec3(3.2, .16, .08) : vec3(5.5, 5.1, 4.3)) * k * exp(-pow(d * uFog, 2.));
        mv.xyz *= 1. - min(.35, d * .2) / d; // clear of the bodywork it is set in
        gl_Position = projectionMatrix * mv;
        gl_PointSize = k <= 0. ? 0. : clamp((aTail > .5 ? .26 : .95) * uH * projectionMatrix[1][1] * .5 / d, 3., uH * .3);
      }`,fragmentShader:`varying vec3 vC;
      void main() {
        float r = length(gl_PointCoord - .5) * 2., glow = pow(max(0., 1. - r), 3.) * .35 + smoothstep(.34, .16, r);
        gl_FragColor = vec4(vC * glow, 0.);
      }`}),this.mesh=new vd(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11,this.beams=Array.from({length:e},()=>({x:0,y:0,z:0,fx:0,fz:-1}))}update(e,t,n,r){this.mat.uniforms.uFog.value=n,this.mat.uniforms.uH.value=r,e.forEach((e,n)=>{let r=Math.cos(e[F.PITCH]),i=-Math.sin(e[F.YAW])*r,a=-Math.cos(e[F.YAW])*r,o=Math.sin(e[F.PITCH]),s=+!!t(n),c=Math.sin(e[F.ROLL])*.4,l=-a*c,u=i*c;this.at.setXYZ(n*2,e[F.X]+i*.66+l,e[F.Y]+.42+o*.66,e[F.Z]+a*.66+u),this.at.setXYZ(n*2+1,e[F.X]-i*.98+l,e[F.Y]+.38-o*.98,e[F.Z]-a*.98+u),this.face.setXYZ(n*2,i*s,o*s,a*s),this.face.setXYZ(n*2+1,-i*s,-o*s,-a*s),Object.assign(this.beams[n],{x:e[F.X],y:e[F.Y],z:e[F.Z],fx:s*i,fz:s*a})}),this.at.needsUpdate=this.face.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},eT=new W,tT=new W,nT=new W,rT=[`LESSON`,`FREESTYLE`,`SALVAGE`,`ELIMINATION`,`TAKEDOWN`],iT=class{stage;world;profile;input;audio;hud;race;rig;rec;shown=[];mode=`LIVE`;paused=!1;t=0;rate=1;playing=!0;focus=0;photo={yaw:.6,pitch:.12,dist:5,fov:45,x:0,y:0,z:0};ghostDelta=null;splits=[0];bestLap=null;ghost;onOver=()=>void 0;views=[];ghostView=null;ghostPose=new Float32Array(31);looks;acc=0;recAcc=0;slow=0;crowd=0;crowdT=0;envT=0;wetFrom=-1;bolt=6;finishYaw=0;party=0;partyAt=[0,0,0];prevAir=[];prevX=[];lapSplits=[];props=new cs;heads=null;crates=[];focusV=new W;mats=[];dirt;constructor(e,t,n,r,i,a,o,s){this.stage=e,this.world=t,this.profile=n,this.input=r,this.audio=i,this.hud=a,this.race=new CC(o,t.course,t.terrain,t.scenery.colliders),this.rig=new Tw(e.camera),this.dirt=new m5(e,t),this.applySettings(),this.looks=this.race.weathers.map(e=>o3(t.id,e)),this.rec=new fe(this.race.entrants.length);let c=e.view.dirt.getHex();for(let t of this.race.entrants){let r=t.rider?t.id:`PLAYER`,i=s.get(r);i||s.set(r,i=new l5(e.assets,t.rider?t.rider.livery:we(n),{texSize:t.rider?512:1024})),i.mood=`ride`,i.dirt=xb,i.lodDist=20*e.quality.lod,i.shadowDist=e.quality.shadowRider,i.setDirtColour(c),i.root.visible=!0,this.views.push(i),e.scene.add(i.root),this.shown.push(new Float32Array(31)),this.prevAir.push(0),this.prevX.push(t.bike.x)}this.ghost=n.settings.ghost&&!rT.includes(o.event.format)?xe.parse(ve(o.event.id)):null,this.ghost&&(this.ghostView=new l5(e.assets,we(n),{ghost:!0,texSize:256}),e.scene.add(this.ghostView.root)),this.looks[0].stars>.5&&t.id!==`MESA`&&(this.heads=new Ew(this.views.length),e.scene.add(this.heads.mesh)),this.buildCrates(),e.scene.add(this.props),e.view.props.setGate(this.race.gate),e.view.props.setWay(!!o.event.reverse),this.rec.push(this.race.poses),a.start(this),i.riding(!0),i.intensity(2)}get pictures(){return[...this.views,...this.ghostView?[this.ghostView]:[]].flatMap(e=>e.pictures)}applySettings(){let e=this.profile.settings;this.rig.mode=e.camera,this.rig.fovBase=e.fov,this.rig.shakeScale=e.motion?e.shake:0}buildCrates(){if(!this.race.crates.length)return;let e=o7({}),t=this.stage.assets.props,n=new Cl({color:0xffc61a,transparent:!0,opacity:.22,depthWrite:!1,side:2,blending:2});n.customProgramCacheKey=()=>`beam`,n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vH;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vH = position.y / 26. + .5;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vH;`).replace(`#include <opaque_fragment>`,`diffuseColor.a *= pow(clamp(1. - vH, 0., 1.), 1.6);
#include <opaque_fragment>`)},this.mats.push(e,n);let r=new Td(.7,.9,26,20,1,!0);for(let i of this.race.crates){let a=new cs,o=new cu((t.toolchest??t.barrel).solid,e),s=new cu(r,n);o.castShadow=!0,s.position.y=13,a.add(o,s),a.position.set(i.x,i.y,i.z),this.props.add(a),this.crates.push(a)}}get live(){return this.mode===`LIVE`}get recT(){return(this.rec.frames-1)/this.rec.hz}frame(e){let t=Math.min(e,.1);this.mode===`PHOTO`?this.photoFrame(e):this.mode===`REPLAY`?this.replayFrame(t):this.paused?this.draw(0,0):this.liveFrame(t)}liveFrame(e){let t=this.race,n=t.player;this.slow=Math.max(0,this.slow-e);let r=this.slow>0?l(1,.34,oo(0,.7,this.slow)):1;this.acc=Math.min(this.acc+e*r,.11);let i=this.input.controls(e,n.bike.grounded);for(;this.acc>=hC;)t.step(i),i.flow=i.tech=i.kick=!1,i.shift=0,this.acc-=hC,this.recAcc+=hC,this.recAcc>=1/this.rec.hz&&(this.recAcc-=1/this.rec.hz,this.rec.push(t.poses)),this.track();let a=this.acc/hC;for(let e=0;e<this.shown.length;e++)me(t.prev[e],t.poses[e],a,this.shown[e]);t.gate=t.state===`GATE`?0:Math.min(1,t.gate+e*5),this.stage.view.props.setGate(t.gate),this.events(),this.getDirty(e*r),this.camera(e*r),this.draw(e,e*r),this.sound(e),this.hud.update(this,e)}track(){let e=this.race.player,t=this.race.opt.event.medalBy===`lap`,n=t?this.lapSplits:this.splits;if(this.race.state!==`RUN`||e.finish!==null)return;let r=t?e.prog-(e.lap-1)*this.race.lapLength:e.prog,i=t?this.race.time-e.lapStart:this.race.time;for(t&&r<20&&n.length>3&&(n.length=0),n.length||n.push(0);r>=n.length*20;)n.push(i);this.ghostDelta=this.ghost?this.ghost.delta(r,i):null}events(){let e=this.race,t=this.audio,n=this.rig,r=this.hud,i=e.player,a=this.profile.settings;for(let{e:o,who:s}of e.bikeEvents){let c=e.entrants.indexOf(s),l=s===i;if(o.type===`land`&&o.air>.25&&this.burst(c,z(o.impact/13)),o.type===`splash`&&this.splash(c,z(o.speed/14)),o.type===`crash`&&this.burst(c,1),!l)o.type===`crash`&&t.excite(.25);else switch(o.type){case`land`:if(o.air<.16)break;t.land(o.impact,o.grade),n.shake(o.grade===`rough`?.5:.1+z(o.impact/16)*.3),this.input.rumble(z(o.impact/12),.4,110+o.impact*8),o.air>1.1&&o.grade!==`rough`&&t.excite(.45);break;case`crash`:t.crash(),n.shake(.95),this.input.rumble(1,1,380),t.excite(.5);break;case`respawn`:n.reset();break;case`bump`:t.thud(z(o.speed/9)),n.shake(.25),this.input.rumble(.6,.3,90);break;case`boost`:t.boost(o.mode),a.motion&&n.punch(o.mode===`SURGE`?.9:.4),r.flow(o.mode);break;case`denied`:t.denied(),r.flowDenied();break;case`preload`:t.preload(o.power);break;case`tech`:t.preload(.5),r.tech(o.kind);break;case`shift`:t.shift();break;case`splash`:t.splash(z(o.speed/12));break;case`kick`:t.swing()}}e.bikeEvents.length=0;for(let o of e.events){switch(o.type){case`gate`:t.gateDrop(),this.input.rumble(.8,.5,200);break;case`launch`:o.quality>.9&&a.motion&&n.punch(1);break;case`style`:o.scored.points&&t.score(o.scored.chain,o.scored.points>1400);break;case`lap`:t.lap(),t.excite(.5),o.best&&this.keepLap(o.time);break;case`pass`:t.pass(o.up);break;case`pickup`:t.score(o.n,!0),this.crates.forEach((t,n)=>t.visible=!e.crates[n].got);break;case`contact`:t.thud(z(o.speed/8)),n.shake(.22),this.input.rumble(.5,.5,80);break;case`kick`:{let r=this.shown[e.entrants.indexOf(o.to)],a=this.shown[e.entrants.indexOf(o.by)],s=o.by===i||o.to===i,c=s?1:1-z(Math.hypot(r[F.X]-this.shown[0][F.X],r[F.Z]-this.shown[0][F.Z])/28);if(c<=0||(t.kick(c*(s?1:.5),o.down),this.dirt.boot(a,r,o.down),!s))break;o.down&&t.excite(.4),n.shake(o.to===i?.55:.22),this.input.rumble(o.to===i?.9:.5,.4,o.to===i?180:90);break}case`finish`:{let n=e.opt.event.medalBy===`place`?o.place===1:e.medal()>0;i.best!==null&&i.laps[i.laps.length-1]===i.best&&this.keepLap(i.best),t.finish(n),this.finishYaw=0,a.motion&&(this.slow=1.2),a.motion&&(e.opt.event.medalBy===`place`?n:e.medal()===3)&&e.opt.event.format!==`LESSON`&&(this.party=.55,this.partyAt.splice(0,3,i.bike.x,i.bike.z,i.bike.yaw)),this.views[0].mood=e.opt.event.medalBy===`place`&&o.place>3?`ride`:`cheer`;break}case`over`:this.onOver()}r.event(o,this)}e.events.length=0;let o=e.gaps(),s=e.totalLaps>1&&i.lap===e.totalLaps,c=i.bike.boost>0||e.opt.event.format===`TAKEDOWN`||s||e.style.chain>2||e.time>12&&(o.ahead&&o.ahead.gap<.7||o.behind&&o.behind.gap<.6);t.intensity(i.finish===null&&c?3:2)}keepLap(e){this.race.player,this.race.opt.event.medalBy===`lap`&&(this.bestLap={from:this.recT-e,time:e,splits:this.lapSplits.slice()})}ghostData(){let e=this.race;if(rT.includes(e.opt.event.format))return null;if(e.opt.event.medalBy===`lap`)return this.bestLap?et(this.rec,0,this.bestLap.from,this.bestLap.time,this.bestLap.splits):null;let t=e.player.finish;return t===null?null:et(this.rec,0,e.dropAt,t+.4,this.splits)}camera(e){let t=this.race,n=this.shown[0],{terrain:r,course:i}=this.world,a=this.stage.camera,o=this.profile.settings,s=this.rig.mode===`HELMET`?this.views[0].boneWorld(`head`,nT):null;if(this.views.forEach((e,t)=>e.hideHead=t===0&&!!s),this.rig.lookBack=this.input.looking&&t.player.finish===null,t.player.finish!==null||t.player.out){this.finishYaw+=e*.42;let t=n[F.YAW]+.5+this.finishYaw,i=4.6+Math.min(2,this.finishYaw);eT.set(n[F.X]+Math.sin(t)*i,n[F.Y]+.9,n[F.Z]+Math.cos(t)*i),eT.y=Math.max(eT.y,r.height(eT.x,eT.z)+.6);let o=1-Math.exp(-3.4*e);a.position.lerp(eT,o),a.position.y=Math.max(a.position.y,r.height(a.position.x,a.position.z)+.4),a.up.set(0,1,0),a.lookAt(n[F.X],n[F.Y]+.35,n[F.Z]),a.fov=Sl(a.fov,52,2,e),a.updateProjectionMatrix();return}this.rig.follow(n,e,r,i,s,this.views[0].fallen?.middle??null);let c=t.dropAt-1.3;if(o.motion&&t.state===`GATE`&&t.clock<c&&this.rig.mode!==`HELMET`){let e=oo(0,1,t.clock/c),i=1-e,o=n[F.YAW]+i*2.5,s=l(3.4,4.55,e),u=Math.exp(-(((i*2.5-Math.PI/2)/.62)**2))*1.55;eT.set(n[F.X]+Math.sin(o)*s,n[F.Y]+l(.25,1.72,e)+u,n[F.Z]+Math.cos(o)*s),eT.y=Math.max(eT.y,r.height(eT.x,eT.z)+.35),a.getWorldDirection(tT).multiplyScalar(6).add(a.position),a.position.lerpVectors(a.position,eT,z(i*6)),tT.lerp(nT.set(n[F.X],n[F.Y]+.5,n[F.Z]),z(i*2.5)),a.lookAt(tT),a.fov=l(a.fov,48,i),a.updateProjectionMatrix()}}nextCamera(){let e=this.live?Sw.filter(e=>e!==`TV`):[`TV`,`CHASE`,`CLOSE`,`HELMET`];return this.rig.mode=e[(e.indexOf(this.rig.mode)+1)%e.length],this.rig.reset(),this.live&&(this.profile.settings.camera=this.rig.mode),this.rig.mode}draw(e,t){let{stage:n}=this,r=n.camera,i=(e,t)=>this.world.terrain.height(e,t);r.updateMatrixWorld();for(let e=0;e<this.views.length;e++){let n=this.shown[e],a=this.views[e],o=Math.hypot(n[F.X]-r.position.x,n[F.Z]-r.position.z),s=this.live&&this.race.entrants[e].out>0&&e>0&&Math.abs(n[F.VT])<1.5;a.root.visible=!s&&o<520,a.root.visible&&((t>0||!this.live)&&a.update(n,t,o,i),t>0&&this.dirtFx(e,n,t,o))}this.drawGhost(t),this.weather(e),this.heads&&(this.heads.update(this.shown,e=>this.views[e].root.visible&&!this.views[e].fallen,this.looks[0].fogD,innerHeight),n.view.beams=this.heads.beams.filter((e,t)=>t!==this.focus),n.view.beams.unshift(this.heads.beams[this.focus]));let a=this.shown[this.focus];this.focusV.set(a[F.X],a[F.Y],a[F.Z]);for(let t of this.crates)t.children[0].rotation.y+=e*.9;let o=a[F.VT],s=this.profile.settings.motion&&this.rig.mode!==`TV`?z((o-18)/22)*.55+(a[F.BOOST]===1?.6:0):0;if(n.speedBlur=this.mode===`PHOTO`?0:Sl(n.speedBlur,s,6,e),this.party>0&&t>0){this.party-=t;let[e,r,a]=this.partyAt,o=-Math.sin(a),s=-Math.cos(a);for(let a=9;a<40;a+=7.5)for(let c of[-1,1])eT.set(e+o*a-s*5*c,0,r+s*a+o*5*c),eT.y=i(eT.x,eT.z)+.3,n.fx.confetti(eT,s*c,-o*c,t)}this.looks[0].wind>1.2&&e>0&&n.fx.drift(r.position,this.looks[0].wind-1,n.view.dirt,e,i),n.render(e,this.focusV)}drawGhost(e){let t=this.ghost,n=this.ghostView,r=this.race;if(!t||!n)return;let i=r.opt.event.medalBy===`lap`?r.time-r.player.lapStart:r.time;if(n.root.visible=this.live&&r.state===`RUN`&&i<t.data.time&&r.player.finish===null,!n.root.visible)return;t.sample(i,this.ghostPose);let a=this.shown[0],o=Math.hypot(this.ghostPose[F.X]-a[F.X],this.ghostPose[F.Z]-a[F.Z]);n.root.visible=o>1.4,n.update(this.ghostPose,e,30)}weather(e){let t=this.race.weather(),n=this.stage;if(this.live&&this.race.weathers.length>1&&this.race.weatherT<1){let r=this.race.weatherIx;this.envT-=e;let i=this.envT<=0;i&&(this.envT=1.2),n.blendLook(this.looks[Math.max(0,r-1)],this.looks[r],t.t,i),this.wetFrom=r}else this.wetFrom>=0&&this.race.weatherT>=1&&(n.setLook(this.looks[this.race.weatherIx]),this.wetFrom=-1);n.flash=Math.max(0,n.flash-e*3.4),t.to===`STORM`&&e>0&&(this.bolt-=e,this.bolt<0&&(this.bolt=7+Math.random()*12,this.profile.settings.flashes&&(n.flash=.7+Math.random()*.4),this.audio.thunder()))}getDirty(e){let t=this.stage.sky.look.wet;this.views.forEach((n,r)=>Tb(n,this.shown[r],e,t,function(e,t){let n=e[t],r=0;for(let t of e){if(t===n||!t[F.GR]||t[F.VT]<1.5||t[F.CRASH]>0||Se[t[F.SURF]]===`WATER`)continue;let e=n[F.X]-t[F.X],i=n[F.Z]-t[F.Z],a=Math.sin(t[F.YAW]),o=Math.cos(t[F.YAW]),s=e*a+i*o;s<1||s>10||Math.abs(e*o-i*a)>.6+s*.12||Math.abs(n[F.Y]-t[F.Y])>2||(r=Math.max(r,wb(t)*(1-s/10)))}return r}(this.shown,r))),this.recT*2>=this.grime.length&&this.grime.push(this.views.flatMap(e=>[e.dirt,e.mud]))}dirtFx(e,t,n,r){let i=Math.abs(t[F.X]-this.prevX[e]);this.prevX[e]=t[F.X];let a=t[F.AIR];!this.live&&this.prevAir[e]>.35&&a===0&&this.burst(e,z(this.prevAir[e]/1.6)),this.prevAir[e]=a,r>95||i>4||this.dirt.ride(e,t,this.views[e],n,r)}burst(e,t){this.dirt.burst(this.shown[e],t)}splash(e,t){this.dirt.splash(this.shown[e],t)}listen={rpm:0,throttle:0,speed:0,grounded:!0,surface:`PACKED`,spin:0,slide:0,boost:!1,crashed:!1,helmet:!1,crowd:0,rain:0,wind:0,others:[]};sound(e){let t=this.shown[this.focus],n=this.listen,r=this.stage.camera;if(this.crowdT-=e,this.crowdT<=0){this.crowdT=.25;let e=0;for(let n of this.world.scenery.fans)e+=1/(1+((n.x-t[F.X])**2+(n.z-t[F.Z])**2)/260);this.crowd=z(e/26)}let i=this.race,a=this.live&&i.state===`GATE`;n.rpm=a?.12+i.revs*.85:t[F.RPM],n.throttle=t[F.THR],n.speed=Math.abs(t[F.VT]),n.grounded=t[F.AIR]<.05,n.surface=Se[t[F.SURF]]??`PACKED`,n.spin=t[F.SPIN],n.slide=t[F.SLIDE],n.boost=t[F.BOOST]===1,n.crashed=t[F.CRASH]>0,n.helmet=this.rig.mode===`HELMET`,n.crowd=this.crowd,n.rain=this.stage.sky.look.rain,n.wind=this.stage.sky.look.wind;let o=r.matrixWorld.elements[0],s=r.matrixWorld.elements[2];n.others=this.shown.map((e,n)=>{let r=e[F.X]-t[F.X],c=e[F.Z]-t[F.Z],l=Math.hypot(r,c)||1,u=-Math.sin(t[F.YAW])*t[F.VT]+Math.sin(e[F.YAW])*e[F.VT],d=-Math.cos(t[F.YAW])*t[F.VT]+Math.cos(e[F.YAW])*e[F.VT];return{i:n,rpm:a?.45+.25*Math.sin(i.clock*(3+n*.7)+n):e[F.RPM],throttle:a?.7:e[F.THR],dist:l,pan:(r*o+c*s)/l,closing:(u*r+d*c)/l}}).filter(e=>e.i!==this.focus).sort((e,t)=>e.dist-t.dist).slice(0,3),this.audio.update(n,e)}startReplay(){this.mode=`REPLAY`,this.t=Math.max(0,this.race.dropAt-.8),this.rate=1,this.playing=!0,this.focus=0,this.rig.mode=`TV`,this.rig.reset(),this.stage.fx.marks.clear(),this.race.weathers.length>1&&this.stage.setLook(this.looks[0]),this.views.forEach(e=>e.mood=`ride`),this.audio.riding(!0),this.audio.intensity(1)}grime=[];seek(e){this.t=Math.max(0,Math.min(this.rec.duration,e)),this.rig.reset()}setFocus(e){let t=this.views.length;this.focus=(this.focus+e+t)%t,this.rig.reset()}replayFrame(e){let t=this.playing?this.rate:0;this.t+=e*t,this.t>=this.rec.duration&&(this.t=Math.max(0,this.race.dropAt-.8));for(let e=0;e<this.shown.length;e++)this.rec.sample(e,this.t,this.shown[e]);this.stage.view.props.setGate(z((this.t-this.race.dropAt)*5));let n=this.shown[this.focus],r=this.rig.mode===`HELMET`?this.views[this.focus].boneWorld(`head`,nT):null,i=this.grime,a=Math.min(this.t*2,i.length-1),o=i[Math.floor(a)],s=i[Math.ceil(a)];this.views.forEach((e,t)=>{e.hideHead=t===this.focus&&!!r,e.dirt=l(o[t*2],s[t*2],a%1),e.mud=l(o[t*2+1],s[t*2+1],a%1)}),this.rig.lookBack=!1,this.rig.follow(n,e*Math.max(t,.001),this.world.terrain,this.world.course,r,this.views[this.focus].fallen?.middle??null),this.draw(e,e*t),t>0&&this.sound(e)}startPhoto(){let e=this.shown[this.focus],t=this.stage.camera.position,n=t.x-e[F.X],r=t.y-e[F.Y],i=t.z-e[F.Z],a=Math.min(12,Math.hypot(n,r,i));this.photo={yaw:Math.atan2(n,i),pitch:Math.asin(Math.max(-.4,Math.min(1,r/(a||1)))),dist:Math.max(1.6,a),fov:45,x:0,y:0,z:0},this.mode=`PHOTO`,this.audio.riding(!1)}photoFrame(e){let t=this.shown[this.focus],n=this.photo,r=this.stage.camera,i=this.world.terrain,a=t[F.X]+n.x,o=t[F.Y]+.2+n.y,s=t[F.Z]+n.z,c=Math.cos(n.pitch);r.position.set(a+Math.sin(n.yaw)*n.dist*c,o+Math.sin(n.pitch)*n.dist,s+Math.cos(n.yaw)*n.dist*c),r.position.y=Math.max(r.position.y,i.height(r.position.x,r.position.z)+.2),r.up.set(0,1,0),r.lookAt(a,o,s),r.fov=n.fov,r.updateProjectionMatrix(),this.draw(0,0)}dispose(){let e=this.stage.scene;for(let t of this.views)e.remove(t.root);this.ghostView&&(e.remove(this.ghostView.root),this.ghostView.dispose()),e.remove(this.props),this.heads&&(e.remove(this.heads.mesh),this.heads.dispose(),this.stage.view&&(this.stage.view.beams=[])),this.mats.forEach(e=>e.dispose()),this.stage.flash=this.stage.speedBlur=0,this.audio.riding(!1),this.hud.stop()}},aT=e({App:()=>lT}),oT={opening:()=>re(()=>import(`./script-DXRcqItE.js`).then(e=>()=>e.OPENING),__vite__mapDeps([0,1,2,3,4]),import.meta.url),ending:()=>re(()=>import(`./ending-yTv9v2yW.js`).then(e=>()=>e.ENDING),__vite__mapDeps([5,0,1,2,3,4]),import.meta.url)},sT=()=>new Promise(e=>setTimeout(e,0)),cT=e=>({...o3(e,`DUSK`),lamps:0,envI:.95,exposure:1.18}),lT=class{root;profile;loader;input=new ge;audio=new v5;stage;hud;ui;state=`BOOT`;session=null;paddock=null;film=null;outcome=null;tourResult=null;inTour=!1;world=null;ground=Promise.resolve();weather=``;last=0;riders=new Map;seed=Math.random()*1e9|0;stamp=0;gpu=``;constructor(e,t,n,r){this.root=t,this.profile=n,this.loader=r;let i=dt(this.profile).track,a=this.owed;a?oT[a]().then(({acts:[e]})=>this.loader.ground(e.track,u3(e.look))):this.loader.ground(i,u3(cT(i))),this.stage=new cC(e,e=>(this.gpu=e,this.quality())),this.hud=new hw(t,this.input),this.ui=new bw(t,this),this.input.onAction=e=>{this.state===`FILM`&&(e===`pause`||e===`preload`)&&this.film?.skip(),this.state===`RACE`&&this.session&&(e===`pause`&&this.pause(),this.session.paused||(e===`reset`&&this.session.race.reset(),e===`camera`&&this.session.nextCamera()))},this.input.onNav=e=>this.state===`FILM`?((e===`ok`||e===`back`)&&this.film?.skip(),!0):this.ui.nav(e),this.input.onDevice=()=>{this.hud.device(),this.ui.device()};for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>this.audio.unlock(),{capture:!0});addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`RACE`&&!this.session?.paused&&this.pause(),this.film&&this.audio.hold(document.hidden)}),addEventListener(`beforeunload`,()=>this.save()),this.apply()}quality(){let e=this.profile.settings.quality,t=this.gpu;return e===`AUTO`?/SwiftShader|llvmpipe|Basic Render/i.test(t)||/Mali|Adreno|PowerVR|Apple GPU/i.test(t)&&matchMedia(`(pointer: coarse)`).matches?`LOW`:/RTX|Radeon RX|Apple M\d|GTX 1[06]/i.test(t)?`HIGH`:`MEDIUM`:e}apply(){let e=this.profile.settings;this.input.binds=e.binds,this.input.autoGas=e.autoGas,this.input.rumbleOn=e.rumble,this.audio.volumes(e.master,e.music,e.sfx),document.documentElement.style.setProperty(`--text`,String(e.textScale)),document.documentElement.classList.toggle(`calm`,!e.motion),this.session?.applySettings(),this.hud.units=e.units}setQuality(){this.stage.pace.reset(),this.stage.setQuality(this.quality()),this.state===`MENU`&&this.toMenu(!0)}save(){this.saved=P(this.profile)}saved=!0;async boot(){this.ui.loading(`Riding Dirty`,`Fuelling up`),this.frameLoop(),await this.stage.init(e=>this.ui.progress(e*.4));let e=this.owed;e?await this.watch(e,!0):await this.toMenu(!0,.4)}due(e){let t=this.profile;return!t.hintsSeen.includes(e)&&t.settings.motion}get owed(){return new URLSearchParams(location.search).has(`menu`)?null:this.due(`opening`)?`opening`:this.profile.toursWon>0&&this.due(`ending`)?`ending`:null}async watch(e,t=!1){let n=++this.stamp,r=this.profile;this.endSession(),this.paddock?.dispose(),this.paddock=null,this.state=`LOADING`,t||this.ui.loading(e===`opening`?`Opening`:`Riding home`,`Best with the sound on`);let i=null,a=!1;try{let[{FilmPlayer:o},s]=await Promise.all([ie(()=>import(`./player-DS0quDeo.js`),__vite__mapDeps([6,1,3,2,4,0]),import.meta.url),oT[e]()]),c=this.film=new o(s,{stage:this.stage,audio:this.audio,profile:r,riders:this.riders,scene:async(e,n)=>(await this.enter(e,n,`FILM`,t&&!i?.4:0,!1,!0),await this.warm(),this.world),ahead:(e,t)=>void this.loader.ground(e,u3(t))},i=new gw(this.root,()=>c.skip()));if(await c.load(),this.audio.prepare(),t&&await this.ui.pressStart(),n!==this.stamp)return;r.hintsSeen.includes(e)||r.hintsSeen.push(e),this.save(),this.stage.pace.settle(),this.state=`FILM`;let l=c.play();this.ui.close(),await l,a=!0}catch(t){console.warn(`The ${e} stopped:`,t)}this.film=null,await this.toMenu(!a),this.audio.reprise(),await i?.handOver(document.querySelector(`.home .wordmark`))}setting(e){let t=Array.isArray(e.weather)?e.weather:[e.weather];return{first:t[0],many:t.length>1,lamps:t.some(t=>o3(e.track,t).lamps>.3)}}async enter(e,t,n,r,i=!1,a=!1){let o=`${e}/${n}/${i}/${this.stage.qualityId}`;if(o===this.weather&&!a)return;let s=u3(t),c=e=>this.ui.progress(r+(1-r)*e),l=f.groundKey(e,s);this.loader.onProgress=(t,n)=>t===e?c(n*.35):t===l?c(.4+n*.45):void 0;let u=this.loader.world(e),d=this.loader.ground(e,s),p=this.stamp,m=await u;if(await this.stage.prepare(m),p!==this.stamp)return;this.world=m;let h=this.stage.enter(this.world,t,i||t.lamps>.3);this.weather=o,this.ground=d.then(e=>h.ground.fill(e))}async warm(){await Promise.all([this.stage.warm(),this.ground]),this.ui.progress(1),await sT()}async lookAhead(e){let t=()=>new Promise(e=>setTimeout(e,400)),n=dt(this.profile),r=()=>e!==this.stamp;if(await t(),r()||await this.loader.ground(n.track,u3(o3(n.track,this.setting(n).first))),await t(),!r()&&(await this.stage.prepare(await this.loader.world(n.track)),!r())){await this.stage.warmStandIns(!0);for(let e of Object.keys(m)){if(await t(),r())return;await this.loader.world(e)}}}async toMenu(e=!1,t=0,n=()=>this.ui.home()){let r=++this.stamp;this.endSession(),this.paddock?.dispose(),this.paddock=null;let i=dt(this.profile),a=this.world&&!e?this.world.id:i.track;(e||!this.world)&&(this.state=`LOADING`,this.ui.loading(t?`Riding Dirty`:m[a].name,t?`Fuelling up`:`Setting up the paddock`),await sT(),await this.enter(a,cT(a),`MENU`,t,!1,!0)),r===this.stamp&&(this.paddock=new xw(this.stage,this.world,this.profile,this.riders),e&&await Promise.all([this.warm(),this.stage.send(this.paddock.pictures)]),r===this.stamp&&this.paddock&&(this.paddock.frame(0,!1),this.state=`MENU`,this.audio.intensity(1),this.stage.fx.marks.clear(),n(),this.audio.prepare(),this.lookAhead(r)))}async start(e,t=!1){let n=++this.stamp,r=this.profile;this.inTour=t,this.outcome=null,this.tourResult=null,e.custom||(r.lastEvent=e.id),this.save(),this.endSession(),this.paddock?.dispose(),this.paddock=null;let{first:i,many:a,lamps:o}=this.setting(e),s=this.weather===`${e.track}/${i}/${o}/${this.stage.qualityId}`;if(this.state=`LOADING`,s)a&&this.stage.setLook(o3(e.track,i));else if(this.ui.loading(e.name,e.tip),await sT(),await this.enter(e.track,o3(e.track,i),i,0,o),n!==this.stamp)return;this.begin(e),await Promise.all([s||this.warm(),this.stage.send(this.session.pictures)]),n===this.stamp&&(this.session.frame(0),this.ui.close(),this.last=performance.now(),this.state=`RACE`)}begin(e){let t=this.profile,n=t.settings,r=e.lesson,i=[`HEAT`,`LCQ`,`MAIN`].includes(e.format);this.stage.pace.settle(),this.session=new iT(this.stage,this.world,t,this.input,this.audio,this.hud,{event:e,spec:te(t.bike,t.fitted[t.bike]??[],t.setup,ae[n.assist],r?.manual??n.manual),level:n.level,name:t.name,number:t.number,gatePick:i&&t.weekend.gate!==null?t.weekend.gate:6,seed:this.seed++,wetTires:(t.fitted[t.bike]??[]).includes(`MUD_TIRES`),feuds:t.feuds},this.riders),this.session.onOver=()=>this.finish(),this.input.settle()}restart(){let e=this.session?.race.opt.event;e&&this.start(e,this.inTour)}pause(){let e=this.session;e&&this.state===`RACE`&&e.race.state!==`OVER`&&(e.paused=!0,this.audio.riding(!1),this.audio.intensity(1),this.hud.hide(!0),this.ui.pause())}resume(){let e=this.session;e&&(this.ui.close(),this.input.settle(),e.mode=`LIVE`,e.paused=!1,this.state=`RACE`,this.hud.hide(!1),this.audio.riding(!0),this.last=performance.now())}finish(){let e=this.session,t=this.profile,n=e.race.opt.event,r=this.outcome=mt(t,e.race);if(r.newBest){let t=e.ghostData();t&&tt(n.id,JSON.stringify(t))}this.inTour&&t.tour&&(this.tourResult=pt(t,r.rows)),this.tourResult?.won&&t.toursWon===1&&this.riders.get(`PLAYER`)?.setLivery(we(t)),this.save(),this.state=`RESULT`,this.hud.hide(!0),this.audio.intensity(1),this.ui.results()}nextRound(){let e=this.profile.tour,t=e&&e.at<e.rounds.length?j(e.rounds[e.at]):void 0;t?this.start(t,!0):(this.profile.tour=null,this.save(),this.tourResult?.won&&this.due(`ending`)?this.watch(`ending`):this.toMenu())}replay(){this.session&&(this.session.startReplay(),this.state=`REPLAY`,this.ui.replay())}endReplay(){let e=this.session;e&&(e.mode=`LIVE`,e.rig.mode=this.profile.settings.camera,this.state=`RESULT`,this.audio.riding(!0),this.ui.results())}photoFrom=`RACE`;photo(){let e=this.session;e&&(this.photoFrom=this.state===`REPLAY`?`REPLAY`:`RACE`,e.startPhoto(),this.state=`PHOTO`,this.hud.hide(!0),this.ui.photo())}endPhoto(){let e=this.session;e&&(this.photoFrom===`REPLAY`?(e.mode=`REPLAY`,this.state=`REPLAY`,this.ui.replay()):(e.mode=`LIVE`,e.paused=!0,this.state=`RACE`,this.ui.pause()))}snapshot(e=`riding-dirty`){this.session?.frame(0),this.stage.canvas.toBlob(t=>t&&this.download(t,`${e}.png`),`image/png`)}download(e,t){let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3)}exportSave(){let e=new Date,t=e=>String(e).padStart(2,`0`);this.download(new Blob([Ce(this.profile,e)],{type:`application/json`}),`riding-dirty-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`)}importSave(e){return Ee(e)?(this.adopt(e.profile),!0):!1}endSession(){this.session?.dispose(),this.session=null}eraseAll(){L(),this.adopt(pe())}adopt(e){let t=this.stage.qualityId;this.endSession(),this.profile=e,this.inTour=!1,this.apply(),this.save(),this.riders.get(`PLAYER`)?.dispose(),this.riders.delete(`PLAYER`),this.quality()!==t&&this.stage.setQuality(this.quality()),this.toMenu(this.stage.qualityId!==t)}frameLoop(){let e=t=>{requestAnimationFrame(e);let n=Math.min(.25,(t-this.last)/1e3);this.last=t,this.input.poll(n),this.session&&(this.state===`RACE`||this.state===`RESULT`||this.state===`REPLAY`||this.state===`PHOTO`)?(this.session.frame(n),this.state===`RACE`&&!this.session.paused&&this.stage.pace.frame(n),this.state===`REPLAY`&&this.ui.replayTick()):this.state===`FILM`?(this.film?.frame(n),this.stage.pace.frame(n)):this.state===`MENU`&&this.paddock?this.paddock.frame(n,this.profile.settings.motion):this.state===`LOADING`&&this.stage.pace.rest(n)};requestAnimationFrame(e)}};export{an as A,lT as App,R as C,vt as D,vn as E,W as M,no as N,lf as O,io as P,cu as S,hn as T,on as _,o3 as a,Ct as b,s4 as c,pv as d,Cc as f,xd as g,xu as h,h3 as i,U as j,rl as k,r4 as l,J as m,m5 as n,l4 as o,dl as p,l5 as r,d4 as s,aT as t,i4 as u,t as v,rm as w,q as x,sn as y};