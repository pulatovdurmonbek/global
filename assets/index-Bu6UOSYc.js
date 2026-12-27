(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="165",Yd=0,Qc=1,Kd=2,Mc=1,Cu=2,ai=3,fi=0,rn=1,Xt=2,Li=0,Ss=1,ma=2,el=3,tl=4,Ko=5,$i=100,Zd=101,Jd=102,Qd=103,Pu=104,ef=200,la=201,tf=202,nf=203,Zo=204,ga=205,sf=206,rf=207,af=208,of=209,cf=210,lf=211,hf=212,uf=213,df=214,ff=0,pf=1,mf=2,va=3,gf=4,vf=5,xf=6,_f=7,Lu=0,yf=1,Mf=2,ui=0,Sf=1,bf=2,wf=3,Tf=4,Ef=5,Af=6,Rf=7,nl="attached",Cf="detached",Iu=300,Rs=301,Cs=302,xa=303,Jo=304,Ia=306,En=1e3,Ci=1001,_a=1002,jt=1003,Du=1004,Js=1005,Nt=1006,ha=1007,Hn=1008,pi=1009,Pf=1010,Lf=1011,ya=1012,Nu=1013,Ji=1014,Sn=1015,Ni=1016,Uu=1017,Ou=1018,Ps=1020,If=35902,Df=1021,Nf=1022,hn=1023,Uf=1024,Of=1025,bs=1026,Ls=1027,Fu=1028,zu=1029,Ff=1030,ku=1031,Bu=1033,$a=33776,Ya=33777,Ka=33778,Za=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,cl=37492,ll=37496,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,xl=37816,_l=37817,yl=37818,Ml=37819,Sl=37820,bl=37821,Ja=36492,wl=36494,Tl=36495,zf=36283,El=36284,Al=36285,Rl=36286,cr=2300,lr=2301,Qa=2302,Cl=2400,Pl=2401,Ll=2402,kf=2500,Bf=0,Hu=1,Qo=2,Hf=3200,Sc=3201,Vu=0,Vf=1,Ai="",Dt="srgb",$t="srgb-linear",bc="display-p3",Da="display-p3-linear",Ma="linear",_t="srgb",Sa="rec709",ba="p3",es=7680,Il=519,Gf=512,Wf=513,qf=514,Gu=515,Xf=516,jf=517,$f=518,Yf=519,ec=35044,er=35048,Dl="300 es",hi=2e3,wa=2001;class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const tr=Math.PI/180,Is=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[s&255]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function zt(s,e,t){return Math.max(e,Math.min(t,s))}function wc(s,e){return(s%e+e)%e}function Kf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Zf(s,e,t){return s!==e?(t-s)/(e-s):0}function nr(s,e,t){return(1-t)*s+t*e}function Jf(s,e,t,n){return nr(s,e,1-Math.exp(-t*n))}function Qf(s,e=1){return e-Math.abs(wc(s,e*2)-e)}function ep(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function np(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ip(s,e){return s+Math.random()*(e-s)}function sp(s){return s*(.5-Math.random())}function rp(s){s!==void 0&&(Nl=s);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(s){return s*tr}function op(s){return s*Is}function cp(s){return(s&s-1)===0&&s!==0}function lp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function up(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const bn={DEG2RAD:tr,RAD2DEG:Is,generateUUID:wn,clamp:zt,euclideanModulo:wc,mapLinear:Kf,inverseLerp:Zf,lerp:nr,damp:Jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:ap,radToDeg:op,isPowerOfTwo:cp,ceilPowerOfTwo:lp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:up,normalize:pt,denormalize:Nn};class ne{constructor(e=0,t=0){ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,n,i,r,a,o,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],x=i[4],y=i[7],A=i[2],w=i[5],E=i[8];return r[0]=a*v+o*_+c*A,r[3]=a*m+o*x+c*w,r[6]=a*p+o*y+c*E,r[1]=l*v+h*_+u*A,r[4]=l*m+h*x+u*w,r[7]=l*p+h*y+u*E,r[2]=d*v+f*_+g*A,r[5]=d*m+f*x+g*w,r[8]=d*p+f*y+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eo.makeScale(e,t)),this}rotate(e){return this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new je;function Wu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dp(){const s=hr("canvas");return s.style.display="block",s}const Ul={};function Tc(s){s in Ul||(Ul[s]=!0,console.warn(s))}function fp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ol=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fl=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sr={[$t]:{transfer:Ma,primaries:Sa,toReference:s=>s,fromReference:s=>s},[Dt]:{transfer:_t,primaries:Sa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Da]:{transfer:Ma,primaries:ba,toReference:s=>s.applyMatrix3(Fl),fromReference:s=>s.applyMatrix3(Ol)},[bc]:{transfer:_t,primaries:ba,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Fl),fromReference:s=>s.applyMatrix3(Ol).convertLinearToSRGB()}},pp=new Set([$t,Da]),ot={enabled:!0,_workingColorSpace:$t,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!pp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=Sr[e].toReference,i=Sr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Sr[s].primaries},getTransfer:function(s){return s===Ai?Ma:Sr[s].transfer}};function ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ts;class mp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ts===void 0&&(ts=hr("canvas")),ts.width=e.width,ts.height=e.height;const n=ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gp=0;class qu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(no(i[a].image)):r.push(no(i[a]))}else r=no(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vp=0;class kt extends Fs{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Ci,i=Ci,r=Nt,a=Hn,o=hn,c=pi,l=kt.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=wn(),this.name="",this.source=new qu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Iu;kt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,y=(f+1)/2,A=(p+1)/2,w=(h+d)/4,E=(u+v)/4,C=(g+m)/4;return x>y&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xp extends Fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new qu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends xp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ec extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _p extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ct{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,p*_);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}const y=o*_;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new R,zl=new Ct;class mi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),wr.subVectors(this.max,Vs),ns.subVectors(e.a,Vs),is.subVectors(e.b,Vs),ss.subVectors(e.c,Vs),xi.subVectors(is,ns),_i.subVectors(ss,is),Fi.subVectors(ns,ss);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!so(t,ns,is,ss,wr)||(t=[1,0,0,0,1,0,0,0,1],!so(t,ns,is,ss,wr))?!1:(Tr.crossVectors(xi,_i),t=[Tr.x,Tr.y,Tr.z],so(t,ns,is,ss,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zn=[new R,new R,new R,new R,new R,new R,new R,new R],Cn=new R,br=new mi,ns=new R,is=new R,ss=new R,xi=new R,_i=new R,Fi=new R,Vs=new R,wr=new R,Tr=new R,zi=new R;function so(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zi.fromArray(s,r);const o=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const yp=new mi,Gs=new R,ro=new R;class Rn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(ro)),this.expandByPoint(Gs.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new R,ao=new R,Er=new R,yi=new R,oo=new R,Ar=new R,co=new R;class gr{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ao.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(ao);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=yi.dot(this.direction),c=-yi.dot(Er),l=yi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(Er,d),f}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);const n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,i,r){oo.subVectors(t,e),Ar.subVectors(n,e),co.crossVectors(oo,Ar);let a=this.direction.dot(co),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);const c=o*this.direction.dot(Ar.crossVectors(yi,Ar));if(c<0)return null;const l=o*this.direction.dot(oo.cross(yi));if(l<0||c+l>a)return null;const h=-o*yi.dot(co);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,Sp)}lookAt(e,t,n){const i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Mi.crossVectors(n,dn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Mi.crossVectors(n,dn)),Mi.normalize(),Rr.crossVectors(dn,Mi),i[0]=Mi.x,i[4]=Rr.x,i[8]=dn.x,i[1]=Mi.y,i[5]=Rr.y,i[9]=dn.y,i[2]=Mi.z,i[6]=Rr.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],x=n[7],y=n[11],A=n[15],w=i[0],E=i[4],C=i[8],b=i[12],M=i[1],L=i[5],z=i[9],F=i[13],V=i[2],q=i[6],G=i[10],Z=i[14],W=i[3],me=i[7],be=i[11],_e=i[15];return r[0]=a*w+o*M+c*V+l*W,r[4]=a*E+o*L+c*q+l*me,r[8]=a*C+o*z+c*G+l*be,r[12]=a*b+o*F+c*Z+l*_e,r[1]=h*w+u*M+d*V+f*W,r[5]=h*E+u*L+d*q+f*me,r[9]=h*C+u*z+d*G+f*be,r[13]=h*b+u*F+d*Z+f*_e,r[2]=g*w+v*M+m*V+p*W,r[6]=g*E+v*L+m*q+p*me,r[10]=g*C+v*z+m*G+p*be,r[14]=g*b+v*F+m*Z+p*_e,r[3]=_*w+x*M+y*V+A*W,r[7]=_*E+x*L+y*q+A*me,r[11]=_*C+x*z+y*G+A*be,r[15]=_*b+x*F+y*Z+A*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+v*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,x=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,y=h*v*l-g*u*l+g*o*f-a*v*f-h*o*p+a*u*p,A=g*u*c-h*v*c-g*o*d+a*v*d+h*o*m-a*u*m,w=t*_+n*x+i*y+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=_*E,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*r-v*c*r+v*i*l-n*m*l-o*i*p+n*c*p)*E,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*E,e[4]=x*E,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*E,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*E,e[8]=y*E,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*E,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*E,e[12]=A*E,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*E,e[14]=(g*o*i-a*v*i-g*n*c+t*v*c+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,_=c*l,x=c*h,y=c*u,A=n.x,w=n.y,E=n.z;return i[0]=(1-(v+p))*A,i[1]=(f+y)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-_)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=rs.set(i[0],i[1],i[2]).length();const a=rs.set(i[4],i[5],i[6]).length(),o=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Pn.copy(this);const l=1/r,h=1/a,u=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=hi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(o===hi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=hi){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h;let g,v;if(o===hi)g=(a+r)*u,v=-2*u;else if(o===wa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new R,Pn=new Me,Mp=new R(0,0,0),Sp=new R(1,1,1),Mi=new R,Rr=new R,dn=new R,kl=new Me,Bl=new Ct;class an{constructor(e=0,t=0,n=0,i=an.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bp=0;const Hl=new R,as=new Ct,Qn=new Me,Cr=new R,Ws=new R,wp=new R,Tp=new Ct,Vl=new R(1,0,0),Gl=new R(0,1,0),Wl=new R(0,0,1),ql={type:"added"},Ep={type:"removed"},os={type:"childadded",child:null},lo={type:"childremoved",child:null};class bt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new R,t=new an,n=new Ct,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new je}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Gl,e)}rotateZ(e){return this.rotateOnAxis(Wl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Gl,e)}translateZ(e){return this.translateOnAxis(Wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ws,Cr,this.up):Qn.lookAt(Cr,Ws,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Qn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}bt.DEFAULT_UP=new R(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new R,ei=new R,ho=new R,ti=new R,cs=new R,ls=new R,Xl=new R,uo=new R,fo=new R,po=new R;class kn{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ln.subVectors(i,t),ei.subVectors(n,t),ho.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(ei),c=Ln.dot(ho),l=ei.dot(ei),h=ei.dot(ho),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),ei.subVectors(e,t),Ln.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;cs.subVectors(i,n),ls.subVectors(r,n),uo.subVectors(e,n);const c=cs.dot(uo),l=ls.dot(uo);if(c<=0&&l<=0)return t.copy(n);fo.subVectors(e,i);const h=cs.dot(fo),u=ls.dot(fo);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(cs,a);po.subVectors(e,r);const f=cs.dot(po),g=ls.dot(po);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ls,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Xl.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Xl,o);const p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(cs,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=wc(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mo(a,r,e+1/3),this.g=mo(a,r,e),this.b=mo(a,r,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ot.fromWorkingColorSpace(Kt.copy(this),e),Math.round(zt(Kt.r*255,0,255))*65536+Math.round(zt(Kt.g*255,0,255))*256+Math.round(zt(Kt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,i=Kt.g,r=Kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Dt){ot.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,i=Kt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Pr);const n=nr(Si.h,Pr.h,t),i=nr(Si.s,Pr.s,t),r=nr(Si.l,Pr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new ye;ye.NAMES=Xu;let Ap=0;class Wn extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ss,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=ga,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vn extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new R,Lr=new ne;class dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Tc("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}}class ju extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $u extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Rp=0;const vn=new Me,go=new bt,hs=new R,fn=new mi,qs=new mi,Wt=new R;class Et extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?$u:ju)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(fn.min,qs.min),fn.expandByPoint(Wt),Wt.addVectors(fn.max,qs.max),fn.expandByPoint(Wt)):(fn.expandByPoint(qs.min),fn.expandByPoint(qs.max))}fn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(hs.fromBufferAttribute(e,l),Wt.add(hs)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new R,c[C]=new R;const l=new R,h=new R,u=new R,d=new ne,f=new ne,g=new ne,v=new R,m=new R;function p(C,b,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(v),o[b].add(v),o[M].add(v),c[C].add(m),c[b].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,b=_.length;C<b;++C){const M=_[C],L=M.start,z=M.count;for(let F=L,V=L+z;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new R,y=new R,A=new R,w=new R;function E(C){A.fromBufferAttribute(i,C),w.copy(A);const b=o[C];x.copy(b),x.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(w,b);const L=y.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,b=_.length;C<b;++C){const M=_[C],L=M.start,z=M.count;for(let F=L,V=L+z;F<V;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new Me,ki=new gr,Ir=new Rn,$l=new R,us=new R,ds=new R,fs=new R,vo=new R,Dr=new R,Nr=new ne,Ur=new ne,Or=new ne,Yl=new R,Kl=new R,Zl=new R,Fr=new R,zr=new R;class Ae extends bt{constructor(e=new Et,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(vo.fromBufferAttribute(u,e),a?Dr.addScaledVector(vo,h):Dr.addScaledVector(vo.sub(t),h))}t.add(Dr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Ir.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Ir,$l)===null||ki.origin.distanceToSquared($l)>(e.far-e.near)**2))&&(jl.copy(r).invert(),ki.copy(e.ray).applyMatrix4(jl),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=x;y<A;y+=3){const w=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);i=kr(this,p,e,n,l,h,u,w,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);i=kr(this,a,e,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,A=x;y<A;y+=3){const w=y,E=y+1,C=y+2;i=kr(this,p,e,n,l,h,u,w,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,x=m+1,y=m+2;i=kr(this,a,e,n,l,h,u,_,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Cp(s,e,t,n,i,r,a,o){let c;if(e.side===rn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===fi,o),c===null)return null;zr.copy(o),zr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(zr);return l<t.near||l>t.far?null:{distance:l,point:zr.clone(),object:s}}function kr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,us),s.getVertexPosition(c,ds),s.getVertexPosition(l,fs);const h=Cp(s,e,t,n,us,ds,fs,Fr);if(h){i&&(Nr.fromBufferAttribute(i,o),Ur.fromBufferAttribute(i,c),Or.fromBufferAttribute(i,l),h.uv=kn.getInterpolation(Fr,us,ds,fs,Nr,Ur,Or,new ne)),r&&(Nr.fromBufferAttribute(r,o),Ur.fromBufferAttribute(r,c),Or.fromBufferAttribute(r,l),h.uv1=kn.getInterpolation(Fr,us,ds,fs,Nr,Ur,Or,new ne)),a&&(Yl.fromBufferAttribute(a,o),Kl.fromBufferAttribute(a,c),Zl.fromBufferAttribute(a,l),h.normal=kn.getInterpolation(Fr,us,ds,fs,Yl,Kl,Zl,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new R,materialIndex:0};kn.getNormal(us,ds,fs,u.normal),h.face=u}return h}class sn extends Et{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(v,m,p,_,x,y,A,w,E,C,b){const M=y/E,L=A/C,z=y/2,F=A/2,V=w/2,q=E+1,G=C+1;let Z=0,W=0;const me=new R;for(let be=0;be<G;be++){const _e=be*L-F;for(let $e=0;$e<q;$e++){const st=$e*M-z;me[v]=st*_,me[m]=_e*x,me[p]=V,l.push(me.x,me.y,me.z),me[v]=0,me[m]=0,me[p]=w>0?1:-1,h.push(me.x,me.y,me.z),u.push($e/E),u.push(1-be/C),Z+=1}}for(let be=0;be<C;be++)for(let _e=0;_e<E;_e++){const $e=d+_e+q*be,st=d+_e+q*(be+1),X=d+(_e+1)+q*(be+1),se=d+(_e+1)+q*be;c.push($e,st,se),c.push(st,X,se),W+=6}o.addGroup(f,W,b),f+=W,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ds(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(s){const e={};for(let t=0;t<s.length;t++){const n=Ds(s[t]);for(const i in n)e[i]=n[i]}return e}function Pp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Yu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Ku={clone:Ds,merge:tn};var Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Na extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new R,Jl=new ne,Ql=new ne;class Zt extends Na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Ql),t.subVectors(Ql,Jl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ps=-90,ms=1;class Dp extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Zt(ps,ms,e,t);i.layers=this.layers,this.add(i);const r=new Zt(ps,ms,e,t);r.layers=this.layers,this.add(r);const a=new Zt(ps,ms,e,t);a.layers=this.layers,this.add(a);const o=new Zt(ps,ms,e,t);o.layers=this.layers,this.add(o);const c=new Zt(ps,ms,e,t);c.layers=this.layers,this.add(c);const l=new Zt(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zu extends kt{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Np extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Li});r.uniforms.tEquirect.value=t;const a=new Ae(i,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Nt),new Dp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const xo=new R,Up=new R,Op=new je;class Ei{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=xo.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Op.getNormalMatrix(e),i=this.coplanarPoint(xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Rn,Br=new R;class Ua{constructor(e=new Ei,t=new Ei,n=new Ei,i=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+a,d+h,m+g,y+_).normalize(),n[3].setComponents(c-a,d-h,m-g,y-_).normalize(),n[4].setComponents(c-o,d-u,m-v,y-x).normalize(),t===hi)n[5].setComponents(c+o,d+u,m+v,y+x).normalize();else if(t===wa)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Br.x=i.normal.x>0?e.max.x:e.min.x,Br.y=i.normal.y>0?e.max.y:e.min.y,Br.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ju(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fp(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c._updateRange,d=c.updateRanges;if(s.bindBuffer(l,o),u.count===-1&&d.length===0&&s.bufferSubData(l,0,h),d.length!==0){for(let f=0,g=d.length;f<g;f++){const v=d[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}u.count!==-1&&(s.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class An extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-a;for(let x=0;x<l;x++){const y=x*u-r;g.push(y,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const x=_+l*p,y=_+l*(p+1),A=_+1+l*(p+1),w=_+1+l*p;f.push(x,y,w),f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,om=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Om=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return shadow;
	}
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,qg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,e0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r0=`#define PHONG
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
}`,a0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,o0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,l0=`#define TOON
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
}`,h0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,g0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Bp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Wp,aomap_pars_fragment:qp,batching_pars_vertex:Xp,batching_vertex:jp,begin_vertex:$p,beginnormal_vertex:Yp,bsdfs:Kp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,cube_uv_reflection_fragment:cm,defaultnormal_vertex:lm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:vm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Im,lights_phong_fragment:Dm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:Om,lights_fragment_begin:Fm,lights_fragment_maps:zm,lights_fragment_end:km,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:qm,map_particle_fragment:Xm,map_particle_pars_fragment:jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Km,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:lg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:dg,premultiplied_alpha_fragment:fg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:vg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Sg,skinbase_vertex:bg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Eg,specularmap_fragment:Ag,specularmap_pars_fragment:Rg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Pg,transmission_fragment:Lg,transmission_pars_fragment:Ig,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Og,background_vert:Fg,background_frag:zg,backgroundCube_vert:kg,backgroundCube_frag:Bg,cube_vert:Hg,cube_frag:Vg,depth_vert:Gg,depth_frag:Wg,distanceRGBA_vert:qg,distanceRGBA_frag:Xg,equirect_vert:jg,equirect_frag:$g,linedashed_vert:Yg,linedashed_frag:Kg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Qg,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:a0,meshphysical_vert:o0,meshphysical_frag:c0,meshtoon_vert:l0,meshtoon_frag:h0,points_vert:u0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},zn={basic:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:tn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:tn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:tn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:tn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:tn([ue.points,ue.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:tn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:tn([ue.common,ue.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:tn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:tn([ue.sprite,ue.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:tn([ue.common,ue.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:tn([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};zn.physical={uniforms:tn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Hr={r:0,b:0,g:0},Hi=new an,v0=new Me;function x0(s,e,t,n,i,r,a){const o=new ye(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const y=g(_);y===null?p(o,c):y&&y.isColor&&(p(y,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===Ia)?(h===void 0&&(h=new Ae(new sn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ds(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hi.copy(x.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Hi)),h.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ae(new An(2,2),new cn({name:"BackgroundMaterial",uniforms:Ds(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Hr,Yu(s)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:v,addToRenderList:m}}function _0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,L,z,F,V){let q=!1;const G=u(F,z,L);r!==G&&(r=G,l(r.object)),q=f(M,F,z,V),q&&g(M,F,z,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(M,L,z,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,z){const F=z.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let q=V[L.id];q===void 0&&(q={},V[L.id]=q);let G=q[F];return G===void 0&&(G=d(c()),q[F]=G),G}function d(M){const L=[],z=[],F=[];for(let V=0;V<t;V++)L[V]=0,z[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,L,z,F){const V=r.attributes,q=L.attributes;let G=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){const be=V[W];let _e=q[W];if(_e===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),be===void 0||be.attribute!==_e||_e&&be.data!==_e.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(M,L,z,F){const V={},q=L.attributes;let G=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){let be=q[W];be===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));const _e={};_e.attribute=be,be&&be.data&&(_e.data=be.data),V[W]=_e,G++}r.attributes=V,r.attributesNum=G,r.index=F}function v(){const M=r.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const z=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),V[M]!==L&&(s.vertexAttribDivisor(M,L),V[M]=L)}function _(){const M=r.newAttributes,L=r.enabledAttributes;for(let z=0,F=L.length;z<F;z++)L[z]!==M[z]&&(s.disableVertexAttribArray(z),L[z]=0)}function x(M,L,z,F,V,q,G){G===!0?s.vertexAttribIPointer(M,L,z,V,q):s.vertexAttribPointer(M,L,z,F,V,q)}function y(M,L,z,F){v();const V=F.attributes,q=z.getAttributes(),G=L.defaultAttributeValues;for(const Z in q){const W=q[Z];if(W.location>=0){let me=V[Z];if(me===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){const be=me.normalized,_e=me.itemSize,$e=e.get(me);if($e===void 0)continue;const st=$e.buffer,X=$e.type,se=$e.bytesPerElement,Se=X===s.INT||X===s.UNSIGNED_INT||me.gpuType===Nu;if(me.isInterleavedBufferAttribute){const le=me.data,Ve=le.stride,Ge=me.offset;if(le.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke,le.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);s.bindBuffer(s.ARRAY_BUFFER,st);for(let ke=0;ke<W.locationSize;ke++)x(W.location+ke,_e/W.locationSize,X,be,Ve*se,(Ge+_e/W.locationSize*ke)*se,Se)}else{if(me.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)p(W.location+le,me.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);s.bindBuffer(s.ARRAY_BUFFER,st);for(let le=0;le<W.locationSize;le++)x(W.location+le,_e/W.locationSize,X,be,_e*se,_e/W.locationSize*le*se,Se)}}else if(G!==void 0){const be=G[Z];if(be!==void 0)switch(be.length){case 2:s.vertexAttrib2fv(W.location,be);break;case 3:s.vertexAttrib3fv(W.location,be);break;case 4:s.vertexAttrib4fv(W.location,be);break;default:s.vertexAttrib1fv(W.location,be)}}}}_()}function A(){C();for(const M in n){const L=n[M];for(const z in L){const F=L[z];for(const V in F)h(F[V].object),delete F[V];delete L[z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const z in L){const F=L[z];for(const V in F)h(F[V].object),delete F[V];delete L[z]}delete n[M.id]}function E(M){for(const L in n){const z=n[L];if(z[M.id]===void 0)continue;const F=z[M.id];for(const V in F)h(F[V].object),delete F[V];delete z[M.id]}}function C(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function y0(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u;f++)this.render(l[f],h[f]);else{d.multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<d.length;v++)t.update(g,n,d[v])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function M0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==hn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const E=w===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==pi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Sn&&!E)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:p,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:y,maxSamples:A}}function S0(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ei,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const _=r?0:n,x=_*4;let y=p.clippingState||null;c.value=y,y=h(g,d,x,f);for(let A=0;A!==x;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==v;++x,y+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function b0(s){let e=new WeakMap;function t(a,o){return o===xa?a.mapping=Rs:o===Jo&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xa||o===Jo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Np(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Rc extends Na{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const xs=4,eh=[.125,.215,.35,.446,.526,.582],Yi=20,_o=new Rc,th=new ye;let yo=null,Mo=0,So=0,bo=!1;const Xi=(1+Math.sqrt(5))/2,gs=1/Xi,nh=[new R(-Xi,gs,0),new R(Xi,gs,0),new R(-gs,0,Xi),new R(gs,0,Xi),new R(0,Xi,-gs),new R(0,Xi,gs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class tc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yo,Mo,So),this._renderer.xr.enabled=bo,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Ni,format:hn,colorSpace:$t,depthBuffer:!1},i=ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(r)),this._blurMaterial=T0(r,e,t)}return i}_compileMaterial(e){const t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,_o)}_sceneToCubeUV(e,t,n,i){const o=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(th),h.toneMapping=ui,h.autoClear=!1;const f=new Vn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Ae(new sn,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(th),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;Vr(i,_*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Rs||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Vr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,_o)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(i-r-1)%nh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ae(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let _=0;for(let E=0;E<Yi;++E){const C=E/v,b=Math.exp(-C*C/2);p.push(b),E===0?_+=b:E<m&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[i],A=3*y*(i>x-xs?i-x+xs:0),w=4*(this._cubeSize-y);Vr(t,A,w,3*y,2*y),c.setRenderTarget(t),c.render(u,_o)}}function w0(s){const e=[],t=[],n=[];let i=s;const r=s-xs+1+eh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-xs?c=eh[a-s+xs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,C=w>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(b,v*g*w),x.set(d,m*g*w);const M=[w,w,w,w,w,w];y.set(M,p*g*w)}const A=new Et;A.setAttribute("position",new dt(_,v)),A.setAttribute("uv",new dt(x,m)),A.setAttribute("faceIndex",new dt(y,p)),e.push(A),i>xs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ih(s,e,t){const n=new Tn(s,e,t);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function T0(s,e,t){const n=new Float32Array(Yi),i=new R(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function sh(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function rh(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Cc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function E0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===xa||c===Jo,h=c===Rs||c===Cs;if(l||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new tc(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new tc(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function A0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Tc("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R0(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){const A=_[x+0],w=_[x+1],E=_[x+2];d.push(A,w,w,E,E,A)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const A=x+0,w=x+1,E=x+2;d.push(A,w,w,E,E,A)}}else return;const m=new(Wu(d)?$u:ju)(d,1);m.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function C0(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<g;m++)this.render(d[m]/a,f[m]);else{v.multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}}function u(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_];for(let _=0;_<v.length;_++)t.update(p,n,v[_])}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function L0(s,e,t){const n=new WeakMap,i=new ut;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let A=o.attributes.position.count*y,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const E=new Float32Array(A*w*4*u),C=new Ec(E,A,w,u);C.type=Sn,C.needsUpdate=!0;const b=y*4;for(let L=0;L<u;L++){const z=p[L],F=_[L],V=x[L],q=A*w*4*L;for(let G=0;G<z.count;G++){const Z=G*b;g===!0&&(i.fromBufferAttribute(z,G),E[q+Z+0]=i.x,E[q+Z+1]=i.y,E[q+Z+2]=i.z,E[q+Z+3]=0),v===!0&&(i.fromBufferAttribute(F,G),E[q+Z+4]=i.x,E[q+Z+5]=i.y,E[q+Z+6]=i.z,E[q+Z+7]=0),m===!0&&(i.fromBufferAttribute(V,G),E[q+Z+8]=i.x,E[q+Z+9]=i.y,E[q+Z+10]=i.z,E[q+Z+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new ne(A,w)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function I0(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Pc extends kt{constructor(e,t,n,i,r,a,o,c,l,h=bs){if(h!==bs&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=Ji),n===void 0&&h===Ls&&(n=Ps),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Qu=new kt,ed=new Pc(1,1);ed.compareFunction=Gu;const td=new Ec,nd=new _p,id=new Zu,ah=[],oh=[],ch=new Float32Array(16),lh=new Float32Array(9),hh=new Float32Array(4);function zs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ah[i];if(r===void 0&&(r=new Float32Array(i),ah[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Oa(s,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function D0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function N0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function U0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function O0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function F0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;hh.set(n),s.uniformMatrix2fv(this.addr,!1,hh),Ht(t,n)}}function z0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;lh.set(n),s.uniformMatrix3fv(this.addr,!1,lh),Ht(t,n)}}function k0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;ch.set(n),s.uniformMatrix4fv(this.addr,!1,ch),Ht(t,n)}}function B0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function H0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function V0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function G0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function W0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function q0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function X0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function j0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function $0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?ed:Qu;t.setTexture2D(e||r,i)}function Y0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||nd,i)}function K0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||id,i)}function Z0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||td,i)}function J0(s){switch(s){case 5126:return D0;case 35664:return N0;case 35665:return U0;case 35666:return O0;case 35674:return F0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return B0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return q0;case 36295:return X0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Z0}}function Q0(s,e){s.uniform1fv(this.addr,e)}function ev(s,e){const t=zs(e,this.size,2);s.uniform2fv(this.addr,t)}function tv(s,e){const t=zs(e,this.size,3);s.uniform3fv(this.addr,t)}function nv(s,e){const t=zs(e,this.size,4);s.uniform4fv(this.addr,t)}function iv(s,e){const t=zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sv(s,e){const t=zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rv(s,e){const t=zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function av(s,e){s.uniform1iv(this.addr,e)}function ov(s,e){s.uniform2iv(this.addr,e)}function cv(s,e){s.uniform3iv(this.addr,e)}function lv(s,e){s.uniform4iv(this.addr,e)}function hv(s,e){s.uniform1uiv(this.addr,e)}function uv(s,e){s.uniform2uiv(this.addr,e)}function dv(s,e){s.uniform3uiv(this.addr,e)}function fv(s,e){s.uniform4uiv(this.addr,e)}function pv(s,e,t){const n=this.cache,i=e.length,r=Oa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Qu,r[a])}function mv(s,e,t){const n=this.cache,i=e.length,r=Oa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||nd,r[a])}function gv(s,e,t){const n=this.cache,i=e.length,r=Oa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||id,r[a])}function vv(s,e,t){const n=this.cache,i=e.length,r=Oa(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||td,r[a])}function xv(s){switch(s){case 5126:return Q0;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return vv}}class _v{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J0(t.type)}}class yv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}}class Mv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function uh(s,e){s.seq.push(e),s.map[e.id]=e}function Sv(s,e,t){const n=s.name,i=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),a=wo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){uh(t,l===void 0?new _v(o,s,e):new yv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Mv(o),uh(t,u)),t=u}}}class ua{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Sv(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function dh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const bv=37297;let wv=0;function Tv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Ev(s){const e=ot.getPrimaries(ot.workingColorSpace),t=ot.getPrimaries(s);let n;switch(e===t?n="":e===ba&&t===Sa?n="LinearDisplayP3ToLinearSRGB":e===Sa&&t===ba&&(n="LinearSRGBToLinearDisplayP3"),s){case $t:case Da:return[n,"LinearTransferOETF"];case Dt:case bc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function fh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Tv(s.getShaderSource(e),a)}else return i}function Av(s,e){const t=Ev(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Rv(s,e){let t;switch(e){case Sf:t="Linear";break;case bf:t="Reinhard";break;case wf:t="OptimizedCineon";break;case Tf:t="ACESFilmic";break;case Af:t="AgX";break;case Rf:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Cv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Pv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qs(s){return s!==""}function ph(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(s){return s.replace(Iv,Nv)}const Dv=new Map;function Nv(s,e){let t=Xe[e];if(t===void 0){const n=Dv.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}const Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(s){return s.replace(Uv,Ov)}function Ov(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function zv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function Bv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lu:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function Hv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Vv(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Fv(t),l=zv(t),h=kv(t),u=Bv(t),d=Hv(t),f=Cv(t),g=Pv(r),v=i.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ui?Rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Av("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=nc(a),a=ph(a,t),a=mh(a,t),o=nc(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+m+a,y=_+p+o,A=dh(i,i.VERTEX_SHADER,x),w=dh(i,i.FRAGMENT_SHADER,y);i.attachShader(v,A),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(L){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(A).trim(),V=i.getShaderInfoLog(w).trim();let q=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,w);else{const Z=fh(i,A,"vertex"),W=fh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Z+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(G=!1);G&&(L.diagnostics={runnable:q,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(A),i.deleteShader(w),C=new ua(i,v),b=Lv(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,bv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let Gv=0;class Wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qv(e),t.set(e,n)),n}}class qv{constructor(e){this.id=Gv++,this.code=e,this.usedTimes=0}}function Xv(s,e,t,n,i,r,a){const o=new Ac,c=new Wv,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,z,F){const V=z.fog,q=F.geometry,G=b.isMeshStandardMaterial?z.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),W=Z&&Z.mapping===Ia?Z.image.height:null,me=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=be!==void 0?be.length:0;let $e=0;q.morphAttributes.position!==void 0&&($e=1),q.morphAttributes.normal!==void 0&&($e=2),q.morphAttributes.color!==void 0&&($e=3);let st,X,se,Se;if(me){const gt=zn[me];st=gt.vertexShader,X=gt.fragmentShader}else st=b.vertexShader,X=b.fragmentShader,c.update(b),se=c.getVertexShaderID(b),Se=c.getFragmentShaderID(b);const le=s.getRenderTarget(),Ve=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,ke=!!b.map,D=!!b.matcap,$=!!Z,Q=!!b.aoMap,re=!!b.lightMap,te=!!b.bumpMap,ie=!!b.normalMap,ge=!!b.displacementMap,fe=!!b.emissiveMap,Be=!!b.metalnessMap,P=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,J=b.dispersion>0,K=b.iridescence>0,ee=b.sheen>0,Re=b.transmission>0,he=S&&!!b.anisotropyMap,de=H&&!!b.clearcoatMap,We=H&&!!b.clearcoatNormalMap,ae=H&&!!b.clearcoatRoughnessMap,Te=K&&!!b.iridescenceMap,Je=K&&!!b.iridescenceThicknessMap,Ne=ee&&!!b.sheenColorMap,pe=ee&&!!b.sheenRoughnessMap,Ye=!!b.specularMap,Qe=!!b.specularColorMap,At=!!b.specularIntensityMap,N=Re&&!!b.transmissionMap,ve=Re&&!!b.thicknessMap,j=!!b.gradientMap,Y=!!b.alphaMap,ce=b.alphaTest>0,Ue=!!b.alphaHash,rt=!!b.extensions;let Rt=ui;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Rt=s.toneMapping);const Vt={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:X,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&F.instanceColor!==null,instancingMorph:Ve&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:$t,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:D,envMap:$,envMapMode:$&&Z.mapping,envMapCubeUVHeight:W,aoMap:Q,lightMap:re,bumpMap:te,normalMap:ie,displacementMap:d&&ge,emissiveMap:fe,normalMapObjectSpace:ie&&b.normalMapType===Vf,normalMapTangentSpace:ie&&b.normalMapType===Vu,metalnessMap:Be,roughnessMap:P,anisotropy:S,anisotropyMap:he,clearcoat:H,clearcoatMap:de,clearcoatNormalMap:We,clearcoatRoughnessMap:ae,dispersion:J,iridescence:K,iridescenceMap:Te,iridescenceThicknessMap:Je,sheen:ee,sheenColorMap:Ne,sheenRoughnessMap:pe,specularMap:Ye,specularColorMap:Qe,specularIntensityMap:At,transmission:Re,transmissionMap:N,thicknessMap:ve,gradientMap:j,opaque:b.transparent===!1&&b.blending===Ss&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ce,alphaHash:Ue,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:Q&&v(b.aoMap.channel),lightMapUv:re&&v(b.lightMap.channel),bumpMapUv:te&&v(b.bumpMap.channel),normalMapUv:ie&&v(b.normalMap.channel),displacementMapUv:ge&&v(b.displacementMap.channel),emissiveMapUv:fe&&v(b.emissiveMap.channel),metalnessMapUv:Be&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:he&&v(b.anisotropyMap.channel),clearcoatMapUv:de&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(b.sheenRoughnessMap.channel),specularMapUv:Ye&&v(b.specularMap.channel),specularColorMapUv:Qe&&v(b.specularColorMap.channel),specularIntensityMapUv:At&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:ve&&v(b.thicknessMap.channel),alphaMapUv:Y&&v(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ie||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(ke||Y),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:$e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xt,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:rt&&b.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(M,b),x(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.doubleSided&&o.enable(10),M.flipSided&&o.enable(11),M.useDepthPacking&&o.enable(12),M.dithering&&o.enable(13),M.transmission&&o.enable(14),M.sheen&&o.enable(15),M.opaque&&o.enable(16),M.pointsUvs&&o.enable(17),M.decodeVideoTexture&&o.enable(18),M.alphaToCoverage&&o.enable(19),b.push(o.mask)}function y(b){const M=g[b.type];let L;if(M){const z=zn[M];L=Ku.clone(z.uniforms)}else L=b.uniforms;return L}function A(b,M){let L;for(let z=0,F=h.length;z<F;z++){const V=h[z];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Vv(s,M,b,r),h.push(L)),L}function w(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:C}}function jv(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function $v(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _h(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||$v),n.length>1&&n.sort(d||xh),i.length>1&&i.sort(d||xh)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Yv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new _h,s.set(n,[a])):i>=r.length?(a=new _h,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Kv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ye};break;case"SpotLight":t={position:new R,direction:new R,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Zv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Jv=0;function Qv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ex(s){const e=new Kv,t=Zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,r=new Me,a=new Me;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,x=0,y=0,A=0,w=0,E=0;l.sort(Qv);for(let b=0,M=l.length;b<M;b++){const L=l[b],z=L.color,F=L.intensity,V=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],F);E++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,W=t.get(L);W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=G,f++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(z).multiplyScalar(F),G.distance=V,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const Z=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,Z.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,L.castShadow){const W=t.get(L);W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=q,y++}v++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(z).multiplyScalar(F),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const Z=L.shadow,W=t.get(L);W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(F),G.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==A||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=A,C.numLightProbes=E,n.version=Jv++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const x=l[p];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function yh(s){const e=new ex(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tx(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new yh(s),e.set(i,[o])):r>=a.length?(o=new yh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Lc extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nx extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rx(s,e,t){let n=new Ua;const i=new ne,r=new ne,a=new ut,o=new Lc({depthPacking:Sc}),c=new nx,l={},h=t.maxTextureSize,u={[fi]:rn,[rn]:fi,[Xt]:Xt},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Et;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Li),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==ai&&this.type===ai,V=p===ai&&this.type!==ai;for(let q=0,G=w.length;q<G;q++){const Z=w[q],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const me=W.getFrameExtents();if(i.multiply(me),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/me.x),i.x=r.x*me.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/me.y),i.y=r.y*me.y,W.mapSize.y=r.y)),W.map===null||F===!0||V===!0){const _e=this.type!==ai?{minFilter:jt,magFilter:jt}:{};W.map!==null&&W.map.dispose(),W.map=new Tn(i.x,i.y,_e),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const be=W.getViewportCount();for(let _e=0;_e<be;_e++){const $e=W.getViewport(_e);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),z.viewport(a),W.updateMatrices(Z,_e),n=W.getFrustum(),y(E,C,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===ai&&_(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,L)};function _(w,E){const C=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Tn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,C,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,C,f,v,null)}function x(w,E,C,b){let M=null;const L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const z=M.uuid,F=E.uuid;let V=l[z];V===void 0&&(V={},l[z]=V);let q=V[F];q===void 0&&(q=M.clone(),V[F]=q,E.addEventListener("dispose",A)),M=q}if(M.visible=E.visible,M.wireframe=E.wireframe,b===ai?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=s.properties.get(M);z.light=C}return M}function y(w,E,C,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ai)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=e.update(w),V=w.material;if(Array.isArray(V)){const q=F.groups;for(let G=0,Z=q.length;G<Z;G++){const W=q[G],me=V[W.materialIndex];if(me&&me.visible){const be=x(w,me,b,M);w.onBeforeShadow(s,w,E,C,F,be,W),s.renderBufferDirect(C,null,F,be,w,W),w.onAfterShadow(s,w,E,C,F,be,W)}}}else if(V.visible){const q=x(w,V,b,M);w.onBeforeShadow(s,w,E,C,F,q,null),s.renderBufferDirect(C,null,F,q,w,null),w.onAfterShadow(s,w,E,C,F,q,null)}}const z=w.children;for(let F=0,V=z.length;F<V;F++)y(z[F],E,C,b,M)}function A(w){w.target.removeEventListener("dispose",A);for(const C in l){const b=l[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function ax(s){function e(){let N=!1;const ve=new ut;let j=null;const Y=new ut(0,0,0,0);return{setMask:function(ce){j!==ce&&!N&&(s.colorMask(ce,ce,ce,ce),j=ce)},setLocked:function(ce){N=ce},setClear:function(ce,Ue,rt,Rt,Vt){Vt===!0&&(ce*=Rt,Ue*=Rt,rt*=Rt),ve.set(ce,Ue,rt,Rt),Y.equals(ve)===!1&&(s.clearColor(ce,Ue,rt,Rt),Y.copy(ve))},reset:function(){N=!1,j=null,Y.set(-1,0,0,0)}}}function t(){let N=!1,ve=null,j=null,Y=null;return{setTest:function(ce){ce?Se(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(ce){ve!==ce&&!N&&(s.depthMask(ce),ve=ce)},setFunc:function(ce){if(j!==ce){switch(ce){case ff:s.depthFunc(s.NEVER);break;case pf:s.depthFunc(s.ALWAYS);break;case mf:s.depthFunc(s.LESS);break;case va:s.depthFunc(s.LEQUAL);break;case gf:s.depthFunc(s.EQUAL);break;case vf:s.depthFunc(s.GEQUAL);break;case xf:s.depthFunc(s.GREATER);break;case _f:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ce}},setLocked:function(ce){N=ce},setClear:function(ce){Y!==ce&&(s.clearDepth(ce),Y=ce)},reset:function(){N=!1,ve=null,j=null,Y=null}}}function n(){let N=!1,ve=null,j=null,Y=null,ce=null,Ue=null,rt=null,Rt=null,Vt=null;return{setTest:function(gt){N||(gt?Se(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(gt){ve!==gt&&!N&&(s.stencilMask(gt),ve=gt)},setFunc:function(gt,On,Fn){(j!==gt||Y!==On||ce!==Fn)&&(s.stencilFunc(gt,On,Fn),j=gt,Y=On,ce=Fn)},setOp:function(gt,On,Fn){(Ue!==gt||rt!==On||Rt!==Fn)&&(s.stencilOp(gt,On,Fn),Ue=gt,rt=On,Rt=Fn)},setLocked:function(gt){N=gt},setClear:function(gt){Vt!==gt&&(s.clearStencil(gt),Vt=gt)},reset:function(){N=!1,ve=null,j=null,Y=null,ce=null,Ue=null,rt=null,Rt=null,Vt=null}}}const i=new e,r=new t,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,m=null,p=null,_=null,x=null,y=null,A=null,w=new ye(0,0,0),E=0,C=!1,b=null,M=null,L=null,z=null,F=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=G>=1):Z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=G>=2);let W=null,me={};const be=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),$e=new ut().fromArray(be),st=new ut().fromArray(_e);function X(N,ve,j,Y){const ce=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(N,Ue),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<j;rt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(ve+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return Ue}const se={};se[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),se[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),se[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Se(s.DEPTH_TEST),r.setFunc(va),te(!1),ie(Qc),Se(s.CULL_FACE),Q(Li);function Se(N){l[N]!==!0&&(s.enable(N),l[N]=!0)}function le(N){l[N]!==!1&&(s.disable(N),l[N]=!1)}function Ve(N,ve){return h[N]!==ve?(s.bindFramebuffer(N,ve),h[N]=ve,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ve),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ge(N,ve){let j=d,Y=!1;if(N){j=u.get(ve),j===void 0&&(j=[],u.set(ve,j));const ce=N.textures;if(j.length!==ce.length||j[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,rt=ce.length;Ue<rt;Ue++)j[Ue]=s.COLOR_ATTACHMENT0+Ue;j.length=ce.length,Y=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Y=!0);Y&&s.drawBuffers(j)}function ke(N){return f!==N?(s.useProgram(N),f=N,!0):!1}const D={[$i]:s.FUNC_ADD,[Zd]:s.FUNC_SUBTRACT,[Jd]:s.FUNC_REVERSE_SUBTRACT};D[Qd]=s.MIN,D[Pu]=s.MAX;const $={[ef]:s.ZERO,[la]:s.ONE,[tf]:s.SRC_COLOR,[Zo]:s.SRC_ALPHA,[cf]:s.SRC_ALPHA_SATURATE,[af]:s.DST_COLOR,[sf]:s.DST_ALPHA,[nf]:s.ONE_MINUS_SRC_COLOR,[ga]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[rf]:s.ONE_MINUS_DST_ALPHA,[lf]:s.CONSTANT_COLOR,[hf]:s.ONE_MINUS_CONSTANT_COLOR,[uf]:s.CONSTANT_ALPHA,[df]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(N,ve,j,Y,ce,Ue,rt,Rt,Vt,gt){if(N===Li){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(Se(s.BLEND),g=!0),N!==Ko){if(N!==v||gt!==C){if((m!==$i||x!==$i)&&(s.blendEquation(s.FUNC_ADD),m=$i,x=$i),gt)switch(N){case Ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFunc(s.ONE,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}p=null,_=null,y=null,A=null,w.set(0,0,0),E=0,v=N,C=gt}return}ce=ce||ve,Ue=Ue||j,rt=rt||Y,(ve!==m||ce!==x)&&(s.blendEquationSeparate(D[ve],D[ce]),m=ve,x=ce),(j!==p||Y!==_||Ue!==y||rt!==A)&&(s.blendFuncSeparate($[j],$[Y],$[Ue],$[rt]),p=j,_=Y,y=Ue,A=rt),(Rt.equals(w)===!1||Vt!==E)&&(s.blendColor(Rt.r,Rt.g,Rt.b,Vt),w.copy(Rt),E=Vt),v=N,C=!1}function re(N,ve){N.side===Xt?le(s.CULL_FACE):Se(s.CULL_FACE);let j=N.side===rn;ve&&(j=!j),te(j),N.blending===Ss&&N.transparent===!1?Q(Li):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),i.setMask(N.colorWrite);const Y=N.stencilWrite;a.setTest(Y),Y&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(N){b!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),b=N)}function ie(N){N!==Yd?(Se(s.CULL_FACE),N!==M&&(N===Qc?s.cullFace(s.BACK):N===Kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),M=N}function ge(N){N!==L&&(q&&s.lineWidth(N),L=N)}function fe(N,ve,j){N?(Se(s.POLYGON_OFFSET_FILL),(z!==ve||F!==j)&&(s.polygonOffset(ve,j),z=ve,F=j)):le(s.POLYGON_OFFSET_FILL)}function Be(N){N?Se(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+V-1),W!==N&&(s.activeTexture(N),W=N)}function S(N,ve,j){j===void 0&&(W===null?j=s.TEXTURE0+V-1:j=W);let Y=me[j];Y===void 0&&(Y={type:void 0,texture:void 0},me[j]=Y),(Y.type!==N||Y.texture!==ve)&&(W!==j&&(s.activeTexture(j),W=j),s.bindTexture(N,ve||se[N]),Y.type=N,Y.texture=ve)}function H(){const N=me[W];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function We(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(N){$e.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),$e.copy(N))}function pe(N){st.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),st.copy(N))}function Ye(N,ve){let j=c.get(ve);j===void 0&&(j=new WeakMap,c.set(ve,j));let Y=j.get(N);Y===void 0&&(Y=s.getUniformBlockIndex(ve,N.name),j.set(N,Y))}function Qe(N,ve){const Y=c.get(ve).get(N);o.get(ve)!==Y&&(s.uniformBlockBinding(ve,Y,N.__bindingPointIndex),o.set(ve,Y))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},W=null,me={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,m=null,p=null,_=null,x=null,y=null,A=null,w=new ye(0,0,0),E=0,C=!1,b=null,M=null,L=null,z=null,F=null,$e.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:Se,disable:le,bindFramebuffer:Ve,drawBuffers:Ge,useProgram:ke,setBlending:Q,setMaterial:re,setFlipSided:te,setCullFace:ie,setLineWidth:ge,setPolygonOffset:fe,setScissorTest:Be,activeTexture:P,bindTexture:S,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:Te,texImage3D:Je,updateUBOMapping:Ye,uniformBlockBinding:Qe,texStorage2D:We,texStorage3D:ae,texSubImage2D:ee,texSubImage3D:Re,compressedTexSubImage2D:he,compressedTexSubImage3D:de,scissor:Ne,viewport:pe,reset:At}}function ox(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):hr("canvas")}function v(P,S,H){let J=1;const K=Be(P);if((K.width>H||K.height>H)&&(J=H/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(J*K.width),Re=Math.floor(J*K.height);u===void 0&&(u=g(ee,Re));const he=S?g(ee,Re):u;return he.width=ee,he.height=Re,he.getContext("2d").drawImage(P,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ee+"x"+Re+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==jt&&P.minFilter!==Nt}function p(P){s.generateMipmap(P)}function _(P,S,H,J,K=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=S;if(S===s.RED&&(H===s.FLOAT&&(ee=s.R32F),H===s.HALF_FLOAT&&(ee=s.R16F),H===s.UNSIGNED_BYTE&&(ee=s.R8)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.R8UI),H===s.UNSIGNED_SHORT&&(ee=s.R16UI),H===s.UNSIGNED_INT&&(ee=s.R32UI),H===s.BYTE&&(ee=s.R8I),H===s.SHORT&&(ee=s.R16I),H===s.INT&&(ee=s.R32I)),S===s.RG&&(H===s.FLOAT&&(ee=s.RG32F),H===s.HALF_FLOAT&&(ee=s.RG16F),H===s.UNSIGNED_BYTE&&(ee=s.RG8)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RG8UI),H===s.UNSIGNED_SHORT&&(ee=s.RG16UI),H===s.UNSIGNED_INT&&(ee=s.RG32UI),H===s.BYTE&&(ee=s.RG8I),H===s.SHORT&&(ee=s.RG16I),H===s.INT&&(ee=s.RG32I)),S===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),S===s.RGBA){const Re=K?Ma:ot.getTransfer(J);H===s.FLOAT&&(ee=s.RGBA32F),H===s.HALF_FLOAT&&(ee=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ee=Re===_t?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,S){let H;return P?S===null||S===Ji||S===Ps?H=s.DEPTH24_STENCIL8:S===Sn?H=s.DEPTH32F_STENCIL8:S===ya&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===Ps?H=s.DEPTH_COMPONENT24:S===Sn?H=s.DEPTH_COMPONENT32F:S===ya&&(H=s.DEPTH_COMPONENT16),H}function y(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Nt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){const S=P.target;S.removeEventListener("dispose",A),E(S),S.isVideoTexture&&h.delete(S)}function w(P){const S=P.target;S.removeEventListener("dispose",w),b(S)}function E(P){const S=n.get(P);if(S.__webglInit===void 0)return;const H=P.source,J=d.get(H);if(J){const K=J[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&C(P),Object.keys(J).length===0&&d.delete(H)}n.remove(P)}function C(P){const S=n.get(P);s.deleteTexture(S.__webglTexture);const H=P.source,J=d.get(H);delete J[S.__cacheKey],a.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let K=0;K<S.__webglFramebuffer[J].length;K++)s.deleteFramebuffer(S.__webglFramebuffer[J][K]);else s.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)s.deleteFramebuffer(S.__webglFramebuffer[J]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=P.textures;for(let J=0,K=H.length;J<K;J++){const ee=n.get(H[J]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(P)}let M=0;function L(){M=0}function z(){const P=M;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),M+=1,P}function F(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){const H=n.get(P);if(P.isVideoTexture&&ge(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(H,P,S);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function q(P,S){const H=n.get(P);if(P.version>0&&H.__version!==P.version){st(H,P,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function G(P,S){const H=n.get(P);if(P.version>0&&H.__version!==P.version){st(H,P,S);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function Z(P,S){const H=n.get(P);if(P.version>0&&H.__version!==P.version){X(H,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}const W={[En]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[_a]:s.MIRRORED_REPEAT},me={[jt]:s.NEAREST,[Du]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},be={[Gf]:s.NEVER,[Yf]:s.ALWAYS,[Wf]:s.LESS,[Gu]:s.LEQUAL,[qf]:s.EQUAL,[$f]:s.GEQUAL,[Xf]:s.GREATER,[jf]:s.NOTEQUAL};function _e(P,S){if(S.type===Sn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Nt||S.magFilter===ha||S.magFilter===Js||S.magFilter===Hn||S.minFilter===Nt||S.minFilter===ha||S.minFilter===Js||S.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,W[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,W[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,W[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,me[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==Js&&S.minFilter!==Hn||S.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $e(P,S){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));const J=S.source;let K=d.get(J);K===void 0&&(K={},d.set(J,K));const ee=F(S);if(ee!==P.__cacheKey){K[ee]===void 0&&(K[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),K[ee].usedTimes++;const Re=K[P.__cacheKey];Re!==void 0&&(K[P.__cacheKey].usedTimes--,Re.usedTimes===0&&C(S)),P.__cacheKey=ee,P.__webglTexture=K[ee].texture}return H}function st(P,S,H){let J=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=s.TEXTURE_3D);const K=$e(P,S),ee=S.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+H);const Re=n.get(ee);if(ee.version!==Re.__version||K===!0){t.activeTexture(s.TEXTURE0+H);const he=ot.getPrimaries(ot.workingColorSpace),de=S.colorSpace===Ai?null:ot.getPrimaries(S.colorSpace),We=S.colorSpace===Ai||he===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ae=v(S.image,!1,i.maxTextureSize);ae=fe(S,ae);const Te=r.convert(S.format,S.colorSpace),Je=r.convert(S.type);let Ne=_(S.internalFormat,Te,Je,S.colorSpace,S.isVideoTexture);_e(J,S);let pe;const Ye=S.mipmaps,Qe=S.isVideoTexture!==!0,At=Re.__version===void 0||K===!0,N=ee.dataReady,ve=y(S,ae);if(S.isDepthTexture)Ne=x(S.format===Ls,S.type),At&&(Qe?t.texStorage2D(s.TEXTURE_2D,1,Ne,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ne,ae.width,ae.height,0,Te,Je,null));else if(S.isDataTexture)if(Ye.length>0){Qe&&At&&t.texStorage2D(s.TEXTURE_2D,ve,Ne,Ye[0].width,Ye[0].height);for(let j=0,Y=Ye.length;j<Y;j++)pe=Ye[j],Qe?N&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,pe.width,pe.height,Te,Je,pe.data):t.texImage2D(s.TEXTURE_2D,j,Ne,pe.width,pe.height,0,Te,Je,pe.data);S.generateMipmaps=!1}else Qe?(At&&t.texStorage2D(s.TEXTURE_2D,ve,Ne,ae.width,ae.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Te,Je,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ne,ae.width,ae.height,0,Te,Je,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qe&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Ne,Ye[0].width,Ye[0].height,ae.depth);for(let j=0,Y=Ye.length;j<Y;j++)if(pe=Ye[j],S.format!==hn)if(Te!==null)if(Qe){if(N)if(S.layerUpdates.size>0){for(const ce of S.layerUpdates){const Ue=pe.width*pe.height;t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,ce,pe.width,pe.height,1,Te,pe.data.slice(Ue*ce,Ue*(ce+1)),0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,pe.width,pe.height,ae.depth,Te,pe.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ne,pe.width,pe.height,ae.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,pe.width,pe.height,ae.depth,Te,Je,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ne,pe.width,pe.height,ae.depth,0,Te,Je,pe.data)}else{Qe&&At&&t.texStorage2D(s.TEXTURE_2D,ve,Ne,Ye[0].width,Ye[0].height);for(let j=0,Y=Ye.length;j<Y;j++)pe=Ye[j],S.format!==hn?Te!==null?Qe?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,pe.width,pe.height,Te,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ne,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?N&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,pe.width,pe.height,Te,Je,pe.data):t.texImage2D(s.TEXTURE_2D,j,Ne,pe.width,pe.height,0,Te,Je,pe.data)}else if(S.isDataArrayTexture)if(Qe){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Ne,ae.width,ae.height,ae.depth),N)if(S.layerUpdates.size>0){let j;switch(Je){case s.UNSIGNED_BYTE:switch(Te){case s.ALPHA:j=1;break;case s.LUMINANCE:j=1;break;case s.LUMINANCE_ALPHA:j=2;break;case s.RGB:j=3;break;case s.RGBA:j=4;break;default:throw new Error(`Unknown texel size for format ${Te}.`)}break;case s.UNSIGNED_SHORT_4_4_4_4:case s.UNSIGNED_SHORT_5_5_5_1:case s.UNSIGNED_SHORT_5_6_5:j=1;break;default:throw new Error(`Unknown texel size for type ${Je}.`)}const Y=ae.width*ae.height*j;for(const ce of S.layerUpdates)t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,ae.width,ae.height,1,Te,Je,ae.data.slice(Y*ce,Y*(ce+1)));S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,Je,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,ae.width,ae.height,ae.depth,0,Te,Je,ae.data);else if(S.isData3DTexture)Qe?(At&&t.texStorage3D(s.TEXTURE_3D,ve,Ne,ae.width,ae.height,ae.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,Je,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,ae.width,ae.height,ae.depth,0,Te,Je,ae.data);else if(S.isFramebufferTexture){if(At)if(Qe)t.texStorage2D(s.TEXTURE_2D,ve,Ne,ae.width,ae.height);else{let j=ae.width,Y=ae.height;for(let ce=0;ce<ve;ce++)t.texImage2D(s.TEXTURE_2D,ce,Ne,j,Y,0,Te,Je,null),j>>=1,Y>>=1}}else if(Ye.length>0){if(Qe&&At){const j=Be(Ye[0]);t.texStorage2D(s.TEXTURE_2D,ve,Ne,j.width,j.height)}for(let j=0,Y=Ye.length;j<Y;j++)pe=Ye[j],Qe?N&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Te,Je,pe):t.texImage2D(s.TEXTURE_2D,j,Ne,Te,Je,pe);S.generateMipmaps=!1}else if(Qe){if(At){const j=Be(ae);t.texStorage2D(s.TEXTURE_2D,ve,Ne,j.width,j.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Je,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Te,Je,ae);m(S)&&p(J),Re.__version=ee.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function X(P,S,H){if(S.image.length!==6)return;const J=$e(P,S),K=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);const ee=n.get(K);if(K.version!==ee.__version||J===!0){t.activeTexture(s.TEXTURE0+H);const Re=ot.getPrimaries(ot.workingColorSpace),he=S.colorSpace===Ai?null:ot.getPrimaries(S.colorSpace),de=S.colorSpace===Ai||Re===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const We=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let Y=0;Y<6;Y++)!We&&!ae?Te[Y]=v(S.image[Y],!0,i.maxCubemapSize):Te[Y]=ae?S.image[Y].image:S.image[Y],Te[Y]=fe(S,Te[Y]);const Je=Te[0],Ne=r.convert(S.format,S.colorSpace),pe=r.convert(S.type),Ye=_(S.internalFormat,Ne,pe,S.colorSpace),Qe=S.isVideoTexture!==!0,At=ee.__version===void 0||J===!0,N=K.dataReady;let ve=y(S,Je);_e(s.TEXTURE_CUBE_MAP,S);let j;if(We){Qe&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Ye,Je.width,Je.height);for(let Y=0;Y<6;Y++){j=Te[Y].mipmaps;for(let ce=0;ce<j.length;ce++){const Ue=j[ce];S.format!==hn?Ne!==null?Qe?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,0,0,Ue.width,Ue.height,Ne,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,Ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,0,0,Ue.width,Ue.height,Ne,pe,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,Ye,Ue.width,Ue.height,0,Ne,pe,Ue.data)}}}else{if(j=S.mipmaps,Qe&&At){j.length>0&&ve++;const Y=Be(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Ye,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ae){Qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Te[Y].width,Te[Y].height,Ne,pe,Te[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ye,Te[Y].width,Te[Y].height,0,Ne,pe,Te[Y].data);for(let ce=0;ce<j.length;ce++){const rt=j[ce].image[Y].image;Qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,0,0,rt.width,rt.height,Ne,pe,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,Ye,rt.width,rt.height,0,Ne,pe,rt.data)}}else{Qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ne,pe,Te[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ye,Ne,pe,Te[Y]);for(let ce=0;ce<j.length;ce++){const Ue=j[ce];Qe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,0,0,Ne,pe,Ue.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,Ye,Ne,pe,Ue.image[Y])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),ee.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function se(P,S,H,J,K,ee){const Re=r.convert(H.format,H.colorSpace),he=r.convert(H.type),de=_(H.internalFormat,Re,he,H.colorSpace);if(!n.get(S).__hasExternalTextures){const ae=Math.max(1,S.width>>ee),Te=Math.max(1,S.height>>ee);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,ee,de,ae,Te,S.depth,0,Re,he,null):t.texImage2D(K,ee,de,ae,Te,0,Re,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ie(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,K,n.get(H).__webglTexture,0,te(S)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,K,n.get(H).__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(P,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){const J=S.depthTexture,K=J&&J.isDepthTexture?J.type:null,ee=x(S.stencilBuffer,K),Re=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=te(S);ie(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,ee,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ee,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,P)}else{const J=S.textures;for(let K=0;K<J.length;K++){const ee=J[K],Re=r.convert(ee.format,ee.colorSpace),he=r.convert(ee.type),de=_(ee.internalFormat,Re,he,ee.colorSpace),We=te(S);H&&ie(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,de,S.width,S.height):ie(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,de,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,de,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const J=n.get(S.depthTexture).__webglTexture,K=te(S);if(S.depthTexture.format===bs)ie(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(S.depthTexture.format===Ls)ie(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ve(P){const S=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");le(S.__webglFramebuffer,P)}else if(H){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]=s.createRenderbuffer(),Se(S.__webglDepthbuffer[J],P,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Se(S.__webglDepthbuffer,P,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(P,S,H){const J=n.get(P);S!==void 0&&se(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ve(P)}function ke(P){const S=P.texture,H=n.get(P),J=n.get(S);P.addEventListener("dispose",w);const K=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Re=K.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=S.version,a.memory.textures++),ee){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let de=0;de<S.mipmaps.length;de++)H.__webglFramebuffer[he][de]=s.createFramebuffer()}else H.__webglFramebuffer[he]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)H.__webglFramebuffer[he]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Re)for(let he=0,de=K.length;he<de;he++){const We=n.get(K[he]);We.__webglTexture===void 0&&(We.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ie(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){const de=K[he];H.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[he]);const We=r.convert(de.format,de.colorSpace),ae=r.convert(de.type),Te=_(de.internalFormat,We,ae,de.colorSpace,P.isXRRenderTarget===!0),Je=te(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Te,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,H.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),_e(s.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)se(H.__webglFramebuffer[he][de],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else se(H.__webglFramebuffer[he],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let he=0,de=K.length;he<de;he++){const We=K[he],ae=n.get(We);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),_e(s.TEXTURE_2D,We),se(H.__webglFramebuffer,P,We,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),m(We)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),_e(he,S),S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)se(H.__webglFramebuffer[de],P,S,s.COLOR_ATTACHMENT0,he,de);else se(H.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,he,0);m(S)&&p(he),t.unbindTexture()}P.depthBuffer&&Ve(P)}function D(P){const S=P.textures;for(let H=0,J=S.length;H<J;H++){const K=S[H];if(m(K)){const ee=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Re=n.get(K).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}const $=[],Q=[];function re(P){if(P.samples>0){if(ie(P)===!1){const S=P.textures,H=P.width,J=P.height;let K=s.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(P),he=S.length>1;if(he)for(let de=0;de<S.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let de=0;de<S.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[de]);const We=n.get(S[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,We,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,K,s.NEAREST),c===!0&&($.length=0,Q.length=0,$.push(s.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.resolveDepthBuffer===!1&&($.push(ee),Q.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let de=0;de<S.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,Re.__webglColorRenderbuffer[de]);const We=n.get(S[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,We,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function te(P){return Math.min(i.maxSamples,P.samples)}function ie(P){const S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ge(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function fe(P,S){const H=P.colorSpace,J=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==$t&&H!==Ai&&(ot.getTransfer(H)===_t?(J!==hn||K!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=G,this.setTextureCube=Z,this.rebindTextures=Ge,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ie}function cx(s,e){function t(n,i=Ai){let r;const a=ot.getTransfer(i);if(n===pi)return s.UNSIGNED_BYTE;if(n===Uu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ou)return s.UNSIGNED_SHORT_5_5_5_1;if(n===If)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return s.BYTE;if(n===Lf)return s.SHORT;if(n===ya)return s.UNSIGNED_SHORT;if(n===Nu)return s.INT;if(n===Ji)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===Ni)return s.HALF_FLOAT;if(n===Df)return s.ALPHA;if(n===Nf)return s.RGB;if(n===hn)return s.RGBA;if(n===Uf)return s.LUMINANCE;if(n===Of)return s.LUMINANCE_ALPHA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Ls)return s.DEPTH_STENCIL;if(n===Fu)return s.RED;if(n===zu)return s.RED_INTEGER;if(n===Ff)return s.RG;if(n===ku)return s.RG_INTEGER;if(n===Bu)return s.RGBA_INTEGER;if(n===$a||n===Ya||n===Ka||n===Za)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===cl||n===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===cl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===wl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zf||n===El||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class lx extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ot extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hx={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new cn({vertexShader:ux,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}}class px extends Fs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new fx,m=t.getContextAttributes();let p=null,_=null;const x=[],y=[],A=new ne;let w=null;const E=new Zt;E.layers.enable(1),E.viewport=new ut;const C=new Zt;C.layers.enable(2),C.viewport=new ut;const b=[E,C],M=new lx;M.layers.enable(1),M.layers.enable(2);let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=x[X];return se===void 0&&(se=new To,x[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=x[X];return se===void 0&&(se=new To,x[X]=se),se.getGripSpace()},this.getHand=function(X){let se=x[X];return se===void 0&&(se=new To,x[X]=se),se.getHandSpace()};function F(X){const se=y.indexOf(X.inputSource);if(se===-1)return;const Se=x[se];Se!==void 0&&(Se.update(X.inputSource,X.frame,l||a),Se.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",q);for(let X=0;X<x.length;X++){const se=y[X];se!==null&&(y[X]=null,x[X].disconnect(se))}L=null,z=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Tn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,Se=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Ls:bs,Se=m.stencil?Ps:Ji);const Ve={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Tn(d.textureWidth,d.textureHeight,{format:hn,type:pi,depthTexture:new Pc(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function q(X){for(let se=0;se<X.removed.length;se++){const Se=X.removed[se],le=y.indexOf(Se);le>=0&&(y[le]=null,x[le].disconnect(Se))}for(let se=0;se<X.added.length;se++){const Se=X.added[se];let le=y.indexOf(Se);if(le===-1){for(let Ge=0;Ge<x.length;Ge++)if(Ge>=y.length){y.push(Se),le=Ge;break}else if(y[Ge]===null){y[Ge]=Se,le=Ge;break}if(le===-1)break}const Ve=x[le];Ve&&Ve.connect(Se)}}const G=new R,Z=new R;function W(X,se,Se){G.setFromMatrixPosition(se.matrixWorld),Z.setFromMatrixPosition(Se.matrixWorld);const le=G.distanceTo(Z),Ve=se.projectionMatrix.elements,Ge=Se.projectionMatrix.elements,ke=Ve[14]/(Ve[10]-1),D=Ve[14]/(Ve[10]+1),$=(Ve[9]+1)/Ve[5],Q=(Ve[9]-1)/Ve[5],re=(Ve[8]-1)/Ve[0],te=(Ge[8]+1)/Ge[0],ie=ke*re,ge=ke*te,fe=le/(-re+te),Be=fe*-re;se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Be),X.translateZ(fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const P=ke+fe,S=D+fe,H=ie-Be,J=ge+(le-Be),K=$*D/S*P,ee=Q*D/S*P;X.projectionMatrix.makePerspective(H,J,K,ee,P,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function me(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;v.texture!==null&&(X.near=v.depthNear,X.far=v.depthFar),M.near=C.near=E.near=X.near,M.far=C.far=E.far=X.far,(L!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,z=M.far,E.near=L,E.far=z,C.near=L,C.far=z,E.updateProjectionMatrix(),C.updateProjectionMatrix(),X.updateProjectionMatrix());const se=X.parent,Se=M.cameras;me(M,se);for(let le=0;le<Se.length;le++)me(Se[le],se);Se.length===2?W(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),be(X,M,se)};function be(X,se,Se){Se===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(Se.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let _e=null;function $e(X,se){if(h=se.getViewerPose(l||a),g=se,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let le=!1;Se.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Ge=0;Ge<Se.length;Ge++){const ke=Se[Ge];let D=null;if(f!==null)D=f.getViewport(ke);else{const Q=u.getViewSubImage(d,ke);D=Q.viewport,Ge===0&&(e.setRenderTargetTextures(_,Q.colorTexture,d.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(_))}let $=b[Ge];$===void 0&&($=new Zt,$.layers.enable(Ge),$.viewport=new ut,b[Ge]=$),$.matrix.fromArray(ke.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ke.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(D.x,D.y,D.width,D.height),Ge===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push($)}const Ve=i.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")){const Ge=u.getDepthInformation(Se[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(e,Ge,i.renderState)}}for(let Se=0;Se<x.length;Se++){const le=y[Se],Ve=x[Se];le!==null&&Ve!==void 0&&Ve.update(le,se,l||a)}_e&&_e(X,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const st=new Ju;st.setAnimationLoop($e),this.setAnimationLoop=function(X){_e=X},this.dispose=function(){}}}const Vi=new an,mx=new Me;function gx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,Vi.copy(y),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(Vi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vx(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(_,A);const w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){const x=u();_.__bindingPointIndex=x;const y=s.createBuffer(),A=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],y=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=y.length;w<E;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=C.length;b<M;b++){const L=C[b];if(f(L,w,b,A)===!0){const z=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let q=0;q<F.length;q++){const G=F[q],Z=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,z+V,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,V),V+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,y,A){const w=_.value,E=x+"_"+y;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{const C=A[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(_){const x=_.uniforms;let y=0;const A=16;for(let E=0,C=x.length;E<C;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,L=b.length;M<L;M++){const z=b[M],F=Array.isArray(z.value)?z.value:[z.value];for(let V=0,q=F.length;V<q;V++){const G=F[V],Z=v(G),W=y%A;W!==0&&A-W<Z.boundary&&(y+=A-W),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=Z.storage}}}const w=y%A;return w>0&&(y+=A-w),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class xx{constructor(e={}){const{canvas:t=dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=ui,this.toneMappingExposure=1;const x=this;let y=!1,A=0,w=0,E=null,C=-1,b=null;const M=new ut,L=new ut;let z=null;const F=new ye(0);let V=0,q=t.width,G=t.height,Z=1,W=null,me=null;const be=new ut(0,0,q,G),_e=new ut(0,0,q,G);let $e=!1;const st=new Ua;let X=!1,se=!1;const Se=new Me,le=new R,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ke(){return E===null?Z:1}let D=n;function $(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yc}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",Y,!1),D===null){const U="webgl2";if(D=$(U,T),D===null)throw $(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,re,te,ie,ge,fe,Be,P,S,H,J,K,ee,Re,he,de,We,ae,Te,Je,Ne,pe,Ye,Qe;function At(){Q=new A0(D),Q.init(),pe=new cx(D,Q),re=new M0(D,Q,e,pe),te=new ax(D),ie=new P0(D),ge=new jv,fe=new ox(D,Q,te,ge,re,pe,ie),Be=new b0(x),P=new E0(x),S=new Fp(D),Ye=new _0(D,S),H=new R0(D,S,ie,Ye),J=new I0(D,H,S,ie),Te=new L0(D,re,fe),de=new S0(ge),K=new Xv(x,Be,P,Q,re,Ye,de),ee=new gx(x,ge),Re=new Yv,he=new tx(Q),ae=new x0(x,Be,P,te,J,d,c),We=new rx(x,J,re),Qe=new vx(D,ie,re,te),Je=new y0(D,Q,ie),Ne=new C0(D,Q,ie),ie.programs=K.programs,x.capabilities=re,x.extensions=Q,x.properties=ge,x.renderLists=Re,x.shadowMap=We,x.state=te,x.info=ie}At();const N=new px(x,D);this.xr=N,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(q,G,!1))},this.getSize=function(T){return T.set(q,G)},this.setSize=function(T,U,k=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,G=U,t.width=Math.floor(T*Z),t.height=Math.floor(U*Z),k===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(q*Z,G*Z).floor()},this.setDrawingBufferSize=function(T,U,k){q=T,G=U,Z=k,t.width=Math.floor(T*k),t.height=Math.floor(U*k),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,U,k,B){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,U,k,B),te.viewport(M.copy(be).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(_e)},this.setScissor=function(T,U,k,B){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,U,k,B),te.scissor(L.copy(_e).multiplyScalar(Z).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){te.setScissorTest($e=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(T=!0,U=!0,k=!0){let B=0;if(T){let O=!1;if(E!==null){const oe=E.texture.format;O=oe===Bu||oe===ku||oe===zu}if(O){const oe=E.texture.type,xe=oe===pi||oe===Ji||oe===ya||oe===Ps||oe===Uu||oe===Ou,we=ae.getClearColor(),Ee=ae.getClearAlpha(),Ie=we.r,De=we.g,Le=we.b;xe?(f[0]=Ie,f[1]=De,f[2]=Le,f[3]=Ee,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=Ie,g[1]=De,g[2]=Le,g[3]=Ee,D.clearBufferiv(D.COLOR,0,g))}else B|=D.COLOR_BUFFER_BIT}U&&(B|=D.DEPTH_BUFFER_BIT),k&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",Y,!1),Re.dispose(),he.dispose(),ge.dispose(),Be.dispose(),P.dispose(),J.dispose(),Ye.dispose(),Qe.dispose(),K.dispose(),N.dispose(),N.removeEventListener("sessionstart",On),N.removeEventListener("sessionend",Fn),Ui.stop()};function ve(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const T=ie.autoReset,U=We.enabled,k=We.autoUpdate,B=We.needsUpdate,O=We.type;At(),ie.autoReset=T,We.enabled=U,We.autoUpdate=k,We.needsUpdate=B,We.type=O}function Y(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){const U=T.target;U.removeEventListener("dispose",ce),Ue(U)}function Ue(T){rt(T),ge.remove(T)}function rt(T){const U=ge.get(T).programs;U!==void 0&&(U.forEach(function(k){K.releaseProgram(k)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,k,B,O,oe){U===null&&(U=Ve);const xe=O.isMesh&&O.matrixWorld.determinant()<0,we=qd(T,U,k,B,O);te.setMaterial(B,xe);let Ee=k.index,Ie=1;if(B.wireframe===!0){if(Ee=H.getWireframeAttribute(k),Ee===void 0)return;Ie=2}const De=k.drawRange,Le=k.attributes.position;let lt=De.start*Ie,wt=(De.start+De.count)*Ie;oe!==null&&(lt=Math.max(lt,oe.start*Ie),wt=Math.min(wt,(oe.start+oe.count)*Ie)),Ee!==null?(lt=Math.max(lt,0),wt=Math.min(wt,Ee.count)):Le!=null&&(lt=Math.max(lt,0),wt=Math.min(wt,Le.count));const Tt=wt-lt;if(Tt<0||Tt===1/0)return;Ye.setup(O,B,we,k,Ee);let un,ft=Je;if(Ee!==null&&(un=S.get(Ee),ft=Ne,ft.setIndex(un)),O.isMesh)B.wireframe===!0?(te.setLineWidth(B.wireframeLinewidth*ke()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(O.isLine){let Ce=B.linewidth;Ce===void 0&&(Ce=1),te.setLineWidth(Ce*ke()),O.isLineSegments?ft.setMode(D.LINES):O.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else O.isPoints?ft.setMode(D.POINTS):O.isSprite&&ft.setMode(D.TRIANGLES);if(O.isBatchedMesh)O._multiDrawInstances!==null?ft.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances):ft.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)ft.renderInstances(lt,Tt,O.count);else if(k.isInstancedBufferGeometry){const Ce=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Qt=Math.min(k.instanceCount,Ce);ft.renderInstances(lt,Tt,Qt)}else ft.render(lt,Tt)};function Rt(T,U,k){T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,yr(T,U,k),T.side=fi,T.needsUpdate=!0,yr(T,U,k),T.side=Xt):yr(T,U,k)}this.compile=function(T,U,k=null){k===null&&(k=T),m=he.get(k),m.init(U),_.push(m),k.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),T!==k&&T.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const B=new Set;return T.traverse(function(O){const oe=O.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){const we=oe[xe];Rt(we,k,O),B.add(we)}else Rt(oe,k,O),B.add(oe)}),_.pop(),m=null,B},this.compileAsync=function(T,U,k=null){const B=this.compile(T,U,k);return new Promise(O=>{function oe(){if(B.forEach(function(xe){ge.get(xe).currentProgram.isReady()&&B.delete(xe)}),B.size===0){O(T);return}setTimeout(oe,10)}Q.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Vt=null;function gt(T){Vt&&Vt(T)}function On(){Ui.stop()}function Fn(){Ui.start()}const Ui=new Ju;Ui.setAnimationLoop(gt),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(T){Vt=T,N.setAnimationLoop(T),T===null?Ui.stop():Ui.start()},N.addEventListener("sessionstart",On),N.addEventListener("sessionend",Fn),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(U),U=N.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,E),m=he.get(T,_.length),m.init(U),_.push(m),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),st.setFromProjectionMatrix(Se),se=this.localClippingEnabled,X=de.init(this.clippingPlanes,se),v=Re.get(T,p.length),v.init(),p.push(v),N.enabled===!0&&N.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Wa(oe,U,-1/0,x.sortObjects)}Wa(T,U,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,me),Ge=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Ge&&ae.addToRenderList(v,T),this.info.render.frame++,X===!0&&de.beginShadows();const k=m.state.shadowsArray;We.render(k,T,U),X===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=v.opaque,O=v.transmissive;if(m.setupLights(),U.isArrayCamera){const oe=U.cameras;if(O.length>0)for(let xe=0,we=oe.length;xe<we;xe++){const Ee=oe[xe];$c(B,O,T,Ee)}Ge&&ae.render(T);for(let xe=0,we=oe.length;xe<we;xe++){const Ee=oe[xe];jc(v,T,Ee,Ee.viewport)}}else O.length>0&&$c(B,O,T,U),Ge&&ae.render(T),jc(v,T,U);E!==null&&(fe.updateMultisampleRenderTarget(E),fe.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(x,T,U),Ye.resetDefaultState(),C=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],X===!0&&de.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Wa(T,U,k,B){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||st.intersectsSprite(T)){B&&le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);const xe=J.update(T),we=T.material;we.visible&&v.push(T,xe,we,k,le.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||st.intersectsObject(T))){const xe=J.update(T),we=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),le.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),le.copy(xe.boundingSphere.center)),le.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(we)){const Ee=xe.groups;for(let Ie=0,De=Ee.length;Ie<De;Ie++){const Le=Ee[Ie],lt=we[Le.materialIndex];lt&&lt.visible&&v.push(T,xe,lt,k,le.z,Le)}}else we.visible&&v.push(T,xe,we,k,le.z,null)}}const oe=T.children;for(let xe=0,we=oe.length;xe<we;xe++)Wa(oe[xe],U,k,B)}function jc(T,U,k,B){const O=T.opaque,oe=T.transmissive,xe=T.transparent;m.setupLightsView(k),X===!0&&de.setGlobalState(x.clippingPlanes,k),B&&te.viewport(M.copy(B)),O.length>0&&_r(O,U,k),oe.length>0&&_r(oe,U,k),xe.length>0&&_r(xe,U,k),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function $c(T,U,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new Tn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ni:pi,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const oe=m.state.transmissionRenderTarget[B.id],xe=B.viewport||M;oe.setSize(xe.z,xe.w);const we=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(F),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),Ge?ae.render(k):x.clear();const Ee=x.toneMapping;x.toneMapping=ui;const Ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),X===!0&&de.setGlobalState(x.clippingPlanes,B),_r(T,k,B),fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Le=0,lt=U.length;Le<lt;Le++){const wt=U[Le],Tt=wt.object,un=wt.geometry,ft=wt.material,Ce=wt.group;if(ft.side===Xt&&Tt.layers.test(B.layers)){const Qt=ft.side;ft.side=rn,ft.needsUpdate=!0,Yc(Tt,k,B,un,ft,Ce),ft.side=Qt,ft.needsUpdate=!0,De=!0}}De===!0&&(fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe))}x.setRenderTarget(we),x.setClearColor(F,V),Ie!==void 0&&(B.viewport=Ie),x.toneMapping=Ee}function _r(T,U,k){const B=U.isScene===!0?U.overrideMaterial:null;for(let O=0,oe=T.length;O<oe;O++){const xe=T[O],we=xe.object,Ee=xe.geometry,Ie=B===null?xe.material:B,De=xe.group;we.layers.test(k.layers)&&Yc(we,U,k,Ee,Ie,De)}}function Yc(T,U,k,B,O,oe){T.onBeforeRender(x,U,k,B,O,oe),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,U,k,B,T,oe),O.transparent===!0&&O.side===Xt&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,x.renderBufferDirect(k,U,B,O,T,oe),O.side=fi,O.needsUpdate=!0,x.renderBufferDirect(k,U,B,O,T,oe),O.side=Xt):x.renderBufferDirect(k,U,B,O,T,oe),T.onAfterRender(x,U,k,B,O,oe)}function yr(T,U,k){U.isScene!==!0&&(U=Ve);const B=ge.get(T),O=m.state.lights,oe=m.state.shadowsArray,xe=O.state.version,we=K.getParameters(T,O.state,oe,U,k),Ee=K.getProgramCacheKey(we);let Ie=B.programs;B.environment=T.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(T.isMeshStandardMaterial?P:Be).get(T.envMap||B.environment),B.envMapRotation=B.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",ce),Ie=new Map,B.programs=Ie);let De=Ie.get(Ee);if(De!==void 0){if(B.currentProgram===De&&B.lightsStateVersion===xe)return Zc(T,we),De}else we.uniforms=K.getUniforms(T),T.onBuild(k,we,x),T.onBeforeCompile(we,x),De=K.acquireProgram(we,Ee),Ie.set(Ee,De),B.uniforms=we.uniforms;const Le=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=de.uniform),Zc(T,we),B.needsLights=jd(T),B.lightsStateVersion=xe,B.needsLights&&(Le.ambientLightColor.value=O.state.ambient,Le.lightProbe.value=O.state.probe,Le.directionalLights.value=O.state.directional,Le.directionalLightShadows.value=O.state.directionalShadow,Le.spotLights.value=O.state.spot,Le.spotLightShadows.value=O.state.spotShadow,Le.rectAreaLights.value=O.state.rectArea,Le.ltc_1.value=O.state.rectAreaLTC1,Le.ltc_2.value=O.state.rectAreaLTC2,Le.pointLights.value=O.state.point,Le.pointLightShadows.value=O.state.pointShadow,Le.hemisphereLights.value=O.state.hemi,Le.directionalShadowMap.value=O.state.directionalShadowMap,Le.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Le.spotShadowMap.value=O.state.spotShadowMap,Le.spotLightMatrix.value=O.state.spotLightMatrix,Le.spotLightMap.value=O.state.spotLightMap,Le.pointShadowMap.value=O.state.pointShadowMap,Le.pointShadowMatrix.value=O.state.pointShadowMatrix),B.currentProgram=De,B.uniformsList=null,De}function Kc(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=ua.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Zc(T,U){const k=ge.get(T);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function qd(T,U,k,B,O){U.isScene!==!0&&(U=Ve),fe.resetTextureUnits();const oe=U.fog,xe=B.isMeshStandardMaterial?U.environment:null,we=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$t,Ee=(B.isMeshStandardMaterial?P:Be).get(B.envMap||xe),Ie=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,De=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Le=!!k.morphAttributes.position,lt=!!k.morphAttributes.normal,wt=!!k.morphAttributes.color;let Tt=ui;B.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Tt=x.toneMapping);const un=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ft=un!==void 0?un.length:0,Ce=ge.get(B),Qt=m.state.lights;if(X===!0&&(se===!0||T!==b)){const gn=T===b&&B.id===C;de.setState(B,T,gn)}let vt=!1;B.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Qt.state.version||Ce.outputColorSpace!==we||O.isBatchedMesh&&Ce.batching===!1||!O.isBatchedMesh&&Ce.batching===!0||O.isBatchedMesh&&Ce.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ce.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ce.instancing===!1||!O.isInstancedMesh&&Ce.instancing===!0||O.isSkinnedMesh&&Ce.skinning===!1||!O.isSkinnedMesh&&Ce.skinning===!0||O.isInstancedMesh&&Ce.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ce.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ce.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ce.instancingMorph===!1&&O.morphTexture!==null||Ce.envMap!==Ee||B.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==de.numPlanes||Ce.numIntersection!==de.numIntersection)||Ce.vertexAlphas!==Ie||Ce.vertexTangents!==De||Ce.morphTargets!==Le||Ce.morphNormals!==lt||Ce.morphColors!==wt||Ce.toneMapping!==Tt||Ce.morphTargetsCount!==ft)&&(vt=!0):(vt=!0,Ce.__version=B.version);let Kn=Ce.currentProgram;vt===!0&&(Kn=yr(B,U,O));let Mr=!1,Oi=!1,qa=!1;const Gt=Kn.getUniforms(),vi=Ce.uniforms;if(te.useProgram(Kn.program)&&(Mr=!0,Oi=!0,qa=!0),B.id!==C&&(C=B.id,Oi=!0),Mr||b!==T){Gt.setValue(D,"projectionMatrix",T.projectionMatrix),Gt.setValue(D,"viewMatrix",T.matrixWorldInverse);const gn=Gt.map.cameraPosition;gn!==void 0&&gn.setValue(D,le.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&Gt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Gt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Oi=!0,qa=!0)}if(O.isSkinnedMesh){Gt.setOptional(D,O,"bindMatrix"),Gt.setOptional(D,O,"bindMatrixInverse");const gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Gt.setValue(D,"boneTexture",gn.boneTexture,fe))}O.isBatchedMesh&&(Gt.setOptional(D,O,"batchingTexture"),Gt.setValue(D,"batchingTexture",O._matricesTexture,fe),Gt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Gt.setValue(D,"batchingColorTexture",O._colorsTexture,fe));const Xa=k.morphAttributes;if((Xa.position!==void 0||Xa.normal!==void 0||Xa.color!==void 0)&&Te.update(O,k,Kn),(Oi||Ce.receiveShadow!==O.receiveShadow)&&(Ce.receiveShadow=O.receiveShadow,Gt.setValue(D,"receiveShadow",O.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(vi.envMap.value=Ee,vi.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(vi.envMapIntensity.value=U.environmentIntensity),Oi&&(Gt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&Xd(vi,qa),oe&&B.fog===!0&&ee.refreshFogUniforms(vi,oe),ee.refreshMaterialUniforms(vi,B,Z,G,m.state.transmissionRenderTarget[T.id]),ua.upload(D,Kc(Ce),vi,fe)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ua.upload(D,Kc(Ce),vi,fe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Gt.setValue(D,"center",O.center),Gt.setValue(D,"modelViewMatrix",O.modelViewMatrix),Gt.setValue(D,"normalMatrix",O.normalMatrix),Gt.setValue(D,"modelMatrix",O.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const gn=B.uniformsGroups;for(let ja=0,$d=gn.length;ja<$d;ja++){const Jc=gn[ja];Qe.update(Jc,Kn),Qe.bind(Jc,Kn)}}return Kn}function Xd(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function jd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,U,k){ge.get(T.texture).__webglTexture=U,ge.get(T.depthTexture).__webglTexture=k;const B=ge.get(T);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const k=ge.get(T);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,k=0){E=T,A=U,w=k;let B=!0,O=null,oe=!1,xe=!1;if(T){const Ee=ge.get(T);Ee.__useDefaultFramebuffer!==void 0?(te.bindFramebuffer(D.FRAMEBUFFER,null),B=!1):Ee.__webglFramebuffer===void 0?fe.setupRenderTarget(T):Ee.__hasExternalTextures&&fe.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);const Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(xe=!0);const De=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[U])?O=De[U][k]:O=De[U],oe=!0):T.samples>0&&fe.useMultisampledRTT(T)===!1?O=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?O=De[k]:O=De,M.copy(T.viewport),L.copy(T.scissor),z=T.scissorTest}else M.copy(be).multiplyScalar(Z).floor(),L.copy(_e).multiplyScalar(Z).floor(),z=$e;if(te.bindFramebuffer(D.FRAMEBUFFER,O)&&B&&te.drawBuffers(T,O),te.viewport(M),te.scissor(L),te.setScissorTest(z),oe){const Ee=ge.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,k)}else if(xe){const Ee=ge.get(T.texture),Ie=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.__webglTexture,k||0,Ie)}C=-1},this.readRenderTargetPixels=function(T,U,k,B,O,oe,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){te.bindFramebuffer(D.FRAMEBUFFER,we);try{const Ee=T.texture,Ie=Ee.format,De=Ee.type;if(!re.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-B&&k>=0&&k<=T.height-O&&D.readPixels(U,k,B,O,pe.convert(Ie),pe.convert(De),oe)}finally{const Ee=E!==null?ge.get(E).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,U,k,B,O,oe,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){te.bindFramebuffer(D.FRAMEBUFFER,we);try{const Ee=T.texture,Ie=Ee.format,De=Ee.type;if(!re.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-B&&k>=0&&k<=T.height-O){const Le=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Le),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(U,k,B,O,pe.convert(Ie),pe.convert(De),0),D.flush();const lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);await fp(D,lt,4);try{D.bindBuffer(D.PIXEL_PACK_BUFFER,Le),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe)}finally{D.deleteBuffer(Le),D.deleteSync(lt)}return oe}}finally{const Ee=E!==null?ge.get(E).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Ee)}}},this.copyFramebufferToTexture=function(T,U=null,k=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const B=Math.pow(2,-k),O=Math.floor(T.image.width*B),oe=Math.floor(T.image.height*B),xe=U!==null?U.x:0,we=U!==null?U.y:0;fe.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,xe,we,O,oe),te.unbindTexture()},this.copyTextureToTexture=function(T,U,k=null,B=null,O=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1],U=arguments[2],O=arguments[3]||0,k=null);let oe,xe,we,Ee,Ie,De;k!==null?(oe=k.max.x-k.min.x,xe=k.max.y-k.min.y,we=k.min.x,Ee=k.min.y):(oe=T.image.width,xe=T.image.height,we=0,Ee=0),B!==null?(Ie=B.x,De=B.y):(Ie=0,De=0);const Le=pe.convert(U.format),lt=pe.convert(U.type);fe.setTexture2D(U,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const wt=D.getParameter(D.UNPACK_ROW_LENGTH),Tt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),un=D.getParameter(D.UNPACK_SKIP_PIXELS),ft=D.getParameter(D.UNPACK_SKIP_ROWS),Ce=D.getParameter(D.UNPACK_SKIP_IMAGES),Qt=T.isCompressedTexture?T.mipmaps[O]:T.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,we),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ee),T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,Ie,De,oe,xe,Le,lt,Qt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,Ie,De,Qt.width,Qt.height,Le,Qt.data):D.texSubImage2D(D.TEXTURE_2D,O,Ie,De,Le,lt,Qt),D.pixelStorei(D.UNPACK_ROW_LENGTH,wt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,un),D.pixelStorei(D.UNPACK_SKIP_ROWS,ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ce),O===0&&U.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),te.unbindTexture()},this.copyTextureToTexture3D=function(T,U,k=null,B=null,O=0){T.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,T=arguments[2],U=arguments[3],O=arguments[4]||0);let oe,xe,we,Ee,Ie,De,Le,lt,wt;const Tt=T.isCompressedTexture?T.mipmaps[O]:T.image;k!==null?(oe=k.max.x-k.min.x,xe=k.max.y-k.min.y,we=k.max.z-k.min.z,Ee=k.min.x,Ie=k.min.y,De=k.min.z):(oe=Tt.width,xe=Tt.height,we=Tt.depth,Ee=0,Ie=0,De=0),B!==null?(Le=B.x,lt=B.y,wt=B.z):(Le=0,lt=0,wt=0);const un=pe.convert(U.format),ft=pe.convert(U.type);let Ce;if(U.isData3DTexture)fe.setTexture3D(U,0),Ce=D.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)fe.setTexture2DArray(U,0),Ce=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const Qt=D.getParameter(D.UNPACK_ROW_LENGTH),vt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Kn=D.getParameter(D.UNPACK_SKIP_PIXELS),Mr=D.getParameter(D.UNPACK_SKIP_ROWS),Oi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),D.pixelStorei(D.UNPACK_SKIP_IMAGES,De),T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ce,O,Le,lt,wt,oe,xe,we,un,ft,Tt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,O,Le,lt,wt,oe,xe,we,un,Tt.data):D.texSubImage3D(Ce,O,Le,lt,wt,oe,xe,we,un,ft,Tt),D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Kn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Mr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oi),O===0&&U.generateMipmaps&&D.generateMipmap(Ce),te.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?fe.setTextureCube(T,0):T.isData3DTexture?fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?fe.setTexture2DArray(T,0):fe.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,te.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===bc?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===Da?"display-p3":"srgb"}}class Ic{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new Ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dc extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class _x{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Tc("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new R;class Nc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Nc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Mh=new R,Sh=new ut,bh=new ut,yx=new R,wh=new Me,Gr=new R,Eo=new Rn,Th=new Me,Ao=new gr;class Mx extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nl,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gr),this.boundingSphere.expandByPoint(Gr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),e.ray.intersectsSphere(Eo)!==!1&&(Th.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(Th),!(this.boundingBox!==null&&Ao.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ao)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Sh.fromBufferAttribute(i.attributes.skinIndex,e),bh.fromBufferAttribute(i.attributes.skinWeight,e),Mh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=bh.getComponent(r);if(a!==0){const o=Sh.getComponent(r);wh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(yx.copy(Mh).applyMatrix4(wh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class sd extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fa extends kt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=jt,h=jt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new Me,Sx=new Me;class Uc{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Sx;Eh.multiplyMatrices(o,t[r]),Eh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Uc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fa(t,e,e,hn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new sd),this.bones.push(a),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Ii extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vs=new Me,Ah=new Me,Wr=[],Rh=new mi,bx=new Me,Xs=new Ae,js=new Rn;class Gn extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Rh.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),js.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),e.ray.intersectsSphere(js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),Ah.multiplyMatrices(n,vs),Xs.matrixWorld=Ah,Xs.raycast(e,Wr);for(let a=0,o=Wr.length;a<o;a++){const c=Wr[a];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(i*this.count),i,this.count,Fu,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class rd extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ta=new R,Ea=new R,Ch=new Me,$s=new gr,qr=new Rn,Ro=new R,Ph=new R;class Oc extends bt{constructor(e=new Et,t=new rd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ta.fromBufferAttribute(t,i-1),Ea.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ta.distanceTo(Ea);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Ch.copy(i).invert(),$s.copy(e.ray).applyMatrix4(Ch);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),_=h.getX(v+1),x=Xr(this,e,$s,c,p,_);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Xr(this,e,$s,c,v,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=l){const p=Xr(this,e,$s,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Xr(this,e,$s,c,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xr(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(Ta.fromBufferAttribute(a,i),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Ta,Ea,Ro,Ph)>n)return;Ro.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ro);if(!(c<e.near||c>e.far))return{distance:c,point:Ph.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,object:s}}const Lh=new R,Ih=new R;class wx extends Oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Lh.fromBufferAttribute(t,i),Ih.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lh.distanceTo(Ih);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tx extends Oc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ad extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dh=new Me,ic=new gr,jr=new Rn,$r=new R;class Ex extends bt{constructor(e=new Et,t=new ad){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=r,e.ray.intersectsSphere(jr)===!1)return;Dh.copy(i).invert(),ic.copy(e.ray).applyMatrix4(Dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);$r.fromBufferAttribute(u,m),Nh($r,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)$r.fromBufferAttribute(u,g),Nh($r,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nh(s,e,t,n,i,r,a){const o=ic.distanceSqToPoint(s);if(o<t){const c=new R;ic.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}class od extends kt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ne:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new R,i=[],r=[],a=[],o=new R,c=new Me;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(zt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fc extends jn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ax extends Fc{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Yr=new R,Co=new zc,Po=new zc,Lo=new zc;class Rx extends jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Yr.subVectors(i[0],i[1]).add(i[0]),l=Yr);const u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Co.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Po.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Lo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Po.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Lo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Co.calc(c),Po.calc(c),Lo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uh(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Cx(s,e){const t=1-s;return t*t*e}function Px(s,e){return 2*(1-s)*s*e}function Lx(s,e){return s*s*e}function ir(s,e,t,n){return Cx(s,e)+Px(s,t)+Lx(s,n)}function Ix(s,e){const t=1-s;return t*t*t*e}function Dx(s,e){const t=1-s;return 3*t*t*s*e}function Nx(s,e){return 3*(1-s)*s*s*e}function Ux(s,e){return s*s*s*e}function sr(s,e,t,n,i){return Ix(s,e)+Dx(s,t)+Nx(s,n)+Ux(s,i)}class cd extends jn{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,a.x,o.x),sr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ox extends jn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,a.x,o.x),sr(e,i.y,r.y,a.y,o.y),sr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ld extends jn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fx extends jn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hd extends jn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,i.x,r.x,a.x),ir(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zx extends jn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ir(e,i.x,r.x,a.x),ir(e,i.y,r.y,a.y),ir(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ud extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Uh(o,c.x,l.x,h.x,u.x),Uh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ne().fromArray(i))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:Ax,CatmullRomCurve3:Rx,CubicBezierCurve:cd,CubicBezierCurve3:Ox,EllipseCurve:Fc,LineCurve:ld,LineCurve3:Fx,QuadraticBezierCurve:hd,QuadraticBezierCurve3:zx,SplineCurve:ud});class kx extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new sc[i.type]().fromJSON(i))}return this}}class Oh extends kx{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ld(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new hd(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new cd(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ud(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new Fc(e,t,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class za extends Et{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=zt(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new R,d=new ne,f=new R,g=new R,v=new R;let m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){const x=n+_*h*i,y=Math.sin(x),A=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);const E=c[3*w+0]*y,C=c[3*w+1],b=c[3*w+0]*A;l.push(E,C,b)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const y=x+_*e.length,A=y,w=y+e.length,E=y+e.length+1,C=y+1;r.push(A,w,C),r.push(E,C,w)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.points,e.segments,e.phiStart,e.phiLength)}}class Mt extends Et{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function _(){const y=new R,A=new R;let w=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const b=[],M=C/r,L=M*(t-e)+e;for(let z=0;z<=i;z++){const F=z/i,V=F*c+o,q=Math.sin(V),G=Math.cos(V);A.x=L*q,A.y=-M*n+m,A.z=L*G,u.push(A.x,A.y,A.z),y.set(q,E,G).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-M),b.push(g++)}v.push(b)}for(let C=0;C<i;C++)for(let b=0;b<r;b++){const M=v[b][C],L=v[b+1][C],z=v[b+1][C+1],F=v[b][C+1];h.push(M,L,F),h.push(L,z,F),w+=6}l.addGroup(p,w,0),p+=w}function x(y){const A=g,w=new ne,E=new R;let C=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let z=0;z<=i;z++){const V=z/i*c+o,q=Math.cos(V),G=Math.sin(V);E.x=b*G,E.y=m*M,E.z=b*q,u.push(E.x,E.y,E.z),d.push(0,M,0),w.x=q*.5+.5,w.y=G*.5*M+.5,f.push(w.x,w.y),g++}for(let z=0;z<i;z++){const F=A+z,V=L+z;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kc extends Mt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new kc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ka extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new R,y=new R,A=new R;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],y),f(t[w+2],A),c(x,y,A,_)}function c(_,x,y,A){const w=A+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const b=_.clone().lerp(y,C/w),M=x.clone().lerp(y,C/w),L=w-C;for(let z=0;z<=L;z++)z===0&&C===w?E[C][z]=b:E[C][z]=b.clone().lerp(M,z/L)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){const M=Math.floor(b/2);b%2===0?(d(E[C][M+1]),d(E[C+1][M]),d(E[C][M])):(d(E[C][M+1]),d(E[C+1][M+1]),d(E[C+1][M]))}}function l(_){const x=new R;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const _=new R;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const y=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;a.push(y,1-A)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const x=a[_+0],y=a[_+2],A=a[_+4],w=Math.max(x,y,A),E=Math.min(x,y,A);w>.9&&E<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,x){const y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const _=new R,x=new R,y=new R,A=new R,w=new ne,E=new ne,C=new ne;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),w.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),A.copy(_).add(x).add(y).divideScalar(3);const L=m(A);v(w,M+0,_,L),v(E,M+2,x,L),v(C,M+4,y,L)}}function v(_,x,y,A){A<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.vertices,e.indices,e.radius,e.details)}}class Bc extends ka{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bc(e.radius,e.detail)}}class dd extends Oh{constructor(e){super(e),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Oh().fromJSON(i))}return this}}const Bx={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=fd(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=qx(s,e,r,t)),s.length>80*t){o=l=s[0],c=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return ur(r,a,t,o,c,f,0),a}};function fd(s,e,t,n,i){let r,a;if(i===n_(s,e,t,n)>0)for(r=e;r<t;r+=n)a=Fh(r,s[r],s[r+1],a);else for(r=t-n;r>=e;r-=n)a=Fh(r,s[r],s[r+1],a);return a&&Ba(a,a.next)&&(fr(a),a=a.next),a}function Qi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ba(t,t.next)||St(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Kx(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Vx(s,n,i,r):Hx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),fr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Gx(Qi(s),e,t),ur(s,e,t,n,i,r,2)):a===2&&Wx(s,e,t,n,i,r):ur(Qi(s),e,t,n,i,r,1);break}}}function Hx(s){const e=s.prev,t=s,n=s.next;if(St(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=i>r?i>a?i:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&_s(i,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vx(s,e,t,n){const i=s.prev,r=s,a=s.next;if(St(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=rc(f,g,e,t,n),_=rc(v,m,e,t,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&_s(o,h,c,u,l,d,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&_s(o,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&_s(o,h,c,u,l,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&_s(o,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gx(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Ba(i,r)&&pd(i,n,n.next,r)&&dr(i,r)&&dr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),fr(n),fr(n.next),n=s=r),n=n.next}while(n!==s);return Qi(n)}function Wx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qx(a,o)){let c=md(a,o);a=Qi(a,a.next),c=Qi(c,c.next),ur(a,e,t,n,i,r,0),ur(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function qx(s,e,t,n){const i=[];let r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=fd(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Jx(l));for(i.sort(Xx),r=0;r<i.length;r++)t=jx(i[r],t);return t}function Xx(s,e){return s.x-e.x}function jx(s,e){const t=$x(s,e);if(!t)return e;const n=md(t,s);return Qi(n,n.next),Qi(t,t.next)}function $x(s,e){let t=e,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&_s(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),dr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Yx(i,t)))&&(i=t,h=u)),t=t.next;while(t!==o);return i}function Yx(s,e){return St(s.prev,s,e.prev)<0&&St(e.next,s,s.next)<0}function Kx(s,e,t,n){let i=s;do i.z===0&&(i.z=rc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Zx(i)}function Zx(s){let e,t,n,i,r,a,o,c,l=1;do{for(t=s,s=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(a>1);return s}function rc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Jx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function _s(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Qx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!e_(s,e)&&(dr(s,e)&&dr(e,s)&&t_(s,e)&&(St(s.prev,s,e.prev)||St(s,e.prev,e))||Ba(s,e)&&St(s.prev,s,s.next)>0&&St(e.prev,e,e.next)>0)}function St(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ba(s,e){return s.x===e.x&&s.y===e.y}function pd(s,e,t,n){const i=Zr(St(s,e,t)),r=Zr(St(s,e,n)),a=Zr(St(t,n,s)),o=Zr(St(t,n,e));return!!(i!==r&&a!==o||i===0&&Kr(s,t,e)||r===0&&Kr(s,n,e)||a===0&&Kr(t,s,n)||o===0&&Kr(t,e,n))}function Kr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Zr(s){return s>0?1:s<0?-1:0}function e_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&pd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function dr(s,e){return St(s.prev,s,s.next)<0?St(s,e,s.next)>=0&&St(s,s.prev,e)>=0:St(s,e,s.prev)<0||St(s,s.next,e)<0}function t_(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function md(s,e){const t=new ac(s.i,s.x,s.y),n=new ac(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fh(s,e,t,n){const i=new ac(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ac(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n_(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class rr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return rr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];zh(e),kh(n,e);let a=e.length;t.forEach(zh);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,kh(n,t[c]);const o=Bx.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function zh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class pr extends Et{constructor(e=new dd([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:i_;let x,y=!1,A,w,E,C;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,A=p.computeFrenetFrames(h,!1),w=new R,E=new R,C=new R),d||(m=0,f=0,g=0,v=0);const b=o.extractPoints(l);let M=b.shape;const L=b.holes;if(!rr.isClockWise(M)){M=M.reverse();for(let $=0,Q=L.length;$<Q;$++){const re=L[$];rr.isClockWise(re)&&(L[$]=re.reverse())}}const F=rr.triangulateShape(M,L),V=M;for(let $=0,Q=L.length;$<Q;$++){const re=L[$];M=M.concat(re)}function q($,Q,re){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Q,re)}const G=M.length,Z=F.length;function W($,Q,re){let te,ie,ge;const fe=$.x-Q.x,Be=$.y-Q.y,P=re.x-$.x,S=re.y-$.y,H=fe*fe+Be*Be,J=fe*S-Be*P;if(Math.abs(J)>Number.EPSILON){const K=Math.sqrt(H),ee=Math.sqrt(P*P+S*S),Re=Q.x-Be/K,he=Q.y+fe/K,de=re.x-S/ee,We=re.y+P/ee,ae=((de-Re)*S-(We-he)*P)/(fe*S-Be*P);te=Re+fe*ae-$.x,ie=he+Be*ae-$.y;const Te=te*te+ie*ie;if(Te<=2)return new ne(te,ie);ge=Math.sqrt(Te/2)}else{let K=!1;fe>Number.EPSILON?P>Number.EPSILON&&(K=!0):fe<-Number.EPSILON?P<-Number.EPSILON&&(K=!0):Math.sign(Be)===Math.sign(S)&&(K=!0),K?(te=-Be,ie=fe,ge=Math.sqrt(H)):(te=fe,ie=Be,ge=Math.sqrt(H/2))}return new ne(te/ge,ie/ge)}const me=[];for(let $=0,Q=V.length,re=Q-1,te=$+1;$<Q;$++,re++,te++)re===Q&&(re=0),te===Q&&(te=0),me[$]=W(V[$],V[re],V[te]);const be=[];let _e,$e=me.concat();for(let $=0,Q=L.length;$<Q;$++){const re=L[$];_e=[];for(let te=0,ie=re.length,ge=ie-1,fe=te+1;te<ie;te++,ge++,fe++)ge===ie&&(ge=0),fe===ie&&(fe=0),_e[te]=W(re[te],re[ge],re[fe]);be.push(_e),$e=$e.concat(_e)}for(let $=0;$<m;$++){const Q=$/m,re=f*Math.cos(Q*Math.PI/2),te=g*Math.sin(Q*Math.PI/2)+v;for(let ie=0,ge=V.length;ie<ge;ie++){const fe=q(V[ie],me[ie],te);le(fe.x,fe.y,-re)}for(let ie=0,ge=L.length;ie<ge;ie++){const fe=L[ie];_e=be[ie];for(let Be=0,P=fe.length;Be<P;Be++){const S=q(fe[Be],_e[Be],te);le(S.x,S.y,-re)}}}const st=g+v;for(let $=0;$<G;$++){const Q=d?q(M[$],$e[$],st):M[$];y?(E.copy(A.normals[0]).multiplyScalar(Q.x),w.copy(A.binormals[0]).multiplyScalar(Q.y),C.copy(x[0]).add(E).add(w),le(C.x,C.y,C.z)):le(Q.x,Q.y,0)}for(let $=1;$<=h;$++)for(let Q=0;Q<G;Q++){const re=d?q(M[Q],$e[Q],st):M[Q];y?(E.copy(A.normals[$]).multiplyScalar(re.x),w.copy(A.binormals[$]).multiplyScalar(re.y),C.copy(x[$]).add(E).add(w),le(C.x,C.y,C.z)):le(re.x,re.y,u/h*$)}for(let $=m-1;$>=0;$--){const Q=$/m,re=f*Math.cos(Q*Math.PI/2),te=g*Math.sin(Q*Math.PI/2)+v;for(let ie=0,ge=V.length;ie<ge;ie++){const fe=q(V[ie],me[ie],te);le(fe.x,fe.y,u+re)}for(let ie=0,ge=L.length;ie<ge;ie++){const fe=L[ie];_e=be[ie];for(let Be=0,P=fe.length;Be<P;Be++){const S=q(fe[Be],_e[Be],te);y?le(S.x,S.y+x[h-1].y,x[h-1].x+re):le(S.x,S.y,u+re)}}}X(),se();function X(){const $=i.length/3;if(d){let Q=0,re=G*Q;for(let te=0;te<Z;te++){const ie=F[te];Ve(ie[2]+re,ie[1]+re,ie[0]+re)}Q=h+m*2,re=G*Q;for(let te=0;te<Z;te++){const ie=F[te];Ve(ie[0]+re,ie[1]+re,ie[2]+re)}}else{for(let Q=0;Q<Z;Q++){const re=F[Q];Ve(re[2],re[1],re[0])}for(let Q=0;Q<Z;Q++){const re=F[Q];Ve(re[0]+G*h,re[1]+G*h,re[2]+G*h)}}n.addGroup($,i.length/3-$,0)}function se(){const $=i.length/3;let Q=0;Se(V,Q),Q+=V.length;for(let re=0,te=L.length;re<te;re++){const ie=L[re];Se(ie,Q),Q+=ie.length}n.addGroup($,i.length/3-$,1)}function Se($,Q){let re=$.length;for(;--re>=0;){const te=re;let ie=re-1;ie<0&&(ie=$.length-1);for(let ge=0,fe=h+m*2;ge<fe;ge++){const Be=G*ge,P=G*(ge+1),S=Q+te+Be,H=Q+ie+Be,J=Q+ie+P,K=Q+te+P;Ge(S,H,J,K)}}}function le($,Q,re){c.push($),c.push(Q),c.push(re)}function Ve($,Q,re){ke($),ke(Q),ke(re);const te=i.length/3,ie=_.generateTopUV(n,i,te-3,te-2,te-1);D(ie[0]),D(ie[1]),D(ie[2])}function Ge($,Q,re,te){ke($),ke(Q),ke(te),ke(Q),ke(re),ke(te);const ie=i.length/3,ge=_.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);D(ge[0]),D(ge[1]),D(ge[3]),D(ge[1]),D(ge[2]),D(ge[3])}function ke($){i.push(c[$*3+0]),i.push(c[$*3+1]),i.push(c[$*3+2])}function D($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s_(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sc[i.type]().fromJSON(i)),new pr(n,e.options)}}const i_={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ne(r,a),new ne(o,c),new ne(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ne(a,1-c),new ne(l,1-u),new ne(d,1-g),new ne(v,1-p)]:[new ne(o,1-c),new ne(h,1-u),new ne(f,1-g),new ne(m,1-p)]}};function s_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hc extends ka{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hc(e.radius,e.detail)}}class Aa extends Et{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new R,g=new ne;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,x=_,y=_+n+1,A=_+n+2,w=_+1;o.push(x,y,w),o.push(y,A,w)}}this.setIndex(o),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vr extends Et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],x=p/n;let y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+y,1-x),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const x=h[p][_+1],y=h[p][_],A=h[p+1][_],w=h[p+1][_+1];(p!==0||a>0)&&f.push(x,y,w),(p!==n-1||c<Math.PI)&&f.push(y,A,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(v,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ra extends Et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,_=(i+1)*f+g;a.push(v,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class it extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $n extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Jr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function r_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function a_(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function gd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class xr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class o_ extends xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,o=2*t-n;break;case Ll:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:a=e,c=2*n-t;break;case Ll:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+_*a[l+A]+x*a[c+A]+y*a[u+A];return r}}class c_ extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}}class l_ extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Yn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new l_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new c_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&r_(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=lr;class ks extends Yn{constructor(e,t,n){super(e,t,n)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=cr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class vd extends Yn{}vd.prototype.ValueTypeName="color";class Ns extends Yn{}Ns.prototype.ValueTypeName="number";class h_ extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Ct.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Us extends Yn{InterpolantFactoryMethodLinear(e){return new h_(this.times,this.values,this.getValueSize(),e)}}Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Yn{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=cr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends Yn{}Os.prototype.ValueTypeName="vector";class u_{constructor(e="",t=-1,n=[],i=kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(f_(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=a_(c);c=Bh(c,1,h),l=Bh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ns(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,v){if(f.length!==0){const m=[],p=[];gd(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){const x=d[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Ns(".morphTargetInfluence["+v+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(Os,f+".position",d,"pos",i),n(Us,f+".quaternion",d,"rot",i),n(Os,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function d_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ns;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return vd;case"quaternion":return Us;case"bool":case"boolean":return ks;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function f_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=d_(s.type);if(s.times===void 0){const t=[],n=[];gd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class p_{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const m_=new p_;class Hs{constructor(e){this.manager=e!==void 0?e:m_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Hs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ni={};class g_ extends Error{constructor(e,t){super(e),this.response=t}}class xd extends Hs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ni[e]!==void 0){ni[e].push({onLoad:t,onProgress:n,onError:i});return}ni[e]=[],ni[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ni[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,E=h.length;w<E;w++){const C=h[w];C.onProgress&&C.onProgress(A)}p.enqueue(y),_()}},x=>{p.error(x)})}}});return new Response(m)}else throw new g_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Pi.add(e,l);const h=ni[e];delete ni[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=ni[e];if(h===void 0)throw this.manager.itemError(e),l;delete ni[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Vc extends Hs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Pi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=hr("img");function c(){h(),Pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Ha extends Hs{constructor(e){super(e)}load(e,t,n,i){const r=new kt,a=new Vc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Gc extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Io=new Me,Hh=new R,Vh=new R;class Wc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class v_ extends Wc{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class x_ extends Gc{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new v_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gh=new Me,Ys=new R,Do=new R;class __ extends Wc{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ys),Do.copy(n.position),Do.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Do),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh)}}class _d extends Gc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new __}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class y_ extends Wc{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yd extends Gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new y_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ar{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Wh extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class M_ extends Hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Pi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Pi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(e,c),r.manager.itemStart(e)}}class S_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=qh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function qh(){return(typeof performance>"u"?Date:performance).now()}const qc="\\[\\]\\.:\\/",b_=new RegExp("["+qc+"]","g"),Xc="[^"+qc+"]",w_="[^"+qc.replace("\\.","")+"]",T_=/((?:WC+[\/:])*)/.source.replace("WC",Xc),E_=/(WCOD+)?/.source.replace("WCOD",w_),A_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),C_=new RegExp("^"+T_+E_+A_+R_+"$"),P_=["material","materials","bones","map"];class L_{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(e){const t=C_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);P_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=L_;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Xh=new Me;class I_{constructor(e,t,n=0,i=1/0){this.ray=new gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(jh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)oc(e[i],this,n,t);return n.sort(jh),n}}function jh(s,e){return s.distance-e.distance}function oc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)oc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);function D_(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Et;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=$h(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=$h(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function $h(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new dt(a,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Yh(s,e){if(e===Bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qo||e===Hu){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Qo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class N_ extends Hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new k_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new Y_(t)}),this.register(function(t){return new K_(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new V_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new W_(t)}),this.register(function(t){return new q_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new X_(t)}),this.register(function(t){return new H_(t)}),this.register(function(t){return new $_(t)}),this.register(function(t){return new j_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new J_(t)}),this.register(function(t){return new Q_(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ar.extractUrlBase(e);a=ar.resolveURL(l,this.path)}else a=ar.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Md){try{a[Ke.KHR_BINARY_GLTF]=new ey(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new fy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new F_;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new ty(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new ny;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new iy;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function U_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class O_{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new ye(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],$t);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yd(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _d(h),l.distance=u;break;case"spot":l=new x_(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class F_{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Vn}extendParams(e,t,n){const i=[];e.color=new ye(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(i)}}class z_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class k_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(o,o)}return Promise.all(r)}}class B_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class H_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class V_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Dt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class G_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class W_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(o[0],o[1],o[2],$t),Promise.all(r)}}class q_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class X_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Dt)),Promise.all(r)}}class j_{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class $_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Y_{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class K_{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Z_{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class J_{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Q_{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==xn.TRIANGLES&&l.mode!==xn.TRIANGLE_STRIP&&l.mode!==xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const v=new Me,m=new R,p=new Ct,_=new R(1,1,1),x=new Gn(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(m,p,_));for(const y in c)if(y==="_COLOR_0"){const A=c[y];x.instanceColor=new Ii(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);bt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Md="glTF",Ks=12,Kh={JSON:1313821514,BIN:5130562};class ey{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ks),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Md)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ks,r=new DataView(e,Ks);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Kh.JSON){const l=new Uint8Array(e,Ks+a,o);this.content=n.decode(l)}else if(c===Kh.BIN){const l=Ks+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ty{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=cc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=cc[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ts[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},o,l,$t,d)})})}}class ny{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class iy{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Sd extends xr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,_=1-m,x=p-d+u;for(let y=0;y!==o;y++){const A=a[v+y+o],w=a[v+y+c]*h,E=a[g+y+o],C=a[g+y]*h;r[y]=_*A+x*w+m*E+p*C}return r}}const sy=new Ct;class ry extends Sd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return sy.fromArray(r).normalize().toArray(r),r}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zh={9728:jt,9729:Nt,9984:Du,9985:ha,9986:Js,9987:Hn},Jh={33071:Ci,33648:_a,10497:En},No={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ay={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},Uo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function Gi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ly(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hy(s){let e;const t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oo(t.attributes):e=s.indices+":"+Oo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oo(s.targets[n]);return e}function Oo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function lc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const dy=new Me;class fy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Ha(this.options.manager):this.textureLoader=new M_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Gi(r,o,i),oi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ar.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=No[i.type],o=Ts[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new dt(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=No[i.type],l=Ts[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,m;if(f&&f!==u){const p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(_);x||(v=new l(o,p*f,i.count*f/h),x=new _x(v,f/h),t.cache.add(_,x)),m=new Nc(x,c,d%f/h,g)}else o===null?v=new l(i.count*c):v=new l(o,d,i.count*c),m=new dt(v,c,g);if(i.sparse!==void 0){const p=No.SCALAR,_=Ts[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new _(a[1],x,i.sparse.count*p),w=new l(a[2],y,i.sparse.count*c);o!==null&&(m=new dt(m.array.slice(),m.itemSize,m.normalized));for(let E=0,C=A.length;E<C;E++){const b=A[E];if(m.setX(b,w[E*c]),c>=2&&m.setY(b,w[E*c+1]),c>=3&&m.setZ(b,w[E*c+2]),c>=4&&m.setW(b,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zh[d.magFilter]||Nt,h.minFilter=Zh[d.minFilter]||Hn,h.wrapS=Jh[d.wrapS]||En,h.wrapT=Jh[d.wrapT]||En,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const m=new kt(v);m.needsUpdate=!0,d(m)}),t.load(ar.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),oi(u,a),u.userData.mimeType=a.mimeType||uy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new ad,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new rd,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[Ke.KHR_MATERIALS_UNLIT]){const u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],$t),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xt);const h=r.alphaMode||Uo.OPAQUE;if(h===Uo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Vn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vn){const u=r.emissiveFactor;o.emissive=new ye().setRGB(u[0],u[1],u[2],$t)}return r.emissiveTexture!==void 0&&a!==Vn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gi(i,u,r),u})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Qh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=hy(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qh(new Et,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?oy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=a[f];let p;const _=l[f];if(m.mode===xn.TRIANGLES||m.mode===xn.TRIANGLE_STRIP||m.mode===xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Mx(v,_):new Ae(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===xn.TRIANGLE_STRIP?p.geometry=Yh(p.geometry,Hu):m.mode===xn.TRIANGLE_FAN&&(p.geometry=Yh(p.geometry,Qo));else if(m.mode===xn.LINES)p=new wx(v,_);else if(m.mode===xn.LINE_STRIP)p=new Oc(v,_);else if(m.mode===xn.LINE_LOOP)p=new Tx(v,_);else if(m.mode===xn.POINTS)p=new Ex(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ly(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),oi(p,r),m.extensions&&Gi(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Gi(i,u[0],r),u[0];const d=new Ot;r.extensions&&Gi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(bn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Rc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const d=new Me;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Uc(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let _=0,x=d.length;_<x;_++){const y=d[_],A=f[_],w=g[_],E=v[_],C=m[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,A,w,E,C);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new u_(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new sd:l.length>1?h=new Ot:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),oi(h,r),r.extensions&&Gi(n,h,r),r.matrix!==void 0){const u=new Me;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Ot;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&Gi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Wn||d instanceof kt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];wi[r.path]===wi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(wi[r.path]){case wi.weights:l=Ns;break;case wi.rotation:l=Us;break;case wi.position:case wi.scale:l=Os;break;default:switch(n.itemSize){case 1:l=Ns;break;case 2:case 3:default:l=Os;break}break}const h=i.interpolation!==void 0?ay[i.interpolation]:lr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+wi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=lc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Us?ry:Sd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function py(s,e,t){const n=e.attributes,i=new mi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){const h=lc(Ts[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=lc(Ts[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Rn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Qh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=cc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ot.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),oi(s,e),py(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?cy(s,e.targets,t):s})}class Va extends Ae{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Zt;const n=this,i=t.color!==void 0?new ye(t.color):new ye(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||Va.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Ei,u=new R,d=new R,f=new R,g=new Me,v=new R(0,0,-1),m=new ut,p=new R,_=new R,x=new ut,y=new Me,A=this.camera,w=new Tn(r,a,{samples:l,type:Ni}),E=new cn({name:c.name!==void 0?c.name:"unspecified",uniforms:Ku.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(C,b,M){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),g.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(_),A.far=M.far,A.updateMatrixWorld(),A.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const L=A.projectionMatrix;x.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],x.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],x.z=-1,x.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(x)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-o,L.elements[14]=m.w,n.visible=!1;const z=C.getRenderTarget(),F=C.xr.enabled,V=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(b,A),C.xr.enabled=F,C.shadowMap.autoUpdate=V,C.setRenderTarget(z);const q=M.viewport;q!==void 0&&C.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}Va.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const et={uTime:{value:0},uSun:{value:new R(.5,.6,.4)},uSunCol:{value:new ye(3,2.8,2.4)},uAmb:{value:new ye(.5,.55,.7)},uDust:{value:new ye(.3,.23,.15)},uTrack:{value:null},uTrackR:{value:new ut(0,0,60,50)}},eu=700,Qr=512,nn={on:!1,parts:[],prints:[],h:()=>0,init(s,e,t,n){this.h=n,this.r=e,this.q=t,this.on=!0,this.max=t.high?eu:380;const i=t.high?2048:1024;this.rt=new Tn(i,i,{type:pi,depthBuffer:!1,generateMipmaps:!1}),et.uTrack.value=this.rt.texture;const r=new An(2,2);this.pa=new Ii(new Float32Array(Qr*4),4),this.pb=new Ii(new Float32Array(Qr*4),4);const a=new Wh;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("a",this.pa),a.setAttribute("b",this.pb),a.instanceCount=0,this.pm=new Ae(a,new cn({depthTest:!1,depthWrite:!1,transparent:!0,blending:Ko,blendEquation:Pu,blendSrc:la,blendDst:la,uniforms:{R:et.uTrackR},vertexShader:"attribute vec4 a,b; uniform vec4 R; varying vec2 p; varying vec4 k; void main(){ p=position.xy; k=b; float c=cos(a.z),s=sin(a.z); vec2 q=position.xy*vec2(a.w,b.x); vec2 w=a.xy+vec2(q.x*c+q.y*s,-q.x*s+q.y*c); gl_Position=vec4((w.x-R.x)/R.z,(w.y-R.y)/R.w,0.,1.); }",fragmentShader:`varying vec2 p; varying vec4 k; float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);} float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
        void main(){ float r=length(p); if(k.z>.5){ float s=smoothstep(1.,.35,r+(n(p*3.+k.w)-.5)*.9+(n(p*9.+k.w)-.5)*.3); gl_FragColor=vec4(0.,s*k.y,0.,1.); return; } float d=smoothstep(1.,.72,r); gl_FragColor=vec4(d*k.y,0.,smoothstep(1.,.2,r)*k.y*.7,1.); }`})),this.pm.frustumCulled=!1,this.ps=new Dc,this.ps.add(this.pm),this.pc=new Na;const o=new An(1,1),c=this.pg=new Wh;c.index=o.index,c.setAttribute("position",o.attributes.position);for(const l of["iP","iC","iV"])c.setAttribute(l,new Ii(new Float32Array(eu*4),4).setUsage(er));c.instanceCount=0,this.mesh=new Ae(c,new cn({transparent:!0,depthWrite:!1,blending:Ko,blendSrc:la,blendDst:ga,uniforms:{uSun:et.uSun,uSunCol:et.uSunCol,uAmb:et.uAmb},vertexShader:`attribute vec4 iP,iC,iV; varying vec2 vu; varying vec4 vc; varying vec3 vv; varying float vz; void main(){ vu=position.xy*2.; vc=iC; vv=iV.xyz; float c=cos(iV.x),s=sin(iV.x); vec2 q=position.xy*iP.w; vec4 m=viewMatrix*vec4(iP.xyz,1.);
        if(iV.y>1.5){ vec3 vd=(viewMatrix*vec4(iV.z,iV.w,0.,0.)).xyz; vec2 d=normalize(vd.xy+vec2(1e-4)); m.xy+=d*position.y*iP.w*4.+vec2(-d.y,d.x)*position.x*iP.w; } else m.xy+=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vz=-m.z; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec2 vu; varying vec4 vc; varying vec3 vv; varying float vz; uniform vec3 uSunCol,uAmb; float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);} float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
        void main(){ float r=length(vu); if(vv.y>.5){ float a=smoothstep(1.,0.,r); gl_FragColor=vec4(vc.rgb*a*vc.a,vv.y<1.5&&vc.r<1.?a*vc.a:0.); return; }
          float f=n(vu*1.8+vv.z)*.6+n(vu*4.1+vv.z*2.)*.28+n(vu*9.+vv.z)*.12; float a=smoothstep(1.,.1,r+(f-.5)*.9)*vc.a*smoothstep(1.5,6.,vz); if(a<.004) discard; float lit=.45+.55*smoothstep(-.6,.8,vu.y+(f-.5)); vec3 c=vc.rgb*(uSunCol*lit*.30+uAmb*.9); gl_FragColor=vec4(c*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,s.add(this.mesh)},reset(s,e){this.parts.length=0,this.prints.length=0,et.uTrackR.value.set(0,0,s,e),this.clear=!0},print(s,e,t,n,i,r){this.on&&this.prints.length<Qr&&this.prints.push([s,e,t,n,i,r,0,0])},stain(s,e,t){this.on&&this.prints.length<Qr&&this.prints.push([s,e,0,t,t,.8,1,Math.random()*50])},add(s){this.on&&this.parts.length<this.max&&this.parts.push(s)},dust(s,e,t,n,i,r){this.add({x:s,y:this.h(s,e)+.12,z:e,vx:i*(.5+Math.random())+.35,vy:.35+Math.random()*.5,vz:r*(.5+Math.random()),s:t*(.5+Math.random()*.4),g:t*(.95+Math.random()*.7),t:0,l:1.3+Math.random()*1.5,a:.3*n,c:0,r:Math.random()*6,w:(Math.random()-.5)*.7,k:Math.random()*50,gr:-.12})},smoke(s,e,t,n){this.add({x:s,y:e,z:t,vx:.35+Math.random()*.2,vy:.9+Math.random()*.4,vz:.1,s:n*.4,g:n*.55,t:0,l:4.5,a:.2,c:1,r:Math.random()*6,w:.2,k:Math.random()*50,gr:0})},ember(s,e,t){this.add({x:s,y:e,z:t,vx:(Math.random()-.3)*.8,vy:1.2+Math.random(),vz:(Math.random()-.5)*.8,s:.05,g:0,t:0,l:1.2+Math.random(),a:1,c:2,r:0,w:0,k:0,gr:0,m:1})},clod(s,e,t,n){this.add({x:s,y:this.h(s,e)+.1,z:e,vx:t*2.2+(Math.random()-.5)*1.5,vy:1.6+Math.random()*1.8,vz:n*2.2+(Math.random()-.5)*1.5,s:.05+Math.random()*.06,g:0,t:0,l:.7,a:1,c:3,r:0,w:0,k:0,gr:-9,m:1})},spark(s,e,t){const n=this.h(s,t)+e;for(let i=0;i<7;i++)this.add({x:s,y:n,z:t,vx:(Math.random()-.5)*5,vy:Math.random()*3.5,vz:(Math.random()-.5)*5,s:.022,g:0,t:0,l:.2+Math.random()*.25,a:1,c:4,r:0,w:0,k:0,gr:-9,m:2})},update(s){if(!this.on)return;const e=this.pg.attributes.iP,t=this.pg.attributes.iC,n=this.pg.attributes.iV;let i=0;const r=et.uDust.value;for(let a=this.parts.length-1;a>=0;a--){const o=this.parts[a];o.t+=s;const c=o.t/o.l;if(c>=1){this.parts[a]=this.parts[this.parts.length-1],this.parts.pop();continue}o.vy+=o.gr*s;const l=o.m?1:Math.exp(-s*1.4);o.vx*=l,o.vz*=l,o.m||(o.vy*=l),o.x+=o.vx*s,o.y+=o.vy*s,o.z+=o.vz*s,o.s+=o.g*s,o.r+=o.w*s;const h=o.m?o.a*(1-c*c):o.a*Math.min(1,c*7)*(1-c)*(1-c*.3);e.setXYZW(i,o.x,o.y,o.z,o.s*(o.m?1:1.7));const u=o.c;u===0?t.setXYZW(i,r.r*1.9,r.g*1.9,r.b*1.95,h):u===1?t.setXYZW(i,.32,.32,.34,h):u===2?t.setXYZW(i,9,3.2,.6,h):u===3?t.setXYZW(i,r.r*.5,r.g*.45,r.b*.4,h):t.setXYZW(i,14,9,4,h),n.setXYZW(i,o.r,o.m||0,o.m===2?o.vx:o.k,o.vy),i++}this.pg.instanceCount=i;for(const a of[e,t,n])a.clearUpdateRanges(),a.addUpdateRange(0,i*4),a.needsUpdate=!0;if(this.prints.length||this.clear){const a=this.r,o=a.getRenderTarget(),c=a.autoClear,l=this.prints.length;if(this.prints.forEach((h,u)=>{this.pa.setXYZW(u,h[0],h[1],h[2],h[3]),this.pb.setXYZW(u,h[4],h[5],h[6],h[7])}),this.prints.length=0,this.pa.needsUpdate=this.pb.needsUpdate=!0,this.pm.geometry.instanceCount=l,a.setRenderTarget(this.rt),a.autoClear=!1,this.clear){const h=a.getClearColor(new ye),u=a.getClearAlpha();a.setClearColor(0,0),a.clear(),a.setClearColor(h,u),this.clear=!1}l&&a.render(this.ps,this.pc),a.autoClear=c,a.setRenderTarget(o)}}},qt={};async function my(s){const e=new Vc,t=s.high?1024:512,n=s.high?768:512,i=6,r=async(c,l,h)=>{const u=await Promise.all(Array.from({length:i},(m,p)=>e.loadAsync(`tex/${c}${p}.webp`))),d=document.createElement("canvas");d.width=d.height=l;const f=d.getContext("2d",{willReadFrequently:!0}),g=new Uint8Array(l*l*4*i);u.forEach((m,p)=>{f.drawImage(m,0,0,l,l),g.set(f.getImageData(0,0,l,l).data,l*l*4*p)});const v=new Ec(g,l,l,i);return v.format=hn,v.wrapS=v.wrapT=En,v.minFilter=Hn,v.magFilter=Nt,v.generateMipmaps=!0,v.anisotropy=s.high?8:4,h&&(v.colorSpace=Dt),v.needsUpdate=!0,v},a=new Ha,o=async(c,l,h=!0)=>{const u=await a.loadAsync(`tex/${c}.webp`);return l&&(u.colorSpace=Dt),h&&(u.wrapS=u.wrapT=En),u.anisotropy=4,u};[qt.g,qt.n,qt.leaf,qt.bark,qt.stone,qt.stoneN,qt.clay,qt.clayN]=await Promise.all([r("g",t,!0),r("n",n,!1),o("leaf",!0,!1),o("bark",!0),o("stone",!0),o("stone_n"),o("clay",!0),o("clay_n")])}const bd="float gh(vec2 v){v=fract(v*vec2(.1031,.1030));v+=dot(v,v.yx+33.33);return fract((v.x+v.y)*v.x*17.);} float gn(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+1.),f.x),f.y);}";function gy(s,e){const t=new it({roughness:1,metalness:0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:qt.g},tN:{value:qt.n},uTrack:et.uTrack,uTrackR:et.uTrackR,uSun:et.uSun}),n.vertexShader=`attribute vec4 aW; attribute float aH; varying vec4 vW; varying float vH; varying vec3 vP,vN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=aW; vH=aH; vP=position; vN=normal;`),n.fragmentShader=`varying vec4 vW; varying float vH; varying vec3 vP,vN; uniform mediump sampler2DArray tG,tN; uniform sampler2D uTrack; uniform vec4 uTrackR; uniform vec3 uSun; vec3 gNm; float gRg,gA; ${bd}
      void lay(float id,float w,vec2 uv,vec2 dx,vec2 dy,inout vec3 c,inout vec3 n,inout float sum,float rg,inout float r,float lum,vec3 tint){ if(w<.02) return; vec3 a=textureGrad(tG,vec3(uv,id),dx,dy).rgb; vec3 b=textureGrad(tG,vec3(uv.yx*.27+.37,id),dx*.27,dy*.27).rgb; vec3 h=textureGrad(tN,vec3(uv,id),dx,dy).rgb; float k=w*w*(h.b+.25); a=mix(a,b,.42)*(.55+.9*dot(b,vec3(.33))/lum); c+=a*tint*k; n+=vec3(h.r*2.-1.,h.g*2.-1.,h.b)*k; r+=rg*k; sum+=k; }
      `+n.fragmentShader.replace("#include <map_fragment>",`
        vec2 p=vP.xz; float n1=gn(p*.11),n2=gn(p*.47+7.),n3=gn(p*2.3+3.); vec4 W=vW; float sl=1.-normalize(vN).y;
        float gr=clamp(W.x+(n2-.5)*.7,0.,1.), dr=clamp(W.y+(n1-.5)*.6+(n3-.5)*.3,0.,1.), rk=clamp(W.z*1.4+(n2-.5)*.5*step(.05,W.z),0.,1.), rd=clamp(W.w+(n3-.5)*.5*step(.03,W.w),0.,1.);
        vec4 tk=vec4(0.); vec2 tu=vec2((p.x-uTrackR.x)/uTrackR.z,(p.y-uTrackR.y)/uTrackR.w)*.5+.5; vec2 tg=vec2(0.); vec2 te=abs(tu-.5); float tin=smoothstep(.5,.485,max(te.x,te.y));
        if(tin>0.){ vec2 px=1./vec2(textureSize(uTrack,0)); tk=texture2D(uTrack,tu)*tin; tg=vec2(texture2D(uTrack,tu+vec2(px.x,0.)).r-texture2D(uTrack,tu-vec2(px.x,0.)).r,texture2D(uTrack,tu+vec2(0.,px.y)).r-texture2D(uTrack,tu-vec2(0.,px.y)).r)*tin; }
        rd=max(rd,tk.b*.85); vec2 uv=p*.27, dx=dFdx(uv),dy=dFdy(uv); vec3 c=vec3(0.),nn=vec3(0.); float sum=0.,r=0.;
        lay(0.,gr*(1.-rk)*(1.-rd*.8),uv,dx,dy,c,nn,sum,.93,r,.045,vec3(1.45,1.85,1.15)); lay(1.,max(.06,dr)*(1.-rk)*(1.-rd*.6),uv*1.13+.3,dx*1.13,dy*1.13,c,nn,sum,.95,r,.24,vec3(.60,.545,.40));
        lay(2.,rd*(1.-rk)*(.35+.65*tk.b+vH),uv*1.4,dx*1.4,dy*1.4,c,nn,sum,.86-.3*vH,r,.055,vec3(1.55,1.35,1.1)); lay(4.,W.w*(1.-rk)*.9,uv*1.2+.1,dx*1.2,dy*1.2,c,nn,sum,.92,r,.14,vec3(1.,.93,.80)); lay(5.,vH*1.2*(1.-rk),uv*1.5,dx*1.5,dy*1.5,c,nn,sum,.7,r,.11,vec3(1.,.96,.88));
        if(rk>.02){ vec2 ru=vec2((abs(vN.x)>abs(vN.z)?p.y:p.x)+n1,vP.y)*.13; vec2 rm=mix(ru,p*.13,step(.72,normalize(vN).y)); lay(3.,rk,rm,dFdx(p*.13),dFdy(p*.13),c,nn,sum,.86,r,.14,vec3(.92,.90,.86)); }
        sum=max(sum,1e-4); c/=sum; nn/=sum; r/=sum; float wet=vH*.75; c*=.74+.42*n1+.16*n3; c*=mix(1.,.45,wet); r=mix(r,.38,wet); c=mix(c,c*vec3(.55,.42,.36),tk.r*.45); c=mix(c,vec3(.075,.018,.012),tk.g*.62); r=mix(r,.45,tk.g*.7);
        float snw=smoothstep(30.,48.,vP.y+n1*16.-sl*26.); c=mix(c,vec3(.80,.85,.93),snw); r=mix(r,.7,snw); gA=mix(.55+.45*nn.z*1.4,1.,.3); gA=clamp(gA,0.,1.)*(1.-tk.r*.3);
        c=mix(c,c*vec3(.72,.95,.62),gr*.55*(1.-rk)*(1.-rd)); float nk=mix(1.25,.25,smoothstep(20.,120.,vViewPosition.z)); gNm=vec3(nn.x*nk-tg.x*.85,1.,-nn.y*nk-tg.y*.85); gRg=r; diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRg;").replace("#include <normal_fragment_maps>","{ vec3 wn=normalize(vN); vec3 t=normalize(vec3(wn.y,-wn.x,0.)),b=normalize(cross(t,wn)); normal=normalize((viewMatrix*vec4(normalize(wn+(t*gNm.x+ -b*gNm.z*-1.)*.75),0.)).xyz); }").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=gA; reflectedLight.directDiffuse*=mix(.72,1.,gA);")},t.customProgramCacheKey=()=>"ground5",t}const wd=s=>`{ vec3 vd=normalize(vWp-cameraPosition); float b=pow(max(0.,dot(vd,uSun)),2.5)*.9+.22*max(0.,-dot(normalize(vWn),uSun)); reflectedLight.directDiffuse+=uSunCol*diffuseColor.rgb*vec3(1.15,1.1,.55)*b*${s}*gShadow; }`,Td=s=>s.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
 float gShadow=1.;
 #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
 gShadow=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
 #endif
`);function vy(){const s=new it({side:Xt,roughness:.62,envMapIntensity:.8});return s.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:et.uTime,uSun:et.uSun,uSunCol:et.uSunCol,uTrack:et.uTrack,uTrackR:et.uTrackR}),e.vertexShader=`uniform float uTime; uniform sampler2D uTrack; uniform vec4 uTrackR; attribute vec2 aB; varying float vH,vR; varying vec3 vWp,vWn;
`+e.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal,vec3(0.,1.,0.),.62));").replace("#include <begin_vertex>",`vec3 transformed=position; vH=aB.x; vR=aB.y; vec3 wp=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 tu=vec2((wp.x-uTrackR.x)/uTrackR.z,(wp.z-uTrackR.y)/uTrackR.w)*.5+.5; float tr=0.; if(all(greaterThan(tu,vec2(0.)))&&all(lessThan(tu,vec2(1.)))) tr=texture2D(uTrack,tu).b;
        float g=sin(uTime*1.5+wp.x*.23+wp.z*.17)*.5+sin(uTime*2.9+wp.x*.9+aB.y*6.)*.22+.35; float w=vH*vH; transformed.xz+=vec2(.30,.12)*g*w*.55; transformed.y*=1.-tr*.72; transformed.xz*=1.+tr*.8*vH;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz; vWn=vec3(0.,1.,0.);`),e.fragmentShader=Td(`varying float vH,vR; varying vec3 vWp,vWn; uniform vec3 uSun,uSunCol;
`+e.fragmentShader).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(.62,1.12,vH)*(.72+.5*vR);`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.6,1.,vH); reflectedLight.directSpecular*=.10; reflectedLight.indirectSpecular*=.12;"+wd(".34*vH"))},s.customProgramCacheKey=()=>"grass6",s}function xy(s,e){const t=[],n=[],i=[],r=[];let a=0;for(let c=0;c<s;c++){const l=Math.random()*6.283,h=Math.sqrt(Math.random())*.34,u=Math.cos(l)*h,d=Math.sin(l)*h,f=.45+Math.random()*.55,g=Math.random()*6.283,v=.12+Math.random()*.42,m=.016+Math.random()*.014,p=Math.cos(g),_=Math.sin(g),x=Math.random();for(let A=0;A<=e;A++){const w=A/e,E=A===e?0:m*(1-w*.7),C=_*v*w*w*f,b=-p*v*w*w*f;for(const M of A===e?[0]:[-1,1])t.push(u+p*M*E+C,f*w*(1-.18*v*w),d+_*M*E+b),n.push(-_,.4,p),i.push(w,x)}for(let A=0;A<e-1;A++){const w=a+A*2;r.push(w,w+1,w+2,w+1,w+3,w+2)}const y=a+(e-1)*2;r.push(y,y+1,y+2),a+=e*2+1}const o=new Et;return o.setAttribute("position",new tt(t,3)),o.setAttribute("normal",new tt(n,3)),o.setAttribute("aB",new tt(i,2)),o.setIndex(r),o}function Ed(s){const e=new it({map:qt.leaf,alphaTest:.42,side:Xt,vertexColors:!0,roughness:.55,envMapIntensity:.7});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:et.uTime,uSun:et.uSun,uSunCol:et.uSunCol}),t.vertexShader=`uniform float uTime; varying vec3 vWp,vWn;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 w0=(instanceMatrix*vec4(position,1.)).xyz; transformed.x+=(sin(uTime*1.3+w0.x*.6+w0.y*.4)*.5+sin(uTime*3.7+w0.z*2.1+w0.y*1.7)*.16)*.035*(position.y+1.);`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz; vWn=normalize(mat3(instanceMatrix)*normal);`),t.fragmentShader=Td(`varying vec3 vWp,vWn; uniform vec3 uSun,uSunCol;
`+t.fragmentShader).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal); nonPerturbedNormal=normal;`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vColor.g*vColor.g*1.2;reflectedLight.directSpecular*=.25; reflectedLight.indirectSpecular*=.3;"+wd(".42*vColor.g"))},e.customProgramCacheKey=()=>"leaf5",e}function _y(s,e,t,n){t.wrapS=t.wrapT=En;const i={tNrm:{value:t},uTime:et.uTime,uSun:et.uSun,uSunCol:et.uSunCol,uAmb:et.uAmb,fc:{value:new ye},fd:{value:.005},tSky:{value:n.t},so:{value:n.o},sk:{value:n.k}},r="attribute float aD; uniform mat4 textureMatrix; varying vec4 vS; varying vec3 vW; varying float vD; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vD=aD; vS=textureMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",a=`uniform sampler2D tNrm,tSky; uniform float uTime,fd,so,sk; uniform vec3 uSun,uSunCol,uAmb,fc; varying vec4 vS; varying vec3 vW; varying float vD;
    #ifdef PL
    uniform sampler2D tDiffuse;
    #endif
    void main(){ vec2 p=vW.xz; vec3 a=texture2D(tNrm,p*vec2(.16,.09)+vec2(.01,-.055)*uTime).xyz*2.-1.,b=texture2D(tNrm,p*vec2(.41,.27)+vec2(-.03,-.09)*uTime).xyz*2.-1.; vec3 n=normalize(vec3((a.x+b.x)*.13,1.,(a.y+b.y)*.13)); vec3 v=normalize(cameraPosition-vW); float f=.02+.98*pow(1.-max(0.,dot(n,v)),5.);
      vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 s=textureLod(tSky,vec2(atan(r.z,r.x)/6.2831853+.5+so,1.-clamp((.5-asin(r.y)/3.14159265)/.56,0.,.999)),0.).rgb; s=s*s*8.*sk;
      #ifdef PL
      s=texture2D(tDiffuse,vS.xy/vS.w+n.xz*.055).rgb;
      #endif
      float d=clamp(vD,0.,1.); vec3 deep=vec3(.020,.052,.050),sh=vec3(.16,.135,.085); vec3 c=mix(sh,deep,smoothstep(0.,.8,d))*(uAmb*1.2+uSunCol*.22*max(.1,uSun.y)); c=mix(c,s,min(1.,f*1.15+.03)); vec3 h=normalize(v+uSun); c+=uSunCol*pow(max(0.,dot(n,h)),420.)*7.;
      float fo=smoothstep(.16,.0,d+(a.y+b.x)*.06)*(.5+.5*b.y+.3); c=mix(c,(uAmb+uSunCol*.3)*.75,clamp(fo,0.,.6)); float dist=length(cameraPosition-vW); c=mix(fc,c,exp(-dist*dist*fd*fd)); gl_FragColor=vec4(c,smoothstep(-.02,.22,d)*.96); }`;let o;return e.high?(o=new Va(s,{textureWidth:768,textureHeight:768,multisample:0,clipBias:.003,shader:{name:"river",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:r,fragmentShader:`#define PL
`+a}}),o.getRenderTarget().texture.type=Ni,Object.assign(o.material.uniforms,i),o.material.transparent=!0):o=new Ae(s,new cn({uniforms:{...i,textureMatrix:{value:new Me}},vertexShader:r,fragmentShader:a,transparent:!0})),o.userData.fog=c=>{i.fc.value.copy(c.color),i.fd.value=c.density},o}const yy=()=>new cn({transparent:!0,depthWrite:!1,blending:ma,side:Xt,uniforms:{uTime:et.uTime,s:{value:Math.random()*20}},vertexShader:"varying vec2 u; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; m.xyz+=vec3(1.,0.,0.)*position.x+normalize(up)*position.y; gl_Position=projectionMatrix*m; }",fragmentShader:`varying vec2 u; uniform float uTime,s; ${bd} void main(){ vec2 p=u*2.-1.; float t=uTime*1.9+s; p.x+=(gn(vec2(p.y*2.2-t*1.6,t*.4+s))-.5)*.75*u.y; float n=gn(vec2(p.x*3.,u.y*3.2-t*2.))*.6+gn(vec2(p.x*7.,u.y*7.-t*3.4))*.4; float w=mix(.62,.08,u.y); float f=smoothstep(w,w*.15,abs(p.x))*smoothstep(1.,.25,u.y+(1.-n)*.55)*smoothstep(0.,.08,u.y); gl_FragColor=vec4(mix(vec3(5.,1.1,.12),vec3(11.,5.6,1.7),smoothstep(.35,.95,f))*f,1.); }`}),qn={};async function My(s){const e=new N_,t={palace:"palace",fort:"fort_kit",rocks:"rocks",weapons:"weapons"};return await Promise.all(Object.entries(t).map(async([n,i])=>{try{const r=await e.loadAsync(`models/env/${i}.glb`);r.scene.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.material.map&&(a.material.map.anisotropy=4))}),qn[n]=r.scene}catch{qn[n]=null}})),Object.fromEntries(Object.entries(qn).map(([n,i])=>[n,!!i]))}const Fo=(s,e)=>{var t;return((t=qn[s])==null?void 0:t.getObjectByName(e))||null},zo={};function Ad(s,e,t,n,i=[1,1]){if(zo[s])return zo[s];const r=document.createElement("canvas");r.width=e,r.height=t,n(r.getContext("2d"),e,t);const a=new od(r);return a.wrapS=a.wrapT=En,a.repeat.set(...i),a.colorSpace=Dt,a.anisotropy=4,zo[s]=a}const pn=(s,e)=>s+Math.random()*(e-s),tu=()=>Ad("brick",512,512,(s,e,t)=>{s.fillStyle="#b89a72",s.fillRect(0,0,e,t);const n=16,i=48;for(let r=0,a=0;r<t;r+=n,a++)for(let o=-(a%2)*i/2;o<e;o+=i){const c=pn(-14,14);s.fillStyle=`rgb(${190+c},${158+c},${118+c})`,s.fillRect(o+2,r+2,i-4,n-4),Math.random()<.15&&(s.fillStyle="rgba(80,60,40,.12)",s.fillRect(o+pn(4,30),r+4,pn(4,12),4))}s.globalAlpha=.1;for(let r=0;r<3e3;r++)s.fillStyle=Math.random()<.5?"#000":"#fff",s.fillRect(pn(0,e),pn(0,t),1,1)}),Sy=()=>Ad("tile",512,512,(s,e,t)=>{s.fillStyle="#1d3f7a",s.fillRect(0,0,e,t);const n=64;for(let i=0;i<t;i+=n)for(let r=0;r<e;r+=n){s.save(),s.translate(r+n/2,i+n/2),s.fillStyle="#2aa6b8",s.beginPath();for(let a=0;a<8;a++){const o=a*Math.PI/4,c=a%2?14:28;s.lineTo(Math.cos(o)*c,Math.sin(o)*c)}s.closePath(),s.fill(),s.strokeStyle="#efe7d2",s.lineWidth=3,s.stroke(),s.fillStyle="#e9c46a",s.beginPath(),s.arc(0,0,5,0,Math.PI*2),s.fill(),s.restore()}s.strokeStyle="rgba(239,231,210,.55)",s.lineWidth=2;for(let i=0;i<=e;i+=n)s.beginPath(),s.moveTo(i,0),s.lineTo(i,t),s.stroke(),s.beginPath(),s.moveTo(0,i),s.lineTo(e,i),s.stroke()}),ko={},Wi=(s,e)=>ko[s]||((ko[s]=e()).userData.keep=!0,ko[s]),Jt={brick:()=>Wi("brick",()=>new it({map:tu(),bumpMap:tu(),bumpScale:2,roughness:.92})),tile:()=>Wi("tile",()=>new it({map:Sy(),roughness:.35,metalness:.05})),dome:()=>Wi("dome",()=>new it({color:2864068,roughness:.22,metalness:.08})),adobe:()=>Wi("adobe",()=>new it({map:qt.clay,normalMap:qt.clayN,color:15787212,roughness:.96})),stone:()=>Wi("stone",()=>new it({map:qt.stone,normalMap:qt.stoneN,color:15128248,roughness:.93})),wood:()=>Wi("wood",()=>new it({color:5913378,roughness:.85})),dark:()=>Wi("dark",()=>new it({color:1775378,roughness:1}))},yn=(s,e,t,n,i,r,a,o=0)=>{const c=new Ae(new sn(s,e,t),n);return c.position.set(i,r,a),c.rotation.y=o,c.castShadow=c.receiveShadow=!0,c};function Es(s,e,t){const n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return s}function hc(s,e){const t=new dd,n=s*.62;return t.moveTo(-s/2,0),t.lineTo(-s/2,e-n*.75),t.absarc(-s/2+n,e-n*.75,n,Math.PI,Math.PI-Math.acos(s/2/n)*0-1.05,!0),t.lineTo(0,e),t.absarc(s/2-n,e-n*.75,n,1.05,0,!0),t.lineTo(s/2,0),t.lineTo(-s/2,0),t}function by(s,e,t,n=0,i=1){if(qn.palace){const A=qn.palace.clone();return A.position.set(s,e,t),A.rotation.y=n,A.scale.setScalar(i),A}const r=new Ot,a=Jt.brick(),o=Jt.tile(),c=yn(34,13,18,a,0,6.5,-4);Es(c.geometry,4,1.6),r.add(c),r.add(yn(34.2,1.4,18.2,o,0,12.2,-4));const l=16,h=22,u=yn(l,h,3.2,a,0,h/2,5.6);Es(u.geometry,2,2.8),r.add(u);const d=new Ae(new An(l-1.2,h-1.2),o);d.position.set(0,h/2,7.22),r.add(d);const f=new Ae(new pr(hc(8.5,15.5),{depth:.6,bevelEnabled:!1}),Jt.dark());f.position.set(0,.01,7),r.add(f);const g=new Ae(new pr(hc(9.6,16.6),{depth:.3,bevelEnabled:!1}),new it({color:15327172,roughness:.5}));g.position.set(0,0,6.95),r.add(g),r.add(f);for(const A of[-1,1]){const w=new Ot,E=new Ae(new Mt(1.15,1.6,30,24),a);Es(E.geometry,3,6),E.position.y=15,w.add(E);for(const L of[9,17,25]){const z=new Ae(new Mt(1.5-L*.012,1.55-L*.012,1.3,24),o);z.position.y=L,w.add(z)}const C=new Ae(new Mt(1.9,1.3,1.2,24),Jt.brick());C.position.y=29.5,w.add(C);const b=new Ae(new Mt(1,1,2.2,16),o);b.position.y=31.2,w.add(b);const M=new Ae(new vr(1.05,16,10,0,Math.PI*2,0,Math.PI/2),Jt.dome());M.position.y=32.3,w.add(M),w.traverse(L=>{L.isMesh&&(L.castShadow=L.receiveShadow=!0)}),w.position.set(A*18.5,0,6),r.add(w)}const v=new Ae(new Mt(6,6.4,6,40),o);v.position.set(0,16,-6),v.castShadow=!0,r.add(v);const m=[];for(let A=0;A<=24;A++){const w=A/24*Math.PI/2;m.push(new ne(Math.sin(Math.PI/2-w)*7*(1-0*w),Math.cos(Math.PI/2-w)*11))}m.push(new ne(.01,11.4));const p=new za(m,64),_=p.attributes.position;for(let A=0;A<_.count;A++){const w=_.getX(A),E=_.getZ(A),C=Math.atan2(E,w),b=1+.045*Math.abs(Math.cos(C*16));_.setX(A,w*b),_.setZ(A,E*b)}p.computeVertexNormals();const x=new Ae(p,Jt.dome());x.position.set(0,19,-6),x.castShadow=!0,r.add(x);const y=new Ae(new Mt(.08,.15,2.4,8),new it({color:14267482,metalness:.9,roughness:.3}));y.position.set(0,31.2,-6),r.add(y);for(const A of[-1,1]){const w=new Ae(new Mt(.9,1.1,15,16),a);w.position.set(A*16.8,7.5,-12.7),w.castShadow=!0,r.add(w)}return r.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)}),r.position.set(s,e,t),r.rotation.y=n,r.scale.setScalar(i),r}function wy(s,e,t,n=0){const i=new Ot,r=Jt.brick(),a=Jt.adobe();for(const[h,u,d,f]of[[22,1.2,0,-10],[1.2,20,-11,0],[1.2,20,11,0],[8,1.2,-7,10],[8,1.2,7,10]]){const g=yn(h,5,u,a,d,2.5,f);Es(g.geometry,h/4,1),i.add(g)}const o=yn(7,9,2,r,0,4.5,10.4);Es(o.geometry,1.5,2),i.add(o);const c=new Ae(new pr(hc(3.4,6.5),{depth:.4,bevelEnabled:!1}),Jt.dark());c.position.set(0,0,11.25),i.add(c),i.add(yn(7.2,.8,2.2,Jt.tile(),0,8.3,10.4));for(const h of[-1,1])for(const u of[-1,1]){const d=new Ae(new Mt(1.2,1.4,6.5,16),a);d.position.set(h*11,3.25,u*10),d.castShadow=!0,i.add(d)}const l=new Ae(new vr(2.6,24,12,0,Math.PI*2,0,Math.PI/2),Jt.dome());return l.position.set(0,5,-6),i.add(l),i.add(yn(6,5,6,r,0,2.5,-6)),i.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),i.position.set(s,e,t),i.rotation.y=n,i}function Ty(s,e,t,n=7,i=1){const r=new Ot,a=Jt.adobe(),o=Jt.wood();let c=i;const l=()=>(c=c*16807%2147483647)/2147483647;for(let h=0;h<n;h++){const u=e+(l()-.5)*26,d=t+(l()-.5)*22,f=5+l()*4,g=4+l()*3,v=2.8+l()*.8,m=s(u,d),p=new Ot,_=yn(f,v,g,a,0,v/2,0);Es(_.geometry,f/3,1),p.add(_),p.add(yn(f+.3,.25,g+.3,a,0,v+.12,0));for(let x=0;x<Math.floor(f/1.1);x++){const y=new Ae(new Mt(.08,.08,.7,6),o);y.rotation.x=Math.PI/2,y.position.set(-f/2+.5+x*1.1,v-.25,g/2+.25),p.add(y)}if(p.add(yn(.9,1.7,.1,o,0,.85,g/2+.02)),p.add(yn(.6,.6,.08,Jt.dark(),f/3,1.7,g/2+.02)),l()<.6){const x=yn(f+3,1.6,.4,a,.5,.8,g/2+3);p.add(x)}p.position.set(u,m,d),p.rotation.y=l()*Math.PI*2,p.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),r.add(p)}return r}function Rd(s,e){const t=[],n=new R;for(let r=0;r<e;r++){const a=new An(1,1);let o,c,l;do o=pn(-1,1),c=pn(-1,1),l=pn(-1,1);while(o*o+c*c+l*l>1);s==="poplar"?(o*=.32,l*=.32,c=c*1):c*=.75,a.rotateX(pn(0,Math.PI)),a.rotateY(pn(0,Math.PI)),a.rotateZ(pn(-.5,.5));const h=s==="poplar"?pn(.13,.2):pn(.4,.6);if(s==="poplar")o*=.62+.38*(1-Math.abs(c)),l*=.62+.38*(1-Math.abs(c));else{const g=Math.hypot(o,c,l)||1,v=(.55+.45*g)/g;o*=v*.85,c*=v*.85,l*=v*.85}a.scale(h,h,h),a.translate(o,c,l);const u=[],d=a.attributes.position;for(let g=0;g<d.count;g++){n.fromBufferAttribute(d,g);const v=Math.min(1,.34+.52*Math.min(1,s==="poplar"?Math.hypot(n.x,n.z)*3:n.length())+n.y*.16);u.push(v,v,v)}a.setAttribute("color",new tt(u,3));const f=a.attributes.normal;for(let g=0;g<d.count;g++)n.fromBufferAttribute(d,g).normalize(),f.setXYZ(g,n.x,n.y,n.z);t.push(a)}return Cd(t)}function Cd(s){let e=0;s.forEach(l=>e+=l.attributes.position.count);const t=new Float32Array(e*3),n=new Float32Array(e*3),i=new Float32Array(e*2),r=new Float32Array(e*3),a=[];let o=0;for(const l of s)t.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3),i.set(l.attributes.uv.array,o*2),r.set(l.attributes.color.array,o*3),l.index.array.forEach(h=>a.push(h+o)),o+=l.attributes.position.count,l.dispose();const c=new Et;return c.setAttribute("position",new dt(t,3)),c.setAttribute("normal",new dt(n,3)),c.setAttribute("uv",new dt(i,2)),c.setAttribute("color",new dt(r,3)),c.setIndex(a),c}const Pd=()=>new Lc({depthPacking:Sc,map:qt.leaf,alphaTest:.42});function Ey(s,e,t,n={high:!0}){const i=new Ot,r={poplar:[],round:[]};e.forEach(v=>r[t?t(v):"round"].push(v));const a=qt.bark.clone();a.repeat.set(1,3),a.needsUpdate=!0;const o=new it({map:a,bumpMap:a,bumpScale:3,roughness:1}),c=Ed(),l=new Me,h=new Ct,u=new R,d=new R,f=new ye,g=new R(0,1,0);for(const[v,m]of Object.entries(r))for(let p=0;p<2;p++){const _=m.filter((E,C)=>C%2===p);if(!_.length)continue;const x=v==="poplar",y=[new Mt(.07,.24,1,8,4).translate(0,.5,0)];if(!x)for(let E=0;E<5;E++){const C=E*1.256+p,b=new Mt(.02,.07,.42,5).translate(0,.21,0);b.scale(1,1,1),b.rotateZ(0);const M=new Me().makeRotationFromEuler(new an(0,C,0)).multiply(new Me().makeTranslation(0,.62,0)).multiply(new Me().makeScale(3.2,1,3.2)).multiply(new Me().makeRotationX(.32));b.applyMatrix4(M),y.push(b)}for(const E of y)E.attributes.color||E.setAttribute("color",new tt(new Float32Array(E.attributes.position.count*3).fill(1),3));const A=new Gn(Cd(y),o,_.length),w=new Gn(Rd(v,Math.round((x?210:170)*(n.high?1:.62))),c,_.length);w.customDepthMaterial=Pd(),_.forEach(([E,C],b)=>{const M=s(E,C),L=x?11+Math.random()*7:6+Math.random()*3.2,z=x?1:1.25+Math.random()*.5;h.setFromAxisAngle(g,Math.random()*6),l.compose(d.set(E,M-.15,C),h,u.set(z,x?L*.8:L*.72,z)),A.setMatrixAt(b,l);const F=x?L*.5:2.5+Math.random()*1.1;l.compose(d.set(E,M+(x?L*.53:L*.7),C),h,u.set(x?F*.92:F*1.12,F,x?F*.92:F*1.12)),w.setMatrixAt(b,l),w.setColorAt(b,f.setRGB(.95+Math.random()*.5,.95+Math.random()*.32,.7+Math.random()*.3))});for(const E of[A,w])E.castShadow=E.receiveShadow=!0,E.computeBoundingSphere(),i.add(E)}return i}function Ay(s,e,t){const n=new Ot;if(!e.length)return n;const i=Rd("round",t.high?46:28),r=new Gn(i,Ed(),e.length),a=new Me,o=new Ct,c=new R,l=new R,h=new ye,u=new R(0,1,0);return r.customDepthMaterial=Pd(),e.forEach(([d,f],g)=>{const v=.45+Math.random()*.6;a.compose(l.set(d,s(d,f)+v*.38,f),o.setFromAxisAngle(u,Math.random()*6),c.set(v*1.25,v*.85,v*1.25)),r.setMatrixAt(g,a),r.setColorAt(g,h.setRGB(1.5+Math.random()*.6,1.05+Math.random()*.35,.65+Math.random()*.3))}),r.castShadow=r.receiveShadow=!0,n.add(r),n}const Pe={x:30,z:20},Bo={x:900,z:820},at={seed:0,hills:.4,river:null,pass:null,fortress:null,road:!1,time:"day"};function ea(s,e){let t=(s|0)*374761393+(e|0)*668265263;return t=(t^t>>>13)*1274126177,((t^t>>>16)>>>0)/4294967295}function Ry(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=ea(t,n),l=ea(t+1,n),h=ea(t,n+1),u=ea(t+1,n+1);return c+(l-c)*a+(h-c)*o+(c-l-h+u)*a*o}function li(s,e,t=5){let n=0,i=.5,r=1;for(let a=0;a<t;a++)n+=i*Ry(s*r,e*r),r*=2.03,i*=.5;return n}const _n=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};let Oe=Math.random;function Cy(s){let e=s*2654435761>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fe(s,e){const t=at.seed*37.1,n=at.seed*19.7,i=Math.max(Math.abs(s)/(Pe.x+8),Math.abs(e)/(Pe.z+8));let r=(li(s*.04+10+t,e*.04+3+n,3)-.5)*(.5+at.hills*1.4);if(r+=Math.pow(li(s*.018+4+t,e*.018+9+n,5),1.6)*(14+at.hills*26)*_n(1,2.2,i),r+=Math.pow(Math.max(0,li(s*.008-7+t,e*.008+1,4)-.35),1.3)*150*_n(2.4,5.5,i),at.pass){const a=at.pass.width;r+=_n(a,a+7,Math.abs(e))*(16+li(s*.1,e*.1,3)*10)}if(at.river){const a=at.river,o=Math.abs(s-a.x+Math.sin(e*.08)*2),c=a.width/2;if(o<c+2){const l=1-Math.min(1,o/(c+2)),h=Math.abs(e)<a.ford;r=r*(1-l)-l*l*(h?.45:1.9)}}return r}const ii=-.62;function Py(s,e){const t=at.river;return t?Math.abs(s-t.x+Math.sin(e*.08)*2)<t.width/2&&Math.abs(e)>=t.ford:!1}function uc(){const s=at.fortress;if(!s)return null;const e=s.side===1?-1:1;return{...s,gx:s.x+e*s.w/2,gz:0,gateSide:e}}function ln(s,e,t=0){const n=at.fortress;return n?Math.abs(s-n.x)<n.w/2-t&&Math.abs(e-n.z)<n.d/2-t:!1}function Ly(s){var e,t;Object.assign(at,{seed:s.seed||0,hills:s.hills??.4,river:s.river||null,pass:s.pass||null,fortress:s.fortress||null,road:!!s.road,time:s.time||"day"}),Pe.x=((e=s.size)==null?void 0:e.x)||30,Pe.z=((t=s.size)==null?void 0:t.z)||20,at.pass&&(Pe.z=Math.min(Pe.z,at.pass.width+2))}class Iy{constructor(e,t,n){this.scene=e,this.q=t,this.loader=n,this.group=null,this.fires=[],this.uniforms={uTime:{value:0}},this.sunDir=new R(.5,.6,-.4),this.ticks=[]}tick(e,t){for(const n of this.ticks)n(e);for(const n of this.fires)Math.random()<t*5&&nn.smoke(n.x,n.y+1.2,n.z,1.6),Math.random()<t*7&&nn.ember(n.x+(Math.random()-.5)*.4,n.y+.5,n.z+(Math.random()-.5)*.4)}build(e){this.dispose(),Ly(e),Oe=Cy(at.seed+7);const t=this.group=new Ot;return this.scene.add(t),this.ground=this.terrain(t),this.grass(t),this.rocks(t),at.river&&this.water(t),at.fortress&&this.fort(t),this.fires=this.camps(t),this.props(t,e),this.merge(t),nn.reset(Pe.x+16,Pe.z+16),this}merge(e){var i;e.updateMatrixWorld(!0);const t=new Map,n=[];e.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.name==="ground"||r.name==="water"||r.frustumCulled===!1||Array.isArray(r.material)||!r.geometry.attributes.uv||r.material.isShaderMaterial)return;const a=r.material.uuid;t.has(a)||t.set(a,[]),t.get(a).push(r)});for(const r of t.values()){if(r.length<2)continue;const a=r.map(l=>{let h=l.geometry.clone();h.index&&(h=h.toNonIndexed());for(const u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);for(const u of["position","normal","uv"]){const d=h.attributes[u];if(d.isInterleavedBufferAttribute||!(d.array instanceof Float32Array)){const f=d.itemSize,g=new Float32Array(d.count*f);for(let v=0;v<d.count;v++)for(let m=0;m<f;m++)g[v*f+m]=d.getComponent(v,m);h.setAttribute(u,new dt(g,f))}}if(h.morphAttributes={},h.applyMatrix4(l.matrixWorld),l.matrixWorld.determinant()<0){const u=h.attributes.position.array,d=h.attributes.normal.array,f=h.attributes.uv.array;for(let g=0;g<u.length/3;g+=3)for(const[v,m]of[[u,3],[d,3],[f,2]])for(let p=0;p<m;p++){const _=v[(g+1)*m+p];v[(g+1)*m+p]=v[(g+2)*m+p],v[(g+2)*m+p]=_}}return h}),o=D_(a,!1);if(a.forEach(l=>l.dispose()),!o)continue;const c=new Ae(o,r[0].material);c.castShadow=r.some(l=>l.castShadow),c.receiveShadow=!0,e.add(c),n.push(...r)}for(const r of n)(i=r.parent)==null||i.remove(r)}dispose(){this.group&&(this.scene.remove(this.group),this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{t.userData.keep||t.dispose()})}),this.group=null,this.fires=[],this.ticks=[])}terrain(e){const t=this.q.high?300:190,n=new An(2,2,t,t);n.rotateX(-Math.PI/2);const i=n.attributes.position,r=new Float32Array(i.count*4),a=new Float32Array(i.count),o=l=>Math.sign(l)*(Math.abs(l)*.26+Math.pow(Math.abs(l),3.2)*.74);for(let l=0;l<i.count;l++){const h=o(i.getX(l))*Bo.x/2,u=o(i.getZ(l))*Bo.z/2,d=Fe(h,u);i.setXYZ(l,h,d,u);const f=li(h*.045,u*.045,3),g=li(h*.13+50,u*.13,2),v=.9,m=Math.hypot(Fe(h+v,u)-Fe(h-v,u),Fe(h,u+v)-Fe(h,u-v))/(2*v);let p=0;if(at.river){const _=Math.abs(h-at.river.x+Math.sin(u*.08)*2)-at.river.width/2;p=1-_n(.2,6,_),a[l]=1-_n(ii+.02,ii+.75,d)}r[l*4]=Math.min(1,_n(.36,.6,f)*.95+p*.55),r[l*4+1]=Math.min(1,.35+_n(.62,.4,f)*.6+_n(.58,.78,g)*.5),r[l*4+2]=_n(.42,.85,m),r[l*4+3]=at.road?_n(3.2,1.2,Math.abs(u-Math.sin(h*.06)*3)):0,ln(h,u,.3)&&(r[l*4]*=.1,r[l*4+3]=Math.max(r[l*4+3],.75))}n.setAttribute("aW",new dt(r,4)),n.setAttribute("aH",new dt(a,1)),n.computeVertexNormals();const c=new Ae(n,gy(this.q));return c.receiveShadow=!0,c.name="ground",e.add(c),c}grass(e){const t=this.q.high,n=[0,1,2].map(()=>xy(t?13:9,t?4:3)),i=vy(),r=this.q.grass,a={x:Pe.x+26,z:Pe.z+24},o=9,c=7,l=new Map,h=new Ct,u=new an,d=new R,f=new R,g=new Me,v=new ye,m=new ye(.36,.29,.12),p=new ye(.5,.42,.21),_=new ye(.12,.19,.04);let x=0,y=0;for(;x<r&&y++<r*5;){const A=(Oe()*2-1)*a.x,w=(Oe()*2-1)*a.z,E=li(A*.1+3,w*.1,3),C=li(A*.045,w*.045,3);if(Oe()>_n(.34,.6,E)+.05)continue;const b=Fe(A,w);if(b<ii+.12||ln(A,w,-.8)||at.pass&&Math.abs(w)>at.pass.width+.5||at.road&&Math.abs(w-Math.sin(A*.06)*3)<2.4&&Oe()<.92)continue;const M=Math.floor((A+a.x)/(2*a.x)*o)+o*Math.floor((w+a.z)/(2*a.z)*c)+o*c*Math.floor(Oe()*3);l.has(M)||l.set(M,[]);const L=(.34+Oe()*.4)*(.65+E*.9),z=_n(.36,.6,C)*(.45+Oe()*.55);v.copy(m).lerp(p,Oe()).lerp(_,z).multiplyScalar(.8+Oe()*.4),u.set((Oe()-.5)*.25,Oe()*6.28,(Oe()-.5)*.25),g.compose(f.set(A,b-.09,w),h.setFromEuler(u),d.set(.9+Oe()*.6,L,.9+Oe()*.6)),l.get(M).push(g.clone(),v.clone()),x++}this.grassCells=[];for(const[A,w]of l){const E=w.length/2,C=new Gn(n[Math.floor(A/(o*c))],i,E);for(let b=0;b<E;b++)C.setMatrixAt(b,w[b*2]),C.setColorAt(b,w[b*2+1]);C.receiveShadow=!0,C.computeBoundingSphere(),C.userData.full=E,e.add(C),this.grassCells.push(C)}}lod(e){for(const t of this.grassCells||[]){const n=e.distanceTo(t.boundingSphere.center);t.count=Math.ceil(t.userData.full*(n<26?1:n<95?1-(n-26)/69*.72:.28))}}rocks(e){if(qn.rocks)return this.rocksGlb(e);const t=new Hc(1,this.q.high?3:2),n=t.attributes.position,i=new R;for(let v=0;v<n.count;v++){i.fromBufferAttribute(n,v);const m=1+(li(i.x*1.7+5,i.y*1.7+i.z*1.3,4)-.5)*.7;i.multiplyScalar(m),i.y*=.7,n.setXYZ(v,i.x,i.y,i.z)}t.computeVertexNormals();const r=new it({color:9077363,roughness:.95}),a=(this.q.high?260:140)+(at.pass?160:0),o=new Gn(t,r,a),c=new Me,l=new Ct,h=new R,u=new R,d=new ye;let f=0,g=0;for(;f<a&&g++<a*20;){const v=(Oe()*2-1)*120,m=(Oe()*2-1)*90;if(Math.abs(v)<Pe.x-2&&Math.abs(m)<Pe.z-2&&Oe()<.88||ln(v,m,-2)||Fe(v,m)<ii)continue;const _=Math.abs(v)>Pe.x+6||Math.abs(m)>Pe.z+6?.6+Oe()*2.6:.12+Oe()*.35;u.set(v,Fe(v,m)-_*.25,m),l.setFromEuler(new an(Oe(),Oe()*6,Oe())),h.set(_*(.8+Oe()*.6),_,_*(.8+Oe()*.6)),c.compose(u,l,h),o.setMatrixAt(f,c),d.setHSL(.09,.08+Oe()*.08,.42+Oe()*.14),o.setColorAt(f,d),f++}o.count=f,o.castShadow=!0,o.receiveShadow=!0,e.add(o)}rocksGlb(e){const t=[];qn.rocks.traverse(h=>{h.isMesh&&t.push(h)});const n=(this.q.high?260:140)+(at.pass?160:0),i=Math.ceil(n/t.length),r=new Me,a=new Ct,o=new R,c=new R,l=new ye;for(const h of t){const u=h.geometry.clone();u.computeBoundingBox();const d=u.boundingBox,f=d.getSize(new R),g=2/Math.max(f.x,f.z);u.translate(-(d.min.x+d.max.x)/2,-d.min.y-f.y*.25,-(d.min.z+d.max.z)/2),u.scale(g,g,g);const v=new Gn(u,h.material,i);let m=0,p=0;for(;m<i&&p++<i*20;){const _=(Oe()*2-1)*120,x=(Oe()*2-1)*90;if(Math.abs(_)<Pe.x-2&&Math.abs(x)<Pe.z-2&&Oe()<.88||ln(_,x,-2)||Fe(_,x)<ii)continue;const y=Math.abs(_)>Pe.x+6||Math.abs(x)>Pe.z+6,A=y?.5+Oe()*2.4:.12+Oe()*.3;c.set(_,Fe(_,x),x),a.setFromEuler(new an((Oe()-.5)*.3,Oe()*6,(Oe()-.5)*.3)),o.set(A,A*(.7+Oe()*.5),A),r.compose(c,a,o),v.setMatrixAt(m,r),l.setHSL(.08,.05,.8+Oe()*.3),v.setColorAt(m,l),m++}v.count=m,v.castShadow=v.receiveShadow=!0,e.add(v)}}water(e){const t=at.river,n=new An(t.width+9,Bo.z*.6,26,240),i=n.attributes.position,r=new Float32Array(i.count);for(let o=0;o<i.count;o++){const c=-i.getY(o),l=i.getX(o)+t.x-Math.sin(c*.08)*2;i.setX(o,l),r[o]=(ii-Fe(l,c))/.9}n.setAttribute("aD",new dt(r,1)),this.wn=this.wn||this.loader.load("textures/waternormals.jpg");const a=_y(n,this.q,this.wn,this.sky);a.rotation.x=-Math.PI/2,a.position.y=ii,a.name="water",a.userData.fog(this.scene.fog),e.add(a)}props(e,t){const n=[],i=this.q.high?170:90;let r=0;for(;n.length<i&&r++<i*30;){const o=(Oe()*2-1)*(Pe.x+45),c=(Oe()*2-1)*(Pe.z+40);if(!(Math.abs(o)>Pe.x+4||Math.abs(c)>Pe.z+4))continue;const h=Fe(o,c);h>7||h<ii+.3||ln(o,c,-4)||Math.abs(Math.abs(o)-(Pe.x+9))<9&&Math.abs(c)<18||c>Pe.z&&c<Pe.z+60&&Math.abs(o)<Pe.x+14||o<-Pe.x&&o>-Pe.x-70&&Math.abs(c)<Pe.z+12||t.palace&&Math.hypot(o-t.palace.x,c-t.palace.z)<30||t.clear&&Math.abs(o+c*.12)<17&&c<14||t.serai&&Math.hypot(o-t.serai.x,c-t.serai.z)<18||n.push([o,c])}if(at.river)for(let o=-Pe.z-30;o<Pe.z+30;o+=5.5)for(const c of[-1,1]){if(Math.abs(o)<Pe.z+3||Oe()<.3)continue;const l=at.river.x-Math.sin(o*.08)*2+c*(at.river.width/2+3+Oe()*2);n.push([l,o,"poplar"])}e.add(Ey(Fe,n,o=>o[2]||(Oe()<.55?"poplar":"round"),this.q));const a=[];for(let o=0;o<(this.q.high?150:80);o++){const c=(Oe()*2-1)*(Pe.x+34),l=(Oe()*2-1)*(Pe.z+30),h=Fe(c,l);h<ii+.2||h>9||ln(c,l,-3)||Math.abs(c)<Pe.x&&Math.abs(l)<Pe.z&&Oe()<.75||a.push([c,l])}e.add(Ay(Fe,a,this.q)),t.palace&&e.add(by(t.palace.x,Fe(t.palace.x,t.palace.z)-.3,t.palace.z,t.palace.rot||0,t.palace.scale||1)),t.serai&&e.add(wy(t.serai.x,Fe(t.serai.x,t.serai.z)-.2,t.serai.z,t.serai.rot||0)),t.village&&e.add(Ty(Fe,t.village.x,t.village.z,t.village.n||7,at.seed+3))}fort(e){if(qn.fort)return this.fortKit(e);const t=uc(),n=Jt.stone(),i=Jt.brick(),r=4.6,a=1.3,o=(v,m,p,_)=>{const x=Math.hypot(p-v,_-m);if(x<.5)return;const y=new sn(x,r,a),A=y.attributes.uv;for(let M=0;M<A.count;M++)A.setXY(M,A.getX(M)*x/4,A.getY(M)*r/4);const w=new Ae(y,n);w.position.set((v+p)/2,Fe((v+p)/2,(m+_)/2)+r/2-.4,(m+_)/2),w.rotation.y=-Math.atan2(_-m,p-v),w.castShadow=w.receiveShadow=!0,e.add(w);const E=Math.floor(x/1.4),C=new Gn(new sn(.7,.8,a+.1),i,E),b=new Me;for(let M=0;M<E;M++){const L=(M+.5)/E,z=v+(p-v)*L,F=m+(_-m)*L;b.makeRotationY(w.rotation.y).setPosition(z,w.position.y+r/2+.4,F),C.setMatrixAt(M,b)}C.castShadow=!0,e.add(C)},c=t.x-t.w/2,l=t.x+t.w/2,h=t.z-t.d/2,u=t.z+t.d/2,d=2.8;o(c,h,l,h),o(c,u,l,u);const f=t.gx,g=t.gateSide<0?l:c;o(g,h,g,u),o(f,h,f,-d),o(f,d,f,u);for(const[v,m]of[[c,h],[c,u],[l,h],[l,u],[f,-d-.6],[f,d+.6]]){const p=new Ae(new Mt(1.7,2,6.4,14),n);p.position.set(v,Fe(v,m)+2.8,m),p.castShadow=p.receiveShadow=!0,e.add(p);const _=new Ae(new kc(2.1,2,14),new it({color:t.side===0?3104138:9056047,roughness:.8}));_.position.set(v,p.position.y+4.2,m),_.castShadow=!0,e.add(_)}}fortKit(e){const t=uc(),n=Fo("fort","fort_wall"),i=Fo("fort","fort_tower"),r=Fo("fort","fort_gate"),a=(g,v,m,p,_=1)=>{const x=g.clone();x.position.set(v,Fe(v,m)-.35,m),x.rotation.set(0,p,0),x.scale.set(_,1,1),e.add(x)},o=(g,v,m,p,_)=>{const x=Math.hypot(m-g,p-v);if(x<1)return;const y=Math.max(1,Math.round(x/8)),A=x/y,w=Math.atan2(_[0],_[1]);for(let E=0;E<y;E++){const C=(E+.5)/y;a(n,g+(m-g)*C,v+(p-v)*C,w,A/8*1.02)}},c=t.x-t.w/2,l=t.x+t.w/2,h=t.z-t.d/2,u=t.z+t.d/2,d=t.gx,f=t.gateSide<0?l:c;o(c,h,l,h,[0,-1]),o(c,u,l,u,[0,1]),o(f,h,f,u,[-t.gateSide,0]),o(d,h,d,-5,[t.gateSide,0]),o(d,5,d,u,[t.gateSide,0]);for(const[g,v]of[[c,h],[c,u],[l,h],[l,u]])a(i,g,v,0);a(r,d,0,t.gateSide*Math.PI/2)}camps(e){const t=[new it({color:14998212,roughness:1,side:Xt}),new it({color:11569772,roughness:1,side:Xt})],n=[];for(const i of[-1,1]){const r=i*(Pe.x+9);[[0,-12],[3,-5],[-1,4],[4,11],[-4,15],[6,-16]].forEach(([a,o],c)=>{const l=r+i*a,h=o*Math.min(1,Pe.z/20);Fe(l,h)>4||ln(l,h,-3)||e.add(ci(l,h,t[i<0?0:1],Math.atan2(-i,0)+(c-2)*.2))}),n.push(nu(e,r-i*3,-1)),n.push(nu(e,r-i*1,9*Math.min(1,Pe.z/20)))}return n}}let qi=null;function Dy(){if(qi||typeof document>"u")return qi;const s=document.createElement("canvas");s.width=s.height=512;const e=s.getContext("2d");e.fillStyle="#d8ccb4",e.fillRect(0,0,512,512);for(let n=0;n<9e3;n++){const i=Math.random()*60-34;e.strokeStyle=`rgba(${196+i},${180+i},${150+i},.28)`;const r=Math.random()*512,a=Math.random()*512,o=Math.random()*6;e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(o)*9,a+Math.sin(o)*9),e.stroke()}for(let n=0;n<26;n++){const i=Math.random()*512,r=Math.random()*512,a=20+Math.random()*70,o=e.createRadialGradient(i,r,0,i,r,a);o.addColorStop(0,"rgba(88,66,40,.20)"),o.addColorStop(1,"rgba(88,66,40,0)"),e.fillStyle=o,e.fillRect(0,0,512,512)}const t=e.createLinearGradient(0,512,0,380);return t.addColorStop(0,"rgba(70,50,28,.6)"),t.addColorStop(1,"rgba(70,50,28,0)"),e.fillStyle=t,e.fillRect(0,0,512,512),qi=new od(s),qi.wrapS=En,qi.repeat.set(3,1),qi.colorSpace=Dt,qi}function ci(s,e,t,n=0,i=1){const r=new Ot,a=Dy();a&&(t.map=a,t.bumpMap=a,t.bumpScale=1.5);const o=(g,v)=>{const m=g.attributes.position;for(let p=0;p<m.count;p++){const _=Math.atan2(m.getZ(p),m.getX(p)),x=1+Math.sin(_*14+m.getY(p)*2)*v+Math.sin(_*5)*v;m.setX(p,m.getX(p)*x),m.setZ(p,m.getZ(p)*x)}return g.computeVertexNormals(),g},c=new Ae(o(new Mt(2.62,2.74,1.75,56,4,!0),.007),t);c.position.y=.87;const l=[[2.86,0],[2.6,.16],[2,.72],[1.3,1.18],[.62,1.45],[.5,1.52]].map(([g,v])=>new ne(g,v)),h=new Ae(o(new za(l,56),.006),t);h.position.y=1.68,ci.W||(ci.W=new it({color:5911584,roughness:.75}),ci.R=new it({color:8006172,roughness:.95}),ci.W.userData.keep=ci.R.userData.keep=!0);const u=ci.W,d=ci.R,f=(g,v,m,p,_,x=0)=>{const y=new Ae(g,v);return y.position.set(m,p,_),y.rotation.x=x,r.add(y),y};f(new Ra(.52,.07,8,28),u,0,3.22,0,Math.PI/2);for(const g of[.5,1.15,1.7])f(new Ra(2.72-g*.035,g>1.6?.075:.03,6,56),g>1.6?d:u,0,g,0,Math.PI/2);return f(new sn(1.15,1.6,.12),u,0,.8,2.7),f(new sn(.88,1.38,.14),d,0,.76,2.72),r.add(c,h),r.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0)}),r.position.set(s,Fe(s,e)-.05,e),r.rotation.y=n,r.scale.setScalar(i),r}function nu(s,e,t){const n=Fe(e,t),i=new Ot;i.position.set(e,n,t);const r=new it({color:4998719,roughness:1});for(let l=0;l<11;l++){const h=l/11*Math.PI*2,u=new Ae(new Bc(.13+l*7%5*.018,1),r);u.position.set(Math.cos(h)*.58,.05,Math.sin(h)*.58),u.rotation.set(l,l*2,0),u.castShadow=!0,i.add(u)}const a=new it({color:1905420,roughness:1,emissive:16726536,emissiveIntensity:.35});for(let l=0;l<5;l++){const h=new Ae(new Mt(.05,.075,.95,7),a);h.rotation.set(Math.PI/2-.5,l*1.256,0,"YXZ"),h.position.y=.2,i.add(h)}const o=new Ae(new An(1.15,1.7).translate(0,.85,0),yy());o.frustumCulled=!1,i.add(o);const c=new _d(16742954,6,16,1.7);return c.position.y=1.1,i.add(c),s.add(i),{flame:o,light:c,seed:Math.random()*10,x:e,y:n,z:t}}const iu={day:{elev:36,az:62,sun:[1,.9,.74],int:4.6,sky:1.35,env:.98,dens:.0042,fog:[1,1,1]},dusk:{elev:13,az:74,sun:[1,.6,.3],int:5,sky:.85,env:1.12,dens:.0056,fog:[.62,.55,.55]},dawn:{elev:12,az:112,sun:[1,.68,.42],int:4.4,sky:.9,env:1.05,dens:.007,fog:[.6,.58,.62]},night:{elev:42,az:60,sun:[.55,.7,1],int:2.1,sky:.075,env:.34,dens:.0062,fog:[.075,.1,.15]}};class Ny{constructor(e,t){this.scene=e,this.r=t,this.pm=new tc(t),this.cache={},this.mesh=new Ae(new vr(1,32,20),new cn({side:rn,depthWrite:!1,uniforms:{t:{value:null},o:{value:0},k:{value:1},fc:{value:new ye},uSun:et.uSun,uSunCol:et.uSunCol,sd:{value:1},ng:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }",fragmentShader:"varying vec3 d; uniform sampler2D t; uniform float o,k,sd,ng; uniform vec3 fc,uSun,uSunCol; void main(){ vec3 n=normalize(d); float u=atan(n.z,n.x)/6.2831853+.5+o, v=(.5-asin(n.y)/3.14159265)/.56; vec3 c=textureLod(t,vec2(u,1.-clamp(v,0.,.999)),0.).rgb; c=c*c*8.*k; if(ng>.5){ c=dot(c,vec3(.3,.5,.2))*vec3(.62,.92,1.75)+vec3(.010,.018,.042)*(1.+n.y); vec3 q=n*170., ce=floor(q); float h=fract(sin(dot(ce,vec3(12.9,78.2,37.7)))*43758.5453); c+=vec3(.8,.9,1.)*step(.9965,h)*smoothstep(.42,.05,length(fract(q)-.5))*smoothstep(.12,.4,n.y)*(.3+fract(h*991.)*1.4); } float m=max(0.,dot(n,uSun)); c+=uSunCol*(pow(m,1400.)*18.*sd+pow(m,60.)*.10+pow(m,8.)*.05); gl_FragColor=vec4(mix(c,fc,smoothstep(.16,.0,n.y)*.92),1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,e.add(this.mesh)}async load(e){const t=await(await fetch("tex/sky.json")).json(),n=new Ha;this.meta=t,await Promise.all(e.map(async i=>{const[r,a]=await Promise.all([n.loadAsync(`tex/sky_${i}.webp`),new Vc().loadAsync(`tex/env_${i}.png`)]);r.generateMipmaps=!1,r.minFilter=Nt,r.wrapS=En,this.cache[i]={sky:r,env:a}}))}set(e,t,n){const i=iu[e]||iu.day,r=this.cache[e]||this.cache.day,a=this.meta[e]||this.meta.day,o=et.uSun.value.setFromSphericalCoords(1,bn.degToRad(90-i.elev),bn.degToRad(i.az)),c=Math.atan2(o.z,o.x)/(Math.PI*2)+.5,l=a.u-c,h=this.mesh.material.uniforms;h.t.value=r.sky,h.o.value=l,h.k.value=i.sky,h.ng.value=e==="night"?1:0,h.sd.value=e==="night"?.4:1,t.color.setRGB(...i.sun),t.intensity=i.int,et.uSunCol.value.setRGB(...i.sun).multiplyScalar(i.int/Math.PI),et.uAmb.value.setRGB(...a.amb).multiplyScalar(i.env*1.1);const u=this.scene.fog;if(u.color.setRGB(...a.hz.map((d,f)=>d*i.fog[f]*(e==="day"?.92:1))),u.density=i.dens,h.fc.value.copy(u.color),!r.pm){const d=document.createElement("canvas");d.width=128,d.height=64;const f=d.getContext("2d",{willReadFrequently:!0});f.drawImage(r.env,0,0);const g=f.getImageData(0,0,128,64).data,v=new Float32Array(128*64*4);for(let p=0;p<64;p++)for(let _=0;_<128;_++){const x=((_+Math.round(l*128))%128+128)%128,y=((63-p)*128+x)*4,A=(p*128+_)*4;for(let w=0;w<3;w++){const E=g[y+w]/255;v[A+w]=E*E*16}v[A+3]=1}const m=new Fa(v,128,64,hn,Sn);m.mapping=xa,m.magFilter=m.minFilter=Nt,m.needsUpdate=!0,r.pm=this.pm.fromEquirectangular(m).texture,m.dispose()}return this.scene.environment=r.pm,this.scene.environmentIntensity=i.env,o}}const Uy="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",su=`varying vec2 vUv; uniform sampler2D tD; uniform mat4 iP,iV; uniform vec2 px; uniform vec2 nf;
 vec3 vp(vec2 u){ vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.); return p.xyz/p.w; } float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`,ta=(s,e,t={})=>new cn({vertexShader:Uy,fragmentShader:s,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),ru={day:{exp:1.04,lift:[.99,1,1.035],gain:[1.055,1,.93],sat:1.06,con:1.13,vol:.3},dusk:{exp:1,lift:[.96,.99,1.1],gain:[1.1,.985,.86],sat:1.05,con:1.1,vol:.8},dawn:{exp:1,lift:[.97,1,1.08],gain:[1.08,.99,.9],sat:1,con:1.07,vol:.8},night:{exp:1.45,lift:[.92,.98,1.14],gain:[.98,1,1.06],sat:.82,con:1.04,vol:.45}};class Oy{constructor(e,t,n,i,r){this.r=e,this.scene=t,this.cam=n,this.sun=i,this.q=r,this.on=!0,this.quad=new Ae(new An(2,2)),this.quad.frustumCulled=!1,this.qs=new Dc,this.qs.add(this.quad),this.qc=new Na,this.prev=new Me,this.vp=new Me;const a=()=>({value:new Me}),o=()=>({value:new ne});this.ao=ta(su+`uniform sampler2D tS; uniform mat4 sM; uniform vec3 cp,sd; uniform float pr,vol,hs; uniform highp float t;
      float sh(vec3 w){ vec4 c=sM*vec4(w,1.); c.xyz/=c.w; if(any(lessThan(c.xy,vec2(0.)))||any(greaterThan(c.xy,vec2(1.)))||c.z>1.) return 1.; vec4 d=texture2D(tS,c.xy); return step(c.z-.002,dot(d,vec4(1.,1./256.,1./65536.,1./16777216.)*(255./256.))); }
      void main(){ vec3 p=vp(vUv); float z=-p.z; if(z>nf.y*.98){ gl_FragColor=vec4(1.,0.,1.,1.); }
        vec3 r1=vp(vUv+vec2(px.x,0.))-p,r2=p-vp(vUv-vec2(px.x,0.)),u1=vp(vUv+vec2(0.,px.y))-p,u2=p-vp(vUv-vec2(0.,px.y)); vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(u1.z)<abs(u2.z)?u1:u2));
        float a0=ign(gl_FragCoord.xy)*6.283,R=mix(.55,1.6,smoothstep(12.,60.,z)),o=0.; vec2 sr=vec2(px.x/px.y,1.)*R*pr*.5/z;
        for(int i=0;i<NS;i++){ float f=(float(i)+.5)/float(NS),a=a0+f*float(NS)*2.4; vec3 v=vp(vUv+vec2(cos(a),sin(a))*sr*sqrt(f))-p; float d=dot(v,v); o+=max(0.,dot(v,n)-.012*z*.1-.01)/(d+.02)*max(0.,1.-d/(R*R)); }
        float ao=clamp(1.-o*R*1.75/float(NS),0.,1.);
        vec3 w=(iV*vec4(p,1.)).xyz,d=w-cp; float L=min(length(d),130.); d=normalize(d); float s=0.,j=ign(gl_FragCoord.xy+5.588); 
        for(int i=0;i<VS_;i++){ float f=(float(i)+j)/float(VS_); vec3 q=cp+d*L*f; s+=sh(q)*exp(-max(0.,q.y-hs)*.13); }
        float c=dot(d,sd),ph=.18+1.6*pow(max(0.,c),5.)+.35*pow(max(0.,c),1.5); float vl=s/float(VS_)*(1.-exp(-L*.011))*ph*vol;
        gl_FragColor=vec4(ao,vl*.5,z/nf.y,1.); }`,{tD:{value:null},tS:{value:null},sM:a(),iP:a(),iV:a(),px:o(),nf:o(),cp:{value:new R},sd:et.uSun,pr:{value:1},vol:{value:1},hs:{value:1},t:et.uTime},{NS:r.high?14:7,VS_:r.high?16:7}),this.down=ta("varying vec2 vUv; uniform sampler2D tC; uniform vec2 px; uniform float th; vec3 S(vec2 u){ vec3 c=texture2D(tC,u).rgb; if(!(dot(c,vec3(1.))<1e4)) return vec3(0.); return clamp(c,0.,12.); } void main(){ vec3 c=S(vUv)*4.; c+=S(vUv+px)+S(vUv-px)+S(vUv+vec2(px.x,-px.y))+S(vUv+vec2(-px.x,px.y)); c/=8.; c=min(c,vec3(30.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(th,th*3.,l); } gl_FragColor=vec4(c,1.); }",{tC:{value:null},px:o(),th:{value:0}}),this.up=ta("varying vec2 vUv; uniform sampler2D tC; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) c+=texture2D(tC,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.); gl_FragColor=vec4(c/16.*.8,1.); }",{tC:{value:null},px:o()}),this.up.blending=ma,this.up.transparent=!0,this.fin=ta(su+`uniform sampler2D tC,tA,tB; uniform mat4 pV; uniform vec3 lift,gain,sc; uniform float ex,sat,con,mb,far,rad; uniform vec2 pa; uniform highp float t;
      vec3 aces(vec3 v){ v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081; v=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      void main(){ float dz=texture2D(tD,vUv).x; vec4 cp=vec4(vec3(vUv,dz)*2.-1.,1.); vec4 w=iP*cp; float z=-w.z/w.w; w=iV*w; w/=w.w; vec4 q=pV*w; vec2 vel=(cp.xy-q.xy/q.w)*.5*mb; float vl=length(vel); vel*=min(1.,.045/max(vl,1e-5));
        vec3 c=texture2D(tC,vUv).rgb; if(vl>.0012){ float j=ign(gl_FragCoord.xy)-.5; float W=1.; for(int i=1;i<=MB;i++){ float f=(float(i)-.5*float(MB)+j)/float(MB); c+=texture2D(tC,clamp(vUv+vel*f,0.,1.)).rgb; W+=1.; } c/=W; }
        #ifndef MOB
        else { vec3 b=(texture2D(tC,vUv+vec2(px.x,0.)).rgb+texture2D(tC,vUv-vec2(px.x,0.)).rgb+texture2D(tC,vUv+vec2(0.,px.y)).rgb+texture2D(tC,vUv-vec2(0.,px.y)).rgb)*.25; vec3 m=max(c,b); c=max(vec3(0.),c+(c-b)*.35/(1.+m)); }
        #endif
        float zz=z/far,A=0.,G=0.,S=0.; for(int x=-1;x<=2;x++)for(int y=-1;y<=2;y++){ vec3 s=texture2D(tA,vUv+(vec2(x,y)-.5)*pa).xyz; float k=max(1e-3,1.-abs(s.z-zz)*60./(zz*8.+.05)); A+=s.x*k; G+=s.y*k; S+=k; } A/=S; G/=S;
        float lm=dot(c,vec3(.2,.7,.1)); c*=mix(vec3(1.),mix(vec3(.10,.09,.12),vec3(1.),A),mix(.95,.45,smoothstep(.2,2.5,lm))); c+=sc*G*2.; c+=texture2D(tB,vUv).rgb*.16;
        c=aces(c*ex/.6); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat); float l=dot(c,vec3(.3,.6,.1)); c*=mix(lift,gain,smoothstep(.02,.75,l)); c=mix(vec3(.32),c,con)*1.; c=max(c,0.); vec2 v=vUv-.5; c*=1.-dot(v,v)*.62;
        c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(ign(gl_FragCoord.xy+fract(t)*97.)-.5)*.016; gl_FragColor=vec4(c,1.); }`,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},iP:a(),iV:a(),pV:{value:this.prev},px:o(),pa:o(),nf:o(),lift:{value:new R(1,1,1)},gain:{value:new R(1,1,1)},sc:{value:new ye},ex:{value:1},sat:{value:1},con:{value:1},mb:{value:.5},far:{value:900},rad:{value:1},t:et.uTime},r.high?{MB:6}:{MB:4,MOB:1}),this.resize()}time(e){const t=ru[e]||ru.day,n=this.fin.uniforms;n.ex.value=t.exp,n.sat.value=t.sat,n.con.value=t.con,n.lift.value.set(...t.lift),n.gain.value.set(...t.gain),this.ao.uniforms.vol.value=t.vol}resize(){var o;const e=this.r.getDrawingBufferSize(new ne),t=e.x,n=e.y,i={type:Ni,depthBuffer:!1,minFilter:Nt,magFilter:Nt,generateMipmaps:!1};for(const c of[this.rt,this.ra,...this.bl||[]])c&&((o=c.depthTexture)==null||o.dispose(),c.dispose());this.rt=new Tn(t,n,{type:Ni,samples:this.q.high?4:2,minFilter:Nt,magFilter:Nt}),this.rt.depthTexture=new Pc(t,n,Ji),this.rt.depthTexture.minFilter=this.rt.depthTexture.magFilter=jt;const r=t>>1,a=n>>1;this.ra=new Tn(r,a,i),this.ra.texture.minFilter=this.ra.texture.magFilter=jt,this.bl=[];for(let c=0,l=t>>2,h=n>>2;c<(this.q.high?5:4);c++,l>>=1,h>>=1)this.bl.push(new Tn(Math.max(2,l),Math.max(2,h),i));this.lz=0,this.ao.uniforms.px.value.set(1/t,1/n),this.fin.uniforms.px.value.set(1/t,1/n),this.fin.uniforms.pa.value.set(1/r,1/a)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.qs,this.qc)}render(e,t){var d;const n=this.r,i=this.cam;n.setRenderTarget(this.rt),n.clear(),n.render(this.scene,i);const r=this.ao.uniforms,a=this.fin.uniforms,o=this.sun.shadow,c=this.rt.depthTexture,l=n.autoClear;n.autoClear=!1;const h=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1,r.tD.value=a.tD.value=c,r.iP.value.copy(i.projectionMatrixInverse),r.iV.value.copy(i.matrixWorld),a.iP.value.copy(i.projectionMatrixInverse),a.iV.value.copy(i.matrixWorld),r.nf.value.set(i.near,i.far),a.far.value=i.far,r.cp.value.copy(i.position),r.pr.value=i.projectionMatrix.elements[5],r.tS.value=((d=o.map)==null?void 0:d.texture)||null,r.sM.value.copy(o.matrix),r.hs.value=t,this.lite?this.lz||(this.lz=1,n.setRenderTarget(this.ra),n.setClearColor(16711680,1),n.clear(),n.setClearColor(0,1)):r.tS.value&&this.pass(this.ao,this.ra);const u=this.down.uniforms;this.bl.forEach((f,g)=>{const v=g?this.bl[g-1]:this.rt;u.tC.value=v.texture,u.px.value.set(1/v.width,1/v.height),u.th.value=g?0:1.6,this.pass(this.down,f)});for(let f=this.bl.length-1;f>0;f--)this.up.uniforms.tC.value=this.bl[f].texture,this.up.uniforms.px.value.set(1/this.bl[f].width,1/this.bl[f].height),this.pass(this.up,this.bl[f-1]);a.tC.value=this.rt.texture,a.tA.value=this.ra.texture,a.tB.value=this.bl[0].texture,a.sc.value.copy(et.uSunCol.value),a.mb.value=Math.min(1.2,.0125/Math.max(e,.004))*.8,this.pass(this.fin,null),this.vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.prev.copy(this.vp),n.autoClear=l,n.shadowMap.autoUpdate=h}}const Fy=[new ye(4613503),new ye(9650223),new ye(5993296)],au=[5911320,3809298,1840402,8214066,9274231,4925974].map(s=>new ye(s)),ji=24,Ca={},on=(s,e,t)=>new R(s,e,t);async function zy(s="models/units.bin"){const e=await(await fetch(s)).arrayBuffer(),t=new DataView(e),n=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),r=8+n;for(const[a,o]of Object.entries(i)){const c=o.n,l=new Uint8Array(e,r+o.o,c*24),h=new Uint16Array(e.slice(r+o.o,r+o.o+c*24)),u=new Float32Array(c*3),d=new Int8Array(c*4),f=new Uint8Array(c*4),g=new Uint8Array(c*4),v=new Uint8Array(c*4),m=new Int8Array(l.buffer,l.byteOffset,c*24);for(let _=0;_<c;_++){for(let x=0;x<3;x++)u[_*3+x]=o.lo[x]+h[_*12+x]/65535*o.s,d[_*4+x]=m[_*24+8+x];for(let x=0;x<4;x++)f[_*4+x]=l[_*24+12+x],g[_*4+x]=l[_*24+16+x];v[_*4]=l[_*24+20]}const p=new Et;p.setAttribute("position",new dt(u,3)),p.setAttribute("normal",new dt(d,4,!0)),p.setAttribute("aBone",new dt(f,4)),p.setAttribute("aCol",new dt(g,4,!0)),p.setAttribute("aEx",new dt(v,4,!0)),p.setIndex(new dt(new Uint16Array(e.slice(r+o.i,r+o.i+o.c*2)),1)),Ca[a]=p}return Object.keys(Ca)}const ky=()=>!!Ca.spear0;on(1,0,0);on(0,1,0);on(0,0,1);const ze=Math.PI*2,Ft=(s=0,e=0,t=0,n="XYZ")=>new Ct().setFromEuler(new an(s,e,t,n)),ou=(s,e)=>new Ct().setFromUnitVectors(s.clone().normalize(),e.clone().normalize()),Bn=(s,e,t)=>s+(e-s)*t,nt=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},yt=(s,e,t)=>[Bn(s[0],e[0],t),Bn(s[1],e[1],t),Bn(s[2],e[2],t)],By={par:[-1,0,1,1,3,1,5,0,7,0,9,6,4],piv:[[0,.95,0],[0,1.08,0],[0,1.5,0],[.175,1.4,0],[.345,1.205,0],[-.175,1.4,0],[-.345,1.205,0],[.095,.9,0],[.112,.5,.012],[-.095,.9,0],[-.112,.5,.012],[-.555,.95,.03],[.555,.95,.03]]},Hy=on(.17,-.195,0),Vy=on(.21,-.255,.03),Gy=on(-.17,-.195,0),Wy=on(-.21,-.255,.03);function qy(s){const e=Array.from({length:13},()=>new Ct),t={q:e,t:on(s.x||0,s.y||0,s.z||0)};e[0]=Ft(...s.root||[0,0,0]),e[1]=Ft(...s.chest||[0,0,0]),e[2]=Ft(...s.head||[0,0,0]);const n=(i,r,a,o,c,l,h,u)=>{const d=ou(o,on(...i)),f=ou(c,on(...r));e[l]=d,e[h]=d.clone().invert().multiply(f),e[u]=f.clone().invert().multiply(Ft(...a))};return n(s.uL||[.25,-1,0],s.fL||[.12,-1,.35],s.wL||[0,-1.2,0],Hy,Vy,3,4,12),n(s.uR||[-.25,-1,0],s.fR||[-.12,-1,.35],s.wR||[0,0,0],Gy,Wy,5,6,11),e[7]=Ft(...s.tL||[0,0,0]),e[9]=Ft(...s.tR||[0,0,0]),e[8]=Ft(s.kL||0,0,0),e[10]=Ft(s.kR||0,0,0),t}const cu=(s,e,t,n)=>{const i=Math.sin(ze*s),r=Math.cos(ze*s);return{tL:[-e*i-n,0,.03],tR:[e*i-n,0,-.03],kL:.12+t*Math.max(0,r)+.1*Math.max(0,i),kR:.12+t*Math.max(0,-r)+.1*Math.max(0,-i)}},si={tL:[-1.12,.25,.52],tR:[-1.12,-.25,-.52],kL:1.15,kR:1.15},Ho={uL:[.35,-.8,.45],fL:[-.15,-.05,1],wL:[0,-1.45,0]};function lu(s){const e=nt(.12,.55,s)*(1-nt(.74,.78,s)),t=nt(.78,.95,s)*(1-nt(.97,1,s)),n=nt(0,.14,s)*(1-nt(.86,1,s)*.35),i=yt([-.5,-.55,.55],[-1,.02,-.25],e),r=yt(yt([.45,.1,.9],[.35,-.02,.95],e),[.2,.7,-.4],t*.8);return{uL:yt([.3,-.9,.3],[.45,.02,.9],n),fL:yt([.05,-.6,.8],[.18,.03,1],n),wL:[.05-.1*n,.2,-.18],uR:i,fR:r,wR:[0,0,0],chest:[0,-.55*n,0],head:[0,.5*n,0]}}function hu(s){const e=nt(0,.34,s)*(1-nt(.36,.54,s)),t=nt(.38,.54,s)*(1-nt(.66,1,s)),n=yt(yt([-.35,-.8,.35],[-.75,.75,-.25],e),[.25,-.25,.95],t),i=yt(yt([-.05,.15,1],[-.1,.75,-.65],e),[.5,-.5,.8],t);return{uR:n,fR:i,wR:[Bn(Bn(-.75,-1.9,e),.75,t),Bn(0,.7,t),0],chest:[Bn(-.05,.22,t),Bn(.25*e,-.45,t)*-1,0],head:[-.05,0,0]}}function uu(s){const e=nt(0,.3,s)*(1-nt(.34,.5,s)),t=nt(.36,.5,s)*(1-nt(.62,1,s));return{uR:yt(yt([-.45,-.55,.1],[-.5,-.3,-.85],e),[-.15,-.15,1],t),fR:yt(yt([-.1,.1,1],[-.1,.15,1],e),[0,.02,1],t),wR:[1.5-.06*t,0,0],chest:[.08+.16*t,.35*e-.4*t,0],head:[-.05,0,0]}}const Ld={idle:s=>{const e=Math.sin(ze*s);return{y:-.012+.004*e,chest:[.02+.015*e,.05,0],head:[0,.1*Math.sin(ze*s+1),0],tL:[-.05,.1,.07],tR:[.06,-.1,-.07],kL:.08,kR:.05,uL:[.3,-.9,.25],fL:[.05,-.45,.9],wL:[0,-1.25,0],uR:[-.28,-1,.12],fR:[-.12,-.55,.85],wR:[-.05,0,.03]}},walk:s=>({...cu(s,.48,.75,.02),y:-.03+.025*Math.cos(ze*2*s),root:[.04,.08*Math.sin(ze*s),0],chest:[.05,-.14*Math.sin(ze*s),0],uL:[.28,-.9,.25-.1*Math.sin(ze*s)],fL:[.05,-.4,.9],wL:[0,-1.3,0],uR:[-.25,-1,.12+.32*Math.sin(ze*s)],fR:[-.1,-.55,.8+.2*Math.sin(ze*s)],wR:[-.08,0,.03]}),run:s=>({...cu(s,.85,1.5,.18),y:-.05+.05*Math.cos(ze*2*s+.6),root:[.2,.12*Math.sin(ze*s),0],chest:[.12,-.25*Math.sin(ze*s),0],head:[-.25,0,0],uL:[.4,-.7,.45],fL:[-.1,.1,1],wL:[0,-1.4,0],uR:[-.4,-.75,-.1+.5*Math.sin(ze*s)],fR:[-.15,.05,1],wR:[.55,0,0]}),sword:s=>({...Ho,...hu(s),y:-.07,tL:[-.42-.15*nt(.36,.54,s)*(1-nt(.66,1,s)),.1,.1],kL:.45,tR:[.38,-.25,-.12],kR:.28,root:[.06,0,0]}),spear:s=>({...Ho,...uu(s),y:-.08,tL:[-.5-.15*nt(.36,.5,s)*(1-nt(.62,1,s)),.1,.1],kL:.5,tR:[.45,-.25,-.12],kR:.25,root:[.1,0,0]}),shoot:s=>({...lu(s),y:-.03,tL:[-.22,.35,.12],kL:.12,tR:[.18,-.4,-.14],kR:.1,root:[0,-.35,0]}),death:s=>{const e=nt(0,.75,s),t=Math.max(0,Math.sin(nt(.7,1,s)*Math.PI))*.05;return{y:-.8*e*e+t,z:-.55*e,root:[-1.5*e,.3*e,.1*e],chest:[.1*e,.1*e,0],head:[.25*e-.1,.5*e,0],tL:[-.5*Math.sin(e*Math.PI)-.15*e,0,.22*e],tR:[-.75*e,0,-.2*e],kL:.9*Math.sin(e*Math.PI)+.1,kR:1.1*e,uL:yt([.3,-.9,.25],[1,-.1,-.25],e),fL:yt([0,-.5,.9],[.9,.3,-.2],e),wL:[-.4*e,-1.2+1.2*e,0],uR:yt([-.3,-1,.1],[-1,.35,-.2],e),fR:yt([-.1,-.6,.8],[-.8,.7,-.1],e),wR:[1.4*e,.6*e,0]}},death2:s=>{const e=nt(0,.8,s),t=nt(0,.35,s);return{y:-.32*t-.5*nt(.3,.8,s),z:.15*t+.4*e,root:[1.52*nt(.25,.85,s)+.25*t,-.25*e,0],chest:[.35*t-.3*e,0,0],head:[.2,.7*e,0],tL:[-.6*t+.5*e,0,.12],tR:[.15*t-.05*e,0,-.2],kL:1.5*t-1.2*e,kR:1.3*t-1.1*e,uL:yt([.3,-.9,.3],[.7,.6,.3],e),fL:yt([0,-.4,.9],[.2,1,.3],e),wL:[1.2*e,-1,0],uR:yt([-.3,-.9,.2],[-.8,.3,.3],e),fR:yt([-.1,-.4,.9],[-.6,.9,.2],e),wR:[-1.3*e,0,0]}},rIdle:s=>{const e=Math.sin(ze*s);return{...si,y:.004*e,chest:[.03+.01*e,0,0],head:[0,.12*e,0],uL:[.3,-.85,.35],fL:[-.2,-.15,1],wL:[0,-.7,0],uR:[-.3,-.95,.15],fR:[-.05,-.2,.95],wR:[-.25,0,.05]}},rWalk:s=>{const e=Math.sin(ze*2*s);return{...si,y:.02*e,root:[.03,0,.03*Math.sin(ze*s)],chest:[.05,0,-.03*Math.sin(ze*s)],uL:[.3,-.85,.35],fL:[-.2,-.15,1],wL:[0,-.7,0],uR:[-.3,-.95,.15],fR:[-.05,-.2,.95],wR:[-.2,0,.05]}},rRun:s=>{const e=Math.sin(ze*s+.5);return{...si,y:.05+.07*e,root:[.28-.05*e,0,0],chest:[.12+.05*e,0,0],head:[-.3,0,0],uL:[.3,-.7,.55],fL:[-.2,-.05,1],wL:[0,-.9,0],uR:[-.55,.1,.1],fR:[-.2,.95,.35+.1*e],wR:[-.55,0,0]}},rLance:s=>{const e=Math.sin(ze*s+.5);return{...si,y:.05+.07*e,root:[.32-.05*e,0,0],chest:[.12+.05*e,-.2,0],head:[-.35,.15,0],uL:[.35,-.7,.5],fL:[-.2,.05,1],wL:[0,-1.4,0],uR:[-.5,-.7,-.35],fR:[-.1,-.1,1],wR:[1.42+.04*e,.03,0]}},rSword:s=>({...si,...hu(s),y:.02*Math.sin(ze*s),root:[.1,0,-.12],uL:[.3,-.8,.4],fL:[-.2,-.05,1],wL:[0,-1.2,0]}),rSpear:s=>({...si,...Ho,...uu(s),y:.02*Math.sin(ze*s),root:[.12,0,0]}),rShoot:s=>({...si,...lu(s),y:.025*Math.sin(ze*s*2),root:[.05,-.3,0]}),rDeath:s=>{const e=nt(0,.7,s),t=nt(.12,.7,s);return{...Ld.death(Math.min(1,s*1.2)),x:.95*t,y:.28*Math.sin(e*Math.PI)*.6-1.46*t*t,z:-.5*t,root:[-1.5*e,.5*e,-.5*Math.sin(e*Math.PI)],tL:yt(si.tL,[-.3,0,.3],e),tR:yt(si.tR,[-.7,0,-.3],e),kL:Bn(1.15,.3,e),kR:Bn(1.15,1,e)}}},Xy={par:[-1,0,1,0,3,4,0,6,7,0,9,10,0,12,13,0],piv:[[0,1.15,0],[0,1.3,.6],[0,1.82,1.08],[.145,1.02,.46],[.145,.5,.45],[.145,.17,.435],[-.145,1.02,.46],[-.145,.5,.45],[-.145,.17,.435],[.15,1.08,-.6],[.165,.9,-.5],[.15,.58,-.79],[-.15,1.08,-.6],[-.165,.9,-.5],[-.15,.58,-.79],[0,1.34,-.88]]};function jy(s){const e=Array.from({length:16},()=>new Ct);return e[0]=Ft(...s.root||[0,0,0]),e[1]=Ft(s.neck||0,s.ny||0,0),e[2]=Ft(s.head||0,0,0),e[15]=Ft(s.tail||0,s.ty||0,0),[["fl",3],["fr",6],["hl",9],["hr",12]].forEach(([t,n])=>{const i=s[t]||[0,0,0];for(let r=0;r<3;r++)e[n+r]=Ft(i[r],0,0)}),{q:e,t:on(s.x||0,s.y||0,s.z||0)}}const na=(s,e,t,n=0)=>{const i=Math.sin(ze*s),r=Math.max(0,Math.cos(ze*s));return[-e*i+n-.12*r*t,t*Math.pow(r,.8),t*.55*r-.25*Math.max(0,-i)*e]},ia=(s,e,t,n=0)=>{const i=Math.sin(ze*s),r=Math.max(0,Math.cos(ze*s));return[-e*.8*i+n-.25*t*r,.55*t*r-.12*i*e,-.75*t*r+.1*i]},$y={hIdle:s=>({neck:.04+.03*Math.sin(ze*s),head:-.05+.03*Math.sin(ze*s+1),tail:.05,ty:.22*Math.sin(ze*s*2),hl:[.02,.06,-.06]}),hWalk:s=>({y:.012*Math.cos(ze*2*s),root:[0,0,.015*Math.sin(ze*s)],neck:.08+.06*Math.sin(ze*2*s),head:-.04,tail:.1,ty:.12*Math.sin(ze*s),hl:ia(s,.36,.6),fl:na(s+.75,.38,.8),hr:ia(s+.5,.36,.6),fr:na(s+.25,.38,.8)}),hRun:s=>{const e=Math.sin(ze*s+.5);return{y:.05+.075*e,root:[.075*Math.cos(ze*s+.3),0,0],neck:.34+.1*Math.cos(ze*s),head:-.28-.06*Math.cos(ze*s),tail:.85+.12*e,hl:ia(s+.02,1,1,.05),hr:ia(s+.14,1,1,.05),fr:na(s+.5,.98,1.45,-.05),fl:na(s+.64,.98,1.45,-.05)}},hDeath:s=>{const e=Math.sin(nt(0,.45,s)*Math.PI)*.32,t=nt(.18,.8,s);return{x:-.45*t,y:-.86*t*t+e*.25,root:[-e+.1*t,0,1.46*t],neck:-.25*e+.22*t,head:.15*t,tail:.3,ty:.3*t,fl:[-.5*e-.55*t,.9*e+.7*t,.3],fr:[-.7*e-.15*t,.9*e+.35*t,.2],hl:[-.35*t,.2*t,-.2*t],hr:[.2*t,.3*t,-.45*t]}}},Yy={par:[-1,0,1,2,3,0,5,0,7,0,9,0,11,0],piv:[[0,1.9,0],[0,2.3,1.05],[0,2.1,1.85],[0,1.62,2.06],[0,1.05,2.1],[.43,1.75,.62],[.44,1,.62],[-.43,1.75,.62],[-.44,1,.62],[.43,1.7,-.95],[.44,1.02,-.9],[-.43,1.7,-.95],[-.44,1.02,-.9],[0,2.2,-1.5]]};function Ky(s){const e=Array.from({length:14},()=>new Ct);return e[0]=Ft(...s.root||[0,0,0]),e[1]=Ft(...s.head||[0,0,0]),(s.tr||[0,0,0]).forEach((t,n)=>e[2+n]=Ft(t,0,(s.ts||0)*(n+1))),(s.legs||[[0,0],[0,0],[0,0],[0,0]]).forEach((t,n)=>{e[5+n*2]=Ft(t[0],0,0),e[6+n*2]=Ft(t[1],0,0)}),e[13]=Ft(.1,0,s.ty||0),{q:e,t:on(s.x||0,s.y||0,s.z||0)}}const sa=(s,e,t)=>[-e*Math.sin(ze*s),t*e*1.2*Math.max(0,Math.cos(ze*s))],Zy={eIdle:s=>{const e=Math.sin(ze*s);return{root:[0,0,.012*e],head:[.03*e,.05*e,0],tr:[.05,.08+.06*e,.15+.12*e],ts:.05*e,ty:.2*e}},eWalk:s=>{const e=Math.sin(ze*s);return{y:.02*Math.cos(ze*2*s),root:[0,0,.025*e],head:[.04*Math.sin(ze*2*s),0,0],tr:[-.05,.1+.08*e,.2],ts:.06*e,ty:.25*e,legs:[sa(s+.75,.36,1),sa(s+.25,.36,1),sa(s,.34,1),sa(s+.5,.34,1)]}},eAtk:s=>{const e=nt(0,.4,s)*(1-nt(.45,.6,s)),t=nt(.45,.6,s)*(1-nt(.7,1,s));return{y:.05*e,root:[-.1*e+.06*t,0,0],head:[-.35*e+.35*t,.3*t,0],tr:[-.9*e+.3*t,-.7*e+.2*t,-.6*e+.3*t],legs:[[-.3*e,.5*e],[0,0],[.08*e,0],[.08*e,0]]}},eDeath:s=>{const e=nt(.1,.85,s);return{x:-.9*e,y:-1.05*e*e,root:[.05*e,0,1.38*e],head:[.25*e,0,.1*e],tr:[.2*e,.3*e,.3*e],legs:[[-.4*e,.3*e],[-.1*e,.1],[.25*e,.2*e],[-.2*e,.3*e]]}}};function Vo(s,e,t){const n=s.par.length,i=Object.keys(e),r=n*3,a=i.length*ji,o=new Float32Array(r*a*4),c={},l=Array.from({length:n},()=>new Me),h=new Me,u=new Me,d=on(1,1,1);i.forEach((g,v)=>{c[g]=v*ji;const m=/eath/.test(g);for(let p=0;p<ji;p++){const _=t(e[g](m?p/(ji-1):p/ji));for(let x=0;x<n;x++){const y=on(...s.piv[x]);h.compose(x?y:y.clone().add(_.t),_.q[x],d).multiply(u.makeTranslation(-y.x,-y.y,-y.z)),s.par[x]>=0?l[x].multiplyMatrices(l[s.par[x]],h):l[x].copy(h);const A=l[x].elements,w=((v*ji+p)*r+x*3)*4;for(let E=0;E<3;E++)for(let C=0;C<4;C++)o[w+E*4+C]=A[C*4+E]}}});const f=new Fa(o,r,a,hn,Sn);return f.needsUpdate=!0,{tex:f,idx:c}}let dc=null;const Jy=()=>dc||(dc={human:Vo(By,Ld,qy),horse:Vo(Xy,$y,jy),elephant:Vo(Yy,Zy,Ky)}),Id=`
uniform highp sampler2D uBones;
attribute vec4 aBone, aCol, aEx, iAnim, iTint;
mat4 bm(float b, float f){ int y=int(f), x=int(b)*3; vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 skinM(){ float w=aBone.z/255.; mat4 m=bm(aBone.x,iAnim.x)*w; if(w<.99) m+=bm(aBone.y,iAnim.x)*(1.-w); if(iAnim.z<.99){ mat4 p=bm(aBone.x,iAnim.y)*w; if(w<.99) p+=bm(aBone.y,iAnim.y)*(1.-w); m=m*iAnim.z+p*(1.-iAnim.z);} return m; }
`;function Go(s,e,t){const n=new it({color:16777215,roughness:1,metalness:1,envMapIntensity:1.45});return n.onBeforeCompile=i=>{i.uniforms.uBones={value:s.tex},i.uniforms.uSun=e.uSun,i.uniforms.uSunCol=e.uSunCol,i.uniforms.uDust=e.uDust,i.vertexShader=Id+`out vec3 vB; out vec4 vC; out vec4 vT; out float vTi; flat out int vM; out vec3 vWP;
`+i.vertexShader.replace("#include <beginnormal_vertex>","mat4 SK=skinM(); vec3 objectNormal=mat3(SK)*normal.xyz; vB=position; vC=aCol; vT=iTint; vTi=aEx.x; vM=int(aBone.w);").replace("#include <begin_vertex>","vec3 transformed=(SK*vec4(position,1.)).xyz; vWP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),i.fragmentShader=`in vec3 vB; in vec4 vC; in vec4 vT; in float vTi; flat in int vM; in vec3 vWP; uniform vec3 uSun,uSunCol,uDust; float gH,gR,gMt,gAO,gSS;
      float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
      `+i.fragmentShader.replace("#include <color_fragment>",`
        vec3 P=vB; float fw=length(fwidth(P)); float D=1.-smoothstep(.006,.028,fw), D2=1.-smoothstep(.002,.009,fw); float seed=vT.w*17.;
        vec3 c=mix(vC.rgb*vC.rgb, vT.rgb, vTi); float n=n3(P*9.+seed), nf=mix(.5,n3(P*46.),D); gH=0.; gR=.85; gMt=0.; gSS=0.; gAO=vC.a;
        #if KIND==0
        if(vM==1||vM==2){ // mato: to'qima, burma, hoshiya
          vec2 w=vec2(atan(P.x,P.z)*22.,P.y*150.); float wv=sin(w.x*6.)*sin(w.y); gH=wv*.0006*D2+nf*.004*D; c*=.78+.34*n+.10*wv*D2; gR=.92;
          if(vM==1){ float hem=smoothstep(.565,.560,P.y)*step(.49,P.y); float zz=step(.5,fract(atan(P.x,P.z)*4.2+floor((P.y-.5)*26.)*.5)); c=mix(c,mix(vec3(.52,.36,.13),vec3(.16,.08,.05),zz*.7),hem*mix(.6,1.,D)); }
        } else if(vM==3){ c*=.6+.7*n; gR=.62-.18*nf; gH=nf*.003*D; }
        else if(vM==4){ // lamellar zirh plastinkalari
          float ry=P.y*21., row=floor(ry), fy=fract(ry), cx=(abs(P.x)>.21?P.z*7.+P.x*2.:atan(P.x,P.z+.02)*4.6)*2.6+row*.5, fx=fract(cx); float pl=smoothstep(0.,.12,fx)*smoothstep(1.,.88,fx)*smoothstep(0.,.18,fy);
          float lace=smoothstep(.10,.04,length(vec2(fx-.5,(fy-.80)*.6))); float id=h13(vec3(floor(cx),row,seed)); gH=(pl*(.75+.25*fy)-lace*.4)*.0045*D; c*=mix(.42,mix(.22,.48+.34*id,pl),D); c=mix(c,vec3(.20,.05,.03),lace*D); gMt=mix(.62,.9*pl*(1.-lace),D); gR=mix(.46,.30+.22*nf+.15*n,D); gAO*=mix(1.,.45+.55*pl,D);
        } else if(vM==5){ vec2 r=vec2(atan(P.x,P.z)*26.,P.y*92.); r.x+=mod(floor(r.y),2.)*.5; float g=length(fract(r)-.5); float ring=smoothstep(.5,.36,g)*smoothstep(.14,.28,g); gH=ring*.004*D2; c*=mix(.62,.25+1.1*ring,D2); gMt=mix(.6,.85*ring,D2); gR=.48; gAO*=.85; }
        else if(vM==6||vM==7){ float sc=n3(P*vec3(60.,14.,60.)+seed); c*=.72+.3*n+.12*sc*D; gMt=.92; gR=.24+.26*n+.18*sc*D; gH=(sc*.0015)*D2; if(vM==6) c=mix(c,vec3(.17,.10,.06),smoothstep(.62,.85,n)*.35); }
        else if(vM==8){ float g=n3(P*vec3(70.,5.,70.)); c*=.6+.6*g; gR=.7; gH=g*.002*D; }
        else if(vM==9){ float g=n3(P*vec3(90.,12.,90.)); c*=.55+.8*g; gR=.75; gH=g*.006*D; }
        else if(vM==0){ c*=.82+.3*n; c=mix(c,vec3(dot(c,vec3(.33))),.18); gR=.55; gSS=.5; }
        else { gR=.6; c*=.8+.3*n; }
        #else
        if(vM==10){ float g=n3(P*vec3(60.,18.,34.)); c*=.62+.42*n+.18*g*D; c=mix(c,c*.35,smoothstep(.55,.25,P.y)*.7); gR=.46+.2*g; gH=g*.0016*D; gSS=.12; }
        else if(vM==11){ float a=n3(P*vec3(9.,22.,9.)),b=n3(P*38.); c*=.55+.4*a+.35*b*D+.1*n; gR=.88; gH=(a*.010+b*.006)*D; }
        else if(vM==9){ float g=n3(P*vec3(95.,9.,60.)); c*=.5+1.1*g; gR=.62; gH=g*.008*D; }
        else if(vM==1){ vec2 q=vec2(P.z*7.,P.y*7.); float br=max(smoothstep(.44,.47,abs(fract(q.x)-.5)),smoothstep(.44,.47,abs(fract(q.y)-.5))); vec2 k=fract(q)-.5; float st=smoothstep(.26,.22,abs(k.x)+abs(k.y)); c*=.75+.4*n; c=mix(c,vec3(.50,.35,.12),(br*.8+st*.55)*.75); gR=.9; gH=(nf*.003+br*.0006)*D2; }
        else if(vM==4){ float ry=P.y*15., row=floor(ry), fy=fract(ry), cx=P.z*11.+row*.5, fx=fract(cx); float pl=smoothstep(0.,.1,fx)*smoothstep(1.,.9,fx)*smoothstep(0.,.16,fy); gH=pl*(.6+.4*fy)*.005*D; c*=mix(.42,mix(.2,.46+.30*h13(vec3(floor(cx),row,1.)),pl),D); gMt=mix(.6,.88*pl,D); gR=.34+.25*nf; gAO*=mix(1.,.5+.5*pl,D); }
        else if(vM==6||vM==7){ c*=.7+.4*n; gMt=.9; gR=.3+.25*n; }
        else if(vM==12){ c*=.8+.25*n; gR=.35; gSS=.3; }
        else { c*=.65+.55*n; gR=.68; gH=nf*.003*D; }
        #endif
        // yo'l changi: oyoq tomondan yuqoriga
        float du=smoothstep(1.15,.05,P.y)*(.22+.38*n); c=mix(c,uDust,du*(1.-gMt*.4)); gR=mix(gR,.96,du); gMt*=1.-du*.8;
        diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gR,.16,1.);").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=(dot(gl_FragColor.rgb,vec3(1.))<1e4)?clamp(gl_FragColor.rgb,0.,14.):vec3(.3);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_maps>","{ vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition); float hx=dFdx(gH),hy=dFdy(gH); vec3 r1=cross(dpy,normal),r2=cross(normal,dpx); float dt=dot(dpx,r1)*faceDirection; vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr); }").replace("#include <aomap_fragment>",`float gao=gAO*gAO; reflectedLight.indirectDiffuse*=gao; reflectedLight.indirectSpecular*=mix(gao,1.,.2); reflectedLight.directDiffuse*=mix(.6,1.,gAO);
        { vec3 vd=normalize(cameraPosition-vWP); vec3 wn=inverseTransformDirection(normal,viewMatrix); float rim=pow(1.-max(0.,dot(wn,vd)),3.)*max(0.,dot(-vd,uSun)*.6+.4); reflectedLight.directDiffuse+=uSunCol*diffuseColor.rgb*(rim*.22+gSS*.05*max(0.,.4-dot(wn,uSun))); }`)},n.defines={...n.defines||{},KIND:t},n.customProgramCacheKey=()=>"army"+t,n}function Wo(s){const e=new Lc({depthPacking:Sc});return e.onBeforeCompile=t=>{t.uniforms.uBones={value:s.tex},t.vertexShader=Id+t.vertexShader.replace("#include <begin_vertex>","vec3 transformed=(skinM()*vec4(position,1.)).xyz;")},e.customProgramCacheKey=()=>"armyD",e}class Qy{constructor(e,t,n,i,r){const a=t.clone();a.boundingSphere=new Rn(on(0,0,0),1e4),this.anim=new Ii(new Float32Array(r*4),4).setUsage(er),this.tint=new Ii(new Float32Array(r*4),4).setUsage(er),a.setAttribute("iAnim",this.anim),a.setAttribute("iTint",this.tint);const o=this.mesh=new Gn(a,n,r);o.instanceMatrix.setUsage(er),o.customDepthMaterial=i,o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.count=0,this.cap=r,this.n=0,e.add(o)}add(e,t,n,i,r,a){const o=this.n;o>=this.cap||(this.n++,this.mesh.setMatrixAt(o,e),this.anim.setXYZW(o,t,n,i,0),this.tint.setXYZW(o,r.r,r.g,r.b,a))}end(){const e=this.mesh;e.count=this.n,e.visible=this.n>0;for(const t of[e.instanceMatrix,this.anim,this.tint])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}}const eM={spearman:"spear",swordsman:"sword",archer:"archer",horse_archer:"archer",light_cav:"sword",heavy_cav:"heavy",elephant:"archer",commander:"commander"},du={idle:.3,walk:1.25,run:1.75,sword:.95,spear:.95,shoot:.385,rIdle:.3,hIdle:.3,rWalk:1,hWalk:1,rRun:2,rLance:2,hRun:2,rSword:.95,rSpear:.95,rShoot:.385,eIdle:.3,eWalk:.62,eAtk:.5,death:1.05,death2:1,rDeath:.95,hDeath:.85,eDeath:.55};class tM{constructor(e,t,n){if(this.scene=e,this.group=new Ot,e.add(this.group),this.q=t,this.b={},this.ok=ky(),!this.ok)return;const i=Jy(),r={human:420,horse:220,elephant:24};this.mats={human:Go(i.human,n,0),horse:Go(i.horse,n,1),elephant:Go(i.elephant,n,1)},this.deps={human:Wo(i.human),horse:Wo(i.horse),elephant:Wo(i.elephant)};const a=(o,c)=>this.b[o]=[0,1,2].map(l=>new Qy(this.group,Ca[o+l],this.mats[c],this.deps[c],r[c]));["spear","sword","archer","heavy","commander"].forEach(o=>a(o,"human")),a("horse","horse"),a("barded","horse"),a("elephant","elephant"),this.col=Fy.map(o=>Array.from({length:6},(c,l)=>{const h={};return o.getHSL(h),new ye().setHSL(h.h+(l-2.5)*.006,h.s*(.62+.1*l),h.l*(.72+.13*l))})),this.lod=t.high?[17,42]:[12,30]}clip(e,t,n,i,r,a){e.name!==n&&(e.pf=e.f??-1,e.name=n,e.k=e.pf<0?1:0,e.t0=i,a||(e.ph=e.ph??Math.random())),e.k=Math.min(1,e.k+r*6);const o=a?Math.min(.9999,(i-e.t0)*du[n]):((i*du[n]+(e.ph||0))%1+1)%1;return e.f=dc[t].idx[n]+Math.floor(o*ji),e}put(e,t,n,i,r,a){const o=a<this.lod[0]?0:a<this.lod[1]?1:2;this.b[e][o].add(t,n.f,n.pf<0?n.f:n.pf,n.k,i,r)}end(){for(const e of Object.values(this.b))for(const t of e)t.end()}tint(e,t){return(this.col[e]||this.col[1])[t%6]}coat(e){return au[e%au.length]}kind(e){return eM[e]||"sword"}dispose(){this.scene.remove(this.group);for(const e of Object.values(this.b))for(const t of e)t.mesh.geometry.dispose(),t.mesh.dispose();for(const e of[...Object.values(this.mats||{}),...Object.values(this.deps||{})])e.dispose()}}async function nM(s){let e=null;try{e=await zy()}catch(t){console.warn("units.bin",t)}return s==null||s(1),{army:e}}class fc{constructor(e,t){this.troop=e,this.idx=t,this.side=e.side,this.pos=new R,this.yaw=0,this.state="idle",this.dead=!1,this.deathT=0,this.phase=Math.random()*10,this.coat=Math.floor(Math.random()*5),this.mount=e.type.elephant?"elephant":e.type.mounted?"horse":null,this.a={},this.am={},this.variant=Math.floor(Math.random()*6),this.size=.965+Math.random()*.075,this.stepT=Math.random()}setState(e){this.dead||(this.state=e)}die(){this.dead||(this.dead=!0,this.deathT=0,this.state="death")}}class Dd{constructor(e,t){this.scene=e,this.q=t,this.army=new tM(e,t,et),this.m=new Me,this.m2=new Me,this.qt=new Ct,this.qs=new Ct,this.v=new R,this.sc=new R,this.up=new R(0,1,0),this.nn=new R,this.structures=[],this.fr=new Ua,this.pm=new Me,this.sp=new Rn(new R,9)}addStructure(e){const t=e.type,n=new Ot,i=e.side;if(t===void 0)return;const r=new it({color:i===0?14998212:i===2?10465444:11569772,roughness:1,side:Xt});if(e.typeKey==="tent"&&n.add(ci(0,0,r,0,.9)),e.typeKey==="gate"){const a=new it({color:5913378,roughness:.85}),o=new it({color:3815994,roughness:.5,metalness:.7});for(const l of[-1,1]){const h=new Ae(new sn(.35,4.2,2.75),a);h.position.set(0,2.1,l*1.4),h.castShadow=!0,n.add(h);for(const u of[.8,2.1,3.4]){const d=new Ae(new sn(.4,.14,2.6),o);d.position.set(0,u,l*1.4),n.add(d)}}const c=new Ae(new sn(1.4,.8,6.4),new it({color:9404259,roughness:1}));c.position.y=4.6,c.castShadow=!0,qn.fort||n.add(c),e.doors=n.children.slice(0,8)}if(e.typeKey==="wagon"){e.carts=e.soldiers.map(()=>{const a=new Ot,o=new it({color:7031339,roughness:.85}),c=new Ae(new sn(1.5,.5,2.6),o);c.position.y=.95,c.castShadow=!0,a.add(c);const l=new Ae(new Mt(.8,.8,2.4,14,1,!0,0,Math.PI),new it({color:14272931,roughness:1,side:Xt}));l.rotation.x=Math.PI/2,l.rotation.y=Math.PI/2,l.rotation.z=Math.PI/2,l.position.y=1.2,l.castShadow=!0,a.add(l);const h=new Ae(new sn(1.2,.5,1.8),new it({color:9071943,roughness:1}));h.position.y=1.4,a.add(h);for(const u of[-1,1])for(const d of[-.8,.8]){const f=new Ae(new Mt(.55,.55,.12,14),o);f.rotation.z=Math.PI/2,f.position.set(u*.82,.55,d),a.add(f)}return this.scene.add(a),a});return}n.position.set(e.pos.x,Fe(e.pos.x,e.pos.z),e.pos.z),n.rotation.y=e.heading,e.mesh=n,this.scene.add(n),this.structures.push(n)}structureDestroyed(e){e.mesh&&e.typeKey==="tent"&&(e.mesh.scale.y=.25,e.mesh.traverse(t=>{var n;(n=t.material)!=null&&n.color&&t.material.color.multiplyScalar(.35)})),e.doors&&e.doors.forEach((t,n)=>{t.rotation.x=(n%2?1:-1)*1.3,t.position.y=.4})}update(e,t,n,i){this.time=(this.time||0)+e;const r=this.time;if(this.army.ok){this.pm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);for(const a of i){if(a.typeKey==="wagon"){this.wagons(a,r,e,n);continue}if(!a.type.structure)for(const o of a.soldiers)o.dead&&o.deathT>22||this.draw(o,r,e,n)}this.army.end()}}place(e,t,n){const i=e.pos.x,r=e.pos.z,a=Fe(i,r);return this.qt.setFromAxisAngle(this.up,e.yaw),n&&(this.nn.set(Fe(i-.8,r)-Fe(i+.8,r),2*.8/n,Fe(i,r-.8)-Fe(i,r+.8)).normalize(),this.qt.premultiply(this.qs.setFromUnitVectors(this.up,this.nn))),this.m.compose(this.v.set(i,a-t,r),this.qt,this.sc.setScalar(e.size))}draw(e,t,n,i){const r=this.army,a=e.troop;a.type;const o=e.dead?"death":e.state,c=Math.hypot(i.position.x-e.pos.x,i.position.y,i.position.z-e.pos.z);if(this.effects(e,o,n,t),this.sp.center.set(e.pos.x,1,e.pos.z),!this.fr.intersectsSphere(this.sp)&&!e.dead)return;const h=e.dead&&e.deathT>17?(e.deathT-17)*.16:0,u=r.kind(a.typeKey),d=r.tint(e.side,e.variant),f=e.phase*.1%1;if(e.mount==="horse"){const g=this.place(e,h,.7),v=o==="run",m=o==="walk",p=o==="death"?"hDeath":v?"hRun":m?"hWalk":"hIdle";r.put(a.typeKey==="heavy_cav"||a.typeKey==="commander"?"barded":"horse",g,r.clip(e.am,"horse",p,t,n,o==="death"),r.coat(e.coat+e.variant),f,c),e.a.ph=e.am.ph;const _=u==="heavy",x=o==="death"?"rDeath":o==="attack"?_?"rSpear":"rSword":o==="shoot"?"rShoot":v?_?"rLance":"rRun":m?"rWalk":"rIdle";r.put(u,this.m2.copy(g).multiply(this.pm.makeTranslation(0,.655,-.06)),r.clip(e.a,"human",x,t,n,o==="death"),d,f,c)}else if(e.mount==="elephant"){const g=this.place(e,h,.4);if(r.put("elephant",g,r.clip(e.am,"elephant",o==="death"?"eDeath":o==="attack"?"eAtk":o==="run"||o==="walk"?"eWalk":"eIdle",t,n,o==="death"),d,f,c),e.b=e.b||{},!e.dead)for(const[v,m,p,_]of[[-.28,u,"shoot",e.a],[.3,"spear",o==="attack"?"spear":"idle",e.b]])r.put(m,this.m2.copy(g).multiply(this.pm.makeTranslation(v,2.62,v<0?.05:-.35)),r.clip(_,"human",o==="attack"?p:"idle",t,n),d,f,c)}else{const g=o==="death"?e.idx%2?"death2":"death":o==="attack"?u==="spear"?"spear":"sword":o;r.put(u,this.place(e,h,e.dead?.9:0),r.clip(e.a,"human",g,t,n,o==="death"),d,f,c)}}effects(e,t,n,i){if(!n)return;const r=!!e.mount,a=e.mount==="elephant";if(t==="run"||t==="walk"){if(e.stepT-=n*(t==="run"?r?7.5:3.6:r?4:2.5),e.stepT<=0){e.stepT+=1,e.foot=((e.foot||0)+1)%4;const o=e.foot%2?1:-1,c=r?e.foot<2?.5:-.7:0,l=a?.44:r?.15:.12,h=Math.cos(e.yaw),u=Math.sin(e.yaw),d=e.pos.x+h*o*l+u*c,f=e.pos.z-u*o*l+h*c;nn.print(d,f,e.yaw,a?.32:r?.11:.085,a?.32:r?.125:.18,r?.9:.55),Math.random()<(t==="run"?r?.62:.22:r?.14:.05)&&nn.dust(d,f,r?1.25:.7,t==="run"?1:.5,-u*.8,-h*.8),t==="run"&&r&&Math.random()<.5&&nn.clod(d,f,-u,-h)}}else t==="attack"&&Math.random()<n*.5&&nn.spark(e.pos.x+Math.sin(e.yaw)*.9,r?1.9:1.25,e.pos.z+Math.cos(e.yaw)*.9);if(e.dead&&!e.fell&&e.deathT>(r?.75:.65)){e.fell=!0;const o=r?9:4;for(let c=0;c<o;c++)nn.dust(e.pos.x+(Math.random()-.5)*1.6,e.pos.z+(Math.random()-.5)*1.6,r?1.5:1,.9,(Math.random()-.5)*1.5,(Math.random()-.5)*1.5);nn.stain(e.pos.x,e.pos.z,r?1.1:.7)}}wagons(e,t,n,i){e.soldiers.forEach((r,a)=>{var d;const o=(d=e.carts)==null?void 0:d[a];if(!o)return;const c=Fe(r.pos.x,r.pos.z),l=r.state!=="idle";if(o.position.set(r.pos.x,c,r.pos.z),o.rotation.y=r.yaw,r.dead){o.rotation.z=Math.min(1.2,r.deathT*2);return}if(l&&Math.random()<n*3&&nn.dust(r.pos.x,r.pos.z,1,.6,0,0),l)for(const f of[-.82,.82])nn.print(r.pos.x+Math.cos(r.yaw)*f,r.pos.z-Math.sin(r.yaw)*f,r.yaw,.09,.3,.35);const h=Math.sin(r.yaw)*2.6,u=Math.cos(r.yaw)*2.6;this.qt.setFromAxisAngle(this.up,r.yaw),this.m.compose(this.v.set(r.pos.x+h,Fe(r.pos.x+h,r.pos.z+u),r.pos.z+u),this.qt,this.sc.setScalar(1)),this.army.put("horse",this.m,this.army.clip(r.am,"horse",l?"hWalk":"hIdle",t,n),this.army.coat(r.coat),.3,i.position.distanceTo(r.pos))})}dispose(e){var t;for(const n of this.structures)this.scene.remove(n),n.traverse(i=>{var r,a,o;(r=i.geometry)==null||r.dispose(),(o=(a=i.material)==null?void 0:a.dispose)==null||o.call(a)});for(const n of e)(t=n.carts)==null||t.forEach(i=>{this.scene.remove(i),i.traverse(r=>{var a,o,c;(a=r.geometry)==null||a.dispose(),(c=(o=r.material)==null?void 0:o.dispose)==null||c.call(o)})});this.army.dispose()}}const Dn={spearman:{name:"Nayzali piyodalar",short:"Nayzali",kind:"piyoda",n:16,hp:100,dmg:9,armor:.15,shield:.3,walk:1.8,run:3.4,reach:.8,antiCav:1.6,model:"spearman",weapon:"spear",cost:120,icon:"🛡"},swordsman:{name:"Qilichli piyodalar",short:"Qilichli",kind:"piyoda",n:14,hp:110,dmg:11,armor:.2,shield:.35,walk:1.8,run:3.5,reach:.7,model:"warrior",weapon:"sword",cost:140,icon:"⚔"},archer:{name:"Piyoda kamonchilar",short:"Kamonchi",kind:"kamonchi",n:12,hp:80,dmg:8,armor:.05,shield:0,walk:1.9,run:3.4,ranged:!0,range:30,model:"archer",weapon:"bow",cost:130,icon:"🏹"},horse_archer:{name:"Otliq kamonchilar",short:"Otliq kamonchi",kind:"otliq kamonchi",n:8,hp:95,dmg:9,armor:.1,shield:0,walk:3.2,run:6.6,ranged:!0,range:24,mounted:!0,kite:!0,model:"archer",weapon:"bow",cost:190,icon:"🐎"},light_cav:{name:"Yengil otliqlar",short:"Yengil otliq",kind:"otliq",n:8,hp:95,dmg:11,armor:.12,shield:.15,walk:3.2,run:7,mounted:!0,charge:1.6,model:"warrior",weapon:"sword",cost:170,icon:"🐎"},heavy_cav:{name:"Og‘ir otliqlar",short:"Og‘ir otliq",kind:"otliq",n:8,hp:120,dmg:13,armor:.3,shield:.2,walk:3,run:6,mounted:!0,charge:1.9,model:"heavy_cavalry",weapon:"spear",cost:240,icon:"🐎"},elephant:{name:"Jang fillari",short:"Fil",kind:"jang fili",n:2,hp:160,dmg:17,armor:.35,shield:0,walk:1.6,run:2.7,elephant:!0,fear:1.3,arrowResist:.6,model:"warrior",weapon:"spear",cost:320,icon:"🐘"},commander:{name:"Sarkarda",short:"Sarkarda",kind:"sarkarda",n:3,hp:200,dmg:15,armor:.45,shield:.3,walk:3,run:6.2,mounted:!0,charge:1.5,aura:14,model:"commander",weapon:"sword",cost:0,icon:"★"},wagon:{name:"Karvon aravalari",short:"Karvon",kind:"karvon",n:3,hp:130,dmg:0,armor:.2,shield:0,walk:1.5,run:1.8,passive:!0,cost:0,icon:"🛒"},tent:{name:"Qarorgoh chodiri",short:"Chodir",kind:"inshoot",n:1,hp:90,dmg:0,armor:.25,shield:0,walk:0,run:0,passive:!0,structure:!0,cost:0,icon:"⛺"},gate:{name:"Qal’a darvozasi",short:"Darvoza",kind:"inshoot",n:1,hp:260,dmg:0,armor:.45,shield:0,walk:0,run:0,passive:!0,structure:!0,cost:0,icon:"🏰"}},ys=["spearman","swordsman","archer","horse_archer","light_cav","heavy_cav","elephant"],Pa={weapons:{name:"Qurollar",desc:"Qilich, nayza va kamon o‘tkirligi: +8% zarba har darajada",base:150,step:1.6},armor:{name:"Zirhlar",desc:"Zanjirli va plastinkali zirh: +7% himoya va +6% hayot",base:160,step:1.6},horses:{name:"Otlar",desc:"Zotdor otlar: +6% otliq tezligi va +10% otliq zarbasi",base:170,step:1.6},archery:{name:"Kamonchilik",desc:"Murakkab kamonlar: +8% o‘q zarbasi, +6% masofa",base:150,step:1.6},shields:{name:"Qalqonlar",desc:"Mustahkam qalqonlar: +5% to‘sib qolish ehtimoli",base:130,step:1.6}},Nd={leadership:{name:"Yo‘lboshchilik",desc:"Sarkarda atrofidagi bo‘linmalar: +5% zarba har darajada"},tactics:{name:"Taktika",desc:"Barcha bo‘linmalar: +4% hayot har darajada"},charge:{name:"Hujum san’ati",desc:"Otliq zarbasi bonusi: +8% har darajada"},logistics:{name:"Ta’minot",desc:"Missiya mukofoti: +10% oltin har darajada"}},Ki=5,Ud=(s,e)=>Math.round(Pa[s].base*Math.pow(Pa[s].step,e)),I=(s,e,t,n={})=>({type:s,at:[e,t],...n}),Lt=(s=-24,e=0)=>I("commander",s,e,{tag:"hero"}),qo={1:"Oson",2:"O‘rtacha",3:"Qiyin",4:"Juda qiyin",5:"Afsonaviy"},iM={1:.8,2:.95,3:1.05,4:1.15,5:1.28},Zi=[{id:1,title:"Dasht himoyasi",difficulty:1,reward:{gold:150,xp:100},enemyName:"Ko‘chmanchi bosqinchilar",desc:"Movarounnahr chegarasidagi qishloqlarga ko‘chmanchi otliqlar hujum qilmoqda. Ularni dashtda kutib olib, tor-mor qiling.",map:{seed:1,hills:.4,time:"day",village:{x:-12,z:-34,n:8},palace:{x:-30,z:-62,rot:.25}},player:[Lt(),I("spearman",-18,0),I("archer",-21,8),I("light_cav",-20,-9)],enemy:[I("light_cav",18,6),I("light_cav",20,-6),I("swordsman",22,0)],objective:{type:"rout",text:"Barcha bosqinchilarni yo‘q qiling"},defeat:{hero:!0}},{id:2,title:"Karvonni himoya qilish",difficulty:1,reward:{gold:180,xp:120},enemyName:"Qaroqchilar",desc:"Samarqanddan kelayotgan ipak karvoni dasht yo‘lida. Aravalarni sharqdagi karvonsaroyga eson-omon yetkazing.",map:{seed:2,hills:.3,time:"day",road:!0,serai:{x:38,z:0,rot:-Math.PI/2}},player:[Lt(-26,-4),I("wagon",-24,0,{tag:"vip",path:[[-24,0],[0,2],[26,0]]}),I("spearman",-20,4),I("horse_archer",-22,-8)],enemy:[I("light_cav",6,-17),I("swordsman",12,16)],waves:[{at:25,side:1,troops:[I("light_cav",22,17)]},{at:50,side:1,troops:[I("swordsman",24,-17),I("archer",26,15)]}],objective:{type:"escort",zone:{x:26,z:0,r:6},text:"Karvonni sharqdagi karvonsaroyga yetkazing"},defeat:{vip:!0,hero:!0}},{id:3,title:"Dushman kamonchilariga hujum",difficulty:2,reward:{gold:200,xp:140},enemyName:"O‘rda qo‘shini",desc:"Tepalikdagi dushman kamonchilari yo‘lni o‘q yomg‘iri ostida ushlab turibdi. Otliqlar bilan tez hujum qilib, kamonchilarni yo‘q qiling.",map:{seed:3,hills:.7,time:"day"},player:[Lt(),I("heavy_cav",-18,-6),I("light_cav",-18,6),I("spearman",-20,0)],enemy:[I("archer",16,8,{tag:"target"}),I("archer",18,-8,{tag:"target"}),I("archer",20,0,{tag:"target"}),I("spearman",12,0)],objective:{type:"destroy",text:"Uchala kamonchi bo‘linmasini yo‘q qiling"},defeat:{hero:!0}},{id:4,title:"Qal’ani egallash",difficulty:2,reward:{gold:240,xp:170},enemyName:"Qal’a qo‘riqchilari",desc:"Chegara qal’asi yo‘limizni to‘sib turibdi. Darvozani buzing, ichkariga kiring va qal’a hovlisini 20 soniya ushlab turing.",map:{seed:4,hills:.35,time:"day",fortress:{side:1,x:19,z:0,w:16,d:16}},player:[Lt(),I("elephant",-18,0),I("swordsman",-16,7),I("spearman",-16,-7),I("archer",-21,0)],enemy:[I("gate",11,0,{tag:"gate"}),I("spearman",20,0,{hold:!0}),I("archer",22,5,{hold:!0}),I("archer",22,-5,{hold:!0})],objective:{type:"hold",zone:{x:20,z:0,r:5},time:20,text:"Darvozani buzib, qal’a hovlisini 20 s ushlab turing"},defeat:{hero:!0}},{id:5,title:"Daryo kechuvi",difficulty:2,reward:{gold:260,xp:180},enemyName:"O‘rda qo‘shini",desc:"Qo‘shin Sirdaryodan o‘tishi kerak. Faqat kechuvdan o‘tish tez — chuqur suvda askarlar sekin yuradi. Narigi qirg‘oqdagi tepalikni egallang.",map:{seed:5,hills:.3,time:"day",river:{x:0,ford:6,width:9},village:{x:26,z:32,n:6}},player:[Lt(),I("heavy_cav",-18,6),I("spearman",-16,-2),I("archer",-20,-9),I("horse_archer",-20,12)],enemy:[I("spearman",9,0),I("archer",15,7),I("swordsman",16,-6),I("light_cav",20,10)],objective:{type:"hold",zone:{x:16,z:0,r:6},time:25,text:"Daryodan o‘tib, narigi qirg‘oqni 25 s ushlab turing"},defeat:{hero:!0}},{id:6,title:"Tungi hujum",difficulty:3,reward:{gold:300,xp:210},enemyName:"O‘rda qo‘shini",desc:"Tun qorong‘usida dushman qarorgohiga yashirin hujum. Tong otguncha (4 daqiqa) uchta chodirni yondirib, qarorgohni yo‘q qiling.",map:{seed:6,hills:.4,time:"night"},player:[Lt(),I("light_cav",-18,8),I("light_cav",-18,-8),I("swordsman",-16,0),I("horse_archer",-21,14)],enemy:[I("tent",18,6,{tag:"target"}),I("tent",21,-4,{tag:"target"}),I("tent",15,-10,{tag:"target"}),I("spearman",12,0),I("swordsman",20,10),I("archer",23,0)],objective:{type:"destroy",text:"Tong otguncha 3 ta chodirni yo‘q qiling"},defeat:{hero:!0,timeLimit:240}},{id:7,title:"Sarkardani qutqarish",difficulty:3,reward:{gold:320,xp:230},enemyName:"O‘rda qo‘shini",desc:"Amirlarimizdan biri dushman qarorgohida asirda. Qo‘riqchilarni yo‘q qiling — ozod bo‘lgan amir o‘z qo‘shini tomon yo‘l oladi. Uni g‘arbdagi qarorgohga yetkazing.",map:{seed:7,hills:.45,time:"dusk",village:{x:-34,z:30,n:6}},player:[Lt(),I("heavy_cav",-18,5),I("light_cav",-18,-5),I("archer",-21,0),I("spearman",-16,10)],enemy:[I("commander",20,0,{side:0,tag:"vip",captive:!0,name:"Asirdagi amir"}),I("spearman",16,4),I("swordsman",22,-5),I("archer",24,6),I("light_cav",12,-12)],objective:{type:"escort",zone:{x:-24,z:0,r:7},text:"Asirdagi amirni ozod qilib, g‘arbiy qarorgohga yetkazing"},defeat:{vip:!0}},{id:8,title:"Otliqlar jangi",difficulty:3,reward:{gold:340,xp:240},enemyName:"O‘rda otliqlari",desc:"Keng dashtda faqat otliqlar to‘qnashadi. Og‘ir otliqlar zarbasi va otliq kamonchilar o‘qini birga ishlating.",map:{seed:8,hills:.2,time:"day",size:{x:36,z:24}},player:[Lt(),I("heavy_cav",-20,0),I("light_cav",-20,10),I("horse_archer",-22,-10),I("horse_archer",-24,16)],enemy:[I("heavy_cav",22,0),I("light_cav",22,10),I("light_cav",22,-10),I("horse_archer",26,16),I("horse_archer",26,-16)],objective:{type:"rout",text:"Dushman otliqlarini tor-mor qiling"},defeat:{hero:!0}},{id:9,title:"Dushman qarorgohini yo‘q qilish",difficulty:3,reward:{gold:360,xp:260},enemyName:"O‘rda qo‘shini",desc:"Dushman ta’minot qarorgohi — beshta chodir. Ularni yo‘q qilsangiz, dushman yurishi to‘xtaydi.",map:{seed:9,hills:.4,time:"dusk"},player:[Lt(),I("elephant",-18,0),I("heavy_cav",-18,9),I("swordsman",-16,-6),I("archer",-21,-12)],enemy:[I("tent",16,0,{tag:"target"}),I("tent",20,8,{tag:"target"}),I("tent",20,-8,{tag:"target"}),I("tent",24,3,{tag:"target"}),I("tent",24,-4,{tag:"target"}),I("spearman",11,4),I("spearman",11,-6),I("archer",22,0),I("light_cav",16,14)],objective:{type:"destroy",text:"Beshta chodirni yo‘q qiling"},defeat:{hero:!0}},{id:10,title:"Savdo yo‘lini himoya qilish",difficulty:3,reward:{gold:380,xp:270},enemyName:"Qaroqchilar",desc:"Karvonsaroy yonida to‘xtagan karvonga qaroqchilar to‘lqin-to‘lqin hujum qilmoqda. 3 daqiqa davomida aravalarni saqlab qoling.",map:{seed:10,hills:.3,time:"day",road:!0,serai:{x:-16,z:-30,rot:0}},player:[Lt(-10,0),I("wagon",-6,0,{tag:"vip",stay:!0}),I("spearman",0,4),I("swordsman",0,-6),I("archer",-8,10),I("horse_archer",-12,-12)],enemy:[I("light_cav",22,10),I("swordsman",22,-8)],waves:[{at:35,side:1,troops:[I("light_cav",4,19),I("swordsman",24,0)]},{at:75,side:1,troops:[I("light_cav",8,-19),I("archer",25,12)]},{at:120,side:1,troops:[I("heavy_cav",25,-10),I("light_cav",-20,19)]}],objective:{type:"survive",time:180,text:"3 daqiqa davomida karvonni himoya qiling"},defeat:{vip:!0}},{id:11,title:"Tog‘ dovonini egallash",difficulty:3,reward:{gold:400,xp:290},enemyName:"Tog‘ qo‘riqchilari",desc:"Tor tog‘ dovoni orqali o‘tish kerak. Dovon o‘rtasini egallab, 30 soniya ushlab turing — dushman tor joyda kuchli.",map:{seed:11,hills:.5,time:"dawn",pass:{width:9}},player:[Lt(),I("spearman",-16,0),I("swordsman",-18,4),I("archer",-20,-4),I("heavy_cav",-22,0)],enemy:[I("spearman",6,0),I("archer",14,3),I("archer",14,-3),I("swordsman",18,0)],objective:{type:"hold",zone:{x:8,z:0,r:5},time:30,text:"Dovon o‘rtasini 30 s ushlab turing"},defeat:{hero:!0}},{id:12,title:"Qal’a mudofaasi",difficulty:4,reward:{gold:440,xp:320},enemyName:"O‘rda qo‘shini",desc:"Qal’amizni katta qo‘shin qamal qildi. 3 daqiqa bardosh bering. Dushman hovlini 15 soniya egallab tursa, qal’a qo‘ldan ketadi.",map:{seed:12,hills:.35,time:"dusk",fortress:{side:0,x:-18,z:0,w:16,d:16}},player:[Lt(-19,0),I("gate",-10,0,{tag:"gate"}),I("spearman",-14,0),I("archer",-20,5),I("archer",-20,-5),I("swordsman",-22,0)],enemy:[I("swordsman",14,0),I("spearman",16,8),I("archer",20,-6)],waves:[{at:40,side:1,troops:[I("elephant",22,0),I("spearman",24,10)]},{at:90,side:1,troops:[I("swordsman",24,-10),I("heavy_cav",26,6)]},{at:135,side:1,troops:[I("swordsman",24,0),I("archer",26,10)]}],objective:{type:"defend",zone:{x:-18,z:0,r:5},time:180,lose:15,text:"3 daqiqa qal’ani saqlang, hovlini topshirmang"},defeat:{hero:!0}},{id:13,title:"Katta dasht jangi",difficulty:4,reward:{gold:480,xp:350},enemyName:"O‘rda qo‘shini",desc:"Ikki katta qo‘shin dashtda to‘qnashadi. Qanotlarni himoya qiling va markazni bosib o‘ting.",map:{seed:13,hills:.3,time:"day",size:{x:42,z:28},palace:{x:-10,z:-70,rot:0}},player:[Lt(-30,0),I("spearman",-22,0),I("swordsman",-22,8),I("swordsman",-22,-8),I("archer",-27,4),I("archer",-27,-4),I("heavy_cav",-24,18),I("light_cav",-24,-18)],enemy:[I("spearman",22,0),I("spearman",22,9),I("swordsman",22,-9),I("archer",27,4),I("archer",27,-4),I("heavy_cav",24,-18),I("light_cav",24,18),I("elephant",28,0)],objective:{type:"rout",text:"Dushman qo‘shinini tor-mor qiling"},defeat:{hero:!0}},{id:14,title:"Dushman qo‘shinini qurshash",difficulty:4,reward:{gold:500,xp:360},enemyName:"O‘rda qo‘shini",desc:"Dushman markazda to‘plangan. Bo‘linmalaringiz uch tomondan keladi — 3 daqiqa ichida qurshovni yoping va hammasini yo‘q qiling.",map:{seed:14,hills:.25,time:"day",size:{x:34,z:24}},player:[Lt(-26,0),I("spearman",-16,0),I("swordsman",-14,6),I("heavy_cav",0,20),I("light_cav",0,-20),I("horse_archer",16,18),I("horse_archer",16,-18)],enemy:[I("spearman",2,0),I("swordsman",4,6),I("swordsman",4,-6),I("archer",6,0),I("light_cav",8,10)],objective:{type:"rout",text:"3 daqiqa ichida qurshovdagi dushmanni yo‘q qiling"},defeat:{hero:!0,timeLimit:180}},{id:15,title:"Qal’a qamali",difficulty:4,reward:{gold:540,xp:390},enemyName:"Qal’a qo‘shini",desc:"Kuchli qal’a. Fillar bilan darvozani buzing, kamonchilar devordagi himoyachilarni siyraklashtirsin. Barcha himoyachilarni yo‘q qiling.",map:{seed:15,hills:.3,time:"day",fortress:{side:1,x:19,z:0,w:18,d:18}},player:[Lt(),I("elephant",-16,3),I("elephant",-16,-5),I("swordsman",-14,9),I("spearman",-14,-11),I("archer",-20,4),I("archer",-20,-4)],enemy:[I("gate",10,0,{tag:"gate"}),I("spearman",16,0,{hold:!0}),I("swordsman",20,5,{hold:!0}),I("archer",23,6,{hold:!0}),I("archer",23,-6,{hold:!0}),I("swordsman",20,-5,{hold:!0})],objective:{type:"rout",text:"Darvozani buzing va barcha himoyachilarni yo‘q qiling"},defeat:{hero:!0}},{id:16,title:"Dushman sarkardasini mag‘lub etish",difficulty:4,reward:{gold:560,xp:400},enemyName:"O‘rda qo‘shini",desc:"Dushman xoni o‘z soqchilari bilan qo‘shin ortida turibdi. Sarkardani yengsangiz, butun qo‘shin tarqaladi.",map:{seed:16,hills:.45,time:"dusk"},player:[Lt(),I("heavy_cav",-18,8),I("heavy_cav",-18,-8),I("swordsman",-16,0),I("archer",-21,4),I("horse_archer",-22,-14)],enemy:[I("commander",25,0,{tag:"boss",name:"Dushman xoni"}),I("heavy_cav",22,6),I("spearman",12,0),I("spearman",12,9),I("archer",18,-6),I("swordsman",14,-10)],objective:{type:"kill",text:"Dushman xonini mag‘lub eting"},defeat:{hero:!0}},{id:17,title:"Imperiya chegarasini himoya qilish",difficulty:4,reward:{gold:580,xp:420},enemyName:"O‘rda qo‘shini",desc:"Chegara qo‘rg‘onchasi atrofida mudofaa. 3 daqiqa davomida to‘lqinlarni qaytaring, dushman qo‘rg‘oncha maydonini 20 soniya egallasa, chegara buziladi.",map:{seed:17,hills:.35,time:"day",village:{x:-30,z:-30,n:8}},player:[Lt(-18,0),I("spearman",-12,0),I("spearman",-12,9),I("swordsman",-12,-9),I("archer",-18,6),I("archer",-18,-6),I("heavy_cav",-22,14)],enemy:[I("light_cav",22,10),I("swordsman",22,-4)],waves:[{at:30,side:1,troops:[I("spearman",25,0),I("archer",26,10)]},{at:70,side:1,troops:[I("heavy_cav",25,-12),I("swordsman",25,8)]},{at:115,side:1,troops:[I("elephant",26,0),I("light_cav",24,15),I("light_cav",24,-15)]}],objective:{type:"defend",zone:{x:-15,z:0,r:6},time:180,lose:20,text:"3 daqiqa chegarani ushlab turing"},defeat:{hero:!0}},{id:18,title:"Uch qo‘shin jangi",difficulty:5,reward:{gold:640,xp:460},enemyName:"O‘rda va Qaroqchilar",desc:"Maydonda uch qo‘shin: biz, O‘rda va qaroqchilar to‘dasi. Ular bir-biriga ham dushman — vaziyatdan foydalaning va oxirgi bo‘lib qoling.",map:{seed:18,hills:.35,time:"day",size:{x:36,z:26}},player:[Lt(-28,0),I("spearman",-20,0),I("swordsman",-20,8),I("archer",-24,-6),I("heavy_cav",-22,-14),I("horse_archer",-24,16)],enemy:[I("spearman",20,-12),I("swordsman",24,-6),I("archer",26,-16),I("heavy_cav",18,-20),I("light_cav",18,16,{side:2}),I("swordsman",22,12,{side:2}),I("archer",26,18,{side:2}),I("light_cav",12,20,{side:2})],objective:{type:"rout",text:"Ikkala dushman qo‘shinini yo‘q qiling"},defeat:{hero:!0}},{id:19,title:"Buyuk yurish",difficulty:5,reward:{gold:700,xp:500},enemyName:"O‘rda qo‘shini",desc:"Qo‘shin ta’minot aravalari bilan uzoq yurishga chiqdi. Aravalarni yo‘l oxiridagi qarorgohga yetkazing — yo‘lda pistirmalar kutmoqda.",map:{seed:19,hills:.4,time:"day",size:{x:42,z:24},serai:{x:48,z:0,rot:-Math.PI/2},road:!0},player:[Lt(-36,-4),I("wagon",-34,0,{tag:"vip",path:[[-34,0],[-10,4],[10,-3],[36,0]]}),I("spearman",-30,6),I("swordsman",-30,-7),I("heavy_cav",-36,12),I("horse_archer",-36,-14)],enemy:[I("light_cav",-4,22),I("archer",6,-20)],waves:[{at:30,side:1,troops:[I("swordsman",20,20),I("light_cav",26,-20)]},{at:70,side:1,troops:[I("heavy_cav",36,18),I("spearman",38,0)]},{at:110,side:1,troops:[I("elephant",38,-10),I("light_cav",30,22)]}],objective:{type:"escort",zone:{x:36,z:0,r:7},text:"Ta’minot aravalarini sharqiy qarorgohga yetkazing"},defeat:{vip:!0,hero:!0}},{id:20,title:"Imperiya taqdiri",difficulty:5,reward:{gold:1e3,xp:800},enemyName:"Usmonlilar",desc:"Anqara, 1402-yil. Sulton Boyazid qo‘shini Çubuk Ovasida. Yanicharlar, sipohiylar va Bolqon ittifoqchilarini yenging, Sultonni mag‘lub eting.",map:{seed:20,hills:.35,time:"dusk",size:{x:42,z:28},village:{x:40,z:40,n:6}},player:[Lt(-32,0),I("horse_archer",-24,14),I("horse_archer",-24,-14),I("heavy_cav",-26,7),I("heavy_cav",-26,-7),I("elephant",-22,0),I("spearman",-20,6),I("swordsman",-20,-6),I("archer",-28,0)],enemy:[I("commander",34,0,{tag:"boss",name:"Sulton Boyazid"}),I("spearman",22,0,{name:"Yanicharlar"}),I("spearman",22,9,{name:"Yanicharlar"}),I("archer",26,0,{name:"Yanichar kamonchilari"}),I("heavy_cav",24,18,{name:"Sipohiylar"}),I("heavy_cav",24,-18,{name:"Sipohiylar"}),I("swordsman",22,-9,{name:"Bolqon ittifoqchilari"}),I("light_cav",28,-24,{name:"Bolqon otliqlari"}),I("swordsman",30,6,{name:"Sulton soqchilari"})],objective:{type:"kill",alsoRout:!0,text:"Sultonni mag‘lub eting va qo‘shinini tor-mor qiling"},defeat:{hero:!0}}],pc=s=>Zi.find(e=>e.id===s),fu=new R(0,-9.8,0),ra=()=>new R,Zs=s=>(s.x=bn.clamp(s.x,-Pe.x,Pe.x),s.z=bn.clamp(s.z,-Pe.z,Pe.z),s),Xo=["line","block","wedge"],Od={line:"Qator",block:"To‘rtburchak",wedge:"Pona"};function aa(s,e,t){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*Math.min(1,t)}class sM{constructor(e,t,n,i,r,a){this.scene=e,this.ui=t,this.q=n,this.m=i,this.mods=r,this.troops=[],this.arrows=[],this.pickables=[],this.waves=(i.waves||[]).map(h=>({...h,done:!1})),this.phase="deploy",this.time=0,this.aiTimer=.5,this.objTimer=0,this.selected=-1,this.holdT=0,this.loseT=0,this.kills=0,this.losses=0,this.result=null,this.statusText="",this.renderer=new Dd(e,n),this.fort=uc();const o=new Mt(.016,.016,.95,5);o.rotateX(Math.PI/2),this.arrowMesh=new Gn(o,new it({color:4862496,roughness:.8}),900),this.arrowMesh.instanceMatrix.setUsage(er),this.arrowMesh.frustumCulled=!1,this.arrowMesh.count=0,e.add(this.arrowMesh),this.ring=new Ae(new Aa(.965,1,96),new Vn({color:15976794,transparent:!0,opacity:.6,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,e.add(this.ring);const c=i.objective.zone;c&&(this.zoneMesh=new Ae(new Aa(c.r-.25,c.r,72),new Vn({color:i.objective.type==="defend"?7320575:16765803,transparent:!0,opacity:.7,depthWrite:!1})),this.zoneMesh.rotation.x=-Math.PI/2,this.zoneMesh.position.set(c.x,Fe(c.x,c.z)+.15,c.z),e.add(this.zoneMesh));const l=iM[i.difficulty]||1;for(const h of i.player)this.spawn(h,0,1);this.extraRegiments(a);for(const h of i.enemy)this.spawn(h,h.side??1,l);this.diff=l,this.ui.msg("Joylashtirish: bo‘linmani tanlab, yangi joyini ko‘rsating. Tayyor bo‘lsangiz — «Jangni boshlash».")}spawn(e,t,n,i=!1){var y;const r=Dn[e.type],a=t===0&&!((y=e.tag)!=null&&y.startsWith("vip"))&&e.tag!=="gate",o=this.mods,c=t===0&&this.rosterRecruits&&this.rosterRecruits[e.type]||0,l=Math.max(1,r.n+(r.structure||r.passive||e.type==="commander"?0:c*2));let h=r.hp*3*(l/r.n),u=r.dmg,d=r.armor,f=r.shield,g=r.range||0,v=r.run,m=r.walk,p=r.charge||1;t===0&&o&&!r.structure?(h*=o.hp,u*=o.dmg*(r.ranged?o.arrow:1)*(r.mounted?o.horseDmg:1),d=Math.min(.75,d+o.armor),f=Math.min(.7,f+(f>0?o.shield:0)),g*=o.range,r.mounted&&(v*=o.horseSpeed,m*=o.horseSpeed),p*=o.charge):t!==0&&(h*=n,u*=n);const _=this.troops.length,x={id:_,typeKey:e.type,type:r,side:t,name:e.name||(e.tag==="hero"?"Sarkarda (siz)":r.name),tag:e.tag||null,hp:h,maxHp:h,dmg:u,armor:d,shield:f,range:g,run:v,walk:m,charge:p,isPlayer:a,pos:new R(e.at[0],0,e.at[1]),spawnAt:new R(e.at[0],0,e.at[1]),heading:t===0?Math.PI/2:-Math.PI/2,target:-1,moving:!1,ordered:!1,dest:ra(),order:e.hold?"hold":"free",formation:(r.mounted,"line"),cooldown:Math.random(),travelled:0,dead:!1,prev:ra(),captive:!!e.captive,path:e.path?e.path.map(([A,w])=>new R(A,0,w)):null,pathIdx:1,stay:!!e.stay,anchor:new R(e.at[0],0,e.at[1]),n:l};return e.type==="gate"&&this.fort&&(x.pos.set(this.fort.gx,0,0),x.heading=this.fort.gateSide<0?-Math.PI/2:Math.PI/2),r.structure&&e.type==="tent"&&(x.heading=Math.random()*6),x.path&&(x.heading=Math.atan2(x.path[1].x-x.path[0].x,x.path[1].z-x.path[0].z)),this.layout(x),x.soldiers=x.slots.map((A,w)=>{const E=new fc(x,w);return E.pos.copy(this.slotWorld(x,w)),E.yaw=x.heading,i&&(E.pos.y=0),E}),x.hit=new Ae(new Mt(x.radius,x.radius,r.elephant?5:r.structure?4.5:3.4,12),new Vn({visible:!1})),x.hit.userData.troop=_,this.scene.add(x.hit),this.pickables.push(x.hit),this.troops.push(x),(r.structure||e.type==="wagon")&&this.renderer.addStructure(x),x}extraRegiments(e){var r;if(!e)return;this.rosterRecruits=e.recruits;const t=this.troops.filter(a=>a.side===0&&a.isPlayer),n=Math.min(...t.map(a=>a.pos.x))-5;let i=0;for(const[a,o]of Object.entries(e.regiments||{}))for(let c=0;c<o;c++){const l=(i%2?1:-1)*Math.ceil(i/2)*7;i++,this.spawn({type:a,at:[Math.max(-Pe.x+2,n),bn.clamp(l,-Pe.z+3,Pe.z-3)]},0,1)}for(const a of t){const o=((r=e.recruits)==null?void 0:r[a.typeKey])||0;if(!o||a.type.passive||a.typeKey==="commander")continue;const c=o*2,l=a.maxHp/a.n;a.n+=c,a.maxHp+=l*c,a.hp=a.maxHp,this.layout(a);for(let h=a.soldiers.length;h<a.n;h++){const u=new fc(a,h);u.pos.copy(this.slotWorld(a,h)),u.yaw=a.heading,a.soldiers.push(u)}a.hit.geometry.dispose(),a.hit.geometry=new Mt(a.radius,a.radius,3.4,12)}}layout(e){const t=e.type,n=e.n,i=[];if(t.structure){i.push(ra()),e.slots=i,e.radius=t.typeKey==="gate"||e.typeKey==="gate"?3.2:2.8;return}const r=t.elephant?5:t.mounted?2.3:e.typeKey==="wagon"?3.2:1.25,a=t.elephant?5:t.mounted?3.2:e.typeKey==="wagon"?4.5:1.35,o=e.formation;if(e.typeKey==="wagon")for(let c=0;c<n;c++)i.push(new R(0,0,-c*a));else if(o==="wedge"){let c=0,l=0;for(;c<n;){for(let u=0;u<=l&&c<n;u++,c++)i.push(new R((u-l/2)*r,0,-l*a));l++}const h=i.reduce((u,d)=>u+d.z,0)/n;i.forEach(u=>u.z-=h)}else{const c=o==="block"?Math.ceil(Math.sqrt(n)):t.elephant?2:t.mounted?Math.min(4,n):Math.min(8,Math.ceil(n/2)),l=Math.ceil(n/c);for(let h=0;h<n;h++){const u=h%c,d=Math.floor(h/c);i.push(new R((u-(c-1)/2)*r+(Math.random()-.5)*.25,0,((l-1)/2-d)*a+(Math.random()-.5)*.25))}}e.slots=i,e.radius=Math.max(...i.map(c=>Math.hypot(c.x,c.z)))+(t.elephant?2.2:t.mounted?1.4:e.typeKey==="wagon"?1.6:.8)}slotWorld(e,t){const n=e.slots[t]||e.slots[0],i=Math.cos(e.heading),r=Math.sin(e.heading);return new R(e.pos.x+n.x*i+n.z*r,0,e.pos.z-n.x*r+n.z*i)}start(){var e,t;this.phase==="deploy"&&(this.phase="battle",this.aiTimer=.5,this.troops.forEach(n=>n.travelled=0),this.ui.msg("Jang boshlandi! Buyruqsiz bo‘linmalar yaqinlashgan dushmanga o‘zi zarba beradi."),(t=(e=this.ui).haptic)==null||t.call(e,"heavy"))}select(e){this.selected=e,this.ui.update(this)}hostile(e,t){return e.side!==t.side}alive(e){return!e.dead}combat(e){return!e.dead&&!e.type.passive}tapTroop(e){var i,r;if(this.phase==="over")return;const t=this.troops[e];if(!t||t.dead)return;const n=this.troops[this.selected];if(t.side!==0&&n&&n.isPlayer&&!n.dead){if(this.phase==="deploy")return this.ui.msg("Avval jangni boshlang — hozir faqat joylashtirish.");this.attack(n,t,!0),(r=(i=this.ui).haptic)==null||r.call(i,"medium");return}if(t.side===0&&!t.isPlayer){this.ui.msg(`${t.name} — himoya qilinadigan bo‘linma.`);return}this.select(e),this.ui.msg(t.side===0?`${t.name} tanlandi. Maydonga bosing — yuradi, dushmanga bosing — hujum.`:`${t.name} — dushman (${t.type.kind}), kuch ${Math.round(100*t.hp/t.maxHp)}%.`)}tapGround(e){if(this.phase==="over")return;const t=this.troops[this.selected];if(!(!t||!t.isPlayer||t.dead)){if(this.phase==="deploy"&&e.distanceTo(t.spawnAt)>14)return this.ui.msg("Joylashtirishda bo‘linma boshlang‘ich joyidan 14 m dan uzoqqa ketolmaydi.");this.moveTo(t,e,!0),this.phase==="deploy"&&(t.pos.copy(Zs(e.clone().setY(0))),t.moving=!1,t.spawnAt.copy(t.spawnAt)),this.ui.msg(`${t.name} ko‘rsatilgan joyga yurmoqda.`)}}moveTo(e,t,n){e.target=-1,e.dest.copy(Zs(t.clone().setY(0))),e.moving=!0,e.ordered=n,n&&e.order==="charge"&&(e.order="free")}attack(e,t,n){if(!this.hostile(e,t)||e.dead||t.dead||e.type.passive)return;const i=this.gate();i&&!i.dead&&i.side!==e.side&&t!==i&&ln(t.pos.x,t.pos.z)&&!ln(e.pos.x,e.pos.z)&&!e.type.ranged&&(t=i),e.target=t.id,e.moving=!0,e.ordered=n,n&&this.ui.msg(`${e.name} → ${t.name}: hujum!`)}gate(){return this.troops.find(e=>e.typeKey==="gate")}orderCharge(e){const t=this.troops[e];if(!(t!=null&&t.isPlayer)||t.dead||this.phase!=="battle")return;t.order="charge";const n=this.nearestEnemy(t,999);n>=0&&this.attack(t,this.troops[n],!0)}orderHold(e){const t=this.troops[e];!(t!=null&&t.isPlayer)||t.dead||(t.order=t.order==="hold"?"free":"hold",t.target=-1,t.moving=!1,t.ordered=!1,this.ui.msg(t.order==="hold"?`${t.name}: joyida turadi.`:`${t.name}: erkin jang qiladi.`))}cycleFormation(e){const t=this.troops[e];!(t!=null&&t.isPlayer)||t.dead||t.type.elephant||(t.formation=Xo[(Xo.indexOf(t.formation)+1)%Xo.length],this.layout(t),t.hit.geometry.dispose(),t.hit.geometry=new Mt(t.radius,t.radius,3.4,12),this.ui.msg(`${t.name}: saf — ${Od[t.formation]}.`))}allCharge(){if(this.phase==="battle"){for(const e of this.troops)if(e.isPlayer&&!e.dead&&e.tag!=="hero"){e.order="charge";const t=this.nearestEnemy(e,999);t>=0&&this.attack(e,this.troops[t],!1)}this.ui.msg("Butun qo‘shin hujumga! (Sarkarda ortda qoladi)")}}nearestEnemy(e,t,n){let i=-1,r=t;for(const a of this.troops){if(!this.hostile(e,a)||a.dead||a.captive||n&&!n(a))continue;const o=a.pos.distanceTo(e.pos)-a.radius;o<r&&(r=o,i=a.id)}return i}update(e,t,n){const i=this.phase==="battle";i&&(this.time+=e,this.ai(e),this.spawnWaves());for(const a of this.troops){if(a.dead){a.soldiers.forEach(c=>{c.dead&&(c.deathT+=e)});continue}a.prev.copy(a.pos),a.cooldown-=e;let o=!1;if(a.type.structure){a.soldiers[0].state="idle";continue}if(a.typeKey==="wagon"){this.wagon(a,e,i),this.formSoldiers(a,e,t);continue}if(a.captive&&(this.captive(a,i),a.captive)){this.formSoldiers(a,e,t);continue}if(i&&a.target<0&&!(a.moving&&a.ordered)&&!a.type.passive){const c=a.order==="hold"?a.type.ranged?a.range:a.radius+4:a.order==="charge"?999:a.type.ranged?a.range+2:9,l=this.nearestEnemy(a,c);l>=0?this.attack(a,this.troops[l],!1):a.order==="hold"&&a.side!==0&&a.pos.distanceTo(a.anchor)>2&&(a.dest.copy(a.anchor),a.moving=!0)}if(i&&a.target>=0){const c=this.troops[a.target];if(c.dead)a.target=-1,a.moving=!1,a.ordered=!1;else{const l=c.pos.clone().sub(a.pos);l.y=0;const h=l.length(),u=a.type.ranged?Math.min(a.range*.8,22):a.radius+c.radius-1.2;a.order==="hold"&&(a.type.ranged?h>a.range:h>a.radius+c.radius+2)?(a.target=-1,a.moving=!1):a.type.kite&&h<9&&c.target===a.id&&!c.type.ranged?(a.dest.copy(Zs(a.pos.clone().addScaledVector(l.normalize(),-10))),a.moving=!0):h>(a.type.ranged?a.range:u+.4)?a.order==="hold"?(a.target=-1,a.moving=!1):(a.moving=!0,a.dest.copy(c.pos).addScaledVector(l.normalize(),-u)):(a.moving=!1,o=!0,a.heading=aa(a.heading,Math.atan2(l.x,l.z),e*3),a.cooldown<=0&&this.strike(a,c))}}a.moving?this.step(a,e):a.travelled=Math.max(0,a.travelled-e*5),a.state=a.moving?a.type.mounted||a.target>=0?"run":"walk":o?a.type.ranged?"shoot":"attack":"idle",this.formSoldiers(a,e,t)}this.separate(),this.updateArrows(e);for(const a of this.troops)a.hit.position.set(a.pos.x,Fe(a.pos.x,a.pos.z)+1.6,a.pos.z);this.renderer.update(e,t,n,this.troops);const r=this.troops[this.selected];this.ring.visible=!!r&&!r.dead,this.ring.visible&&(this.ring.position.set(r.pos.x,Fe(r.pos.x,r.pos.z)+.1,r.pos.z),this.ring.scale.setScalar(r.radius+.6),this.ring.material.color.set(r.side===0?15976794:14701135)),this.zoneMesh&&(this.zoneMesh.material.opacity=.45+Math.sin(t*3)*.25),i&&(this.objTimer-=e,this.objTimer<=0&&(this.objTimer=.25,this.checkObjectives(.25)))}step(e,t){const n=this.steerPoint(e,e.dest),i=n.clone().sub(e.pos);i.y=0;const r=i.length();if(r<.4){n===e.dest&&(e.moving=!1,e.ordered=!1);return}let o=e.type.mounted||e.target>=0||e.order==="charge"?e.run:e.walk;Py(e.pos.x,e.pos.z)&&(o*=.42);const c=Math.min(r,o*t),l=e.pos.clone().addScaledVector(i.normalize(),c);if(this.blocked(e.pos,l,e.side)){e.side!==0&&!e.ordered&&(e.moving=!1);return}e.pos.copy(l),e.travelled+=c,e.heading=aa(e.heading,Math.atan2(i.x,i.z),t*2.5)}gateOpen(e){const t=this.gate();return!t||t.dead||t.side===e}steerPoint(e,t){const n=this.fort;if(!n)return t;const i=ln(e.pos.x,e.pos.z),r=ln(t.x,t.z);if(i===r)return t;const a=new R(n.gx+n.gateSide*3.5,0,0),o=new R(n.gx-n.gateSide*3.5,0,0),c=this.gateOpen(e.side),l=Math.abs(e.pos.z)<2.6&&e.pos.x>=Math.min(a.x,o.x)-.5&&e.pos.x<=Math.max(a.x,o.x)+.5;return i?(l||e.pos.distanceTo(o)<1.2)&&c?a:o:(l||e.pos.distanceTo(a)<1.2)&&c?o:a}blocked(e,t,n){const i=this.fort;if(!i)return!1;const r=ln(e.x,e.z,-.7),a=ln(t.x,t.z,-.7);return r===a?!1:!(this.gateOpen(n)&&Math.abs(t.z)<2.6&&Math.abs(t.x-i.gx)<3.6)}formSoldiers(e,t,n){e.soldiers.forEach((a,o)=>{if(a.dead){a.deathT+=t;return}const c=this.slotWorld(e,o);e.state==="attack"&&c.add(new R(Math.sin(e.heading),0,Math.cos(e.heading)).multiplyScalar(.6+Math.sin(n*2+o)*.4)),a.pos.lerp(c,1-Math.exp(-t*(e.moving?6:3))),a.yaw=aa(a.yaw,e.heading,t*4),a.setState(e.state)});const i=Math.max(1,Math.ceil(e.soldiers.length*Math.max(0,e.hp)/e.maxHp));let r=0;for(const a of e.soldiers)a.dead||r++;for(;r>i;){const a=e.soldiers.filter(o=>!o.dead);a[Math.floor(Math.random()*a.length)].die(),r--,e.side!==0?this.kills++:this.losses++}}wagon(e,t,n){if(e.state="idle",!n||e.stay||!e.path)return;const r=e.path[Math.min(e.pathIdx,e.path.length-1)].clone().sub(e.pos);if(r.y=0,r.length()<1&&e.pathIdx<e.path.length-1){e.pathIdx++;return}r.length()<.5||(e.pos.addScaledVector(r.normalize(),Math.min(r.length(),e.walk*t)),e.heading=aa(e.heading,Math.atan2(r.x,r.z),t*1.5),e.state="walk")}captive(e,t){var i,r;if(!t)return;if(this.nearestEnemy(e,9)<0){e.captive=!1,e.order="free",e.isPlayer=!1;const a=this.m.objective.zone;a&&(e.dest.set(a.x,0,a.z),e.moving=!0,e.ordered=!0),this.ui.msg(`${e.name} ozod qilindi! Uni qarorgohga kuzatib boring.`),(r=(i=this.ui).haptic)==null||r.call(i,"success")}}separate(){const e=this.troops;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){const i=e[t],r=e[n];if(i.dead||r.dead)continue;const a=r.pos.clone().sub(i.pos);a.y=0;const o=a.length(),c=(i.radius+r.radius)*.72;if(o>=c)continue;const l=o>.01?a.divideScalar(o):new R(1,0,0),h=(c-o)*.5,u=p=>p.type.structure?0:p.type.elephant?.3:1,d=u(i),f=u(r),g=d+f;if(!g)continue;const v=Zs(i.pos.clone().addScaledVector(l,-h*2*d/g)),m=Zs(r.pos.clone().addScaledVector(l,h*2*f/g));this.blocked(i.pos,v,i.side)||i.pos.copy(v),this.blocked(r.pos,m,r.side)||r.pos.copy(m)}}auraOf(e){for(const t of this.troops)if(t.typeKey==="commander"&&!t.dead&&!t.captive&&t.side===e.side&&t!==e&&t.pos.distanceTo(e.pos)<(t.type.aura||14))return 1+(e.side===0?this.mods.aura:.15);return 1}aliveFrac(e){let t=0;for(const n of e.soldiers)n.dead||t++;return t/e.soldiers.length}strike(e,t){const n=e.type;if(e.cooldown=n.ranged?2.6:n.elephant?2.4:n.mounted?1.9:2,n.ranged){this.volley(e,t);return}let i=e.dmg*(.4+.6*this.aliveFrac(e))*this.auraOf(e),r="";n.mounted&&e.travelled>8&&(i*=e.charge,r=" Otliq zarbasi!"),n.antiCav&&(t.type.mounted||t.type.elephant)&&(i*=n.antiCav),n.fear&&t.type.mounted&&(i*=n.fear),t.type.structure&&(i*=n.elephant?2.2:1),e.travelled=0;let a=!1;t.shield>0&&Math.random()<t.shield*.6&&(i*=.5,a=!0),this.hit(t,i*(1-t.armor)*(.8+Math.random()*.4),e),(e.side===0||t.side===0)&&this.ui.msg(`${e.name} zarba berdi.${r}${a?" Qalqon zarbani yumshatdi.":""}`),!t.dead&&t.target<0&&!(t.moving&&t.ordered)&&!t.type.passive&&t.order!=="hold"?this.attack(t,e,!1):!t.dead&&t.target<0&&t.order==="hold"&&!t.type.passive&&this.attack(t,e,!1)}volley(e,t){const n=e.soldiers.filter(a=>!a.dead),i=e.dmg*1.15/e.soldiers.length*this.auraOf(e),r=t.soldiers.filter(a=>!a.dead);n.forEach((a,o)=>{if(this.arrows.length>850)return;const c=a.pos.clone();c.y=Fe(c.x,c.z)+(e.type.mounted?2.4:1.6);const l=r.length?r[Math.floor(Math.random()*r.length)]:t.soldiers[0],h=.6+c.distanceTo(l.pos)*.035,u=l.pos.clone().add(new R((Math.random()-.5)*h,0,(Math.random()-.5)*h));u.y=Fe(u.x,u.z)+(t.type.mounted?1.6:t.type.elephant?2.2:1.1);const d=bn.clamp(c.distanceTo(u)/23,.55,1.7),f=u.clone().sub(c).divideScalar(d).addScaledVector(fu,-.5*d);this.arrows.push({p:c,v:f,t:-o*.05,life:d*1.4,dmg:i,a:e,d:t,stuck:0})})}updateArrows(e){const t=new Me,n=new Ct,i=new R(1,1,1),r=new R(0,0,1),a=ra();let o=0;for(let c=this.arrows.length-1;c>=0;c--){const l=this.arrows[c];if(l.t<0){l.t+=e;continue}if(l.stuck){if(l.stuck+=e,l.stuck>5){this.arrows.splice(c,1);continue}}else{l.t+=e,l.v.addScaledVector(fu,e),l.p.addScaledVector(l.v,e);const h=Fe(l.p.x,l.p.z);if(l.p.y<=h+.05||l.t>l.life)l.p.y=Math.max(l.p.y,h+.05),l.stuck=1e-4,this.arrowLand(l);else if(l.t>l.life*.5){for(const u of l.d.soldiers)if(!u.dead&&Math.abs(u.pos.x-l.p.x)<.6&&Math.abs(u.pos.z-l.p.z)<.6&&l.p.y-Fe(u.pos.x,u.pos.z)<(l.d.type.elephant?3.6:l.d.type.mounted?2.6:1.9)){l.stuck=1e-4,this.arrowHit(l,l.d);break}}}o<900&&(a.copy(l.v).normalize(),n.setFromUnitVectors(r,a),t.compose(l.p,n,i),this.arrowMesh.setMatrixAt(o++,t))}this.arrowMesh.count=o,this.arrowMesh.instanceMatrix.needsUpdate=!0}arrowLand(e){for(const t of this.troops)if(!(t.dead||!this.hostile(e.a,t))&&Math.hypot(t.pos.x-e.p.x,t.pos.z-e.p.z)<t.radius){this.arrowHit(e,t);return}}arrowHit(e,t){if(e.done||t.dead)return;e.done=!0;let n=e.dmg*(t.type.arrowResist||1)*(t.type.structure?.3:1);t.shield>0&&Math.random()<t.shield&&(n*=.25),this.hit(t,n*(1-t.armor*.7),e.a),!t.dead&&t.target<0&&!(t.moving&&t.ordered)&&!t.type.passive&&this.attack(t,e.a,!1)}hit(e,t,n){e.dead||(e.hp-=Math.max(.5,t),e.hp<=0&&this.kill(e),this.ui.dirty=!0)}kill(e){var t,n;e.hp=0,e.dead=!0,e.moving=!1,e.target=-1,e.soldiers.forEach(i=>{i.dead||(i.die(),e.side!==0?this.kills++:this.losses++)}),this.troops.forEach(i=>{i.target===e.id&&(i.target=-1,i.moving=!1,i.ordered=!1)}),this.selected===e.id&&(this.selected=-1),e.type.structure&&this.renderer.structureDestroyed(e),this.ui.msg(e.typeKey==="gate"?"Darvoza buzildi!":e.type.structure?`${e.name} yo‘q qilindi.`:`${e.name} safdan chiqdi.`),e.side===0&&(e.tag==="hero"||e.tag==="vip")&&((n=(t=this.ui).haptic)==null||n.call(t,"error"))}ai(e){if(this.aiTimer-=e,this.aiTimer>0)return;this.aiTimer=2;const t=this.gate();for(const n of this.troops){if(n.side===0||n.dead||n.type.passive||n.order==="hold")continue;let i=-1,r=1/0;for(const o of this.troops){if(!this.hostile(n,o)||o.dead||o.captive||o.type.structure&&o.typeKey!=="gate")continue;let c=o.pos.distanceTo(n.pos);n.type.mounted&&o.type.ranged&&(c-=10),n.type.antiCav&&(o.type.mounted||o.type.elephant)&&(c-=6),o.hp<o.maxHp*.35&&(c-=5),o.tag==="vip"&&(c-=9),o.side!==0&&(c+=4),c<r&&(r=c,i=o.id)}if(i<0)continue;if(n.target>=0&&n.target!==i&&!this.troops[n.target].dead){const o=this.troops[n.target].pos.distanceTo(n.pos);if(o<8||r>o-5)continue}const a=this.troops[i];if(t&&!t.dead&&t.side!==n.side&&ln(a.pos.x,a.pos.z)&&!n.type.ranged){this.attack(n,t,!1);continue}this.attack(n,a,!1)}}spawnWaves(){var e,t;for(const n of this.waves)if(!(n.done||this.time<n.at)){n.done=!0;for(const i of n.troops){const r=this.spawn(i,n.side??1,this.diff,!0);this.aiTimer=0,r.order="charge"}this.ui.msg("Yangi dushman qo‘shini yaqinlashmoqda!"),(t=(e=this.ui).haptic)==null||t.call(e,"warning"),this.ui.dirty=!0}}counts(){let e=0,t=0;for(const n of this.troops){if(n.dead||n.type.structure||n.captive)continue;const i=n.soldiers.filter(r=>!r.dead).length;n.side===0?e+=i:t+=i}return{own:e,foe:t}}strength(e){let t=0,n=0;for(const i of this.troops)(e===0?i.side===0:i.side!==0)&&!i.type.structure&&!i.type.passive&&(t+=Math.max(0,i.hp),n+=i.maxHp);return n?Math.round(100*t/n):0}inZone(e,t){return Math.hypot(e.pos.x-t.x,e.pos.z-t.z)<t.r+e.radius*.5}checkObjectives(e){const t=this.m.objective,n=this.m.defeat||{},i=this.troops.filter(u=>u.side!==0&&this.combat(u)),r=this.waves.some(u=>!u.done),a=this.troops.filter(u=>u.isPlayer&&!u.dead),o=this.troops.filter(u=>u.tag==="vip"),c=this.troops.find(u=>u.tag==="hero"&&u.side===0);let l=!1,h=null;switch(this.statusText="",a.length||(h="Qo‘shiningiz tor-mor bo‘ldi."),n.hero&&(c!=null&&c.dead)&&(h="Sarkarda halok bo‘ldi."),n.vip&&o.some(u=>u.dead)&&(h=o[0].typeKey==="wagon"?"Karvon yo‘q qilindi.":`${o[0].name} halok bo‘ldi.`),n.timeLimit&&this.time>n.timeLimit&&(h="Vaqt tugadi."),n.timeLimit&&(this.statusText=`Vaqt: ${As(Math.max(0,n.timeLimit-this.time))}`),t.type){case"rout":l=!i.length&&!r;break;case"destroy":{const u=this.troops.filter(f=>f.tag==="target"),d=u.filter(f=>!f.dead).length;l=d===0,this.statusText=`Qoldi: ${d} / ${u.length}`+(this.statusText?" • "+this.statusText:"");break}case"kill":{const u=this.troops.find(d=>d.tag==="boss");l=(u==null?void 0:u.dead)&&(!t.alsoRout||!i.length&&!r),u&&!u.dead?this.statusText=`${u.name}: ${Math.round(100*u.hp/u.maxHp)}%`:t.alsoRout&&(this.statusText=`Qolgan dushman: ${this.counts().foe}`);break}case"escort":{const u=o.filter(f=>!f.dead);l=u.length>0&&u.every(f=>!f.captive&&this.inZone(f,t.zone));const d=u[0];d&&(this.statusText=d.captive?"Asir: qo‘riqchilarni yo‘q qiling":`Manzilgacha: ${Math.round(Math.max(0,Math.hypot(d.pos.x-t.zone.x,d.pos.z-t.zone.z)-t.zone.r))} m`);break}case"survive":l=this.time>=t.time,this.statusText=`Bardosh: ${As(Math.max(0,t.time-this.time))}`;break;case"hold":{const u=this.troops.some(f=>f.side===0&&this.combat(f)&&this.inZone(f,t.zone)),d=i.some(f=>this.inZone(f,t.zone));u&&!d?this.holdT+=e:d&&(this.holdT=Math.max(0,this.holdT-e*2)),l=this.holdT>=t.time,this.statusText=`Ushlab turish: ${Math.floor(this.holdT)} / ${t.time} s`;break}case"defend":{const u=this.troops.some(f=>f.side===0&&this.combat(f)&&this.inZone(f,t.zone));i.some(f=>this.inZone(f,t.zone))&&!u?this.loseT+=e:this.loseT=Math.max(0,this.loseT-e),this.loseT>=t.lose&&(h="Dushman mudofaa maydonini egalladi."),l=this.time>=t.time||!i.length&&!r,this.statusText=`Bardosh: ${As(Math.max(0,t.time-this.time))}`+(this.loseT>0?` • Xavf: ${Math.floor(this.loseT)}/${t.lose} s`:"");break}}h?this.finish(!1,h):l&&this.finish(!0,"Missiya bajarildi!")}finish(e,t){this.phase!=="over"&&(this.phase="over",this.result={won:e,reason:t},this.ui.msg(e?`G‘alaba! ${t}`:`Mag‘lubiyat: ${t}`),this.ui.result(this,e,t))}dispose(){this.renderer.dispose(this.troops);for(const e of this.troops)this.scene.remove(e.hit),e.hit.geometry.dispose(),e.hit.material.dispose();for(const e of[this.arrowMesh,this.ring,this.zoneMesh])e&&(this.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.troops=[],this.arrows=[]}}const As=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,Fd="tc_progress_v1",mc=()=>({gold:300,xp:0,level:1,skillPoints:0,completed:{},upgrades:Object.fromEntries(Object.keys(Pa).map(s=>[s,0])),skills:Object.fromEntries(Object.keys(Nd).map(s=>[s,0])),regiments:Object.fromEntries(ys.map(s=>[s,0])),recruits:Object.fromEntries(ys.map(s=>[s,0])),settings:{quality:"auto",haptics:!0,sensitivity:1,names:!0},stats:{battles:0,wins:0,kills:0}});let qe=rM();function rM(){try{const s=localStorage.getItem(Fd);if(s){const e=JSON.parse(s),t=mc();return{...t,...e,upgrades:{...t.upgrades,...e.upgrades},skills:{...t.skills,...e.skills},regiments:{...t.regiments,...e.regiments},recruits:{...t.recruits,...e.recruits},settings:{...t.settings,...e.settings},stats:{...t.stats,...e.stats}}}}catch{}return mc()}function Xn(){try{localStorage.setItem(Fd,JSON.stringify(qe))}catch{}}const It=()=>qe;function aM(){qe=mc(),Xn()}const gc=s=>250*s*(s+1)/2,zd=10;function pu(s){qe.xp+=s;let e=0;for(;qe.level<zd&&qe.xp>=gc(qe.level);)qe.level++,qe.skillPoints++,e++;return e}const jo=s=>s===1||!!qe.completed[s-1],oM=()=>Object.values(qe.completed).reduce((s,e)=>s+e,0),mu=()=>(Zi.find(s=>!qe.completed[s.id])||Zi[Zi.length-1]).id;function cM(s,e,t,n){if(qe.stats.battles++,qe.stats.kills+=n,!e){const h=Math.round(s.reward.xp*.25),u=pu(h);return Xn(),{gold:0,xp:h,stars:0,ups:u,first:!1}}qe.stats.wins++;const i=t>=70?3:t>=40?2:1,r=!qe.completed[s.id],a=(r?1:.35)*(1+.1*qe.skills.logistics),o=Math.round(s.reward.gold*a*(.8+.1*i)),c=Math.round(s.reward.xp*(r?1:.4));qe.gold+=o,qe.completed[s.id]=Math.max(qe.completed[s.id]||0,i);const l=pu(c);return Xn(),{gold:o,xp:c,stars:i,ups:l,first:r}}function lM(s){const e=qe.upgrades[s];if(e>=Ki)return"max";const t=Ud(s,e);return qe.gold<t?"gold":(qe.gold-=t,qe.upgrades[s]++,Xn(),"ok")}const kd=s=>Math.round(Dn[s].cost*2.5*(1+qe.regiments[s])),Bd=s=>Math.round(Dn[s].cost*.6*(1+qe.recruits[s]*.5)),da=2,fa=3;function hM(s){if(qe.regiments[s]>=da)return"max";const e=kd(s);return qe.gold<e?"gold":(qe.gold-=e,qe.regiments[s]++,Xn(),"ok")}function uM(s){if(qe.recruits[s]>=fa)return"max";const e=Bd(s);return qe.gold<e?"gold":(qe.gold-=e,qe.recruits[s]++,Xn(),"ok")}function dM(s){return qe.skillPoints<1?"points":qe.skills[s]>=Ki?"max":(qe.skillPoints--,qe.skills[s]++,Xn(),"ok")}function Hd(){const s=qe.upgrades,e=qe.skills;return{dmg:1+.08*s.weapons,armor:.07*s.armor,hp:(1+.06*s.armor)*(1+.04*e.tactics),horseSpeed:1+.06*s.horses,horseDmg:1+.1*s.horses,arrow:1+.08*s.archery,range:1+.06*s.archery,shield:.05*s.shields,aura:.15+.05*e.leadership,charge:1+.08*e.charge,heroLevel:qe.level}}const ht=s=>document.querySelector(s),In=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),gu={day:"Kunduz",dusk:"Shom",dawn:"Tong",night:"Tun"},fM={rout:"Tor-mor qilish",destroy:"Yo‘q qilish",kill:"Sarkardani yengish",escort:"Kuzatib borish",survive:"Bardosh berish",hold:"Egallab turish",defend:"Mudofaa"},$o=(s,e=3)=>'<span class="stars">'+"★".repeat(s)+"<i>"+"★".repeat(e-s)+"</i></span>",Ti=s=>`<b class="gold">◈ ${s}</b>`;class pM{constructor(e,t){this.camera=e,this.app=t,this.speed=1,this.paused=!1,this.tags=[],this.dirty=!0,this.v=new R,this.screen="home",document.addEventListener("click",n=>this.onClick(n)),document.addEventListener("input",n=>this.onInput(n))}haptic(e="light"){var n,i,r,a;if(!It().settings.haptics)return;const t=(i=(n=window.Telegram)==null?void 0:n.WebApp)==null?void 0:i.HapticFeedback;t&&(["success","warning","error"].includes(e)?(r=t.notificationOccurred)==null||r.call(t,e):(a=t.impactOccurred)==null||a.call(t,e))}loading(e,t){const n=ht("#loading");if(n){if(e==null){n.classList.add("hide"),setTimeout(()=>n.remove(),600);return}ht("#loading .txt").textContent=e,t!=null&&(ht("#loading .bar i").style.width=`${Math.round(t*100)}%`)}}toast(e){const t=ht("#toast");t.textContent=e,t.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>t.classList.remove("on"),2200)}msg(e){this.lastMsg=e;const t=ht("#msg");t&&(t.textContent=e,t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}showMenu(e="home"){var t,n,i,r;this.screen=e,document.body.classList.add("in-menu"),document.body.classList.remove("in-battle"),ht("#hud").classList.add("hide"),ht("#menu").classList.remove("hide"),ht("#tags").innerHTML="",this.renderMenu(),(r=(i=(n=(t=window.Telegram)==null?void 0:t.WebApp)==null?void 0:n.BackButton)==null?void 0:i[e==="home"?"hide":"show"])==null||r.call(i)}renderMenu(){var o;const e=It(),t=e.level>1?gc(e.level-1):0,n=gc(e.level),i=e.level>=zd?100:Math.round(100*(e.xp-t)/(n-t));ht("#menuTop").innerHTML=`<div class="who"><b>Sarkarda</b><span>Daraja ${e.level}${e.skillPoints?` • <em>${e.skillPoints} mahorat ochkosi</em>`:""}</span><div class="xp"><i style="width:${i}%"></i></div></div>
      <div class="res">${Ti(e.gold)}<b class="st">★ ${oM()}</b></div>`;const r=[["home","Bosh sahifa","⌂"],["campaign","Kampaniya","⚑"],["battle","Jang","⚔"],["army","Qo‘shin","⛨"],["shop","Do‘kon","◈"],["upgrade","Rivojlantirish","⇮"],["settings","Sozlamalar","⚙"]];ht("#menuNav").innerHTML=r.map(([c,l,h])=>`<button data-act="nav" data-v="${c}" class="${this.screen===c?"on":""}"><i>${h}</i><span>${l}</span></button>`).join("");const a=ht("#menuBody");a.innerHTML=((o=this["scr_"+this.screen])==null?void 0:o.call(this))||"",a.scrollTop=0}scr_home(){const e=It(),t=pc(mu()),n=Object.keys(e.completed).length;return`<section class="hero">
      <div class="crest">⚔</div><h1>TURKIC CONQUERORS</h1><p class="sub">Temuriylar yurishlari • XIV–XV asr</p>
      <button class="main big" data-act="brief" data-v="${t.id}">${n?"Davom ettirish":"Yurishni boshlash"}</button>
      <p class="nextm">Navbatdagi: <b>${t.id}. ${In(t.title)}</b></p>
    </section>
    <div class="cards3">
      <div class="stat"><b>${n}/20</b><span>missiya</span></div>
      <div class="stat"><b>${e.stats.wins}</b><span>g‘alaba</span></div>
      <div class="stat"><b>${e.stats.kills}</b><span>yengilgan askar</span></div>
    </div>
    <div class="grid2">
      <button class="tile" data-act="nav" data-v="campaign"><i>⚑</i><b>Kampaniya</b><span>20 ta tarixiy missiya</span></button>
      <button class="tile" data-act="nav" data-v="shop"><i>◈</i><b>Do‘kon</b><span>Polk va askar yollash</span></button>
      <button class="tile" data-act="nav" data-v="upgrade"><i>⇮</i><b>Rivojlantirish</b><span>Qurol, zirh, otlar</span></button>
      <button class="tile" data-act="nav" data-v="army"><i>⛨</i><b>Qo‘shin</b><span>Tarkib va kuch</span></button>
    </div>
    ${this.app.models?"":'<p class="note">3D modellar yuklanmadi — internetni tekshirib, qayta oching.</p>'}`}scr_campaign(){const e=It();return`<h2>Kampaniya</h2><p class="lead">Missiyalar navbat bilan ochiladi. Har missiyada 3 tagacha yulduz.</p>
    <div class="missions">${Zi.map(t=>{const n=jo(t.id),i=e.completed[t.id]||0;return`<button class="mis ${n?"":"locked"} ${i?"done":""}" data-act="brief" data-v="${t.id}" ${n?"":"disabled"}>
        <em>${t.id}</em><div><b>${In(t.title)}</b><span>${qo[t.difficulty]} • ${fM[t.objective.type]} • ${gu[t.map.time]}</span></div>
        ${n?$o(i):'<i class="lock">🔒</i>'}</button>`}).join("")}</div>`}scr_battle(){const e=Zi.filter(t=>jo(t.id));return`<h2>Jang</h2><p class="lead">Ochilgan istalgan missiyani qayta o‘ynang — oltin va tajriba to‘plang.</p>
      <button class="main big" data-act="brief" data-v="${mu()}">Navbatdagi missiya</button>
      <div class="missions compact">${e.map(t=>`<button class="mis" data-act="brief" data-v="${t.id}"><em>${t.id}</em><div><b>${In(t.title)}</b><span>${qo[t.difficulty]}</span></div>${$o(It().completed[t.id]||0)}</button>`).join("")}</div>`}armyRows(e){return e.map(([t,n,i])=>{const r=Dn[t];return`<div class="urow"><i>${r.icon}</i><div><b>${r.name}${n>1?` ×${n}`:""}</b><span>${r.n+(i||0)} askar • ${r.kind} • zarba ${r.dmg} • zirh ${Math.round(r.armor*100)}%</span></div></div>`}).join("")}scr_army(){const e=It(),t=Hd(),n=ys.filter(i=>e.regiments[i]).map(i=>[i,e.regiments[i],e.recruits[i]*2]);return`<h2>Qo‘shin</h2><p class="lead">Har missiyada asosiy qo‘shin beriladi. Do‘kondan olingan polklar har jangga qo‘shiladi, yollangan askarlar shu turdagi barcha polklarni to‘ldiradi.</p>
      <h3>Qo‘shimcha polklar</h3>${n.length?this.armyRows(n):'<p class="note">Hali yo‘q — Do‘kondan sotib oling.</p>'}
      <h3>Yollangan askarlar</h3><div class="chips">${ys.map(i=>`<span class="chip">${Dn[i].short}: +${e.recruits[i]*2}</span>`).join("")}</div>
      <h3>Qo‘shin kuchi</h3><div class="kv">
        <span>Zarba</span><b>+${Math.round((t.dmg-1)*100)}%</b><span>Zirh</span><b>+${Math.round(t.armor*100)}%</b>
        <span>Hayot</span><b>+${Math.round((t.hp-1)*100)}%</b><span>Otliq tezligi</span><b>+${Math.round((t.horseSpeed-1)*100)}%</b>
        <span>O‘q zarbasi</span><b>+${Math.round((t.arrow-1)*100)}%</b><span>Sarkarda aurasi</span><b>+${Math.round(t.aura*100)}%</b></div>
      <h3>Bo‘linma turlari</h3>${this.armyRows(ys.map(i=>[i,1,0]))}`}scr_shop(){const e=It();return`<h2>Do‘kon</h2><p class="lead">Oltin missiyalarda beriladi. ${Ti(e.gold)}</p>
      ${ys.map(t=>{const n=Dn[t],i=kd(t),r=Bd(t);return`<div class="shop"><div class="sh"><i>${n.icon}</i><div><b>${n.name}</b><span>${n.n} askar • ${n.kind}${n.shield?" • qalqonli":""}${n.ranged?` • masofa ${n.range} m`:""}</span></div></div>
          <div class="buy">
            <button data-act="buyReg" data-v="${t}" ${e.regiments[t]>=da?"disabled":""}>Yangi polk <small>${e.regiments[t]}/${da}</small> ${e.regiments[t]>=da?"":Ti(i)}</button>
            <button data-act="buyRec" data-v="${t}" ${e.recruits[t]>=fa||n.elephant?"disabled":""}>+2 askar <small>${e.recruits[t]}/${fa}</small> ${e.recruits[t]>=fa||n.elephant?"":Ti(r)}</button>
          </div></div>`}).join("")}`}scr_upgrade(){const e=It();return`<h2>Rivojlantirish</h2><p class="lead">Qurol-yarog‘ va otlarni kuchaytiring. ${Ti(e.gold)}</p>
      ${Object.entries(Pa).map(([t,n])=>{const i=e.upgrades[t],r=Ud(t,i);return`<div class="upg"><div><b>${n.name}</b><span>${n.desc}</span><div class="pips">${'<i class="on"></i>'.repeat(i)}${"<i></i>".repeat(Ki-i)}</div></div>
          <button data-act="upg" data-v="${t}" ${i>=Ki?"disabled":""}>${i>=Ki?"Maks.":Ti(r)}</button></div>`}).join("")}
      <h3>Sarkarda mahorati <small>${e.skillPoints} ochko</small></h3><p class="note">Har yangi darajada 1 ochko beriladi.</p>
      ${Object.entries(Nd).map(([t,n])=>`<div class="upg"><div><b>${n.name}</b><span>${n.desc}</span><div class="pips">${'<i class="on"></i>'.repeat(e.skills[t])}${"<i></i>".repeat(Ki-e.skills[t])}</div></div>
        <button data-act="skill" data-v="${t}" ${e.skillPoints<1||e.skills[t]>=Ki?"disabled":""}>+1</button></div>`).join("")}`}scr_settings(){const e=It().settings;return`<h2>Sozlamalar</h2>
      <div class="set"><b>Grafika sifati</b><div class="seg">${[["auto","Avto"],["low","Yengil"],["high","Yuqori"]].map(([t,n])=>`<button data-act="quality" data-v="${t}" class="${e.quality===t?"on":""}">${n}</button>`).join("")}</div></div>
      <div class="set"><b>Kamera sezgirligi</b><input type="range" min="0.5" max="2" step="0.1" value="${e.sensitivity}" data-set="sensitivity"></div>
      <label class="set"><b>Titrash (haptic)</b><input type="checkbox" data-set="haptics" ${e.haptics?"checked":""}></label>
      <label class="set"><b>Bo‘linma nomlari</b><input type="checkbox" data-set="names" ${e.names?"checked":""}></label>
      <h3>Boshqaruv</h3><p class="note">Telefon: bir barmoq — kamerani aylantirish, ikki barmoq — yaqinlashtirish va siljitish, qisqa bosish — tanlash/buyruq.<br>
      Kompyuter: chap tugma — aylantirish, o‘ng tugma — siljitish, g‘ildirak — yaqinlashtirish, WASD/QE, Space — pauza, 1–9 — bo‘linma.</p>
      <button class="danger" data-act="reset">Yutuqlarni o‘chirish</button>`}brief(e){const t=pc(e);if(!t||!jo(e))return;const n=l=>{const h={};return l.forEach(u=>{Dn[u.type].structure||(h[u.type]=(h[u.type]||0)+1)}),Object.entries(h).map(([u,d])=>`<span class="chip">${Dn[u].icon} ${Dn[u].short}${d>1?" ×"+d:""}</span>`).join("")},i=(t.waves||[]).flatMap(l=>l.troops),r=Object.entries(It().regiments).filter(([,l])=>l).map(([l,h])=>`<span class="chip add">+ ${Dn[l].short}${h>1?" ×"+h:""}</span>`).join(""),a=t.defeat||{},o=["qo‘shiningiz yo‘q bo‘lsa",a.hero&&"sarkarda halok bo‘lsa",a.vip&&"himoyadagi bo‘linma halok bo‘lsa",a.timeLimit&&`${As(a.timeLimit)} vaqt tugasa`,t.objective.lose&&`dushman maydonni ${t.objective.lose} s egallasa`].filter(Boolean).join(", "),c=[gu[t.map.time],t.map.river&&"daryo va kechuv",t.map.pass&&"tog‘ dovoni",t.map.fortress&&(t.map.fortress.side===0?"o‘z qal’angiz":"dushman qal’asi"),t.map.road&&"savdo yo‘li",t.map.size&&"katta maydon"].filter(Boolean).join(" • ");this.modal(`<div class="brief"><small>Missiya ${t.id} / 20 • ${qo[t.difficulty]} ${"⚔".repeat(t.difficulty)}</small><h2>${In(t.title)}</h2><p>${In(t.desc)}</p>
      <div class="goal"><b>Maqsad:</b> ${In(t.objective.text)}</div><div class="goal bad"><b>Mag‘lubiyat:</b> ${o}.</div>
      <div class="kv"><span>Xarita</span><b>${c}</b><span>Dushman</span><b>${In(t.enemyName)}</b><span>Mukofot</span><b>${Ti(t.reward.gold)} • ${t.reward.xp} tajriba</b></div>
      <h3>Sizning qo‘shiningiz</h3><div class="chips">${n(t.player)}${r}</div>
      <h3>Dushman</h3><div class="chips">${n(t.enemy.filter(l=>!l.captive))}${i.length?`<span class="chip warn">+ ${i.length} bo‘linma to‘lqinlarda</span>`:""}</div>
      <div class="row"><button data-act="close">Orqaga</button><button class="main" data-act="start" data-v="${t.id}">Jangga kirish</button></div></div>`)}modal(e){ht("#modal").innerHTML=`<div class="box">${e}</div>`,ht("#modal").classList.remove("hide")}closeModal(){ht("#modal").classList.add("hide"),ht("#modal").innerHTML=""}showBattle(e){var t,n,i,r;this.b=e,this.paused=!1,this.speed=1,this.closeModal(),document.body.classList.remove("in-menu"),document.body.classList.add("in-battle"),ht("#menu").classList.add("hide"),ht("#hud").classList.remove("hide"),ht("#misTitle").textContent=`${e.m.id}. ${e.m.title}`,ht("#objText").textContent=e.m.objective.text,this.makeTags(e),this.update(e),(r=(i=(n=(t=window.Telegram)==null?void 0:t.WebApp)==null?void 0:n.BackButton)==null?void 0:i.show)==null||r.call(i),It().settings.seenHint||(this.toast("Bir barmoq — aylantirish, ikki barmoq — yaqinlashtirish va siljitish"),It().settings.seenHint=!0,Xn())}makeTags(e){const t=ht("#tags");t.innerHTML="",this.tags=e.troops.map(n=>{const i=document.createElement("div");return i.className=`tag s${n.side}${n.tag?" "+n.tag:""}`,i.innerHTML=`<b></b><span>${In(n.name)}</span>`,t.appendChild(i),i})}update(e){if(!e||e!==this.b)return;this.dirty=!1,this.tags.length!==e.troops.length&&this.makeTags(e),ht("#btnMain").textContent=e.phase==="deploy"?"Jangni boshlash":e.phase==="battle"?this.paused?"Davom etish":"Pauza":"Natija",ht("#btnSpeed").textContent=`×${this.speed}`;const t=e.counts();ht("#cOwn").textContent=t.own,ht("#cFoe").textContent=t.foe,ht("#str0").style.width=`${e.strength(0)}%`,ht("#str1").style.width=`${e.strength(1)}%`;const n=e.troops.filter(a=>a.isPlayer);ht("#units").innerHTML=n.map((a,o)=>`<button data-act="sel" data-v="${a.id}" class="${a.id===e.selected?"on":""} ${a.dead?"dead":""} ${a.tag==="hero"?"hero":""}">
      <i style="width:${Math.max(0,a.hp)/a.maxHp*100}%"></i><em>${o+1}</em><span>${a.type.icon} ${In(a.tag==="hero"?"Sarkarda":a.type.short)}</span></button>`).join("");const i=e.troops[e.selected],r=ht("#card");if(r.classList.toggle("hide",!i||i.dead),i&&!i.dead){r.className=`card s${i.side}`;const a=i.soldiers.filter(c=>!c.dead).length,o=i.isPlayer?`<div class="orders">
        <button data-act="charge" ${e.phase!=="battle"?"disabled":""}>⚔ Hujum</button>
        <button data-act="hold" class="${i.order==="hold"?"on":""}">⛨ ${i.order==="hold"?"Erkin":"Ushlab tur"}</button>
        <button data-act="form" ${i.type.elephant?"disabled":""}>▦ ${Od[i.formation]}</button></div>`:"";r.innerHTML=`<b>${In(i.name)}</b><span>${i.side===0?i.isPlayer?"Sizning bo‘linmangiz":"Himoyadagi":"Dushman"} • ${i.type.kind} • ${a} askar</span>
        <div class="hp"><i style="width:${Math.max(0,i.hp)/i.maxHp*100}%"></i><em>${Math.ceil(Math.max(0,i.hp))} / ${Math.round(i.maxHp)}</em></div>${o}`}}overlay(e){if(e!==this.b)return;this.dirty&&this.update(e),ht("#clock").textContent=e.phase==="deploy"?"Joylashtirish":e.phase==="over"?"Tugadi":(this.paused?"⏸ ":"")+As(e.time),ht("#objStatus").textContent=e.statusText||"";const t=It().settings.names;e.troops.forEach((n,i)=>{const r=this.tags[i];if(r){if(n.dead||n.captive&&n.side!==0){r.style.display="none";return}if(this.v.set(n.pos.x,Fe(n.pos.x,n.pos.z)+(n.type.elephant?6:n.type.structure?5.5:n.type.mounted?4.2:3),n.pos.z).project(this.camera),this.v.z>1||Math.abs(this.v.x)>1.1||Math.abs(this.v.y)>1.1){r.style.display="none";return}r.style.display="",r.classList.toggle("noname",!t&&!n.tag),r.style.transform=`translate(${(this.v.x*.5+.5)*innerWidth}px, ${(-this.v.y*.5+.5)*innerHeight}px)`,r.firstChild.style.width=`${Math.max(0,n.hp)/n.maxHp*100}%`}})}result(e,t,n){const i=e.m,r=e.strength(0),a=cM(i,t,r,e.kills);this.haptic(t?"success":"error");const o=t&&i.id<20;this.resultHtml=null,setTimeout(()=>this.modal(this.resultHtml=`<div class="result ${t?"win":"lose"}"><h2>${t?"G‘alaba":"Mag‘lubiyat"}</h2><p>${In(n)}</p>
      ${t?`<div class="bigstars">${$o(a.stars)}</div>`:""}
      <div class="kv"><span>Davomiylik</span><b>${As(e.time)}</b><span>Yengilgan dushman</span><b>${e.kills}</b><span>Yo‘qotishlar</span><b>${e.losses}</b><span>Qolgan kuch</span><b>${r}%</b>
      <span>Oltin</span><b>${Ti(a.gold)}</b><span>Tajriba</span><b>+${a.xp}${a.ups?` • <em>yangi daraja ${It().level}!</em>`:""}</b></div>
      <div class="row">${t?"":'<button data-act="retry">Qayta urinish</button>'}<button data-act="toMenu">Menyu</button>
      ${o?`<button class="main" data-act="brief" data-v="${i.id+1}">Keyingi missiya</button>`:""}${t&&i.id===20?'<button class="main" data-act="toMenu">Kampaniya tugadi!</button>':""}</div></div>`),900),this.update(e)}onInput(e){var i,r,a;const t=(i=e.target.dataset)==null?void 0:i.set;if(!t)return;const n=It().settings;n[t]=e.target.type==="checkbox"?e.target.checked:Number(e.target.value),Xn(),(a=(r=this.app).applySettings)==null||a.call(r)}onClick(e){const t=e.target.closest("[data-act]");if(!t||t.disabled)return;const n=t.dataset.act,i=t.dataset.v,r=this.b;this.haptic("light");const a=(o,c)=>{o==="ok"?this.toast(c):o==="gold"?this.toast("Oltin yetmaydi"):o==="max"?this.toast("Eng yuqori daraja"):o==="points"&&this.toast("Mahorat ochkosi yo‘q"),this.renderMenu()};switch(n){case"nav":this.showMenu(i);break;case"brief":this.closeModal(),r&&this.app.exitBattle(!0),this.brief(Number(i));break;case"close":this.closeModal();break;case"start":this.closeModal(),this.app.startMission(Number(i));break;case"buyReg":a(hM(i),"Yangi polk qo‘shildi");break;case"buyRec":a(uM(i),"Askarlar yollandi");break;case"upg":a(lM(i),"Kuchaytirildi");break;case"skill":a(dM(i),"Mahorat oshdi");break;case"quality":It().settings.quality=i,Xn(),this.toast("Sifat o‘zgardi — o‘yin qayta yuklanadi"),setTimeout(()=>location.reload(),700);break;case"reset":this.confirmReset?(aM(),this.toast("Yutuqlar o‘chirildi"),this.confirmReset=!1,this.showMenu("home")):(this.confirmReset=!0,this.toast("Tasdiqlash uchun yana bir marta bosing"),setTimeout(()=>this.confirmReset=!1,3e3));break;case"main":if(!r)break;r.phase==="deploy"?r.start():r.phase==="battle"?this.paused=!this.paused:this.resultHtml&&this.modal(this.resultHtml),this.update(r);break;case"speed":this.speed=this.speed===1?2:this.speed===2?3:1,this.update(r);break;case"sel":r==null||r.tapTroop(Number(i)),this.update(r);break;case"charge":r==null||r.orderCharge(r.selected),this.update(r);break;case"hold":r==null||r.orderHold(r.selected),this.update(r);break;case"form":r==null||r.cycleFormation(r.selected),this.update(r);break;case"cam":this.app.toggleCam();break;case"allin":r==null||r.allCharge(),this.haptic("heavy");break;case"exit":this.modal('<h2>Jangdan chiqasizmi?</h2><p>Natija saqlanmaydi.</p><div class="row"><button data-act="close">Qolish</button><button class="main" data-act="toMenu">Chiqish</button></div>');break;case"retry":this.closeModal(),this.app.startMission(r.m.id);break;case"toMenu":this.closeModal(),this.app.exitBattle();break}}}const vu={min:6,max:105},xu={min:.1,max:1.38};class mM{constructor(e,t){this.camera=e,this.el=t,this.target=new R,this.dist=50,this.yaw=0,this.pitch=.6,this.goal={x:0,z:0,dist:50,yaw:0,pitch:.6},this.ptrs=new Map,this.ray=new I_,this.sens=1,this.onTap=null,this.enabled=!0,this.auto=0,t.style.touchAction="none",t.addEventListener("pointerdown",n=>this.down(n)),t.addEventListener("pointermove",n=>this.move(n)),t.addEventListener("pointerup",n=>this.up(n)),t.addEventListener("pointercancel",n=>{this.ptrs.delete(n.pointerId),this.pinch=null}),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("wheel",n=>{n.preventDefault(),this.enabled&&this.zoomBy(1+Math.sign(n.deltaY)*.12)},{passive:!1}),this.keys=new Set,addEventListener("keydown",n=>{var i;/INPUT|TEXTAREA/.test((i=document.activeElement)==null?void 0:i.tagName)||this.keys.add(n.code)}),addEventListener("keyup",n=>this.keys.delete(n.code)),addEventListener("blur",()=>this.keys.clear())}frame(e=-6){const t=innerHeight>innerWidth;this.set(t?{x:e*.72,z:0,dist:Math.max(50,Pe.x*1.72),yaw:-Math.PI/2,pitch:.52}:{x:e,z:0,dist:Math.max(50,Pe.x*1.7),yaw:-.5,pitch:.44})}set(e){Object.assign(this.goal,e),this.clampGoal(),this.target.set(this.goal.x,0,this.goal.z),this.dist=this.goal.dist,this.yaw=this.goal.yaw,this.pitch=this.goal.pitch,this.apply(!0)}zoomBy(e){this.goal.dist=bn.clamp(this.goal.dist*e,vu.min,vu.max)}rotateBy(e,t){this.goal.yaw+=e,this.goal.pitch=bn.clamp(this.goal.pitch+t,xu.min,xu.max)}panBy(e,t){const n=this.goal.dist*.0021,i=Math.cos(this.goal.yaw),r=Math.sin(this.goal.yaw);this.goal.x-=(e*i+t*r)*n,this.goal.z-=(-e*r+t*i)*n,this.clampGoal()}clampGoal(){this.goal.x=bn.clamp(this.goal.x,-Pe.x-6,Pe.x+6),this.goal.z=bn.clamp(this.goal.z,-Pe.z-6,Pe.z+6)}down(e){var t,n;this.enabled&&((n=(t=this.el).setPointerCapture)==null||n.call(t,e.pointerId),this.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,btn:e.button,t:performance.now(),moved:!1,shift:e.shiftKey}),this.ptrs.size===2&&(this.pinch=this.pinchState(),this.multi=!0),this.auto=0)}pinchState(){const[e,t]=[...this.ptrs.values()];return{d:Math.hypot(e.x-t.x,e.y-t.y),mx:(e.x+t.x)/2,my:(e.y+t.y)/2,ang:Math.atan2(t.y-e.y,t.x-e.x)}}move(e){var a;const t=this.ptrs.get(e.pointerId);if(!t)return;const n=e.clientX-t.x,i=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.sx,t.y-t.sy)>9&&(t.moved=!0),this.ptrs.size>=2&&this.pinch){const o=this.pinchState(),c=this.pinch;this.zoomBy(c.d/Math.max(1,o.d)),this.panBy((o.mx-c.mx)*this.sens,(o.my-c.my)*this.sens),this.goal.yaw-=o.ang-c.ang,this.pinch=o;return}if(!t.moved)return;this.follow&&((a=this.unfollow)==null||a.call(this)),e.pointerType==="mouse"&&(t.btn===1||t.btn===2||t.shift)?this.panBy(n*this.sens,i*this.sens):this.rotateBy(-n*.0075*this.sens,i*.0045*this.sens)}up(e){var n;const t=this.ptrs.get(e.pointerId);this.ptrs.delete(e.pointerId),t&&(!t.moved&&!this.multi&&t.btn===0&&performance.now()-t.t<450&&((n=this.onTap)==null||n.call(this,e.clientX,e.clientY)),this.ptrs.size<2&&(this.pinch=null),this.ptrs.size===0&&(this.multi=!1))}pick(e,t,n,i){const r=this.el.getBoundingClientRect(),a=new ne((e-r.left)/r.width*2-1,-((t-r.top)/r.height)*2+1);this.ray.setFromCamera(a,this.camera);const o=this.ray.intersectObjects(n,!1)[0];if(o)return{troop:o.object.userData.troop};const c=i&&this.ray.intersectObject(i,!1)[0];return c?{point:c.point}:null}update(e){var i;if(this.enabled){const r=this.keys,a=e*650;(r.has("KeyW")||r.has("ArrowUp"))&&this.panBy(0,a),(r.has("KeyS")||r.has("ArrowDown"))&&this.panBy(0,-a),(r.has("KeyA")||r.has("ArrowLeft"))&&this.panBy(a,0),(r.has("KeyD")||r.has("ArrowRight"))&&this.panBy(-a,0),r.has("KeyQ")&&(this.goal.yaw+=e*1.4),r.has("KeyE")&&(this.goal.yaw-=e*1.4),(r.has("Equal")||r.has("NumpadAdd"))&&this.zoomBy(1-e),(r.has("Minus")||r.has("NumpadSubtract"))&&this.zoomBy(1+e)}const t=this.follow;if(t)if(t.dead)(i=this.unfollow)==null||i.call(this);else{const r=Math.sin(t.heading),a=Math.cos(t.heading);this.goal.x=t.pos.x+r*3.5,this.goal.z=t.pos.z+a*3.5;let o=t.heading+Math.PI+.32,c=o-this.goal.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.goal.yaw+=c*Math.min(1,e*1.6)}this.auto&&(this.goal.yaw+=e*this.auto);const n=1-Math.exp(-e*7);this.target.x+=(this.goal.x-this.target.x)*n,this.target.z+=(this.goal.z-this.target.z)*n,this.dist+=(this.goal.dist-this.dist)*n,this.yaw+=(this.goal.yaw-this.yaw)*n,this.pitch+=(this.goal.pitch-this.pitch)*n,this.apply()}apply(e){this.target.y=Fe(this.target.x,this.target.z)+1;const t=Math.sin(this.yaw),n=Math.cos(this.yaw);let i=0;for(let c=3;c<=14;c++){const l=this.dist*c/14;i=Math.max(i,Math.atan2(Fe(this.target.x+t*l,this.target.z+n*l)+1+1.4*c/14-this.target.y,l))}i=i>this.pitch?Math.min(1.25,i)-this.pitch:0,this.lift=this.lift===void 0||e?i:this.lift+(i-this.lift)*.12;const r=this.pitch+this.lift,a=Math.cos(r);this.camera.position.set(this.target.x+Math.sin(this.yaw)*a*this.dist,this.target.y+Math.sin(r)*this.dist,this.target.z+Math.cos(this.yaw)*a*this.dist);const o=Fe(this.camera.position.x,this.camera.position.z)+.9;this.camera.position.y<o&&(this.camera.position.y=o),this.camera.lookAt(this.target)}}var Mu;const xt=(Mu=window.Telegram)==null?void 0:Mu.WebApp;var Su,bu,wu,Tu,Eu,Au;if(xt)try{xt.ready(),xt.expand(),(Su=xt.disableVerticalSwipes)==null||Su.call(xt),(bu=xt.setHeaderColor)==null||bu.call(xt,"#111516"),(wu=xt.setBackgroundColor)==null||wu.call(xt,"#111516"),/android|ios/i.test(xt.platform||"")&&((Tu=xt.requestFullscreen)==null||Tu.call(xt)),(Eu=xt.lockOrientation)==null||Eu.call(xt),(Au=xt.enableClosingConfirmation)==null||Au.call(xt)}catch{}const mr=new URLSearchParams(location.search),or=It().settings,gM=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||Math.min(innerWidth,innerHeight)<600,vM=mr.get("q")||(or.quality==="auto"?gM?"low":"high":or.quality),Ms=vM==="high",mn={high:Ms,grass:Ms?17e3:7e3,shadow:Ms?3072:2048,pixelRatio:Math.min(devicePixelRatio,Ms?2:1.35)},Ut=new xx({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:mr.has("shot")});Ut.setPixelRatio(mn.pixelRatio);Ut.setSize(innerWidth,innerHeight);Ut.shadowMap.enabled=!0;Ut.shadowMap.type=Ms?Cu:Mc;Ut.toneMapping=ui;Ut.outputColorSpace=Dt;Ut.info.autoReset=!1;document.getElementById("app").appendChild(Ut.domElement);const gi=new Dc,Un=new Zt(38,innerWidth/innerHeight,.4,900),Mn=new yd(16777215,3);Mn.castShadow=!0;Mn.shadow.mapSize.set(mn.shadow,mn.shadow);Mn.shadow.radius=2.2;gi.add(Mn,Mn.target);gi.fog=new Ic(13219990,.0042);const vc=new Ny(gi,Ut),Ri=new Oy(Ut,gi,Un,Mn,mn),xc=new R(.5,.6,.4);function La(s){xc.copy(vc.set(s,Mn,Ut)),Ri.time(s);const e=vc.mesh.material.uniforms;di.sky={t:e.t.value,o:e.o.value,k:e.k.value},di.fires.forEach(t=>t.base=s==="night"?60:s==="day"?8:26),di.sunDir.copy(xc)}function pa(){const s=bn.clamp(ct.dist*.95+8,22,74),e=Mn.shadow.camera,t=2*s/mn.shadow;(Math.abs((pa.r||0)-s)>1.5||!pa.r)&&(pa.r=s,e.left=e.bottom=-s,e.right=e.top=s,e.near=20,e.far=420,e.updateProjectionMatrix(),Mn.shadow.bias=-25e-5,Mn.shadow.normalBias=.02+s*.0011);const n=ct.target.clone(),i=t*4;n.x=Math.round(n.x/i)*i,n.z=Math.round(n.z/i)*i,Mn.target.position.copy(n),Mn.position.copy(n).addScaledVector(xc,200)}const di=new Iy(gi,mn,new Ha),ct=new mM(Un,Ut.domElement),Ga={models:!1,startMission:Wd,exitBattle:_M,applySettings(){ct.sens=It().settings.sensitivity||1}},Ze=new pM(Un,Ga);let He=null;Ga.applySettings();ct.unfollow=()=>{var s;ct.follow=null,ct.goal.pitch=.5,ct.goal.dist=Math.max(ct.goal.dist,32),(s=document.getElementById("btnCam"))==null||s.classList.remove("on")};Ga.toggleCam=()=>{var t,n;if(!He)return;if(ct.follow)return ct.unfollow();const s=He.troops[He.selected],e=s&&s.isPlayer&&!s.dead?s:He.troops.find(i=>i.isPlayer&&!i.dead);e&&(ct.follow=e,ct.goal.dist=e.type.mounted?12.5:e.type.elephant?17:10,ct.goal.pitch=.2,(t=document.getElementById("btnCam"))==null||t.classList.add("on"),(n=Ze.msg)==null||n.call(Ze,`Kamera: ${e.name} ortidan. Chiqish uchun ekranni suring.`))};let Di=null;function xM(){if(Di)return;const s=[],e=(t,n,i,r,a,o,c)=>{const l={typeKey:t,type:Dn[t],side:0,soldiers:[]};for(let h=0;h<n;h++){const u=new fc(l,h);u.pos.set(r+(h%i-(i-1)/2)*o+(Math.random()-.5)*.2,0,a-Math.floor(h/i)*c+(Math.random()-.5)*.2),u.yaw=(Math.random()-.5)*.12,l.soldiers.push(u)}s.push(l)};e("commander",1,1,0,3,3,3),e("heavy_cav",12,6,0,-3,2.4,3.6),e("spearman",20,10,-10.5,-12,1.2,1.5),e("archer",20,10,10.5,-12,1.2,1.5),e("elephant",2,2,0,-14,9,5),e("light_cav",6,3,-13,-4,2.4,3.4),e("horse_archer",6,3,13,-4,2.4,3.4),Di={r:new Dd(gi,mn),list:s}}function Vd(){La("dusk"),di.build({seed:20,hills:.5,time:"dusk",clear:!0,palace:{x:-6,z:-50,rot:.06},village:{x:44,z:-34,n:7}}),La("dusk"),ct.follow=null,xM();const s=innerHeight>innerWidth;ct.set({x:0,z:s?-9:-4,dist:s?31:17,yaw:.16,pitch:.12}),ct.auto=0,ct.enabled=!1,Gd()}function Gd(){He||Un.setViewOffset(innerWidth,innerHeight,0,innerHeight*(innerHeight>innerWidth?.25:.2),innerWidth,innerHeight)}function Wd(s){var t;const e=pc(s);e&&(He&&(He.dispose(),He=null),Un.clearViewOffset(),Di&&(Di.r.dispose([]),Di=null),ct.follow=null,(t=document.getElementById("btnCam"))==null||t.classList.remove("on"),La(e.map.time),di.build(e.map),La(e.map.time),He=new sM(gi,Ze,mn,e,Hd(),{regiments:It().regiments,recruits:It().recruits}),ct.enabled=!0,ct.auto=0,ct.frame(-Pe.x*.35),Ze.showBattle(He),Ze.haptic("medium"))}function _M(s){He&&(He.dispose(),He=null,Ze.b=null),Vd(),s?Ze.showMenu(Ze.screen==="home"?"campaign":Ze.screen):Ze.showMenu("campaign")}ct.onTap=(s,e)=>{if(!He)return;const t=ct.pick(s,e,He.pickables,di.ground);t&&(t.troop!=null?He.tapTroop(t.troop):He.tapGround(t.point),Ze.update(He))};addEventListener("keydown",s=>{if(!He)return;s.code==="Space"&&(s.preventDefault(),He.phase==="battle"&&(Ze.paused=!Ze.paused,Ze.update(He))),s.code==="Enter"&&He.phase==="deploy"&&(He.start(),Ze.update(He)),s.code==="Escape"&&He.select(-1),s.code==="KeyT"&&(Ze.speed=Ze.speed===1?2:Ze.speed===2?3:1,Ze.update(He));const e=/^Digit([1-9])$/.exec(s.code);if(e){const n=He.troops.filter(i=>i.isPlayer)[Number(e[1])-1];n&&!n.dead&&(He.tapTroop(n.id),ct.goal.x=n.pos.x,ct.goal.z=n.pos.z,ct.clampGoal())}});var ca,Ru;(Ru=(ca=xt==null?void 0:xt.BackButton)==null?void 0:ca.onClick)==null||Ru.call(ca,()=>{var s;He?(s=document.querySelector('[data-act="exit"]'))==null||s.click():Ze.showMenu("home")});(async()=>{var t;Ze.loading("Modellar yuklanmoqda…",.1);const s=await nM(n=>Ze.loading("Modellar yuklanmoqda…",.1+n*.6));Ga.models=Object.values(s).some(Boolean),console.log("3D modellar:",(t=s==null?void 0:s.army)==null?void 0:t.length),Ze.loading("Yer va osmon yuklanmoqda…",.5),await Promise.all([my(mn),vc.load(["day","dusk","dawn","night"])]),nn.init(gi,Ut,mn,Fe),Ze.loading("Binolar va muhit yuklanmoqda…",.72),console.log("Blender muhit modellari:",await My()),Ze.loading("Jang maydoni tayyorlanmoqda…",.85),Vd(),Ze.loading(null);const e=mr.get("shot");if(e)return yM(e);Ze.showMenu("home")})();function yM(s){var t;const e=Number(mr.get("m")||1);if(["menu","campaign","shop","upgrade","army"].includes(s))Ze.showMenu(s==="menu"?"home":s);else if(s==="brief")Ze.showMenu("campaign"),Ze.brief(e);else if(Wd(e),s==="battle"){He.start();for(let r=0;r<Number(mr.get("steps")||420);r++)r%90===0&&He.allCharge(),He.update(1/30,r/30,Un);He.select(((t=He.troops.find(r=>r.isPlayer&&!r.dead))==null?void 0:t.id)??-1);const n=He.troops.filter(r=>r.isPlayer&&!r.dead),i=n.reduce((r,a)=>r.add(a.pos),new R).divideScalar(Math.max(1,n.length));ct.set({x:i.x+4,z:i.z,dist:30,yaw:-.55,pitch:.42}),Ze.update(He)}setTimeout(()=>window.SHOT_READY=!0,1500)}const _u=new S_;let yu=0,oa=0,Yo=0,ri=mn.pixelRatio;function _c(){const s=Math.min(.05,_u.getDelta()),e=_u.elapsedTime,t=s*(He&&!Ze.paused?Ze.speed:1);if(ct.update(s),!nn.on)return requestAnimationFrame(_c);pa(),et.uTime.value=e,di.tick(e,s),di.lod(Un.position);for(const n of di.fires){const i=.8+Math.sin(e*13+n.seed)*.12+Math.sin(e*7.3+n.seed*2)*.1;n.light.intensity=(n.base||6)*i}if(He?He.update(Ze.paused?0:t,e,Un):Di&&(ct.goal.yaw=.16+Math.sin(e*.12)*.16,Di.r.update(s,e,Un,Di.list)),Ms||(Ut.shadowMap.autoUpdate=!1,(++yu%2===0||yu<4)&&(Ut.shadowMap.needsUpdate=!0)),nn.update(Ze.paused?0:Math.min(.05,t)),Ut.info.reset(),Ri.render(s,ct.target.y),He&&Ze.overlay(He),oa+=s,Yo++,oa>3){const n=window.__fps=Yo/oa;oa=0,Yo=0,or.quality==="auto"&&n<27&&!Ri.lite&&ri<=1?Ri.lite=!0:or.quality==="auto"&&n<27&&ri>.7?(ri=Math.max(.7,ri-.25),Ut.setPixelRatio(ri),Ri.resize()):or.quality==="auto"&&n>55&&ri<mn.pixelRatio&&(ri=Math.min(mn.pixelRatio,ri+.25),Ut.setPixelRatio(ri),Ri.resize())}requestAnimationFrame(_c)}requestAnimationFrame(_c);addEventListener("resize",()=>{Un.aspect=innerWidth/innerHeight,Un.updateProjectionMatrix(),He||Gd(),Ut.setSize(innerWidth,innerHeight),Ri.resize()});window.__tc={MISSIONS:Zi,renderer:Ut,rig:ct,scene:gi,post:Ri,FX:nn,U:et,get battle(){return He}};
