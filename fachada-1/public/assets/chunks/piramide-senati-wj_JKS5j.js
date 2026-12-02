/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yf={ROTATE:0,DOLLY:1,PAN:2},jf={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},du=0,Gl=1,pu=2,ic=1,sc=2,Jn=3,ti=0,en=1,qe=2,Qe=0,ji=1,Ra=2,Wl=3,Xl=4,rc=5,Dn=100,mu=101,gu=102,xu=103,_u=104,As=200,vu=201,Mu=202,Su=203,Ca=204,Pa=205,Da=206,yu=207,Ia=208,Eu=209,Tu=210,bu=211,wu=212,Au=213,Ru=214,La=0,Ua=1,Na=2,Ji=3,Fa=4,Oa=5,za=6,Ba=7,Ao=0,Cu=1,Pu=2,pi=0,ac=1,oc=2,lc=3,Ro=4,cc=5,hc=6,uc=7,fc=300,$i=301,Ki=302,mr=303,Va=304,wr=306,Mn=1e3,Ai=1001,ka=1002,on=1003,Du=1004,sr=1005,wn=1006,ba=1007,di=1008,Un=1009,dc=1010,pc=1011,Ls=1012,Co=1013,Ri=1014,Ln=1015,An=1016,Po=1017,Do=1018,Qi=1020,mc=35902,gc=35899,xc=1021,_c=1022,vn=1023,Us=1026,ts=1027,Io=1028,Lo=1029,vc=1030,Uo=1031,No=1033,or=33776,lr=33777,cr=33778,hr=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,ja=37496,Za=37808,Ja=37809,$a=37810,Ka=37811,Qa=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,mo=36285,go=36286,Iu=3200,Lu=3201,Ar=0,Uu=1,fi="",ze="srgb",Ci="srgb-linear",gr="linear",Ee="srgb",Hi=7680,ql=519,Nu=512,Fu=513,Ou=514,Mc=515,zu=516,Bu=517,Vu=518,ku=519,xo=35044,Yl="300 es",Xn=2e3,xr=2001;class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kc=1234567;const Cs=Math.PI/180,_r=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Sc(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jf(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(Sc(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*Cs}function ad(i){return i*_r}function od(i){return(i&i-1)===0&&i!==0}function ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _o={DEG2RAD:Cs,RAD2DEG:_r,generateUUID:Qn,clamp:ue,euclideanModulo:Sc,mapLinear:Zf,inverseLerp:Jf,lerp:ur,damp:$f,pingpong:Kf,smoothstep:Qf,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:ad,isPowerOfTwo:od,ceilPowerOfTwo:ld,floorPowerOfTwo:cd,setQuaternionFromProperEuler:hd,normalize:we,denormalize:Wn};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==g){let x=1-o;const p=c*f+l*d+h*g+u*m,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const D=Math.sqrt(S),P=Math.atan2(D,p*M);x=Math.sin(x*P)/D,o=Math.sin(o*P)/D}const _=o*M;if(c=c*x+f*_,l=l*x+d*_,h=h*x+g*_,u=u*x+m*_,x===1-o){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const el=new O,Qc=new zs;class oe{constructor(t,e,n,s,r,a,o,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=s[0],x=s[3],p=s[6],M=s[1],S=s[4],_=s[7],D=s[2],P=s[5],L=s[8];return r[0]=a*m+o*M+c*D,r[3]=a*x+o*S+c*P,r[6]=a*p+o*_+c*L,r[1]=l*m+h*M+u*D,r[4]=l*x+h*S+u*P,r[7]=l*p+h*_+u*L,r[2]=f*m+d*M+g*D,r[5]=f*x+d*S+g*P,r[8]=f*p+d*_+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(s*l-h*n)*m,t[2]=(o*n-s*a)*m,t[3]=f*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new oe;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){const i=vo("canvas");return i.style.display="block",i}const th={};function vr(i){i in th||(th[i]=!0,console.warn(i))}function ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const eh=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const xe=fd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Wu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=vo("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Fo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const sl=new O;class nn extends Di{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=Ai,s=Ai,r=wn,a=di,o=vn,c=Un,l=nn.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Qn(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=fc;nn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],m=c[2],x=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(d+1)/2,D=(p+1)/2,P=(h+f)/4,L=(u+m)/4,I=(g+x)/4;return S>_&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=L/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=P/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=L/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-g)*(x-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(u-m)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new nn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Xu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yc extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),zr.subVectors(this.max,qs),cs.subVectors(t.a,qs),hs.subVectors(t.b,qs),us.subVectors(t.c,qs),Mi.subVectors(hs,cs),Si.subVectors(us,hs),Ui.subVectors(cs,us);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Ui.z,Ui.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Ui.z,0,-Ui.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Ui.y,Ui.x,0];return!rl(e,cs,hs,us,zr)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,cs,hs,us,zr))?!1:(Br.crossVectors(Mi,Si),e=[Br.x,Br.y,Br.z],rl(e,cs,hs,us,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ri=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,Or=new qn,cs=new O,hs=new O,us=new O,Mi=new O,Si=new O,Ui=new O,qs=new O,zr=new O,Br=new O,Ni=new O;function rl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const md=new qn,Ys=new O,al=new O;class Ii{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(al)),this.expandByPoint(Ys.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ai=new O,ol=new O,Vr=new O,yi=new O,ll=new O,kr=new O,cl=new O;class Rr{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ol.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(ol);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=yi.dot(this.direction),c=-yi.dot(Vr),l=yi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Vr,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){ll.subVectors(e,t),kr.subVectors(n,t),cl.crossVectors(ll,kr);let a=this.direction.dot(cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);const c=o*this.direction.dot(kr.crossVectors(yi,kr));if(c<0)return null;const l=o*this.direction.dot(ll.cross(yi));if(l<0||c+l>a)return null;const h=-o*yi.dot(cl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-m*l,e[9]=-o*c,e[2]=m-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f+m*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=m+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f-m*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ei.crossVectors(n,En),Ei.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ei.crossVectors(n,En)),Ei.normalize(),Hr.crossVectors(En,Ei),s[0]=Ei.x,s[4]=Hr.x,s[8]=En.x,s[1]=Ei.y,s[5]=Hr.y,s[9]=En.y,s[2]=Ei.z,s[6]=Hr.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],x=n[10],p=n[14],M=n[3],S=n[7],_=n[11],D=n[15],P=s[0],L=s[4],I=s[8],y=s[12],E=s[1],F=s[5],G=s[9],Y=s[13],tt=s[2],nt=s[6],ot=s[10],_t=s[14],$=s[3],ht=s[7],xt=s[11],wt=s[15];return r[0]=a*P+o*E+c*tt+l*$,r[4]=a*L+o*F+c*nt+l*ht,r[8]=a*I+o*G+c*ot+l*xt,r[12]=a*y+o*Y+c*_t+l*wt,r[1]=h*P+u*E+f*tt+d*$,r[5]=h*L+u*F+f*nt+d*ht,r[9]=h*I+u*G+f*ot+d*xt,r[13]=h*y+u*Y+f*_t+d*wt,r[2]=g*P+m*E+x*tt+p*$,r[6]=g*L+m*F+x*nt+p*ht,r[10]=g*I+m*G+x*ot+p*xt,r[14]=g*y+m*Y+x*_t+p*wt,r[3]=M*P+S*E+_*tt+D*$,r[7]=M*L+S*F+_*nt+D*ht,r[11]=M*I+S*G+_*ot+D*xt,r[15]=M*y+S*Y+_*_t+D*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],x=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+m*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+x*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],x=t[14],p=t[15],M=u*x*l-m*f*l+m*c*d-o*x*d-u*c*p+o*f*p,S=g*f*l-h*x*l-g*c*d+a*x*d+h*c*p-a*f*p,_=h*m*l-g*u*l+g*o*d-a*m*d-h*o*p+a*u*p,D=g*u*c-h*m*c-g*o*f+a*m*f+h*o*x-a*u*x,P=e*M+n*S+s*_+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=M*L,t[1]=(m*f*r-u*x*r-m*s*d+n*x*d+u*s*p-n*f*p)*L,t[2]=(o*x*r-m*c*r+m*s*l-n*x*l-o*s*p+n*c*p)*L,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*L,t[4]=S*L,t[5]=(h*x*r-g*f*r+g*s*d-e*x*d-h*s*p+e*f*p)*L,t[6]=(g*c*r-a*x*r-g*s*l+e*x*l+a*s*p-e*c*p)*L,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*L,t[8]=_*L,t[9]=(g*u*r-h*m*r-g*n*d+e*m*d+h*n*p-e*u*p)*L,t[10]=(a*m*r-g*o*r+g*n*l-e*m*l-a*n*p+e*o*p)*L,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*L,t[12]=D*L,t[13]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*x+e*u*x)*L,t[14]=(g*o*s-a*m*s-g*n*c+e*m*c+a*n*x-e*o*x)*L,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,m=a*h,x=a*u,p=o*u,M=c*l,S=c*h,_=c*u,D=n.x,P=n.y,L=n.z;return s[0]=(1-(m+p))*D,s[1]=(d+_)*D,s[2]=(g-S)*D,s[3]=0,s[4]=(d-_)*P,s[5]=(1-(f+p))*P,s[6]=(x+M)*P,s[7]=0,s[8]=(g+S)*L,s[9]=(x-M)*L,s[10]=(1-(f+m))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/r,h=1/a,u=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Xn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===Xn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===xr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new O,Vn=new ge,gd=new O(0,0,0),xd=new O(1,1,1),Ei=new O,Hr=new O,En=new O,ih=new ge,sh=new zs;class Nn{constructor(t=0,e=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Oo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const rh=new O,ds=new zs,oi=new ge,Gr=new O,js=new O,vd=new O,Md=new zs,ah=new O(1,0,0),oh=new O(0,1,0),lh=new O(0,0,1),ch={type:"added"},Sd={type:"removed"},ps={type:"childadded",child:null},hl={type:"childremoved",child:null};class ke extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new O,e=new Nn,n=new zs,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new oe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(lh,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(js,Gr,this.up):oi.lookAt(Gr,js,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(oi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new O(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new O,li=new O,ul=new O,ci=new O,ms=new O,gs=new O,hh=new O,fl=new O,dl=new O,pl=new O,ml=new Ae,gl=new Ae,xl=new Ae;class _n{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),li.subVectors(n,e),ul.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(li),c=kn.dot(ul),l=li.dot(li),h=li.dot(ul),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),li.subVectors(t,e),kn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ms.subVectors(s,n),gs.subVectors(r,n),fl.subVectors(t,n);const c=ms.dot(fl),l=gs.dot(fl);if(c<=0&&l<=0)return e.copy(n);dl.subVectors(t,s);const h=ms.dot(dl),u=gs.dot(dl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ms,a);pl.subVectors(t,r);const d=ms.dot(pl),g=gs.dot(pl);if(g>=0&&d<=g)return e.copy(r);const m=d*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(gs,o);const x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return hh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(hh,o);const p=1/(x+m+f);return a=m*p,o=f*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Sc(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return xe.workingToColorSpace(rn.copy(this),t),Math.round(ue(rn.r*255,0,255))*65536+Math.round(ue(rn.g*255,0,255))*256+Math.round(ue(rn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(rn.copy(this),e);const n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=ze){xe.workingToColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,s=rn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Wr);const n=ur(Ti.h,Wr.h,e),s=ur(Ti.s,Wr.s,e),r=ur(Ti.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Jt;Jt.NAMES=Yu;let yd=0;class Yn extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=ji,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Fn extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new O,Xr=new bt;let Ed=0;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}}class Ec extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tc extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Td=0;const Cn=new ge,vl=new ke,xs=new O,Tn=new qn,Zs=new qn,Ke=new O;class Oe extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?Tc:Ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(Tn.min,Zs.min),Tn.expandByPoint(Ke),Ke.addVectors(Tn.max,Zs.max),Tn.expandByPoint(Ke)):(Tn.expandByPoint(Zs.min),Tn.expandByPoint(Zs.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ke.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(t,l),Ke.add(xs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new O,c[I]=new O;const l=new O,h=new O,u=new O,f=new bt,d=new bt,g=new bt,m=new O,x=new O;function p(I,y,E){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(F),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(F),o[I].add(m),o[y].add(m),o[E].add(m),c[I].add(x),c[y].add(x),c[E].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,y=M.length;I<y;++I){const E=M[I],F=E.start,G=E.count;for(let Y=F,tt=F+G;Y<tt;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const S=new O,_=new O,D=new O,P=new O;function L(I){D.fromBufferAttribute(s,I),P.copy(D);const y=o[I];S.copy(y),S.sub(D.multiplyScalar(D.dot(y))).normalize(),_.crossVectors(P,y);const F=_.dot(c[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,y=M.length;I<y;++I){const E=M[I],F=E.start,G=E.count;for(let Y=F,tt=F+G;Y<tt;Y+=3)L(t.getX(Y+0)),L(t.getX(Y+1)),L(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uh=new ge,Fi=new Rr,qr=new Ii,fh=new O,Yr=new O,jr=new O,Zr=new O,Ml=new O,Jr=new O,dh=new O,$r=new O;class te extends ke{constructor(t=new Oe,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ml.fromBufferAttribute(u,t),a?Jr.addScaledVector(Ml,h):Jr.addScaledVector(Ml.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(qr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(qr,fh)===null||Fi.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const x=f[g],p=a[x.materialIndex],M=Math.max(x.start,d.start),S=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,D=S;_<D;_+=3){const P=o.getX(_),L=o.getX(_+1),I=o.getX(_+2);s=Kr(this,p,t,n,l,h,u,P,L,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let x=g,p=m;x<p;x+=3){const M=o.getX(x),S=o.getX(x+1),_=o.getX(x+2);s=Kr(this,a,t,n,l,h,u,M,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const x=f[g],p=a[x.materialIndex],M=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,D=S;_<D;_+=3){const P=_,L=_+1,I=_+2;s=Kr(this,p,t,n,l,h,u,P,L,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=g,p=m;x<p;x+=3){const M=x,S=x+1,_=x+2;s=Kr(this,a,t,n,l,h,u,M,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function bd(i,t,e,n,s,r,a,o){let c;if(t.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ti,o),c===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:i}}function Kr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Yr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Zr);const h=bd(i,t,e,n,Yr,jr,Zr,dh);if(h){const u=new O;_n.getBarycoord(dh,Yr,jr,Zr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,u,new bt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,u,new bt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new O,materialIndex:0};_n.getNormal(Yr,jr,Zr,f.normal),h.face=f,h.barycoord=u}return h}class ni extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(m,x,p,M,S,_,D,P,L,I,y){const E=_/L,F=D/I,G=_/2,Y=D/2,tt=P/2,nt=L+1,ot=I+1;let _t=0,$=0;const ht=new O;for(let xt=0;xt<ot;xt++){const wt=xt*F-Y;for(let Ft=0;Ft<nt;Ft++){const Tt=Ft*E-G;ht[m]=Tt*M,ht[x]=wt*S,ht[p]=tt,l.push(ht.x,ht.y,ht.z),ht[m]=0,ht[x]=0,ht[p]=P>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Ft/L),u.push(1-xt/I),_t+=1}}for(let xt=0;xt<I;xt++)for(let wt=0;wt<L;wt++){const Ft=f+wt+nt*xt,Tt=f+wt+nt*(xt+1),zt=f+(wt+1)+nt*(xt+1),Lt=f+(wt+1)+nt*xt;c.push(Ft,Tt,Lt),c.push(Tt,zt,Lt),$+=6}o.addGroup(d,$,y),d+=$,f+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){const t={};for(let e=0;e<i.length;e++){const n=Ns(i[e]);for(const s in n)t[s]=n[s]}return t}function wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const In={clone:Ns,merge:cn};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bc extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new O,ph=new bt,mh=new bt;class bn extends bc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,vs=1;class Zu extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new bn(_s,vs,t,e);r.layers=this.layers,this.add(r);const a=new bn(_s,vs,t,e);a.layers=this.layers,this.add(a);const o=new bn(_s,vs,t,e);o.layers=this.layers,this.add(o);const c=new bn(_s,vs,t,e);c.layers=this.layers,this.add(c);const l=new bn(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wc extends nn{constructor(t=[],e=$i,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ju extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Qe});r.uniforms.tEquirect.value=e;const a=new te(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=wn),new Zu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ie extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cd={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const m of t.hand.values()){const x=e.getJointPose(m,n),p=this._getHandJoint(l,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new zo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ac{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $u extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ku{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new O;class Mr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qu extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ms;const Js=new O,Ss=new O,ys=new O,Es=new bt,$s=new bt,tf=new ge,Qr=new O,Ks=new O,ta=new O,gh=new bt,Sl=new bt,xh=new bt;class Pd extends ke{constructor(t=new Qu){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ku(e,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Mr(n,3,0,!1)),Ms.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=Ms,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-ys.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ea(Qr.set(-.5,-.5,0),ys,a,Ss,s,r),ea(Ks.set(.5,-.5,0),ys,a,Ss,s,r),ea(ta.set(.5,.5,0),ys,a,Ss,s,r),gh.set(0,0),Sl.set(1,0),xh.set(1,1);let o=t.ray.intersectTriangle(Qr,Ks,ta,!1,Js);if(o===null&&(ea(Ks.set(-.5,.5,0),ys,a,Ss,s,r),Sl.set(0,1),o=t.ray.intersectTriangle(Qr,ta,Ks,!1,Js),o===null))return;const c=t.ray.origin.distanceTo(Js);c<t.near||c>t.far||e.push({distance:c,point:Js.clone(),uv:_n.getInterpolation(Js,Qr,Ks,ta,gh,Sl,xh,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ea(i,t,e,n,s,r){Es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=r*Es.x-s*Es.y,$s.y=s*Es.x+r*Es.y):$s.copy(Es),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(tf)}class Bs extends nn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jl extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ts=new ge,_h=new ge,na=[],vh=new qn,Dd=new ge,Qs=new te,tr=new Ii;class Rc extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),vh.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),tr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),_h.multiplyMatrices(n,Ts),Qs.matrixWorld=_h,Qs.raycast(t,na);for(let a=0,o=na.length;a<o;a++){const c=na[a];c.instanceId=r,c.object=this,e.push(c)}na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Io,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yl=new O,Id=new O,Ld=new oe;class wi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=yl.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Ii,Ud=new bt(.5,.5),ia=new O;class Bo{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],m=r[9],x=r[10],p=r[11],M=r[12],S=r[13],_=r[14],D=r[15];if(s[0].setComponents(l-a,d-h,p-g,D-M).normalize(),s[1].setComponents(l+a,d+h,p+g,D+M).normalize(),s[2].setComponents(l+o,d+u,p+m,D+S).normalize(),s[3].setComponents(l-o,d-u,p-m,D-S).normalize(),n)s[4].setComponents(c,f,x,_).normalize(),s[5].setComponents(l-c,d-f,p-x,D-_).normalize();else if(s[4].setComponents(l-c,d-f,p-x,D-_).normalize(),e===Xn)s[5].setComponents(l+c,d+f,p+x,D+_).normalize();else if(e===xr)s[5].setComponents(c,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=Ud.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vo extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new O,So=new O,Mh=new ge,er=new Rr,sa=new Ii,El=new O,Sh=new O;class ef extends ke{constructor(t=new Oe,e=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Mo.fromBufferAttribute(e,s-1),So.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Mo.distanceTo(So);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Mh.copy(s).invert(),er.copy(t.ray).applyMatrix4(Mh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=d,x=g-1;m<x;m+=l){const p=h.getX(m),M=h.getX(m+1),S=ra(this,t,er,c,p,M,m);S&&e.push(S)}if(this.isLineLoop){const m=h.getX(g-1),x=h.getX(d),p=ra(this,t,er,c,m,x,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,x=g-1;m<x;m+=l){const p=ra(this,t,er,c,m,m+1,m);p&&e.push(p)}if(this.isLineLoop){const m=ra(this,t,er,c,g-1,d,g-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ra(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),e.distanceSqToSegment(Mo,So,El,Sh)>n)return;El.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(El);if(!(l<t.near||l>t.far))return{distance:l,point:Sh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const yh=new O,Eh=new O;class Cc extends ef{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yh.fromBufferAttribute(e,s),Eh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yh.distanceTo(Eh);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nf extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Th=new ge,Zl=new Rr,aa=new Ii,oa=new O;class Nd extends ke{constructor(t=new Oe,e=new nf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Th.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(Th);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,m=d;g<m;g++){const x=l.getX(g);oa.fromBufferAttribute(u,x),bh(oa,x,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,m=d;g<m;g++)oa.fromBufferAttribute(u,g),bh(oa,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bh(i,t,e,n,s,r,a){const o=Zl.distanceSqToPoint(i);if(o<e){const c=new O;Zl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ei extends nn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends nn{constructor(t,e,n=Ri,s,r,a,o=on,c=on,l,h=Us,u=1){if(h!==Us&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pc extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dc extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,m=s+1,x=new O,p=new O;for(let M=0;M<=g;M++){let S=0,_=0,D=0,P=0;if(M<=n){const y=M/n,E=y*Math.PI/2;_=-h-t*Math.cos(E),D=t*Math.sin(E),P=-t*Math.cos(E),S=y*u}else if(M<=n+r){const y=(M-n)/r;_=-h+y*e,D=t,P=0,S=u+y*f}else{const y=(M-n-r)/n,E=y*Math.PI/2;_=h+t*Math.sin(E),D=t*Math.cos(E),P=t*Math.sin(E),S=u+f+y*u}const L=Math.max(0,Math.min(1,S/d));let I=0;M===0?I=.5/s:M===g&&(I=-.5/s);for(let y=0;y<=s;y++){const E=y/s,F=E*Math.PI*2,G=Math.sin(F),Y=Math.cos(F);p.x=-D*Y,p.y=_,p.z=D*G,o.push(p.x,p.y,p.z),x.set(-D*Y,P,D*G),x.normalize(),c.push(x.x,x.y,x.z),l.push(E+I,L)}if(M>0){const y=(M-1)*m;for(let E=0;E<s;E++){const F=y+E,G=y+E+1,Y=M*m+E,tt=M*m+E+1;a.push(F,G,Y),a.push(G,tt,Y)}}}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Sr extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new O,h=new bt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Kn extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const m=[],x=n/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function M(){const _=new O,D=new O;let P=0;const L=(e-t)/n;for(let I=0;I<=r;I++){const y=[],E=I/r,F=E*(e-t)+t;for(let G=0;G<=s;G++){const Y=G/s,tt=Y*c+o,nt=Math.sin(tt),ot=Math.cos(tt);D.x=F*nt,D.y=-E*n+x,D.z=F*ot,u.push(D.x,D.y,D.z),_.set(nt,L,ot).normalize(),f.push(_.x,_.y,_.z),d.push(Y,1-E),y.push(g++)}m.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){const E=m[y][I],F=m[y+1][I],G=m[y+1][I+1],Y=m[y][I+1];(t>0||y!==0)&&(h.push(E,F,Y),P+=3),(e>0||y!==r-1)&&(h.push(F,G,Y),P+=3)}l.addGroup(p,P,0),p+=P}function S(_){const D=g,P=new bt,L=new O;let I=0;const y=_===!0?t:e,E=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),g++;const F=g;for(let G=0;G<=s;G++){const tt=G/s*c+o,nt=Math.cos(tt),ot=Math.sin(tt);L.x=y*ot,L.y=x*E,L.z=y*nt,u.push(L.x,L.y,L.z),f.push(0,E,0),P.x=nt*.5+.5,P.y=ot*.5*E+.5,d.push(P.x,P.y),g++}for(let G=0;G<s;G++){const Y=D+G,tt=F+G;_===!0?h.push(tt,tt+1,Y):h.push(tt+1,tt,Y),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qi extends Kn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new O,_=new O,D=new O;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],_),d(e[P+2],D),c(S,_,D,M)}function c(M,S,_,D){const P=D+1,L=[];for(let I=0;I<=P;I++){L[I]=[];const y=M.clone().lerp(_,I/P),E=S.clone().lerp(_,I/P),F=P-I;for(let G=0;G<=F;G++)G===0&&I===P?L[I][G]=y:L[I][G]=y.clone().lerp(E,G/F)}for(let I=0;I<P;I++)for(let y=0;y<2*(P-I)-1;y++){const E=Math.floor(y/2);y%2===0?(f(L[I][E+1]),f(L[I+1][E]),f(L[I][E])):(f(L[I][E+1]),f(L[I+1][E+1]),f(L[I+1][E]))}}function l(M){const S=new O;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const M=new O;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const _=x(M)/2/Math.PI+.5,D=p(M)/Math.PI+.5;a.push(_,1-D)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],_=a[M+2],D=a[M+4],P=Math.max(S,_,D),L=Math.min(S,_,D);P>.9&&L<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),D<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){const _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const M=new O,S=new O,_=new O,D=new O,P=new bt,L=new bt,I=new bt;for(let y=0,E=0;y<r.length;y+=9,E+=6){M.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),P.set(a[E+0],a[E+1]),L.set(a[E+2],a[E+3]),I.set(a[E+4],a[E+5]),D.copy(M).add(S).add(_).divideScalar(3);const F=x(D);m(P,E+0,M,F),m(L,E+2,S,F),m(I,E+4,_,F)}}function m(M,S,_,D){D<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=D/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.vertices,t.indices,t.radius,t.details)}}const la=new O,ca=new O,Tl=new O,ha=new _n;class Fd extends Oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Cs*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:m,b:x,c:p}=ha;if(m.fromBufferAttribute(o,l[0]),x.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ha.getNormal(Tl),u[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const S=(M+1)%3,_=u[M],D=u[S],P=ha[h[M]],L=ha[h[S]],I=`${_}_${D}`,y=`${D}_${_}`;y in f&&f[y]?(Tl.dot(f[y].normal)<=r&&(d.push(P.x,P.y,P.z),d.push(L.x,L.y,L.z)),f[y]=null):I in f||(f[I]={index0:l[M],index1:l[S],normal:Tl.clone()})}}for(const g in f)if(f[g]){const{index0:m,index1:x}=f[g];la.fromBufferAttribute(o,m),ca.fromBufferAttribute(o,x),d.push(la.x,la.y,la.z),d.push(ca.x,ca.y,ca.z)}this.setAttribute("position",new le(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new bt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],a=[],o=new O,c=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ho extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sf extends Ho{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ua=new O,bl=new Ic,wl=new Ic,Al=new Ic;class rf extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,x),wl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,x),Al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,x)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),wl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bl.calc(c),wl.calc(c),Al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Od(i,t){const e=1-i;return e*e*t}function zd(i,t){return 2*(1-i)*i*t}function Bd(i,t){return i*i*t}function fr(i,t,e,n){return Od(i,t)+zd(i,e)+Bd(i,n)}function Vd(i,t){const e=1-i;return e*e*e*t}function kd(i,t){const e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Gd(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Vd(i,t)+kd(i,e)+Hd(i,n)+Gd(i,s)}class Lc extends jn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,s.x,r.x,a.x,o.x),dr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class af extends jn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,s.x,r.x,a.x,o.x),dr(t,s.y,r.y,a.y,o.y),dr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uc extends jn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class of extends jn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nc extends jn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends jn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wh(o,c.x,l.x,h.x,u.x),wh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var yo=Object.freeze({__proto__:null,ArcCurve:sf,CatmullRomCurve3:rf,CubicBezierCurve:Lc,CubicBezierCurve3:af,EllipseCurve:Ho,LineCurve:Uc,LineCurve3:of,QuadraticBezierCurve:Nc,QuadraticBezierCurve3:Fc,SplineCurve:Oc});class lf extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yo[s.type]().fromJSON(s))}return this}}class Eo extends lf{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Uc(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Nc(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Lc(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Ho(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Go extends Eo{constructor(t){super(t),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Eo().fromJSON(s))}return this}}function Wd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=cf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Zd(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return yr(r,a,e,o,c,l,0),a}function cf(i,t,e,n,s){let r;if(s===ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ah(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ah(a/n|0,i[a],i[a+1],r);return r&&Fs(r,r.next)&&(Tr(r),r=r.next),r}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Be(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?qd(i,n,s,r):Xd(i)){t.push(c.i,i.i,l.i),Tr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Yd(es(i),t),yr(i,t,e,n,s,r,2)):a===2&&jd(i,t,e,n,s,r):yr(es(i),t,e,n,s,r,1);break}}}function Xd(i){const t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&rr(s,o,r,c,a,l,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),m=Math.max(o,c,l),x=Math.max(h,u,f),p=Jl(d,g,t,e,n),M=Jl(m,x,t,e,n);let S=i.prevZ,_=i.nextZ;for(;S&&S.z>=p&&_&&_.z<=M;){if(S.x>=d&&S.x<=m&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&rr(o,h,c,u,l,f,S.x,S.y)&&Be(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=m&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&rr(o,h,c,u,l,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=m&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&rr(o,h,c,u,l,f,S.x,S.y)&&Be(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=m&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&rr(o,h,c,u,l,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Fs(n,s)&&uf(n,e,e.next,s)&&Er(n,s)&&Er(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return es(e)}function jd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ip(a,o)){let c=ff(a,o);a=es(a,a.next),c=es(c,c.next),yr(a,t,e,n,s,r,0),yr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=cf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(np(l))}s.sort(Jd);for(let r=0;r<s.length;r++)e=$d(s[r],e);return e}function Jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $d(i,t){const e=Kd(i,t);if(!e)return t;const n=ff(e,i);return es(n,n.next),es(e,e.next)}function Kd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&hf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Er(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Qd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Qd(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function tp(i,t,e,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ep(s)}function ep(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hf(i,t,e,n,s,r,a,o)}function ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sp(i,t)&&(Er(i,t)&&Er(t,i)&&rp(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Fs(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){const s=da(Be(i,t,e)),r=da(Be(i,t,n)),a=da(Be(e,n,i)),o=da(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||a===0&&fa(e,i,n)||o===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function da(i){return i>0?1:i<0?-1:0}function sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Er(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function rp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){const e=$l(i.i,i.x,i.y),n=$l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ah(i,t,e,n){const s=$l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class op{static triangulate(t,e,n=2){return Wd(t,e,n)}}class Yi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Yi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Rh(t),Ch(n,t);let a=t.length;e.forEach(Rh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ch(n,e[c]);const o=op.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Rh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Pr extends Oe{constructor(t=new Go([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:lp;let S,_=!1,D,P,L,I;p&&(S=p.getSpacedPoints(h),_=!0,f=!1,D=p.computeFrenetFrames(h,!1),P=new O,L=new O,I=new O),f||(x=0,d=0,g=0,m=0);const y=o.extractPoints(l);let E=y.shape;const F=y.holes;if(!Yi.isClockWise(E)){E=E.reverse();for(let dt=0,it=F.length;dt<it;dt++){const mt=F[dt];Yi.isClockWise(mt)&&(F[dt]=mt.reverse())}}function Y(dt){const mt=10000000000000001e-36;let ut=dt[0];for(let Rt=1;Rt<=dt.length;Rt++){const yt=Rt%dt.length,w=dt[yt],et=w.x-ut.x,St=w.y-ut.y,A=et*et+St*St,v=Math.max(Math.abs(w.x),Math.abs(w.y),Math.abs(ut.x),Math.abs(ut.y)),V=mt*v*v;if(A<=V){dt.splice(yt,1),Rt--;continue}ut=w}}Y(E),F.forEach(Y);const tt=F.length,nt=E;for(let dt=0;dt<tt;dt++){const it=F[dt];E=E.concat(it)}function ot(dt,it,mt){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(it,mt)}const _t=E.length;function $(dt,it,mt){let ut,Rt,yt;const w=dt.x-it.x,et=dt.y-it.y,St=mt.x-dt.x,A=mt.y-dt.y,v=w*w+et*et,V=w*A-et*St;if(Math.abs(V)>Number.EPSILON){const R=Math.sqrt(v),q=Math.sqrt(St*St+A*A),H=it.x-et/R,ft=it.y+w/R,b=mt.x-A/q,B=mt.y+St/q,k=((b-H)*A-(B-ft)*St)/(w*A-et*St);ut=H+w*k-dt.x,Rt=ft+et*k-dt.y;const C=ut*ut+Rt*Rt;if(C<=2)return new bt(ut,Rt);yt=Math.sqrt(C/2)}else{let R=!1;w>Number.EPSILON?St>Number.EPSILON&&(R=!0):w<-Number.EPSILON?St<-Number.EPSILON&&(R=!0):Math.sign(et)===Math.sign(A)&&(R=!0),R?(ut=-et,Rt=w,yt=Math.sqrt(v)):(ut=w,Rt=et,yt=Math.sqrt(v/2))}return new bt(ut/yt,Rt/yt)}const ht=[];for(let dt=0,it=nt.length,mt=it-1,ut=dt+1;dt<it;dt++,mt++,ut++)mt===it&&(mt=0),ut===it&&(ut=0),ht[dt]=$(nt[dt],nt[mt],nt[ut]);const xt=[];let wt,Ft=ht.concat();for(let dt=0,it=tt;dt<it;dt++){const mt=F[dt];wt=[];for(let ut=0,Rt=mt.length,yt=Rt-1,w=ut+1;ut<Rt;ut++,yt++,w++)yt===Rt&&(yt=0),w===Rt&&(w=0),wt[ut]=$(mt[ut],mt[yt],mt[w]);xt.push(wt),Ft=Ft.concat(wt)}let Tt;if(x===0)Tt=Yi.triangulateShape(nt,F);else{const dt=[],it=[];for(let mt=0;mt<x;mt++){const ut=mt/x,Rt=d*Math.cos(ut*Math.PI/2),yt=g*Math.sin(ut*Math.PI/2)+m;for(let w=0,et=nt.length;w<et;w++){const St=ot(nt[w],ht[w],yt);Dt(St.x,St.y,-Rt),ut===0&&dt.push(St)}for(let w=0,et=tt;w<et;w++){const St=F[w];wt=xt[w];const A=[];for(let v=0,V=St.length;v<V;v++){const R=ot(St[v],wt[v],yt);Dt(R.x,R.y,-Rt),ut===0&&A.push(R)}ut===0&&it.push(A)}}Tt=Yi.triangulateShape(dt,it)}const zt=Tt.length,Lt=g+m;for(let dt=0;dt<_t;dt++){const it=f?ot(E[dt],Ft[dt],Lt):E[dt];_?(L.copy(D.normals[0]).multiplyScalar(it.x),P.copy(D.binormals[0]).multiplyScalar(it.y),I.copy(S[0]).add(L).add(P),Dt(I.x,I.y,I.z)):Dt(it.x,it.y,0)}for(let dt=1;dt<=h;dt++)for(let it=0;it<_t;it++){const mt=f?ot(E[it],Ft[it],Lt):E[it];_?(L.copy(D.normals[dt]).multiplyScalar(mt.x),P.copy(D.binormals[dt]).multiplyScalar(mt.y),I.copy(S[dt]).add(L).add(P),Dt(I.x,I.y,I.z)):Dt(mt.x,mt.y,u/h*dt)}for(let dt=x-1;dt>=0;dt--){const it=dt/x,mt=d*Math.cos(it*Math.PI/2),ut=g*Math.sin(it*Math.PI/2)+m;for(let Rt=0,yt=nt.length;Rt<yt;Rt++){const w=ot(nt[Rt],ht[Rt],ut);Dt(w.x,w.y,u+mt)}for(let Rt=0,yt=F.length;Rt<yt;Rt++){const w=F[Rt];wt=xt[Rt];for(let et=0,St=w.length;et<St;et++){const A=ot(w[et],wt[et],ut);_?Dt(A.x,A.y+S[h-1].y,S[h-1].x+mt):Dt(A.x,A.y,u+mt)}}}X(),at();function X(){const dt=s.length/3;if(f){let it=0,mt=_t*it;for(let ut=0;ut<zt;ut++){const Rt=Tt[ut];It(Rt[2]+mt,Rt[1]+mt,Rt[0]+mt)}it=h+x*2,mt=_t*it;for(let ut=0;ut<zt;ut++){const Rt=Tt[ut];It(Rt[0]+mt,Rt[1]+mt,Rt[2]+mt)}}else{for(let it=0;it<zt;it++){const mt=Tt[it];It(mt[2],mt[1],mt[0])}for(let it=0;it<zt;it++){const mt=Tt[it];It(mt[0]+_t*h,mt[1]+_t*h,mt[2]+_t*h)}}n.addGroup(dt,s.length/3-dt,0)}function at(){const dt=s.length/3;let it=0;At(nt,it),it+=nt.length;for(let mt=0,ut=F.length;mt<ut;mt++){const Rt=F[mt];At(Rt,it),it+=Rt.length}n.addGroup(dt,s.length/3-dt,1)}function At(dt,it){let mt=dt.length;for(;--mt>=0;){const ut=mt;let Rt=mt-1;Rt<0&&(Rt=dt.length-1);for(let yt=0,w=h+x*2;yt<w;yt++){const et=_t*yt,St=_t*(yt+1),A=it+ut+et,v=it+Rt+et,V=it+Rt+St,R=it+ut+St;kt(A,v,V,R)}}}function Dt(dt,it,mt){c.push(dt),c.push(it),c.push(mt)}function It(dt,it,mt){Ht(dt),Ht(it),Ht(mt);const ut=s.length/3,Rt=M.generateTopUV(n,s,ut-3,ut-2,ut-1);U(Rt[0]),U(Rt[1]),U(Rt[2])}function kt(dt,it,mt,ut){Ht(dt),Ht(it),Ht(ut),Ht(it),Ht(mt),Ht(ut);const Rt=s.length/3,yt=M.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);U(yt[0]),U(yt[1]),U(yt[3]),U(yt[1]),U(yt[2]),U(yt[3])}function Ht(dt){s.push(c[dt*3+0]),s.push(c[dt*3+1]),s.push(c[dt*3+2])}function U(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yo[s.type]().fromJSON(s)),new Pr(n,t.options)}}const lp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,c),new bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],m=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new bt(a,1-c),new bt(l,1-u),new bt(f,1-g),new bt(m,1-p)]:[new bt(o,1-c),new bt(h,1-u),new bt(d,1-g),new bt(x,1-p)]}};function cp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wo extends Cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class zc extends Cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zc(t.radius,t.detail)}}class On extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],m=[],x=[];for(let p=0;p<h;p++){const M=p*f-a;for(let S=0;S<l;S++){const _=S*u-r;g.push(_,-M,0),m.push(0,0,1),x.push(S/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const S=M+l*p,_=M+l*(p+1),D=M+1+l*(p+1),P=M+1+l*p;d.push(S,_,P),d.push(_,D,P)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xo extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new O,g=new bt;for(let m=0;m<=s;m++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let m=0;m<s;m++){const x=m*(n+1);for(let p=0;p<n;p++){const M=p+x,S=M,_=M+n+1,D=M+n+2,P=M+1;o.push(S,_,P),o.push(_,D,P)}}this.setIndex(o),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class br extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new O,f=new O,d=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){const P=D/e;u.x=-t*Math.cos(s+P*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+P*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(P+_,1-S),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const S=h[p][M+1],_=h[p][M],D=h[p+1][M],P=h[p+1][M+1];(p!==0||a>0)&&d.push(S,_,P),(p!==n-1||c<Math.PI)&&d.push(_,D,P)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qo extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const m=g/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const m=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(m,x,M),a.push(x,p,M)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bc extends Oe{constructor(t=new Fc(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,c=new O,l=new bt;let h=new O;const u=[],f=[],d=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function m(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),M(),p()}function x(S){h=t.getPointAt(S/e,h);const _=a.normals[S],D=a.binormals[S];for(let P=0;P<=s;P++){const L=P/s*Math.PI*2,I=Math.sin(L),y=-Math.cos(L);c.x=y*_.x+I*D.x,c.y=y*_.y+I*D.y,c.z=y*_.z+I*D.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){const D=(s+1)*(S-1)+(_-1),P=(s+1)*S+(_-1),L=(s+1)*S+_,I=(s+1)*(S-1)+_;g.push(D,P,I),g.push(P,L,I)}}function M(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)l.x=S/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bc(new yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class df extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hn extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ns extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class pf extends Yn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class mf extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gf extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xf extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yo extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hp extends Yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Rl=new ge,Ph=new O,Dh=new O;class _f{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ih=new ge,nr=new O,Cl=new O;class up extends _f{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Cl.copy(n.position),Cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,n.coordinateSystem,n.reversedDepth)}}class vf extends Yo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new up}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jo extends bc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fp extends _f{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dp extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mf extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Sf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Lh=new ge;class pp{constructor(t,e,n=0,s=1/0){this.ray=new Rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(t,e=!0,n=[]){return Kl(t,this,n,e),n.sort(Uh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kl(t[s],this,n,e);return n.sort(Uh),n}}function Uh(i,t){return i.distance-t.distance}function Kl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Kl(r[a],t,e,!0)}}class mp{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gp extends Cc{constructor(t=10,e=10,n=4473924,s=8947848){n=new Jt(n),s=new Jt(s);const r=e/2,a=t/e,o=t/2,c=[],l=[];for(let f=0,d=0,g=-o;f<=e;f++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const m=f===r?n:s;m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3}const h=new Oe;h.setAttribute("position",new le(c,3)),h.setAttribute("color",new le(l,3));const u=new Vo({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const pa=new qn;class xp extends Cc{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Oe;r.setIndex(new fn(n,1)),r.setAttribute("position",new fn(s,3)),super(r,new Vo({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&pa.setFromObject(this.object),pa.isEmpty())return;const t=pa.min,e=pa.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class _p extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Nh(i,t,e,n){const s=vp(n);switch(e){case xc:return i*t;case Io:return i*t/s.components*s.byteLength;case Lo:return i*t/s.components*s.byteLength;case vc:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case _c:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(i){switch(i){case Un:case dc:return{byteLength:1,components:1};case Ls:case pc:case An:return{byteLength:2,components:1};case Po:case Do:return{byteLength:2,components:4};case Ri:case Co:case Ln:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,Mm=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Sp,alphahash_pars_fragment:yp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Pp,begin_vertex:Dp,beginnormal_vertex:Ip,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Bp,color_fragment:Vp,color_pars_fragment:kp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:$p,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:ym,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Lm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:zm,normal_fragment_maps:Bm,normal_pars_fragment:Vm,normal_pars_vertex:km,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:jm,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:v0,background_vert:M0,background_frag:S0,backgroundCube_vert:y0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:b0,depth_vert:w0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:P0,equirect_frag:D0,linedashed_vert:I0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:z0,meshmatcap_frag:B0,meshnormal_vert:V0,meshnormal_frag:k0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:j0,points_frag:Z0,shadow_vert:J0,shadow_frag:$0,sprite_vert:K0,sprite_frag:Q0},Bt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Gn={basic:{uniforms:cn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:cn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:cn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:cn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:cn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:cn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:cn([Bt.points,Bt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:cn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:cn([Bt.common,Bt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:cn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:cn([Bt.sprite,Bt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:cn([Bt.common,Bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:cn([Bt.lights,Bt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Gn.physical={uniforms:cn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const ma={r:0,b:0,g:0},zi=new Nn,tg=new ge;function eg(i,t,e,n,s,r,a){const o=new Jt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function m(S){let _=!1;const D=g(S);D===null?p(o,c):D&&D.isColor&&(p(D,1),_=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,_){const D=g(_);D&&(D.isCubeTexture||D.mapping===wr)?(h===void 0&&(h=new te(new ni(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Ns(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(_.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(zi)),h.material.toneMapped=xe.getTransfer(D.colorSpace)!==Ee,(u!==D||f!==D.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=D,f=D.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new te(new On(2,2),new Ve({name:"BackgroundMaterial",uniforms:Ns(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(D.colorSpace)!==Ee,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||f!==D.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=D,f=D.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(ma,ju(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:m,addToRenderList:x,dispose:M}}function ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(E,F,G,Y,tt){let nt=!1;const ot=u(Y,G,F);r!==ot&&(r=ot,l(r.object)),nt=d(E,Y,G,tt),nt&&g(E,Y,G,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,_(E,F,G,Y),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,F,G){const Y=G.wireframe===!0;let tt=n[E.id];tt===void 0&&(tt={},n[E.id]=tt);let nt=tt[F.id];nt===void 0&&(nt={},tt[F.id]=nt);let ot=nt[Y];return ot===void 0&&(ot=f(c()),nt[Y]=ot),ot}function f(E){const F=[],G=[],Y=[];for(let tt=0;tt<e;tt++)F[tt]=0,G[tt]=0,Y[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:Y,object:E,attributes:{},index:null}}function d(E,F,G,Y){const tt=r.attributes,nt=F.attributes;let ot=0;const _t=G.getAttributes();for(const $ in _t)if(_t[$].location>=0){const xt=tt[$];let wt=nt[$];if(wt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(wt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(wt=E.instanceColor)),xt===void 0||xt.attribute!==wt||wt&&xt.data!==wt.data)return!0;ot++}return r.attributesNum!==ot||r.index!==Y}function g(E,F,G,Y){const tt={},nt=F.attributes;let ot=0;const _t=G.getAttributes();for(const $ in _t)if(_t[$].location>=0){let xt=nt[$];xt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor));const wt={};wt.attribute=xt,xt&&xt.data&&(wt.data=xt.data),tt[$]=wt,ot++}r.attributes=tt,r.attributesNum=ot,r.index=Y}function m(){const E=r.newAttributes;for(let F=0,G=E.length;F<G;F++)E[F]=0}function x(E){p(E,0)}function p(E,F){const G=r.newAttributes,Y=r.enabledAttributes,tt=r.attributeDivisors;G[E]=1,Y[E]===0&&(i.enableVertexAttribArray(E),Y[E]=1),tt[E]!==F&&(i.vertexAttribDivisor(E,F),tt[E]=F)}function M(){const E=r.newAttributes,F=r.enabledAttributes;for(let G=0,Y=F.length;G<Y;G++)F[G]!==E[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function S(E,F,G,Y,tt,nt,ot){ot===!0?i.vertexAttribIPointer(E,F,G,tt,nt):i.vertexAttribPointer(E,F,G,Y,tt,nt)}function _(E,F,G,Y){m();const tt=Y.attributes,nt=G.getAttributes(),ot=F.defaultAttributeValues;for(const _t in nt){const $=nt[_t];if($.location>=0){let ht=tt[_t];if(ht===void 0&&(_t==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),_t==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor)),ht!==void 0){const xt=ht.normalized,wt=ht.itemSize,Ft=t.get(ht);if(Ft===void 0)continue;const Tt=Ft.buffer,zt=Ft.type,Lt=Ft.bytesPerElement,X=zt===i.INT||zt===i.UNSIGNED_INT||ht.gpuType===Co;if(ht.isInterleavedBufferAttribute){const at=ht.data,At=at.stride,Dt=ht.offset;if(at.isInstancedInterleavedBuffer){for(let It=0;It<$.locationSize;It++)p($.location+It,at.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<$.locationSize;It++)x($.location+It);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let It=0;It<$.locationSize;It++)S($.location+It,wt/$.locationSize,zt,xt,At*Lt,(Dt+wt/$.locationSize*It)*Lt,X)}else{if(ht.isInstancedBufferAttribute){for(let at=0;at<$.locationSize;at++)p($.location+at,ht.meshPerAttribute);E.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let at=0;at<$.locationSize;at++)x($.location+at);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let at=0;at<$.locationSize;at++)S($.location+at,wt/$.locationSize,zt,xt,wt*Lt,wt/$.locationSize*at*Lt,X)}}else if(ot!==void 0){const xt=ot[_t];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv($.location,xt);break;case 3:i.vertexAttrib3fv($.location,xt);break;case 4:i.vertexAttrib4fv($.location,xt);break;default:i.vertexAttrib1fv($.location,xt)}}}}M()}function D(){I();for(const E in n){const F=n[E];for(const G in F){const Y=F[G];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete F[G]}delete n[E]}}function P(E){if(n[E.id]===void 0)return;const F=n[E.id];for(const G in F){const Y=F[G];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete F[G]}delete n[E.id]}function L(E){for(const F in n){const G=n[F];if(G[E.id]===void 0)continue;const Y=G[E.id];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete G[E.id]}}function I(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:m,enableAttribute:x,disableUnusedAttributes:M}}function ig(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==vn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const I=L===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Un&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ln&&!I)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:D,maxSamples:P}}function rg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new wi,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{const M=r?0:n,S=M*4;let _=p.clippingState||null;c.value=_,_=h(g,f,S,d);for(let D=0;D!==S;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let x=null;if(m!==0){if(x=c.value,g!==!0||x===null){const p=d+m*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let S=0,_=d;S!==m;++S,_+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(x,_),x[_+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function ag(i){let t=new WeakMap;function e(a,o){return o===mr?a.mapping=$i:o===Va&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mr||o===Va)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ju(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Rs=4,Fh=[.125,.215,.35,.446,.526,.582],Wi=20,Pl=new jo,Oh=new Jt;let Dl=null,Il=0,Ll=0,Ul=!1;const Gi=(1+Math.sqrt(5))/2,bs=1/Gi,zh=[new O(-Gi,bs,0),new O(Gi,bs,0),new O(-bs,0,Gi),new O(bs,0,Gi),new O(0,Gi,-bs),new O(0,Gi,bs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],og=new O;class To{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=og}=r;Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Il,Ll),this._renderer.xr.enabled=Ul,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:An,format:vn,colorSpace:Ci,depthBuffer:!1},s=Bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,s,r){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Oh),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const m=new Fn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new te(new ni,m);let p=!1;const M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Oh),p=!0);for(let S=0;S<6;S++){const _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));const D=this._cubeSize;ga(s,_*D,S>2?D:0,D,D),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Pl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Wi-1),m=r/g,x=isFinite(r)?1+Math.floor(h*m):Wi;x>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Wi}`);const p=[];let M=0;for(let L=0;L<Wi;++L){const I=L/m,y=Math.exp(-I*I/2);p.push(y),L===0?M+=y:L<x&&(M+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const _=this._sizeLods[s],D=3*_*(s>S-Rs?s-S+Rs:0),P=4*(this._cubeSize-_);ga(e,D,P,3*_,2*_),c.setRenderTarget(e),c.render(u,Pl)}}function lg(i){const t=[],e=[],n=[];let s=i;const r=i-Rs+1+Fh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Rs?c=Fh[a-i+Rs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,x=2,p=1,M=new Float32Array(m*g*d),S=new Float32Array(x*g*d),_=new Float32Array(p*g*d);for(let P=0;P<d;P++){const L=P%3*2/3-1,I=P>2?0:-1,y=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];M.set(y,m*g*P),S.set(f,x*g*P);const E=[P,P,P,P,P,P];_.set(E,p*g*P)}const D=new Oe;D.setAttribute("position",new fn(M,m)),D.setAttribute("uv",new fn(S,x)),D.setAttribute("faceIndex",new fn(_,p)),t.push(D),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bh(i,t,e){const n=new un(i,t,e);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cg(i,t,e){const n=new Float32Array(Wi),s=new O(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Vh(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function kh(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qe,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function hg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===mr||c===Va,h=c===$i||c===Ki;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new To(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new To(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ug(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const M=d.array;m=d.version;for(let S=0,_=M.length;S<_;S+=3){const D=M[S+0],P=M[S+1],L=M[S+2];f.push(D,P,P,L,L,D)}}else if(g!==void 0){const M=g.array;m=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const D=S+0,P=S+1,L=S+2;f.push(D,P,P,L,L,D)}}else return;const x=new(Hu(f)?Tc:Ec)(f,1);x.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];e.update(x,n,1)}function u(f,d,g,m){if(g===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],m[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,m,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*m[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){const n=new WeakMap,s=new Ae;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),m===!0&&(S=3);let _=o.attributes.position.count*S,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const P=new Float32Array(_*D*4*u),L=new yc(P,_,D,u);L.type=Ln,L.needsUpdate=!0;const I=S*4;for(let E=0;E<u;E++){const F=x[E],G=p[E],Y=M[E],tt=_*D*4*E;for(let nt=0;nt<F.count;nt++){const ot=nt*I;d===!0&&(s.fromBufferAttribute(F,nt),P[tt+ot+0]=s.x,P[tt+ot+1]=s.y,P[tt+ot+2]=s.z,P[tt+ot+3]=0),g===!0&&(s.fromBufferAttribute(G,nt),P[tt+ot+4]=s.x,P[tt+ot+5]=s.y,P[tt+ot+6]=s.z,P[tt+ot+7]=0),m===!0&&(s.fromBufferAttribute(Y,nt),P[tt+ot+8]=s.x,P[tt+ot+9]=s.y,P[tt+ot+10]=s.z,P[tt+ot+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new bt(_,D)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Ef=new nn,Hh=new ko(1,1),Tf=new yc,bf=new qu,wf=new wc,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Vs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zo(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),je(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),je(e,n)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),je(e,n)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Mc,r=Hh):r=Ef,e.setTexture2D(t||r,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wf,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tf,s)}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return Mg;case 35674:return Sg;case 35675:return yg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){const e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){const e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function kg(i,t){const e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){const e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){const e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function Zg(i,t){i.uniform2uiv(this.addr,t)}function Jg(i,t){i.uniform3uiv(this.addr,t)}function $g(i,t){i.uniform4uiv(this.addr,t)}function Kg(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ef,r[a])}function Qg(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bf,r[a])}function tx(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wf,r[a])}function ex(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tf,r[a])}function nx(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Bg;case 35666:return Vg;case 35674:return kg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return jg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}class ix{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class sx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}}class rx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Nl=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){const n=i.name,s=n.length;for(Nl.lastIndex=0;;){const r=Nl.exec(n),a=Nl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jh(e,l===void 0?new ix(o,i,t):new sx(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new rx(o),jh(e,u)),e=u}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ax(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Zh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ox=37297;let lx=0;function cx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Jh=new oe;function hx(i){xe._getMatrix(Jh,xe.workingColorSpace,i);const t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $h(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(t),o)}else return r}function ux(i,t){const e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case ac:e="Linear";break;case oc:e="Reinhard";break;case lc:e="Cineon";break;case Ro:e="ACESFilmic";break;case hc:e="AgX";break;case uc:e="Neutral";break;case cc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xa=new O;function dx(){xe.getLuminanceCoefficients(xa);const i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function mx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ar(i){return i!==""}function Kh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(xx,vx)}const _x=new Map;function vx(i,t){let e=he[t];if(e===void 0){const n=_x.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(Mx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function bx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ao:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Pu:t="ENVMAP_BLENDING_ADD";break}return t}function wx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=yx(e),l=Ex(e),h=Tx(e),u=bx(e),f=wx(e),d=px(e),g=mx(r),m=s.createProgram();let x,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(x=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?he.tonemapping_pars_fragment:"",e.toneMapping!==pi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=Ql(a),a=Kh(a,e),a=Qh(a,e),o=Ql(o),o=Kh(o,e),o=Qh(o,e),a=tu(a),o=tu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+x+a,_=M+p+o,D=Zh(s,s.VERTEX_SHADER,S),P=Zh(s,s.FRAGMENT_SHADER,_);s.attachShader(m,D),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(F){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(m)||"",Y=s.getShaderInfoLog(D)||"",tt=s.getShaderInfoLog(P)||"",nt=G.trim(),ot=Y.trim(),_t=tt.trim();let $=!0,ht=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,D,P);else{const xt=$h(s,D,"vertex"),wt=$h(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+nt+`
`+xt+`
`+wt)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(ot===""||_t==="")&&(ht=!1);ht&&(F.diagnostics={runnable:$,programLog:nt,vertexShader:{log:ot,prefix:x},fragmentShader:{log:_t,prefix:p}})}s.deleteShader(D),s.deleteShader(P),I=new Aa(s,m),y=gx(s,m)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,ox)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=D,this.fragmentShader=P,this}let Rx=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Px(t),e.set(t,n)),n}}class Px{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}}function Dx(i,t,e,n,s,r,a){const o=new Oo,c=new Cx,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,E,F,G,Y){const tt=G.fog,nt=Y.geometry,ot=y.isMeshStandardMaterial?G.environment:null,_t=(y.isMeshStandardMaterial?e:t).get(y.envMap||ot),$=_t&&_t.mapping===wr?_t.image.height:null,ht=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const xt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,wt=xt!==void 0?xt.length:0;let Ft=0;nt.morphAttributes.position!==void 0&&(Ft=1),nt.morphAttributes.normal!==void 0&&(Ft=2),nt.morphAttributes.color!==void 0&&(Ft=3);let Tt,zt,Lt,X;if(ht){const re=Gn[ht];Tt=re.vertexShader,zt=re.fragmentShader}else Tt=y.vertexShader,zt=y.fragmentShader,c.update(y),Lt=c.getVertexShaderID(y),X=c.getFragmentShaderID(y);const at=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Dt=Y.isInstancedMesh===!0,It=Y.isBatchedMesh===!0,kt=!!y.map,Ht=!!y.matcap,U=!!_t,dt=!!y.aoMap,it=!!y.lightMap,mt=!!y.bumpMap,ut=!!y.normalMap,Rt=!!y.displacementMap,yt=!!y.emissiveMap,w=!!y.metalnessMap,et=!!y.roughnessMap,St=y.anisotropy>0,A=y.clearcoat>0,v=y.dispersion>0,V=y.iridescence>0,R=y.sheen>0,q=y.transmission>0,H=St&&!!y.anisotropyMap,ft=A&&!!y.clearcoatMap,b=A&&!!y.clearcoatNormalMap,B=A&&!!y.clearcoatRoughnessMap,k=V&&!!y.iridescenceMap,C=V&&!!y.iridescenceThicknessMap,z=R&&!!y.sheenColorMap,rt=R&&!!y.sheenRoughnessMap,K=!!y.specularMap,Q=!!y.specularColorMap,Et=!!y.specularIntensityMap,N=q&&!!y.transmissionMap,Z=q&&!!y.thicknessMap,lt=!!y.gradientMap,vt=!!y.alphaMap,pt=y.alphaTest>0,ct=!!y.alphaHash,Nt=!!y.extensions;let ne=pi;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ne=i.toneMapping);const fe={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:Tt,fragmentShader:zt,defines:y.defines,customVertexShaderID:Lt,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:It,batchingColor:It&&Y._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&Y.instanceColor!==null,instancingMorph:Dt&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ci,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:Ht,envMap:U,envMapMode:U&&_t.mapping,envMapCubeUVHeight:$,aoMap:dt,lightMap:it,bumpMap:mt,normalMap:ut,displacementMap:f&&Rt,emissiveMap:yt,normalMapObjectSpace:ut&&y.normalMapType===Uu,normalMapTangentSpace:ut&&y.normalMapType===Ar,metalnessMap:w,roughnessMap:et,anisotropy:St,anisotropyMap:H,clearcoat:A,clearcoatMap:ft,clearcoatNormalMap:b,clearcoatRoughnessMap:B,dispersion:v,iridescence:V,iridescenceMap:k,iridescenceThicknessMap:C,sheen:R,sheenColorMap:z,sheenRoughnessMap:rt,specularMap:K,specularColorMap:Q,specularIntensityMap:Et,transmission:q,transmissionMap:N,thicknessMap:Z,gradientMap:lt,opaque:y.transparent===!1&&y.blending===ji&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:pt,alphaHash:ct,combine:y.combine,mapUv:kt&&m(y.map.channel),aoMapUv:dt&&m(y.aoMap.channel),lightMapUv:it&&m(y.lightMap.channel),bumpMapUv:mt&&m(y.bumpMap.channel),normalMapUv:ut&&m(y.normalMap.channel),displacementMapUv:Rt&&m(y.displacementMap.channel),emissiveMapUv:yt&&m(y.emissiveMap.channel),metalnessMapUv:w&&m(y.metalnessMap.channel),roughnessMapUv:et&&m(y.roughnessMap.channel),anisotropyMapUv:H&&m(y.anisotropyMap.channel),clearcoatMapUv:ft&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:C&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:z&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(y.sheenRoughnessMap.channel),specularMapUv:K&&m(y.specularMap.channel),specularColorMapUv:Q&&m(y.specularColorMap.channel),specularIntensityMapUv:Et&&m(y.specularIntensityMap.channel),transmissionMapUv:N&&m(y.transmissionMap.channel),thicknessMapUv:Z&&m(y.thicknessMap.channel),alphaMapUv:vt&&m(y.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ut||St),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!nt.attributes.uv&&(kt||vt),fog:!!tt,useFog:y.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:Y.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ft,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&xe.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:yt&&y.emissiveMap.isVideoTexture===!0&&xe.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Nt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&y.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(M(E,y),S(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function M(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function S(y,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const E=g[y.type];let F;if(E){const G=Gn[E];F=In.clone(G.uniforms)}else F=y.uniforms;return F}function D(y,E){let F;for(let G=0,Y=h.length;G<Y;G++){const tt=h[G];if(tt.cacheKey===E){F=tt,++F.usedTimes;break}}return F===void 0&&(F=new Ax(i,E,y,r),h.push(F)),F}function P(y){if(--y.usedTimes===0){const E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:I}}function Ix(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,m,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=x),t++,p}function o(u,f,d,g,m,x){const p=a(u,f,d,g,m,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,m,x){const p=a(u,f,d,g,m,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(f||nu),s.length>1&&s.sort(f||nu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ux(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ox=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){const t=new Nx,e=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,r=new ge,a=new ge;function o(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,m=0,x=0,p=0,M=0,S=0,_=0,D=0,P=0,L=0;l.sort(zx);for(let y=0,E=l.length;y<E;y++){const F=l[y],G=F.color,Y=F.intensity,tt=F.distance,nt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=G.r*Y,u+=G.g*Y,f+=G.b*Y;else if(F.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(F.sh.coefficients[ot],Y);L++}else if(F.isDirectionalLight){const ot=t.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const _t=F.shadow,$=e.get(F);$.shadowIntensity=_t.intensity,$.shadowBias=_t.bias,$.shadowNormalBias=_t.normalBias,$.shadowRadius=_t.radius,$.shadowMapSize=_t.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=nt,n.directionalShadowMatrix[d]=F.shadow.matrix,M++}n.directional[d]=ot,d++}else if(F.isSpotLight){const ot=t.get(F);ot.position.setFromMatrixPosition(F.matrixWorld),ot.color.copy(G).multiplyScalar(Y),ot.distance=tt,ot.coneCos=Math.cos(F.angle),ot.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ot.decay=F.decay,n.spot[m]=ot;const _t=F.shadow;if(F.map&&(n.spotLightMap[D]=F.map,D++,_t.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[m]=_t.matrix,F.castShadow){const $=e.get(F);$.shadowIntensity=_t.intensity,$.shadowBias=_t.bias,$.shadowNormalBias=_t.normalBias,$.shadowRadius=_t.radius,$.shadowMapSize=_t.mapSize,n.spotShadow[m]=$,n.spotShadowMap[m]=nt,_++}m++}else if(F.isRectAreaLight){const ot=t.get(F);ot.color.copy(G).multiplyScalar(Y),ot.halfWidth.set(F.width*.5,0,0),ot.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ot,x++}else if(F.isPointLight){const ot=t.get(F);if(ot.color.copy(F.color).multiplyScalar(F.intensity),ot.distance=F.distance,ot.decay=F.decay,F.castShadow){const _t=F.shadow,$=e.get(F);$.shadowIntensity=_t.intensity,$.shadowBias=_t.bias,$.shadowNormalBias=_t.normalBias,$.shadowRadius=_t.radius,$.shadowMapSize=_t.mapSize,$.shadowCameraNear=_t.camera.near,$.shadowCameraFar=_t.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=nt,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=ot,g++}else if(F.isHemisphereLight){const ot=t.get(F);ot.skyColor.copy(F.color).multiplyScalar(Y),ot.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[p]=ot,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==m||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==D||I.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,I.directionalLength=d,I.pointLength=g,I.spotLength=m,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=D,I.numLightProbes=L,n.version=Ox++)}function c(l,h){let u=0,f=0,d=0,g=0,m=0;const x=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(S.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){const _=n.hemi[m];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function su(i){const t=new Bx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Vx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new su(i),t.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Gx(i,t,e){let n=new Bo;const s=new bt,r=new bt,a=new Ae,o=new gf({depthPacking:Lu}),c=new xf,l={},h=e.maxTextureSize,u={[ti]:en,[en]:ti,[qe]:qe},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:kx,fragmentShader:Hx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new te(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let p=this.type;this.render=function(P,L,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;const y=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Qe),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Y=p!==Jn&&this.type===Jn,tt=p===Jn&&this.type!==Jn;for(let nt=0,ot=P.length;nt<ot;nt++){const _t=P[nt],$=_t.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ht=$.getFrameExtents();if(s.multiply(ht),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,$.mapSize.y=r.y)),$.map===null||Y===!0||tt===!0){const wt=this.type!==Jn?{minFilter:on,magFilter:on}:{};$.map!==null&&$.map.dispose(),$.map=new un(s.x,s.y,wt),$.map.texture.name=_t.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const xt=$.getViewportCount();for(let wt=0;wt<xt;wt++){const Ft=$.getViewport(wt);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),G.viewport(a),$.updateMatrices(_t,wt),n=$.getFrustum(),_(L,I,$.camera,_t,this.type)}$.isPointLightShadow!==!0&&this.type===Jn&&M($,I),$.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(y,E,F)};function M(P,L){const I=t.update(m);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new un(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,I,f,m,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,I,d,m,null)}function S(P,L,I,y){let E=null;const F=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)E=F;else if(E=I.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const G=E.uuid,Y=L.uuid;let tt=l[G];tt===void 0&&(tt={},l[G]=tt);let nt=tt[Y];nt===void 0&&(nt=E.clone(),tt[Y]=nt,L.addEventListener("dispose",D)),E=nt}if(E.visible=L.visible,E.wireframe=L.wireframe,y===Jn?E.side=L.shadowSide!==null?L.shadowSide:L.side:E.side=L.shadowSide!==null?L.shadowSide:u[L.side],E.alphaMap=L.alphaMap,E.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,E.map=L.map,E.clipShadows=L.clipShadows,E.clippingPlanes=L.clippingPlanes,E.clipIntersection=L.clipIntersection,E.displacementMap=L.displacementMap,E.displacementScale=L.displacementScale,E.displacementBias=L.displacementBias,E.wireframeLinewidth=L.wireframeLinewidth,E.linewidth=L.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const G=i.properties.get(E);G.light=I}return E}function _(P,L,I,y,E){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&E===Jn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const Y=t.update(P),tt=P.material;if(Array.isArray(tt)){const nt=Y.groups;for(let ot=0,_t=nt.length;ot<_t;ot++){const $=nt[ot],ht=tt[$.materialIndex];if(ht&&ht.visible){const xt=S(P,ht,y,E);P.onBeforeShadow(i,P,L,I,Y,xt,$),i.renderBufferDirect(I,null,Y,xt,P,$),P.onAfterShadow(i,P,L,I,Y,xt,$)}}}else if(tt.visible){const nt=S(P,tt,y,E);P.onBeforeShadow(i,P,L,I,Y,nt,null),i.renderBufferDirect(I,null,Y,nt,P,null),P.onAfterShadow(i,P,L,I,Y,nt,null)}}const G=P.children;for(let Y=0,tt=G.length;Y<tt;Y++)_(G[Y],L,I,y,E)}function D(P){P.target.removeEventListener("dispose",D);for(const I in l){const y=l[I],E=P.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}const Wx={[La]:Ua,[Na]:za,[Fa]:Ba,[Ji]:Oa,[Ua]:La,[za]:Na,[Ba]:Fa,[Oa]:Ji};function Xx(i,t){function e(){let N=!1;const Z=new Ae;let lt=null;const vt=new Ae(0,0,0,0);return{setMask:function(pt){lt!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),lt=pt)},setLocked:function(pt){N=pt},setClear:function(pt,ct,Nt,ne,fe){fe===!0&&(pt*=ne,ct*=ne,Nt*=ne),Z.set(pt,ct,Nt,ne),vt.equals(Z)===!1&&(i.clearColor(pt,ct,Nt,ne),vt.copy(Z))},reset:function(){N=!1,lt=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,lt=null,vt=null,pt=null;return{setReversed:function(ct){if(Z!==ct){const Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Z=ct;const ne=pt;pt=null,this.setClear(ne)}},getReversed:function(){return Z},setTest:function(ct){ct?at(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ct){lt!==ct&&!N&&(i.depthMask(ct),lt=ct)},setFunc:function(ct){if(Z&&(ct=Wx[ct]),vt!==ct){switch(ct){case La:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=ct}},setLocked:function(ct){N=ct},setClear:function(ct){pt!==ct&&(Z&&(ct=1-ct),i.clearDepth(ct),pt=ct)},reset:function(){N=!1,lt=null,vt=null,pt=null,Z=!1}}}function s(){let N=!1,Z=null,lt=null,vt=null,pt=null,ct=null,Nt=null,ne=null,fe=null;return{setTest:function(re){N||(re?at(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(re){Z!==re&&!N&&(i.stencilMask(re),Z=re)},setFunc:function(re,Pe,Te){(lt!==re||vt!==Pe||pt!==Te)&&(i.stencilFunc(re,Pe,Te),lt=re,vt=Pe,pt=Te)},setOp:function(re,Pe,Te){(ct!==re||Nt!==Pe||ne!==Te)&&(i.stencilOp(re,Pe,Te),ct=re,Nt=Pe,ne=Te)},setLocked:function(re){N=re},setClear:function(re){fe!==re&&(i.clearStencil(re),fe=re)},reset:function(){N=!1,Z=null,lt=null,vt=null,pt=null,ct=null,Nt=null,ne=null,fe=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,x=null,p=null,M=null,S=null,_=null,D=null,P=null,L=new Jt(0,0,0),I=0,y=!1,E=null,F=null,G=null,Y=null,tt=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ot=!1,_t=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec($)[1]),ot=_t>=1):$.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ot=_t>=2);let ht=null,xt={};const wt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Tt=new Ae().fromArray(wt),zt=new Ae().fromArray(Ft);function Lt(N,Z,lt,vt){const pt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(N,ct),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<lt;Nt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(Z+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ct}const X={};X[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ji),mt(!1),ut(Gl),at(i.CULL_FACE),dt(Qe);function at(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Dt(N,Z){return u[N]!==Z?(i.bindFramebuffer(N,Z),u[N]=Z,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function It(N,Z){let lt=d,vt=!1;if(N){lt=f.get(Z),lt===void 0&&(lt=[],f.set(Z,lt));const pt=N.textures;if(lt.length!==pt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Nt=pt.length;ct<Nt;ct++)lt[ct]=i.COLOR_ATTACHMENT0+ct;lt.length=pt.length,vt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(lt)}function kt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Ht={[Dn]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};Ht[xu]=i.MIN,Ht[_u]=i.MAX;const U={[As]:i.ZERO,[vu]:i.ONE,[Mu]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[Ia]:i.DST_COLOR,[Da]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(N,Z,lt,vt,pt,ct,Nt,ne,fe,re){if(N===Qe){m===!0&&(At(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),N!==rc){if(N!==x||re!==y){if((p!==Dn||_!==Dn)&&(i.blendEquation(i.FUNC_ADD),p=Dn,_=Dn),re)switch(N){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,S=null,D=null,P=null,L.set(0,0,0),I=0,x=N,y=re}return}pt=pt||Z,ct=ct||lt,Nt=Nt||vt,(Z!==p||pt!==_)&&(i.blendEquationSeparate(Ht[Z],Ht[pt]),p=Z,_=pt),(lt!==M||vt!==S||ct!==D||Nt!==P)&&(i.blendFuncSeparate(U[lt],U[vt],U[ct],U[Nt]),M=lt,S=vt,D=ct,P=Nt),(ne.equals(L)===!1||fe!==I)&&(i.blendColor(ne.r,ne.g,ne.b,fe),L.copy(ne),I=fe),x=N,y=!1}function it(N,Z){N.side===qe?At(i.CULL_FACE):at(i.CULL_FACE);let lt=N.side===en;Z&&(lt=!lt),mt(lt),N.blending===ji&&N.transparent===!1?dt(Qe):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function ut(N){N!==du?(at(i.CULL_FACE),N!==F&&(N===Gl?i.cullFace(i.BACK):N===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),F=N}function Rt(N){N!==G&&(ot&&i.lineWidth(N),G=N)}function yt(N,Z,lt){N?(at(i.POLYGON_OFFSET_FILL),(Y!==Z||tt!==lt)&&(i.polygonOffset(Z,lt),Y=Z,tt=lt)):At(i.POLYGON_OFFSET_FILL)}function w(N){N?at(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function et(N){N===void 0&&(N=i.TEXTURE0+nt-1),ht!==N&&(i.activeTexture(N),ht=N)}function St(N,Z,lt){lt===void 0&&(ht===null?lt=i.TEXTURE0+nt-1:lt=ht);let vt=xt[lt];vt===void 0&&(vt={type:void 0,texture:void 0},xt[lt]=vt),(vt.type!==N||vt.texture!==Z)&&(ht!==lt&&(i.activeTexture(lt),ht=lt),i.bindTexture(N,Z||X[N]),vt.type=N,vt.texture=Z)}function A(){const N=xt[ht];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function R(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function b(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function C(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(N){Tt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Tt.copy(N))}function rt(N){zt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),zt.copy(N))}function K(N,Z){let lt=l.get(Z);lt===void 0&&(lt=new WeakMap,l.set(Z,lt));let vt=lt.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(Z,N.name),lt.set(N,vt))}function Q(N,Z){const vt=l.get(Z).get(N);c.get(Z)!==vt&&(i.uniformBlockBinding(Z,vt,N.__bindingPointIndex),c.set(Z,vt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,xt={},u={},f=new WeakMap,d=[],g=null,m=!1,x=null,p=null,M=null,S=null,_=null,D=null,P=null,L=new Jt(0,0,0),I=0,y=!1,E=null,F=null,G=null,Y=null,tt=null,Tt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:At,bindFramebuffer:Dt,drawBuffers:It,useProgram:kt,setBlending:dt,setMaterial:it,setFlipSided:mt,setCullFace:ut,setLineWidth:Rt,setPolygonOffset:yt,setScissorTest:w,activeTexture:et,bindTexture:St,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:k,texImage3D:C,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:b,texStorage3D:B,texSubImage2D:R,texSubImage3D:q,compressedTexSubImage2D:H,compressedTexSubImage3D:ft,scissor:z,viewport:rt,reset:Et}}function qx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return d?new OffscreenCanvas(A,v):vo("canvas")}function m(A,v,V){let R=1;const q=St(A);if((q.width>V||q.height>V)&&(R=V/Math.max(q.width,q.height)),R<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const H=Math.floor(R*q.width),ft=Math.floor(R*q.height);u===void 0&&(u=g(H,ft));const b=v?g(H,ft):u;return b.width=H,b.height=ft,b.getContext("2d").drawImage(A,0,0,H,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+H+"x"+ft+")."),b}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),A;return A}function x(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,v,V,R,q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let H=v;if(v===i.RED&&(V===i.FLOAT&&(H=i.R32F),V===i.HALF_FLOAT&&(H=i.R16F),V===i.UNSIGNED_BYTE&&(H=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.R8UI),V===i.UNSIGNED_SHORT&&(H=i.R16UI),V===i.UNSIGNED_INT&&(H=i.R32UI),V===i.BYTE&&(H=i.R8I),V===i.SHORT&&(H=i.R16I),V===i.INT&&(H=i.R32I)),v===i.RG&&(V===i.FLOAT&&(H=i.RG32F),V===i.HALF_FLOAT&&(H=i.RG16F),V===i.UNSIGNED_BYTE&&(H=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RG8UI),V===i.UNSIGNED_SHORT&&(H=i.RG16UI),V===i.UNSIGNED_INT&&(H=i.RG32UI),V===i.BYTE&&(H=i.RG8I),V===i.SHORT&&(H=i.RG16I),V===i.INT&&(H=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGB8UI),V===i.UNSIGNED_SHORT&&(H=i.RGB16UI),V===i.UNSIGNED_INT&&(H=i.RGB32UI),V===i.BYTE&&(H=i.RGB8I),V===i.SHORT&&(H=i.RGB16I),V===i.INT&&(H=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),V===i.UNSIGNED_INT&&(H=i.RGBA32UI),V===i.BYTE&&(H=i.RGBA8I),V===i.SHORT&&(H=i.RGBA16I),V===i.INT&&(H=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),v===i.RGBA){const ft=q?gr:xe.getTransfer(R);V===i.FLOAT&&(H=i.RGBA32F),V===i.HALF_FLOAT&&(H=i.RGBA16F),V===i.UNSIGNED_BYTE&&(H=ft===Ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function _(A,v){let V;return A?v===null||v===Ri||v===Qi?V=i.DEPTH24_STENCIL8:v===Ln?V=i.DEPTH32F_STENCIL8:v===Ls&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ri||v===Qi?V=i.DEPTH_COMPONENT24:v===Ln?V=i.DEPTH_COMPONENT32F:v===Ls&&(V=i.DEPTH_COMPONENT16),V}function D(A,v){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){const v=A.target;v.removeEventListener("dispose",P),I(v),v.isVideoTexture&&h.delete(v)}function L(A){const v=A.target;v.removeEventListener("dispose",L),E(v)}function I(A){const v=n.get(A);if(v.__webglInit===void 0)return;const V=A.source,R=f.get(V);if(R){const q=R[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&y(A),Object.keys(R).length===0&&f.delete(V)}n.remove(A)}function y(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const V=A.source,R=f.get(V);delete R[v.__cacheKey],a.memory.textures--}function E(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(v.__webglFramebuffer[R]))for(let q=0;q<v.__webglFramebuffer[R].length;q++)i.deleteFramebuffer(v.__webglFramebuffer[R][q]);else i.deleteFramebuffer(v.__webglFramebuffer[R]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[R])}else{if(Array.isArray(v.__webglFramebuffer))for(let R=0;R<v.__webglFramebuffer.length;R++)i.deleteFramebuffer(v.__webglFramebuffer[R]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let R=0;R<v.__webglColorRenderbuffer.length;R++)v.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[R]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=A.textures;for(let R=0,q=V.length;R<q;R++){const H=n.get(V[R]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(V[R])}n.remove(A)}let F=0;function G(){F=0}function Y(){const A=F;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),F+=1,A}function tt(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function nt(A,v){const V=n.get(A);if(A.isVideoTexture&&w(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const R=A.image;if(R===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function ot(A,v){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){X(V,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function _t(A,v){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){X(V,A,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function $(A,v){const V=n.get(A);if(A.version>0&&V.__version!==A.version){at(V,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const ht={[Mn]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},xt={[on]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},wt={[Nu]:i.NEVER,[ku]:i.ALWAYS,[Fu]:i.LESS,[Mc]:i.LEQUAL,[Ou]:i.EQUAL,[Vu]:i.GEQUAL,[zu]:i.GREATER,[Bu]:i.NOTEQUAL};function Ft(A,v){if(v.type===Ln&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===wn||v.magFilter===ba||v.magFilter===sr||v.magFilter===di||v.minFilter===wn||v.minFilter===ba||v.minFilter===sr||v.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ht[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ht[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ht[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,xt[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===on||v.minFilter!==sr&&v.minFilter!==di||v.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Tt(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P));const R=v.source;let q=f.get(R);q===void 0&&(q={},f.set(R,q));const H=tt(v);if(H!==A.__cacheKey){q[H]===void 0&&(q[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),q[H].usedTimes++;const ft=q[A.__cacheKey];ft!==void 0&&(q[A.__cacheKey].usedTimes--,ft.usedTimes===0&&y(v)),A.__cacheKey=H,A.__webglTexture=q[H].texture}return V}function zt(A,v,V){return Math.floor(Math.floor(A/V)/v)}function Lt(A,v,V,R){const H=A.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,R,v.data);else{H.sort((C,z)=>C.start-z.start);let ft=0;for(let C=1;C<H.length;C++){const z=H[ft],rt=H[C],K=z.start+z.count,Q=zt(rt.start,v.width,4),Et=zt(z.start,v.width,4);rt.start<=K+1&&Q===Et&&zt(rt.start+rt.count-1,v.width,4)===Q?z.count=Math.max(z.count,rt.start+rt.count-z.start):(++ft,H[ft]=rt)}H.length=ft+1;const b=i.getParameter(i.UNPACK_ROW_LENGTH),B=i.getParameter(i.UNPACK_SKIP_PIXELS),k=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,z=H.length;C<z;C++){const rt=H[C],K=Math.floor(rt.start/4),Q=Math.ceil(rt.count/4),Et=K%v.width,N=Math.floor(K/v.width),Z=Q,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Et,N,Z,lt,V,R,v.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,b),i.pixelStorei(i.UNPACK_SKIP_PIXELS,B),i.pixelStorei(i.UNPACK_SKIP_ROWS,k)}}function X(A,v,V){let R=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(R=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(R=i.TEXTURE_3D);const q=Tt(A,v),H=v.source;e.bindTexture(R,A.__webglTexture,i.TEXTURE0+V);const ft=n.get(H);if(H.version!==ft.__version||q===!0){e.activeTexture(i.TEXTURE0+V);const b=xe.getPrimaries(xe.workingColorSpace),B=v.colorSpace===fi?null:xe.getPrimaries(v.colorSpace),k=v.colorSpace===fi||b===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let C=m(v.image,!1,s.maxTextureSize);C=et(v,C);const z=r.convert(v.format,v.colorSpace),rt=r.convert(v.type);let K=S(v.internalFormat,z,rt,v.colorSpace,v.isVideoTexture);Ft(R,v);let Q;const Et=v.mipmaps,N=v.isVideoTexture!==!0,Z=ft.__version===void 0||q===!0,lt=H.dataReady,vt=D(v,C);if(v.isDepthTexture)K=_(v.format===ts,v.type),Z&&(N?e.texStorage2D(i.TEXTURE_2D,1,K,C.width,C.height):e.texImage2D(i.TEXTURE_2D,0,K,C.width,C.height,0,z,rt,null));else if(v.isDataTexture)if(Et.length>0){N&&Z&&e.texStorage2D(i.TEXTURE_2D,vt,K,Et[0].width,Et[0].height);for(let pt=0,ct=Et.length;pt<ct;pt++)Q=Et[pt],N?lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,z,rt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,K,Q.width,Q.height,0,z,rt,Q.data);v.generateMipmaps=!1}else N?(Z&&e.texStorage2D(i.TEXTURE_2D,vt,K,C.width,C.height),lt&&Lt(v,C,z,rt)):e.texImage2D(i.TEXTURE_2D,0,K,C.width,C.height,0,z,rt,C.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,K,Et[0].width,Et[0].height,C.depth);for(let pt=0,ct=Et.length;pt<ct;pt++)if(Q=Et[pt],v.format!==vn)if(z!==null)if(N){if(lt)if(v.layerUpdates.size>0){const Nt=Nh(Q.width,Q.height,v.format,v.type);for(const ne of v.layerUpdates){const fe=Q.data.subarray(ne*Nt/Q.data.BYTES_PER_ELEMENT,(ne+1)*Nt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,ne,Q.width,Q.height,1,z,fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,C.depth,z,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,K,Q.width,Q.height,C.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Q.width,Q.height,C.depth,z,rt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,K,Q.width,Q.height,C.depth,0,z,rt,Q.data)}else{N&&Z&&e.texStorage2D(i.TEXTURE_2D,vt,K,Et[0].width,Et[0].height);for(let pt=0,ct=Et.length;pt<ct;pt++)Q=Et[pt],v.format!==vn?z!==null?N?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,z,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,K,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Q.width,Q.height,z,rt,Q.data):e.texImage2D(i.TEXTURE_2D,pt,K,Q.width,Q.height,0,z,rt,Q.data)}else if(v.isDataArrayTexture)if(N){if(Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,K,C.width,C.height,C.depth),lt)if(v.layerUpdates.size>0){const pt=Nh(C.width,C.height,v.format,v.type);for(const ct of v.layerUpdates){const Nt=C.data.subarray(ct*pt/C.data.BYTES_PER_ELEMENT,(ct+1)*pt/C.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,C.width,C.height,1,z,rt,Nt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,z,rt,C.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,C.width,C.height,C.depth,0,z,rt,C.data);else if(v.isData3DTexture)N?(Z&&e.texStorage3D(i.TEXTURE_3D,vt,K,C.width,C.height,C.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,z,rt,C.data)):e.texImage3D(i.TEXTURE_3D,0,K,C.width,C.height,C.depth,0,z,rt,C.data);else if(v.isFramebufferTexture){if(Z)if(N)e.texStorage2D(i.TEXTURE_2D,vt,K,C.width,C.height);else{let pt=C.width,ct=C.height;for(let Nt=0;Nt<vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,K,pt,ct,0,z,rt,null),pt>>=1,ct>>=1}}else if(Et.length>0){if(N&&Z){const pt=St(Et[0]);e.texStorage2D(i.TEXTURE_2D,vt,K,pt.width,pt.height)}for(let pt=0,ct=Et.length;pt<ct;pt++)Q=Et[pt],N?lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,z,rt,Q):e.texImage2D(i.TEXTURE_2D,pt,K,z,rt,Q);v.generateMipmaps=!1}else if(N){if(Z){const pt=St(C);e.texStorage2D(i.TEXTURE_2D,vt,K,pt.width,pt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,rt,C)}else e.texImage2D(i.TEXTURE_2D,0,K,z,rt,C);x(v)&&p(R),ft.__version=H.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function at(A,v,V){if(v.image.length!==6)return;const R=Tt(A,v),q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);const H=n.get(q);if(q.version!==H.__version||R===!0){e.activeTexture(i.TEXTURE0+V);const ft=xe.getPrimaries(xe.workingColorSpace),b=v.colorSpace===fi?null:xe.getPrimaries(v.colorSpace),B=v.colorSpace===fi||ft===b?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);const k=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,z=[];for(let ct=0;ct<6;ct++)!k&&!C?z[ct]=m(v.image[ct],!0,s.maxCubemapSize):z[ct]=C?v.image[ct].image:v.image[ct],z[ct]=et(v,z[ct]);const rt=z[0],K=r.convert(v.format,v.colorSpace),Q=r.convert(v.type),Et=S(v.internalFormat,K,Q,v.colorSpace),N=v.isVideoTexture!==!0,Z=H.__version===void 0||R===!0,lt=q.dataReady;let vt=D(v,rt);Ft(i.TEXTURE_CUBE_MAP,v);let pt;if(k){N&&Z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Et,rt.width,rt.height);for(let ct=0;ct<6;ct++){pt=z[ct].mipmaps;for(let Nt=0;Nt<pt.length;Nt++){const ne=pt[Nt];v.format!==vn?K!==null?N?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,ne.width,ne.height,K,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Et,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,ne.width,ne.height,K,Q,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Et,ne.width,ne.height,0,K,Q,ne.data)}}}else{if(pt=v.mipmaps,N&&Z){pt.length>0&&vt++;const ct=St(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Et,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(C){N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,z[ct].width,z[ct].height,K,Q,z[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,z[ct].width,z[ct].height,0,K,Q,z[ct].data);for(let Nt=0;Nt<pt.length;Nt++){const fe=pt[Nt].image[ct].image;N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,fe.width,fe.height,K,Q,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Et,fe.width,fe.height,0,K,Q,fe.data)}}else{N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,K,Q,z[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,K,Q,z[ct]);for(let Nt=0;Nt<pt.length;Nt++){const ne=pt[Nt];N?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,K,Q,ne.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Et,K,Q,ne.image[ct])}}}x(v)&&p(i.TEXTURE_CUBE_MAP),H.__version=q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function At(A,v,V,R,q,H){const ft=r.convert(V.format,V.colorSpace),b=r.convert(V.type),B=S(V.internalFormat,ft,b,V.colorSpace),k=n.get(v),C=n.get(V);if(C.__renderTarget=v,!k.__hasExternalTextures){const z=Math.max(1,v.width>>H),rt=Math.max(1,v.height>>H);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,H,B,z,rt,v.depth,0,ft,b,null):e.texImage2D(q,H,B,z,rt,0,ft,b,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,q,C.__webglTexture,0,Rt(v)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,R,q,C.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(A,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const R=v.depthTexture,q=R&&R.isDepthTexture?R.type:null,H=_(v.stencilBuffer,q),ft=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=Rt(v);yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b,H,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,b,H,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,H,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,A)}else{const R=v.textures;for(let q=0;q<R.length;q++){const H=R[q],ft=r.convert(H.format,H.colorSpace),b=r.convert(H.type),B=S(H.internalFormat,ft,b,H.colorSpace),k=Rt(v);V&&yt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,B,v.width,v.height):yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,B,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,B,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const R=n.get(v.depthTexture);R.__renderTarget=v,(!R.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),nt(v.depthTexture,0);const q=R.__webglTexture,H=Rt(v);if(v.depthTexture.format===Us)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(v.depthTexture.format===ts)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function kt(A){const v=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const R=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),R){const q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,R.removeEventListener("dispose",q)};R.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=R}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const R=A.texture.mipmaps;R&&R.length>0?It(v.__webglFramebuffer[0],A):It(v.__webglFramebuffer,A)}else if(V){v.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[R]),v.__webglDepthbuffer[R]===void 0)v.__webglDepthbuffer[R]=i.createRenderbuffer(),Dt(v.__webglDepthbuffer[R],A,!1);else{const q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[R];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,H)}}else{const R=A.texture.mipmaps;if(R&&R.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Dt(v.__webglDepthbuffer,A,!1);else{const q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(A,v,V){const R=n.get(A);v!==void 0&&At(R.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&kt(A)}function U(A){const v=A.texture,V=n.get(A),R=n.get(v);A.addEventListener("dispose",L);const q=A.textures,H=A.isWebGLCubeRenderTarget===!0,ft=q.length>1;if(ft||(R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture()),R.__version=v.version,a.memory.textures++),H){V.__webglFramebuffer=[];for(let b=0;b<6;b++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[b]=[];for(let B=0;B<v.mipmaps.length;B++)V.__webglFramebuffer[b][B]=i.createFramebuffer()}else V.__webglFramebuffer[b]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let b=0;b<v.mipmaps.length;b++)V.__webglFramebuffer[b]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ft)for(let b=0,B=q.length;b<B;b++){const k=n.get(q[b]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&yt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let b=0;b<q.length;b++){const B=q[b];V.__webglColorRenderbuffer[b]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[b]);const k=r.convert(B.format,B.colorSpace),C=r.convert(B.type),z=S(B.internalFormat,k,C,B.colorSpace,A.isXRRenderTarget===!0),rt=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+b,i.RENDERBUFFER,V.__webglColorRenderbuffer[b])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,v);for(let b=0;b<6;b++)if(v.mipmaps&&v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)At(V.__webglFramebuffer[b][B],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,B);else At(V.__webglFramebuffer[b],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);x(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let b=0,B=q.length;b<B;b++){const k=q[b],C=n.get(k);let z=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,C.__webglTexture),Ft(z,k),At(V.__webglFramebuffer,A,k,i.COLOR_ATTACHMENT0+b,z,0),x(k)&&p(z)}e.unbindTexture()}else{let b=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(b=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(b,R.__webglTexture),Ft(b,v),v.mipmaps&&v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)At(V.__webglFramebuffer[B],A,v,i.COLOR_ATTACHMENT0,b,B);else At(V.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,b,0);x(v)&&p(b),e.unbindTexture()}A.depthBuffer&&kt(A)}function dt(A){const v=A.textures;for(let V=0,R=v.length;V<R;V++){const q=v[V];if(x(q)){const H=M(A),ft=n.get(q).__webglTexture;e.bindTexture(H,ft),p(H),e.unbindTexture()}}}const it=[],mt=[];function ut(A){if(A.samples>0){if(yt(A)===!1){const v=A.textures,V=A.width,R=A.height;let q=i.COLOR_BUFFER_BIT;const H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(A),b=v.length>1;if(b)for(let k=0;k<v.length;k++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer);const B=A.texture.mipmaps;B&&B.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let k=0;k<v.length;k++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),b){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[k]);const C=n.get(v[k]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,V,R,0,0,V,R,q,i.NEAREST),c===!0&&(it.length=0,mt.length=0,it.push(i.COLOR_ATTACHMENT0+k),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push(H),mt.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),b)for(let k=0;k<v.length;k++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,ft.__webglColorRenderbuffer[k]);const C=n.get(v[k]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function yt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function w(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function et(A,v){const V=A.colorSpace,R=A.format,q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Ci&&V!==fi&&(xe.getTransfer(V)===Ee?(R!==vn||q!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.setTexture2D=nt,this.setTexture2DArray=ot,this.setTexture3D=_t,this.setTextureCube=$,this.rebindTextures=Ht,this.setupRenderTarget=U,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=yt}function Af(i,t){function e(n,s=fi){let r;const a=xe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===_c)return i.RGB;if(n===vn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Io)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===vc)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ve({vertexShader:Yx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends Di{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const m=typeof XRWebGLBinding<"u",x=new Zx,p={},M=e.getContextAttributes();let S=null,_=null;const D=[],P=[],L=new bt;let I=null;const y=new bn;y.viewport=new Ae;const E=new bn;E.viewport=new Ae;const F=[y,E],G=new Mf;let Y=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=D[X];return at===void 0&&(at=new wa,D[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=D[X];return at===void 0&&(at=new wa,D[X]=at),at.getGripSpace()},this.getHand=function(X){let at=D[X];return at===void 0&&(at=new wa,D[X]=at),at.getHandSpace()};function nt(X){const at=P.indexOf(X.inputSource);if(at===-1)return;const At=D[at];At!==void 0&&(At.update(X.inputSource,X.frame,l||a),At.dispatchEvent({type:X.type,data:X.inputSource}))}function ot(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",_t);for(let X=0;X<D.length;X++){const at=P[X];at!==null&&(P[X]=null,D[X].disconnect(at))}Y=null,tt=null,x.reset();for(const X in p)delete p[X];t.setRenderTarget(S),d=null,f=null,u=null,s=null,_=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",_t),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Dt=null,It=null;M.depth&&(It=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?ts:Us,Dt=M.stencil?Qi:Ri);const kt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new un(f.textureWidth,f.textureHeight,{format:vn,type:Un,depthTexture:new ko(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new un(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function _t(X){for(let at=0;at<X.removed.length;at++){const At=X.removed[at],Dt=P.indexOf(At);Dt>=0&&(P[Dt]=null,D[Dt].disconnect(At))}for(let at=0;at<X.added.length;at++){const At=X.added[at];let Dt=P.indexOf(At);if(Dt===-1){for(let kt=0;kt<D.length;kt++)if(kt>=P.length){P.push(At),Dt=kt;break}else if(P[kt]===null){P[kt]=At,Dt=kt;break}if(Dt===-1)break}const It=D[Dt];It&&It.connect(At)}}const $=new O,ht=new O;function xt(X,at,At){$.setFromMatrixPosition(at.matrixWorld),ht.setFromMatrixPosition(At.matrixWorld);const Dt=$.distanceTo(ht),It=at.projectionMatrix.elements,kt=At.projectionMatrix.elements,Ht=It[14]/(It[10]-1),U=It[14]/(It[10]+1),dt=(It[9]+1)/It[5],it=(It[9]-1)/It[5],mt=(It[8]-1)/It[0],ut=(kt[8]+1)/kt[0],Rt=Ht*mt,yt=Ht*ut,w=Dt/(-mt+ut),et=w*-mt;if(at.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(et),X.translateZ(w),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),It[10]===-1)X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const St=Ht+w,A=U+w,v=Rt-et,V=yt+(Dt-et),R=dt*U/A*St,q=it*U/A*St;X.projectionMatrix.makePerspective(v,V,R,q,St,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,At=X.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(At=x.depthFar)),G.near=E.near=y.near=at,G.far=E.far=y.far=At,(Y!==G.near||tt!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Y=G.near,tt=G.far),G.layers.mask=X.layers.mask|6,y.layers.mask=G.layers.mask&3,E.layers.mask=G.layers.mask&5;const Dt=X.parent,It=G.cameras;wt(G,Dt);for(let kt=0;kt<It.length;kt++)wt(It[kt],Dt);It.length===2?xt(G,y,E):G.projectionMatrix.copy(y.projectionMatrix),Ft(X,G,Dt)};function Ft(X,at,At){At===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=_r*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(X){return p[X]};let Tt=null;function zt(X,at){if(h=at.getViewerPose(l||a),g=at,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Dt=!1;At.length!==G.cameras.length&&(G.cameras.length=0,Dt=!0);for(let U=0;U<At.length;U++){const dt=At[U];let it=null;if(d!==null)it=d.getViewport(dt);else{const ut=u.getViewSubImage(f,dt);it=ut.viewport,U===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let mt=F[U];mt===void 0&&(mt=new bn,mt.layers.enable(U),mt.viewport=new Ae,F[U]=mt),mt.matrix.fromArray(dt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(dt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(it.x,it.y,it.width,it.height),U===0&&(G.matrix.copy(mt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Dt===!0&&G.cameras.push(mt)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();const U=u.getDepthInformation(At[0]);U&&U.isValid&&U.texture&&x.init(U,s.renderState)}if(It&&It.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<At.length;U++){const dt=At[U].camera;if(dt){let it=p[dt];it||(it=new Pc,p[dt]=it);const mt=u.getCameraImage(dt);it.sourceTexture=mt}}}}for(let At=0;At<D.length;At++){const Dt=P[At],It=D[At];Dt!==null&&It!==void 0&&It.update(Dt,at,l||a)}Tt&&Tt(X,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const Lt=new yf;Lt.setAnimationLoop(zt),this.setAnimationLoop=function(X){Tt=X},this.dispose=function(){}}}const Bi=new Nn,$x=new ge;function Kx(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,ju(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),m(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,M,S):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===en&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===en&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,_=M.envMapRotation;S&&(x.envMap.value=S,Bi.copy(_),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),x.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(Bi)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,S){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=S*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){const M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const _=S.program;n.uniformBlockBinding(M,_)}function l(M,S){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",x));const D=S.program;n.updateUBOMapping(M,D);const P=t.render.frame;r[M.id]!==P&&(f(M),r[M.id]=P)}function h(M){const S=u();M.__bindingPointIndex=S;const _=i.createBuffer(),D=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],_=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,L=_.length;P<L;P++){const I=Array.isArray(_[P])?_[P]:[_[P]];for(let y=0,E=I.length;y<E;y++){const F=I[y];if(d(F,P,y,D)===!0){const G=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let tt=0;for(let nt=0;nt<Y.length;nt++){const ot=Y[nt],_t=m(ot);typeof ot=="number"||typeof ot=="boolean"?(F.__data[0]=ot,i.bufferSubData(i.UNIFORM_BUFFER,G+tt,F.__data)):ot.isMatrix3?(F.__data[0]=ot.elements[0],F.__data[1]=ot.elements[1],F.__data[2]=ot.elements[2],F.__data[3]=0,F.__data[4]=ot.elements[3],F.__data[5]=ot.elements[4],F.__data[6]=ot.elements[5],F.__data[7]=0,F.__data[8]=ot.elements[6],F.__data[9]=ot.elements[7],F.__data[10]=ot.elements[8],F.__data[11]=0):(ot.toArray(F.__data,tt),tt+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,_,D){const P=M.value,L=S+"_"+_;if(D[L]===void 0)return typeof P=="number"||typeof P=="boolean"?D[L]=P:D[L]=P.clone(),!0;{const I=D[L];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return D[L]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(M){const S=M.uniforms;let _=0;const D=16;for(let L=0,I=S.length;L<I;L++){const y=Array.isArray(S[L])?S[L]:[S[L]];for(let E=0,F=y.length;E<F;E++){const G=y[E],Y=Array.isArray(G.value)?G.value:[G.value];for(let tt=0,nt=Y.length;tt<nt;tt++){const ot=Y[tt],_t=m(ot),$=_%D,ht=$%_t.boundary,xt=$+ht;_+=ht,xt!==0&&D-xt<_t.storage&&(_+=D-xt),G.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=_t.storage}}}const P=_%D;return P>0&&(_+=D-P),M.__size=_,M.__cache={},this}function m(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function x(M){const S=M.target;S.removeEventListener("dispose",x);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class t_{constructor(t={}){const{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),m=new Int32Array(4);let x=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let D=!1;this._outputColorSpace=ze;let P=0,L=0,I=null,y=-1,E=null;const F=new Ae,G=new Ae;let Y=null;const tt=new Jt(0);let nt=0,ot=e.width,_t=e.height,$=1,ht=null,xt=null;const wt=new Ae(0,0,ot,_t),Ft=new Ae(0,0,ot,_t);let Tt=!1;const zt=new Bo;let Lt=!1,X=!1;const at=new ge,At=new O,Dt=new Ae,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Ht(){return I===null?$:1}let U=n;function dt(T,W){return e.getContext(T,W)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const W="webgl2";if(U=dt(W,T),U===null)throw dt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,mt,ut,Rt,yt,w,et,St,A,v,V,R,q,H,ft,b,B,k,C,z,rt,K,Q,Et;function N(){it=new ug(U),it.init(),K=new Af(U,it),mt=new sg(U,it,t,K),ut=new Xx(U,it),mt.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Rt=new pg(U),yt=new Ix,w=new qx(U,it,ut,yt,mt,K,Rt),et=new ag(_),St=new hg(_),A=new Mp(U),Q=new ng(U,A),v=new fg(U,A,Rt,Q),V=new gg(U,v,A,Rt),C=new mg(U,mt,w),b=new rg(yt),R=new Dx(_,et,St,it,mt,Q,b),q=new Kx(_,yt),H=new Ux,ft=new Vx(it),k=new eg(_,et,St,ut,V,d,c),B=new Gx(_,V,mt),Et=new Qx(U,Rt,mt,ut),z=new ig(U,it,Rt),rt=new dg(U,it,Rt),Rt.programs=R.programs,_.capabilities=mt,_.extensions=it,_.properties=yt,_.renderLists=H,_.shadowMap=B,_.state=ut,_.info=Rt}N();const Z=new Jx(_,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(ot,_t,!1))},this.getSize=function(T){return T.set(ot,_t)},this.setSize=function(T,W,st=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,_t=W,e.width=Math.floor(T*$),e.height=Math.floor(W*$),st===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(ot*$,_t*$).floor()},this.setDrawingBufferSize=function(T,W,st){ot=T,_t=W,$=st,e.width=Math.floor(T*st),e.height=Math.floor(W*st),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(wt)},this.setViewport=function(T,W,st,J){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,W,st,J),ut.viewport(F.copy(wt).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(Ft)},this.setScissor=function(T,W,st,J){T.isVector4?Ft.set(T.x,T.y,T.z,T.w):Ft.set(T,W,st,J),ut.scissor(G.copy(Ft).multiplyScalar($).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){ut.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,st=!0){let J=0;if(T){let j=!1;if(I!==null){const Mt=I.texture.format;j=Mt===No||Mt===Uo||Mt===Lo}if(j){const Mt=I.texture.type,Ct=Mt===Un||Mt===Ri||Mt===Ls||Mt===Qi||Mt===Po||Mt===Do,Ot=k.getClearColor(),Pt=k.getClearAlpha(),Wt=Ot.r,Yt=Ot.g,qt=Ot.b;Ct?(g[0]=Wt,g[1]=Yt,g[2]=qt,g[3]=Pt,U.clearBufferuiv(U.COLOR,0,g)):(m[0]=Wt,m[1]=Yt,m[2]=qt,m[3]=Pt,U.clearBufferiv(U.COLOR,0,m))}else J|=U.COLOR_BUFFER_BIT}W&&(J|=U.DEPTH_BUFFER_BIT),st&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),k.dispose(),H.dispose(),ft.dispose(),yt.dispose(),et.dispose(),St.dispose(),V.dispose(),Q.dispose(),Et.dispose(),R.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Te),Z.removeEventListener("sessionend",dn),Rn.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const T=Rt.autoReset,W=B.enabled,st=B.autoUpdate,J=B.needsUpdate,j=B.type;N(),Rt.autoReset=T,B.enabled=W,B.autoUpdate=st,B.needsUpdate=J,B.type=j}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){const W=T.target;W.removeEventListener("dispose",ct),Nt(W)}function Nt(T){ne(T),yt.remove(T)}function ne(T){const W=yt.get(T).programs;W!==void 0&&(W.forEach(function(st){R.releaseProgram(st)}),T.isShaderMaterial&&R.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,st,J,j,Mt){W===null&&(W=It);const Ct=j.isMesh&&j.matrixWorld.determinant()<0,Ot=me(T,W,st,J,j);ut.setMaterial(J,Ct);let Pt=st.index,Wt=1;if(J.wireframe===!0){if(Pt=v.getWireframeAttribute(st),Pt===void 0)return;Wt=2}const Yt=st.drawRange,qt=st.attributes.position;let ie=Yt.start*Wt,ae=(Yt.start+Yt.count)*Wt;Mt!==null&&(ie=Math.max(ie,Mt.start*Wt),ae=Math.min(ae,(Mt.start+Mt.count)*Wt)),Pt!==null?(ie=Math.max(ie,0),ae=Math.min(ae,Pt.count)):qt!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,qt.count));const _e=ae-ie;if(_e<0||_e===1/0)return;Q.setup(j,J,Ot,st,Pt);let de,se=z;if(Pt!==null&&(de=A.get(Pt),se=rt,se.setIndex(de)),j.isMesh)J.wireframe===!0?(ut.setLineWidth(J.wireframeLinewidth*Ht()),se.setMode(U.LINES)):se.setMode(U.TRIANGLES);else if(j.isLine){let Xt=J.linewidth;Xt===void 0&&(Xt=1),ut.setLineWidth(Xt*Ht()),j.isLineSegments?se.setMode(U.LINES):j.isLineLoop?se.setMode(U.LINE_LOOP):se.setMode(U.LINE_STRIP)}else j.isPoints?se.setMode(U.POINTS):j.isSprite&&se.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Xt=j._multiDrawStarts,ce=j._multiDrawCounts,Qt=j._multiDrawCount,Se=Pt?A.get(Pt).bytesPerElement:1,tn=yt.get(J).currentProgram.getUniforms();for(let Ue=0;Ue<Qt;Ue++)tn.setValue(U,"_gl_DrawID",Ue),se.render(Xt[Ue]/Se,ce[Ue])}else if(j.isInstancedMesh)se.renderInstances(ie,_e,j.count);else if(st.isInstancedBufferGeometry){const Xt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ce=Math.min(st.instanceCount,Xt);se.renderInstances(ie,_e,ce)}else se.render(ie,_e)};function fe(T,W,st){T.transparent===!0&&T.side===qe&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,$t(T,W,st),T.side=ti,T.needsUpdate=!0,$t(T,W,st),T.side=qe):$t(T,W,st)}this.compile=function(T,W,st=null){st===null&&(st=T),p=ft.get(st),p.init(W),S.push(p),st.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),T!==st&&T.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const J=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){const Ot=Mt[Ct];fe(Ot,st,j),J.add(Ot)}else fe(Mt,st,j),J.add(Mt)}),p=S.pop(),J},this.compileAsync=function(T,W,st=null){const J=this.compile(T,W,st);return new Promise(j=>{function Mt(){if(J.forEach(function(Ct){yt.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){j(T);return}setTimeout(Mt,10)}it.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let re=null;function Pe(T){re&&re(T)}function Te(){Rn.stop()}function dn(){Rn.start()}const Rn=new yf;Rn.setAnimationLoop(Pe),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(T){re=T,Z.setAnimationLoop(T),T===null?Rn.stop():Rn.start()},Z.addEventListener("sessionstart",Te),Z.addEventListener("sessionend",dn),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,W,I),p=ft.get(T,S.length),p.init(W),S.push(p),at.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),zt.setFromProjectionMatrix(at,Xn,W.reversedDepth),X=this.localClippingEnabled,Lt=b.init(this.clippingPlanes,X),x=H.get(T,M.length),x.init(),M.push(x),Z.enabled===!0&&Z.isPresenting===!0){const Mt=_.xr.getDepthSensingMesh();Mt!==null&&ii(Mt,W,-1/0,_.sortObjects)}ii(T,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(ht,xt),kt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,kt&&k.addToRenderList(x,T),this.info.render.frame++,Lt===!0&&b.beginShadows();const st=p.state.shadowsArray;B.render(st,T,W),Lt===!0&&b.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=x.opaque,j=x.transmissive;if(p.setupLights(),W.isArrayCamera){const Mt=W.cameras;if(j.length>0)for(let Ct=0,Ot=Mt.length;Ct<Ot;Ct++){const Pt=Mt[Ct];gt(J,j,T,Pt)}kt&&k.render(T);for(let Ct=0,Ot=Mt.length;Ct<Ot;Ct++){const Pt=Mt[Ct];gi(x,T,Pt,Pt.viewport)}}else j.length>0&&gt(J,j,T,W),kt&&k.render(T),gi(x,T,W);I!==null&&L===0&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,W),Q.resetDefaultState(),y=-1,E=null,S.pop(),S.length>0?(p=S[S.length-1],Lt===!0&&b.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function ii(T,W,st,J){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){J&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(at);const Ct=V.update(T),Ot=T.material;Ot.visible&&x.push(T,Ct,Ot,st,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){const Ct=V.update(T),Ot=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Dt.copy(Ct.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(at)),Array.isArray(Ot)){const Pt=Ct.groups;for(let Wt=0,Yt=Pt.length;Wt<Yt;Wt++){const qt=Pt[Wt],ie=Ot[qt.materialIndex];ie&&ie.visible&&x.push(T,Ct,ie,st,Dt.z,qt)}}else Ot.visible&&x.push(T,Ct,Ot,st,Dt.z,null)}}const Mt=T.children;for(let Ct=0,Ot=Mt.length;Ct<Ot;Ct++)ii(Mt[Ct],W,st,J)}function gi(T,W,st,J){const j=T.opaque,Mt=T.transmissive,Ct=T.transparent;p.setupLightsView(st),Lt===!0&&b.setGlobalState(_.clippingPlanes,st),J&&ut.viewport(F.copy(J)),j.length>0&&Zt(j,W,st),Mt.length>0&&Zt(Mt,W,st),Ct.length>0&&Zt(Ct,W,st),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gt(T,W,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new un(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?An:Un,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const Mt=p.state.transmissionRenderTarget[J.id],Ct=J.viewport||F;Mt.setSize(Ct.z*_.transmissionResolutionScale,Ct.w*_.transmissionResolutionScale);const Ot=_.getRenderTarget(),Pt=_.getActiveCubeFace(),Wt=_.getActiveMipmapLevel();_.setRenderTarget(Mt),_.getClearColor(tt),nt=_.getClearAlpha(),nt<1&&_.setClearColor(16777215,.5),_.clear(),kt&&k.render(st);const Yt=_.toneMapping;_.toneMapping=pi;const qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Lt===!0&&b.setGlobalState(_.clippingPlanes,J),Zt(T,st,J),w.updateMultisampleRenderTarget(Mt),w.updateRenderTargetMipmap(Mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ae=0,_e=W.length;ae<_e;ae++){const de=W[ae],se=de.object,Xt=de.geometry,ce=de.material,Qt=de.group;if(ce.side===qe&&se.layers.test(J.layers)){const Se=ce.side;ce.side=en,ce.needsUpdate=!0,ee(se,st,J,Xt,ce,Qt),ce.side=Se,ce.needsUpdate=!0,ie=!0}}ie===!0&&(w.updateMultisampleRenderTarget(Mt),w.updateRenderTargetMipmap(Mt))}_.setRenderTarget(Ot,Pt,Wt),_.setClearColor(tt,nt),qt!==void 0&&(J.viewport=qt),_.toneMapping=Yt}function Zt(T,W,st){const J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Mt=T.length;j<Mt;j++){const Ct=T[j],Ot=Ct.object,Pt=Ct.geometry,Wt=Ct.group;let Yt=Ct.material;Yt.allowOverride===!0&&J!==null&&(Yt=J),Ot.layers.test(st.layers)&&ee(Ot,W,st,Pt,Yt,Wt)}}function ee(T,W,st,J,j,Mt){T.onBeforeRender(_,W,st,J,j,Mt),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(_,W,st,J,T,Mt),j.transparent===!0&&j.side===qe&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,_.renderBufferDirect(st,W,J,j,T,Mt),j.side=ti,j.needsUpdate=!0,_.renderBufferDirect(st,W,J,j,T,Mt),j.side=qe):_.renderBufferDirect(st,W,J,j,T,Mt),T.onAfterRender(_,W,st,J,j,Mt)}function $t(T,W,st){W.isScene!==!0&&(W=It);const J=yt.get(T),j=p.state.lights,Mt=p.state.shadowsArray,Ct=j.state.version,Ot=R.getParameters(T,j.state,Mt,W,st),Pt=R.getProgramCacheKey(Ot);let Wt=J.programs;J.environment=T.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(T.isMeshStandardMaterial?St:et).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",ct),Wt=new Map,J.programs=Wt);let Yt=Wt.get(Pt);if(Yt!==void 0){if(J.currentProgram===Yt&&J.lightsStateVersion===Ct)return Gt(T,Ot),Yt}else Ot.uniforms=R.getUniforms(T),T.onBeforeCompile(Ot,_),Yt=R.acquireProgram(Ot,Pt),Wt.set(Pt,Yt),J.uniforms=Ot.uniforms;const qt=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=b.uniform),Gt(T,Ot),J.needsLights=De(T),J.lightsStateVersion=Ct,J.needsLights&&(qt.ambientLightColor.value=j.state.ambient,qt.lightProbe.value=j.state.probe,qt.directionalLights.value=j.state.directional,qt.directionalLightShadows.value=j.state.directionalShadow,qt.spotLights.value=j.state.spot,qt.spotLightShadows.value=j.state.spotShadow,qt.rectAreaLights.value=j.state.rectArea,qt.ltc_1.value=j.state.rectAreaLTC1,qt.ltc_2.value=j.state.rectAreaLTC2,qt.pointLights.value=j.state.point,qt.pointLightShadows.value=j.state.pointShadow,qt.hemisphereLights.value=j.state.hemi,qt.directionalShadowMap.value=j.state.directionalShadowMap,qt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qt.spotShadowMap.value=j.state.spotShadowMap,qt.spotLightMatrix.value=j.state.spotLightMatrix,qt.spotLightMap.value=j.state.spotLightMap,qt.pointShadowMap.value=j.state.pointShadowMap,qt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.currentProgram=Yt,J.uniformsList=null,Yt}function Kt(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=Aa.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Gt(T,W){const st=yt.get(T);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function me(T,W,st,J,j){W.isScene!==!0&&(W=It),w.resetTextureUnits();const Mt=W.fog,Ct=J.isMeshStandardMaterial?W.environment:null,Ot=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ci,Pt=(J.isMeshStandardMaterial?St:et).get(J.envMap||Ct),Wt=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Yt=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!st.morphAttributes.position,ie=!!st.morphAttributes.normal,ae=!!st.morphAttributes.color;let _e=pi;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_e=_.toneMapping);const de=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,se=de!==void 0?de.length:0,Xt=yt.get(J),ce=p.state.lights;if(Lt===!0&&(X===!0||T!==E)){const Ne=T===E&&J.id===y;b.setState(J,T,Ne)}let Qt=!1;J.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ce.state.version||Xt.outputColorSpace!==Ot||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==Pt||J.fog===!0&&Xt.fog!==Mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==b.numPlanes||Xt.numIntersection!==b.numIntersection)||Xt.vertexAlphas!==Wt||Xt.vertexTangents!==Yt||Xt.morphTargets!==qt||Xt.morphNormals!==ie||Xt.morphColors!==ae||Xt.toneMapping!==_e||Xt.morphTargetsCount!==se)&&(Qt=!0):(Qt=!0,Xt.__version=J.version);let Se=Xt.currentProgram;Qt===!0&&(Se=$t(J,W,j));let tn=!1,Ue=!1,be=!1;const ve=Se.getUniforms(),Me=Xt.uniforms;if(ut.useProgram(Se.program)&&(tn=!0,Ue=!0,be=!0),J.id!==y&&(y=J.id,Ue=!0),tn||E!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",T.projectionMatrix),ve.setValue(U,"viewMatrix",T.matrixWorldInverse);const He=ve.map.cameraPosition;He!==void 0&&He.setValue(U,At.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Ue=!0,be=!0)}if(j.isSkinnedMesh){ve.setOptional(U,j,"bindMatrix"),ve.setOptional(U,j,"bindMatrixInverse");const Ne=j.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(U,"boneTexture",Ne.boneTexture,w))}j.isBatchedMesh&&(ve.setOptional(U,j,"batchingTexture"),ve.setValue(U,"batchingTexture",j._matricesTexture,w),ve.setOptional(U,j,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",j._indirectTexture,w),ve.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",j._colorsTexture,w));const Xe=st.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&C.update(j,st,Se),(Ue||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,ve.setValue(U,"receiveShadow",j.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Me.envMap.value=Pt,Me.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Me.envMapIntensity.value=W.environmentIntensity),Ue&&(ve.setValue(U,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&Le(Me,be),Mt&&J.fog===!0&&q.refreshFogUniforms(Me,Mt),q.refreshMaterialUniforms(Me,J,$,_t,p.state.transmissionRenderTarget[T.id]),Aa.upload(U,Kt(Xt),Me,w)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Aa.upload(U,Kt(Xt),Me,w),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(U,"center",j.center),ve.setValue(U,"modelViewMatrix",j.modelViewMatrix),ve.setValue(U,"normalMatrix",j.normalMatrix),ve.setValue(U,"modelMatrix",j.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ne=J.uniformsGroups;for(let He=0,xi=Ne.length;He<xi;He++){const pn=Ne[He];Et.update(pn,Se),Et.bind(pn,Se)}}return Se}function Le(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function De(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,W,st){const J=yt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),yt.get(T.texture).__webglTexture=W,yt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const st=yt.get(T);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0};const We=U.createFramebuffer();this.setRenderTarget=function(T,W=0,st=0){I=T,P=W,L=st;let J=!0,j=null,Mt=!1,Ct=!1;if(T){const Pt=yt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Pt.__hasExternalTextures)w.rebindTextures(T,yt.get(T.texture).__webglTexture,yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qt=T.depthTexture;if(Pt.__boundDepthTexture!==qt){if(qt!==null&&yt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}const Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const Yt=yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?j=Yt[W][st]:j=Yt[W],Mt=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?j=yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[st]:j=Yt,F.copy(T.viewport),G.copy(T.scissor),Y=T.scissorTest}else F.copy(wt).multiplyScalar($).floor(),G.copy(Ft).multiplyScalar($).floor(),Y=Tt;if(st!==0&&(j=We),ut.bindFramebuffer(U.FRAMEBUFFER,j)&&J&&ut.drawBuffers(T,j),ut.viewport(F),ut.scissor(G),ut.setScissorTest(Y),Mt){const Pt=yt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,st)}else if(Ct){const Pt=W;for(let Wt=0;Wt<T.textures.length;Wt++){const Yt=yt.get(T.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,st,Pt)}}else if(T!==null&&st!==0){const Pt=yt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,st)}y=-1},this.readRenderTargetPixels=function(T,W,st,J,j,Mt,Ct,Ot=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt){ut.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const Wt=T.textures[Ot],Yt=Wt.format,qt=Wt.type;if(!mt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-J&&st>=0&&st<=T.height-j&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(W,st,J,j,K.convert(Yt),K.convert(qt),Mt))}finally{const Wt=I!==null?yt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,W,st,J,j,Mt,Ct,Ot=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Pt=Pt[Ct]),Pt)if(W>=0&&W<=T.width-J&&st>=0&&st<=T.height-j){ut.bindFramebuffer(U.FRAMEBUFFER,Pt);const Wt=T.textures[Ot],Yt=Wt.format,qt=Wt.type;if(!mt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(W,st,J,j,K.convert(Yt),K.convert(qt),0);const ae=I!==null?yt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(U.FRAMEBUFFER,ae);const _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ud(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(ie),U.deleteSync(_e),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,st=0){const J=Math.pow(2,-st),j=Math.floor(T.image.width*J),Mt=Math.floor(T.image.height*J),Ct=W!==null?W.x:0,Ot=W!==null?W.y:0;w.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,st,0,0,Ct,Ot,j,Mt),ut.unbindTexture()};const Sn=U.createFramebuffer(),Re=U.createFramebuffer();this.copyTextureToTexture=function(T,W,st=null,J=null,j=0,Mt=null){Mt===null&&(j!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=j,j=0):Mt=0);let Ct,Ot,Pt,Wt,Yt,qt,ie,ae,_e;const de=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(st!==null)Ct=st.max.x-st.min.x,Ot=st.max.y-st.min.y,Pt=st.isBox3?st.max.z-st.min.z:1,Wt=st.min.x,Yt=st.min.y,qt=st.isBox3?st.min.z:0;else{const Xe=Math.pow(2,-j);Ct=Math.floor(de.width*Xe),Ot=Math.floor(de.height*Xe),T.isDataArrayTexture?Pt=de.depth:T.isData3DTexture?Pt=Math.floor(de.depth*Xe):Pt=1,Wt=0,Yt=0,qt=0}J!==null?(ie=J.x,ae=J.y,_e=J.z):(ie=0,ae=0,_e=0);const se=K.convert(W.format),Xt=K.convert(W.type);let ce;W.isData3DTexture?(w.setTexture3D(W,0),ce=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(w.setTexture2DArray(W,0),ce=U.TEXTURE_2D_ARRAY):(w.setTexture2D(W,0),ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);const Qt=U.getParameter(U.UNPACK_ROW_LENGTH),Se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),tn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ue=U.getParameter(U.UNPACK_SKIP_ROWS),be=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);const ve=T.isDataArrayTexture||T.isData3DTexture,Me=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const Xe=yt.get(T),Ne=yt.get(W),He=yt.get(Xe.__renderTarget),xi=yt.get(Ne.__renderTarget);ut.bindFramebuffer(U.READ_FRAMEBUFFER,He.__webglFramebuffer),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let pn=0;pn<Pt;pn++)ve&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(T).__webglTexture,j,qt+pn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(W).__webglTexture,Mt,_e+pn)),U.blitFramebuffer(Wt,Yt,Ct,Ot,ie,ae,Ct,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||yt.has(T)){const Xe=yt.get(T),Ne=yt.get(W);ut.bindFramebuffer(U.READ_FRAMEBUFFER,Sn),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,Re);for(let He=0;He<Pt;He++)ve?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,j,qt+He):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,j),Me?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.__webglTexture,Mt,_e+He):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ne.__webglTexture,Mt),j!==0?U.blitFramebuffer(Wt,Yt,Ct,Ot,ie,ae,Ct,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):Me?U.copyTexSubImage3D(ce,Mt,ie,ae,_e+He,Wt,Yt,Ct,Ot):U.copyTexSubImage2D(ce,Mt,ie,ae,Wt,Yt,Ct,Ot);ut.bindFramebuffer(U.READ_FRAMEBUFFER,null),ut.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Me?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(ce,Mt,ie,ae,_e,Ct,Ot,Pt,se,Xt,de.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(ce,Mt,ie,ae,_e,Ct,Ot,Pt,se,de.data):U.texSubImage3D(ce,Mt,ie,ae,_e,Ct,Ot,Pt,se,Xt,de):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,ie,ae,Ct,Ot,se,Xt,de.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,ie,ae,de.width,de.height,se,de.data):U.texSubImage2D(U.TEXTURE_2D,Mt,ie,ae,Ct,Ot,se,Xt,de);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,be),Mt===0&&W.generateMipmaps&&U.generateMipmap(ce),ut.unbindTexture()},this.initRenderTarget=function(T){yt.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){P=0,L=0,I=null,ut.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const sv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ro,AddEquation:Dn,AddOperation:Pu,AdditiveBlending:Ra,AgXToneMapping:hc,AlphaFormat:xc,AlwaysCompare:ku,AlwaysDepth:Ua,AlwaysStencilFunc:ql,ArcCurve:sf,ArrayCamera:Mf,BackSide:en,BasicDepthPacking:Iu,Box3:qn,BoxGeometry:ni,BoxHelper:xp,BufferAttribute:fn,BufferGeometry:Oe,ByteType:dc,Camera:bc,CanvasTexture:ei,CapsuleGeometry:Dc,CatmullRomCurve3:rf,CineonToneMapping:lc,CircleGeometry:Sr,ClampToEdgeWrapping:Ai,Clock:Sf,Color:Jt,ColorManagement:xe,ConeGeometry:qi,ConstantAlphaFactor:Au,ConstantColorFactor:bu,Controls:_p,CubeCamera:Zu,CubeReflectionMapping:$i,CubeRefractionMapping:Ki,CubeTexture:wc,CubeUVReflectionMapping:wr,CubicBezierCurve:Lc,CubicBezierCurve3:af,CullFaceBack:Gl,CullFaceFront:pu,CullFaceNone:du,Curve:jn,CurvePath:lf,CustomBlending:rc,CustomToneMapping:cc,CylinderGeometry:Kn,Data3DTexture:qu,DataArrayTexture:yc,DataTexture:Bs,DepthFormat:Us,DepthStencilFormat:ts,DepthTexture:ko,DirectionalLight:dp,DoubleSide:qe,DstAlphaFactor:Da,DstColorFactor:Ia,EdgesGeometry:Fd,EllipseCurve:Ho,EqualCompare:Ou,EqualDepth:Fa,EquirectangularReflectionMapping:mr,EquirectangularRefractionMapping:Va,Euler:Nn,EventDispatcher:Di,ExternalTexture:Pc,ExtrudeGeometry:Pr,Float32BufferAttribute:le,FloatType:Ln,Fog:Ac,FogExp2:zo,FrontSide:ti,Frustum:Bo,GLSL3:Yl,GreaterCompare:zu,GreaterDepth:za,GreaterEqualCompare:Vu,GreaterEqualDepth:Oa,GridHelper:gp,Group:Ie,HalfFloatType:An,HemisphereLight:hp,IcosahedronGeometry:Wo,ImageUtils:Wu,InstancedBufferAttribute:jl,InstancedMesh:Rc,IntType:Co,InterleavedBuffer:Ku,InterleavedBufferAttribute:Mr,KeepStencilOp:Hi,Layers:Oo,LessCompare:Fu,LessDepth:Na,LessEqualCompare:Mc,LessEqualDepth:Ji,Light:Yo,Line:ef,LineBasicMaterial:Vo,LineCurve:Uc,LineCurve3:of,LineSegments:Cc,LinearFilter:wn,LinearMipmapLinearFilter:di,LinearMipmapNearestFilter:ba,LinearSRGBColorSpace:Ci,LinearToneMapping:ac,LinearTransfer:gr,MOUSE:Yf,Material:Yn,MathUtils:_o,Matrix3:oe,Matrix4:ge,MaxEquation:_u,Mesh:te,MeshBasicMaterial:Fn,MeshDepthMaterial:gf,MeshDistanceMaterial:xf,MeshLambertMaterial:mf,MeshNormalMaterial:pf,MeshPhysicalMaterial:ns,MeshStandardMaterial:hn,MinEquation:xu,MirroredRepeatWrapping:ka,MixOperation:Cu,MultiplyBlending:Xl,MultiplyOperation:Ao,NearestFilter:on,NearestMipmapLinearFilter:sr,NearestMipmapNearestFilter:Du,NeutralToneMapping:uc,NeverCompare:Nu,NeverDepth:La,NoBlending:Qe,NoColorSpace:fi,NoToneMapping:pi,NormalBlending:ji,NotEqualCompare:Bu,NotEqualDepth:Ba,Object3D:ke,ObjectSpaceNormalMap:Uu,OctahedronGeometry:zc,OneFactor:vu,OneMinusConstantAlphaFactor:Ru,OneMinusConstantColorFactor:wu,OneMinusDstAlphaFactor:yu,OneMinusDstColorFactor:Eu,OneMinusSrcAlphaFactor:Pa,OneMinusSrcColorFactor:Su,OrthographicCamera:jo,PCFShadowMap:ic,PCFSoftShadowMap:sc,PMREMGenerator:To,Path:Eo,PerspectiveCamera:bn,Plane:wi,PlaneGeometry:On,PointLight:vf,Points:Nd,PointsMaterial:nf,PolyhedronGeometry:Cr,QuadraticBezierCurve:Nc,QuadraticBezierCurve3:Fc,Quaternion:zs,RED_GREEN_RGTC2_Format:mo,RED_RGTC1_Format:fo,REVISION:"180",RGBADepthPacking:Lu,RGBAFormat:vn,RGBAIntegerFormat:No,RGBA_ASTC_10x10_Format:ao,RGBA_ASTC_10x5_Format:io,RGBA_ASTC_10x6_Format:so,RGBA_ASTC_10x8_Format:ro,RGBA_ASTC_12x10_Format:oo,RGBA_ASTC_12x12_Format:lo,RGBA_ASTC_4x4_Format:Za,RGBA_ASTC_5x4_Format:Ja,RGBA_ASTC_5x5_Format:$a,RGBA_ASTC_6x5_Format:Ka,RGBA_ASTC_6x6_Format:Qa,RGBA_ASTC_8x5_Format:to,RGBA_ASTC_8x6_Format:eo,RGBA_ASTC_8x8_Format:no,RGBA_BPTC_Format:co,RGBA_ETC2_EAC_Format:ja,RGBA_PVRTC_2BPPV1_Format:Xa,RGBA_PVRTC_4BPPV1_Format:Wa,RGBA_S3TC_DXT1_Format:lr,RGBA_S3TC_DXT3_Format:cr,RGBA_S3TC_DXT5_Format:hr,RGBFormat:_c,RGB_BPTC_SIGNED_Format:ho,RGB_BPTC_UNSIGNED_Format:uo,RGB_ETC1_Format:qa,RGB_ETC2_Format:Ya,RGB_PVRTC_2BPPV1_Format:Ga,RGB_PVRTC_4BPPV1_Format:Ha,RGB_S3TC_DXT1_Format:or,RGFormat:vc,RGIntegerFormat:Uo,RawShaderMaterial:df,Ray:Rr,Raycaster:pp,RedFormat:Io,RedIntegerFormat:Lo,ReinhardToneMapping:oc,RenderTarget:Xu,RepeatWrapping:Mn,ReverseSubtractEquation:gu,RingGeometry:Xo,SIGNED_RED_GREEN_RGTC2_Format:go,SIGNED_RED_RGTC1_Format:po,SRGBColorSpace:ze,SRGBTransfer:Ee,Scene:$u,ShaderChunk:he,ShaderLib:Gn,ShaderMaterial:Ve,Shape:Go,ShapeUtils:Yi,ShortType:pc,Source:Fo,Sphere:Ii,SphereGeometry:br,Spherical:mp,SplineCurve:Oc,Sprite:Pd,SpriteMaterial:Qu,SrcAlphaFactor:Ca,SrcAlphaSaturateFactor:Tu,SrcColorFactor:Mu,StaticDrawUsage:xo,SubtractEquation:mu,SubtractiveBlending:Wl,TOUCH:jf,TangentSpaceNormalMap:Ar,Texture:nn,TorusGeometry:qo,Triangle:_n,TubeGeometry:Bc,UVMapping:fc,Uint16BufferAttribute:Ec,Uint32BufferAttribute:Tc,UniformsLib:Bt,UniformsUtils:In,UnsignedByteType:Un,UnsignedInt101111Type:gc,UnsignedInt248Type:Qi,UnsignedInt5999Type:mc,UnsignedIntType:Ri,UnsignedShort4444Type:Po,UnsignedShort5551Type:Do,UnsignedShortType:Ls,VSMShadowMap:Jn,Vector2:bt,Vector3:O,Vector4:Ae,WebGLCoordinateSystem:Xn,WebGLCubeRenderTarget:Ju,WebGLRenderTarget:un,WebGLRenderer:t_,WebGLUtils:Af,WebGPUCoordinateSystem:xr,WebXRController:wa,ZeroFactor:As,createCanvasElement:Gu},Symbol.toStringTag,{value:"Module"})),tc=56,ec=38,e_=3.8,n_=(i=tc,t=ec)=>({x:i/tc,z:t/ec});function i_(){const i=[],t=[],e=[],n=[],s=new Set,r=(l,h,u,f,d,g,m,x,p)=>Object.freeze({id:l,label:h,x0:u,x1:f,z0:d,z1:g,pcs:m,side:x,kind:p});for(let l=0;l<5;l++){let h=-13.7+5.8*l,u=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),h,u,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),h,u,6.5,14.5,4,"lower","classroom"))}t.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(l,h,u,f,d){const g=[l,h,u,f,d].map(m=>typeof m=="number"?m.toFixed(6):m).join(":");s.has(g)||(s.add(g),e.push(Object.freeze({axis:l,x0:h,z0:u,x1:f,z1:d})))}for(const l of[...i,...t]){const{x0:h,x1:u,z0:f,z1:d,side:g}=l,m=(h+u)/2,x=g==="upper"?d:f,p=g==="upper"?f:d;a("z",h,p,u,p),a("x",h,f,h,d),a("x",u,f,u,d),a("z",h,x,m-.72,x),a("z",m+.72,x,u,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:m,z:x,side:"z",roomSide:g,kind:l.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],c=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(t),walls:Object.freeze(e),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(c.map(Object.freeze))}}const ks=i_(),Rf=ks.rooms,s_=ks.bathrooms,r_=ks.walls,a_=ks.doors,o_=ks.stairs,kc=ks.elevators;kc[0];function l_(){const i=[],t=[],e=[],n=[],s=new Set;function r(h,u,f,d,g){const m=[h,u,f,d,g].join(":");s.has(m)||(s.add(m),n.push({axis:h,x0:u,z0:f,x1:d,z1:g}))}for(const[h,u,f,d]of[["211",-20.6,-14.4,-15.2],["210",-14.4,-8.2,-13.6]])i.push({id:"S"+h,label:"Salón "+h,x0:u,x1:f,z0:-15,z1:-7,pcs:4,side:"upper",kind:"classroom"}),r("z",u,-15,f,-15),r("x",u,-15,u,-7),r("x",f,-15,f,-7),r("z",u,-7,d-.72,-7),r("z",d+.72,-7,f,-7),e.push({id:"p1-S"+h,label:"Salón "+h,x:d,z:-7,side:"z",roomSide:"upper",kind:"classroom"});t.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),t.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const a=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],o=kc.map(h=>({...h}));return{rooms:i,bathrooms:t,doors:e,walls:n,stairs:a,elevators:o,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4}}}const Ds=l_(),c_=(i=1)=>i===0?Ds.rooms:Rf;function rv(i=1,t=1,e=1){const n=[];for(const s of c_(e).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const c of e===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+c)*i,z:(a+o)*t,room:s.id})}return n}const jt=Ds.atrium,Pn=10.2;function is(i,t,e,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const a=new ei(r);return a.colorSpace=ze,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Mn,a.repeat.set(...s)),n?new Fn({map:a,toneMapped:!1,side:qe}):new hn({map:a,roughness:.8,side:qe})}function Cf(i,t,e,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<n;c++)i.fillStyle=s[c%s.length],i.fillRect(o()*t,o()*e,r*(.5+o()),r*(.5+o()))}function ir(i,t){return is(256,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),Cf(e,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:t})}function Fl(i,t,e){return is(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Cf(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=t,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:e})}function Pf(i,t,e,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=t+n*Math.cos(a),c=e+n*Math.sin(a);r?i.lineTo(o,c):i.moveTo(o,c)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(t+n*.45,e-n*.34),i.lineTo(t-n*.3,e-n*.34),i.lineTo(t-n*.42,e-n*.05),i.lineTo(t+n*.42,e+n*.05),i.lineTo(t+n*.3,e+n*.34),i.lineTo(t-n*.45,e+n*.34),i.stroke()}function Xi(i,t,e,n,s,r){t.forEach((a,o)=>i.fillText(a,e,n+o*s,r))}function ru(i,t,e){const s=Math.round(512*e/t);return is(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const c=s*.19;if(a){r.strokeRect(150,c-135,105,75),r.strokeRect(255,c-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,c,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,c+135),r.lineTo(l-45,c+70),r.lineTo(l+45,c+70),r.lineTo(l+55,c+135),r.stroke()}else r.strokeRect(165,c-70,182,128),r.beginPath(),r.moveTo(165,c+20),r.lineTo(347,c+20),r.moveTo(256,c+58),r.lineTo(256,c+105),r.moveTo(205,c+108),r.lineTo(307,c+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",Xi(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Xi(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Xi(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Xi(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,Xi(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Pf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function an(i,t,e,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const c=Math.max(64,Math.round(768*t/i));return is(768,c,l=>{l.fillStyle=n,l.fillRect(0,0,768,c),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const h=c/e.length;l.font=`${a} ${Math.round(h*r)}px Arial`,e.forEach((u,f)=>l.fillText(u,768/2,h*(f+.53),744))})}function Vi(){return is(512,320,(i,t,e)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,t,e),i.fillStyle="#1b4a8c",i.fillRect(0,0,t,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function au(i,t,e){return is(256,Math.round(256*t/i),(n,s,r)=>{n.fillStyle=e?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Pf(n,52,r*.55,30,e?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=e?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function ou(i,t){return is(256,Math.round(256*t/i),(e,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{e.fillStyle=r,e.fillRect(0,a*s/6,n,s/6+1)}),e.fillStyle="#fff",e.fillRect(55,12,146,40),e.fillStyle="#10295c",e.textAlign="center",e.textBaseline="middle",e.font="800 24px Arial",e.fillText("SENATI",n/2,33),e.fillStyle="#fff",e.font="900 43px Arial",Xi(e,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),e.fillStyle="#ffd23f",e.font="900 31px Arial",Xi(e,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),e.fillStyle="#fff",e.fillRect(n/2-34,s*.79,68,68),e.fillStyle="#111";for(let r=0;r<30;r++)e.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function h_({parent:i,levelHeight:t,levels:e,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const c=new Ie;c.name="Hall central SENATI · primer piso según fotos",i.add(c);const l=t*e;r[0];const h=(w,et,St,A,v,V,R)=>a(c,n(et-w),A-St,s(V-v),n((w+et)/2),(St+A)/2,s((v+V)/2),R,!1),u=(w,et,St,A,v)=>r[w].push({x0:n(et),x1:n(St),z0:s(A),z1:s(v)}),f=(w,et,St,A,v,V,R)=>{h(w,et,St,A,v,V,R),u(0,w,et,v,V)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function g(w,et,St,A,v,V,R,q){const H=w[1]==="x"?s(1):n(1),ft=new te(new On(v*H,V),R);return ft.position.set(n(et),St,s(A)),ft.rotation.y=d[w],q&&(ft.name=q),c.add(ft),ft}const m=new Fn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),M=o("#1750a4",.62),S=o("#132e63",.7),_=o("#a5262a",.55,.2),D=o("#8f989e",.42,.5),P=o("#202429",.55,.25),L=o("#dfe3e4",.4,.3),I=o("#8c3a28",.65),y=o("#4a4f55",.8),E=new hn({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),F=new hn({color:13622493,roughness:.7,emissive:3161150}),G=new hn({color:15986650,roughness:.9,emissive:6972752}),Y=ir("#7d6c5c",[3,7]),tt=ir("#8b7a69",[8,1]),nt=ir("#7f8b8d",[1,8]),ot=ir("#aa9a83",[5,2]),_t=ir("#8e8a82",[1,2]),$=Fl("#bcb9b1","#8f8c84",[28,18]);function ht(w,et,St,A,v,V){const R=new te(new On(n(et-w),s(A-St)),v);R.rotation.x=-Math.PI/2,R.position.set(n((w+et)/2),V,s((St+A)/2)),c.add(R)}ht(-21.43,23.8,-15,13.5,$,.081),ht(-7.4,jt.x1,5.35,Pn,Fl("#ae9a80","#877560",[18,5]),.084);const xt=t-.09,wt=(w,et,St,A,v=p)=>f(w,et,0,xt,St,A,v);wt(-21.43,-16.06,-2.57,-2.45,ot),wt(-12.74,-7.65,-2.57,-2.45,ot),wt(-21.43,-16.06,.95,1.07,M),wt(-12.74,-7.65,.95,1.07,p),h(-12.74,-7.65,0,1.05,.935,.95,M),wt(-16.06,-15.94,-7,-2.45),wt(-12.86,-12.74,-7,-2.45);for(const w of[-15.93,-12.875])h(w,w+.015,0,1.05,-7,-2.57,M);for(const w of Ds.doors)g("+z",w.x,2.76,w.z+.075,1.15,.42,an(1.15,.42,["SALÓN "+w.label.replace(/\D/g,"")]),"Rótulo "+w.label);for(const[w,et]of[[.95,4.4],[5.6,9.8],[11,13.5]])wt(-16.06,-15.94,w,et);for(const[w,et]of[[1.07,6.4],[7.8,13.5]])wt(-12.86,-12.74,w,et);wt(-16.06,-12.74,13.5,13.62),g("-z",-14.4,1.75,13.485,1.5,1,Vi());for(const w of[4.4,9.8,6.4]){const et=w===6.4?-12.8:-16,St=w===6.4?1.4:1.2;h(et-.09,et+.09,2.5,xt,w,w+St,p);for(const A of[w,w+St])h(et-.1,et+.1,0,2.5,A-.045,A+.045,M)}g("-x",-12.875,2.85,7.1,1.35,.5,an(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),h(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),wt(-12.86,-7.65,7.8,7.92),wt(-7.65,-7.4,4.6,7.92,Y);for(const w of Ds.stairs)for(const et of[w.xMin-.08,w.xMax+.08])f(et-.05,et+.05,0,1.1,w.zTop,w.zBottom,o("#d5d9da",.8));const Ft=o("#f6f7f4",.3),Tt=Fl("#bcd3d6","#8fadb3",[4,4]);for(const w of Ds.bathrooms){const et=w.id==="WC1",St=(w.z0+w.z1)/2;ht(w.x0,w.x1,w.z0,w.z1,Tt,.086),wt(w.x0-.12,w.x0,w.z0,w.z1),wt(w.x0,-16.06,w.z0-.06,w.z0+.06),wt(w.x0,-16.06,w.z1-.06,w.z1+.06);for(const v of[w.z0+.65,w.z1-.65])f(w.x0+.2,w.x0+.85,.1,.52,v-.24,v+.24,Ft),h(w.x0+.05,w.x0+.24,.4,.95,v-.26,v+.26,Ft);f(w.x0,w.x0+1.6,0,2,St-.05,St+.05,o("#cdd7da",.7));for(const v of[-18.2,-17.1])f(v-.3,v+.3,.78,.92,w.z0+.06,w.z0+.5,Ft),g("+z",v,1.65,w.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const A=et?5:10.4;g("+x",-15.925,2.76,A,1.3,.42,an(1.3,.42,[et?"♂  HOMBRES":"♀  MUJERES"],{bg:et?"#1251a8":"#9b2c63"}),"SS. HH. "+(et?"Hombres":"Mujeres")),g("+x",-15.925,1.6,A-.92,.34,.5,an(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[w,et]of[[-1.7,"◄ SALONES 211 · 210"],[.2,"ESCALERAS · SS. HH. ►"]])g("-x",-14.4,2.98,w,1.55,.34,an(1.55,.34,[et]),et);h(-20.55,-20.3,2.78,xt,-2.45,.95,M),g("-x",-20.57,3.22,-.75,2.6,.72,an(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,M),h(-19.42,-18.53,.5,.56,-2.1,-2.05,S);for(const w of[-17.5,-11.4])h(w-.52,w+.52,.02,2.42,-2.45,-2.4,L),h(w-.45,w+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),h(w+.26,w+.34,1.1,1.16,-2.385,-2.34,D);h(-16.72,-16.52,.55,1.18,-2.45,-2.28,_),f(-17.05,-16.55,0,xt,.62,.95,ot),g("-z",-18.15,1.72,.935,1.35,1.15,Vi()),g("-z",-20,1.65,.935,.72,1,an(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),g("-z",-10.1,1.72,.92,1.7,1.1,Vi());for(const w of[-2.2,.65]){h(-21.2,-7.6,3.36,3.45,w,w+.09,_);for(let et=-20;et<-8;et+=2.4)h(et,et+.07,3.36,xt,w-.02,w+.11,_)}h(-21,-7.7,3.5,3.56,.2,.32,D);for(const w of[-19,-16.9,-14.4,-11.8,-9.4])h(w-.12,w+.12,3.59,3.63,-1.35,-.15,m);for(const w of[-5,3,10])h(-15,-13.8,3.59,3.63,w-.1,w+.1,m);const zt=jt.x0-.25;h(zt,jt.x0,0,l-.05,jt.z0,-2.45,Y),h(zt,jt.x0,0,l-.05,.95,jt.z1,Y),h(zt,jt.x0,3.12,l-.05,-2.45,.95,Y),u(0,zt,jt.x0,jt.z0,-2.45),u(0,zt,jt.x0,.95,jt.z1),f(zt,jt.x0,0,xt,jt.z1,4.6,Y),f(zt,jt.x0,0,xt,7.92,Pn,Y),f(zt,jt.x0,0,xt,-Pn,jt.z0,Y),f(jt.x0,-6.55,0,l-.7,1.35,3.85,nt);for(const w of[6.4,19.4])g("+x",-6.53,w,2.6,.62,.46,an(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");g("+x",jt.x0+.02,3.36,-.75,1.25,.36,an(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Lt=(w,et,St,A,v,V)=>{f(w-.06,w,.12,A+.12,et-St/2,et+St/2,P),g("+x",w+.006,A/2+.12,et,St,A,v,V),u(0,w-.25,w+.06,et-St/2,et+St/2),h(w-.28,w+.14,.08,.13,et-St/2,et+St/2,D)};Lt(-6.15,4.35,.86,2.15,au(.86,2.15,!1),"Roll-up ETI SENATI"),Lt(-6.15,3.18,.9,2.2,ou(.9,2.2),"Roll-up Dale play 1"),Lt(-6.15,2.16,.9,2.2,ou(.9,2.2),"Roll-up Dale play 2"),g("+x",jt.x0+.02,1.72,5.75,1.3,1.05,Vi()),h(jt.x0,jt.x0+.015,1.1,2.35,1.02,1.34,m),g("+x",jt.x0+.02,2.65,1.16,.3,.34,an(.3,.34,["S"],{bg:"#17824a",size:.75}));const X=jt.x1,at=jt.x1+.28,At=-.45,Dt=.85;h(X,at,0,l-.05,jt.z0,At,Y),h(X,at,0,l-.05,Dt,jt.z1,Y),h(X,at,2.55,l-.05,At,Dt,Y),u(0,X,at,jt.z0,At),u(0,X,at,Dt,jt.z1);for(const w of[At,Dt])h(X-.035,X+.1,0,2.55,w-.05,w+.05,L);for(const w of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])h(X-.07,X,w-.62,w+.62,-.31,.71,L),h(X-.085,X-.07,w-.52,w+.52,-.21,.61,G),h(X-.095,X-.085,w-.52,w-.46,-.21,.61,D),h(X-.1,X-.09,w+.2,w+.46,.2,.52,m),h(X-.05,X,w+.9,w+1.04,-.36,.76,L);g("-x",X-.09,11.25,-2.4,2.65,13.6,ru("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),g("-x",X-.09,10.85,2.8,2.65,13.4,ru("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),h(X-.26,X-.12,3.25,3.38,-Pn+.2,Pn-.2,_);for(let w=-9;w<10;w+=1.65)h(X-.2,X,3.2,3.43,w,w+.08,_);const It=an(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(X-.68,X-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),g("-x",X-.69,1.08,-3.05,.88,1.82,It,"Máquina Coca-Cola"),f(X-.68,X-.02,0,2.05,-2.45,-1.4,P),g("-x",X-.69,1.12,-1.93,.92,1.7,an(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),g("-x",X-.015,1.7,-4.05,.85,1.05,Vi()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((w,et)=>{const St=1.14+et*.37;f(X-.52,X-.14,.08,.88,St,St+.31,o(w,.65)),h(X-.54,X-.13,.88,.95,St-.01,St+.32,y),g("-x",X-.528,.52,St+.155,.19,.2,an(.19,.2,["♻"],{bg:w,fg:et?"#fff":"#26603c",size:.9}))}),g("-x",X-.02,1.2,1.87,1.55,.24,an(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(X-.55,X-.1,0,1.45,2.68,3.14,o("#16806d",.6)),g("-x",X-.56,1.16,2.91,.4,.45,an(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(X-.35,X-.24,.08,2.05,3.22,3.86,P),g("-x",X-.36,1.06,3.54,.64,1.96,au(.64,1.96,!0),"Roll-up negro ETI"),g("-x",X-.02,1.68,4.22,.68,1.55,Vi());function kt(w){const et=w*Pn,St=w>0?"-z":"+z";f(jt.x0,jt.x1,0,xt,Math.min(et,et+w*.14),Math.max(et,et+w*.14),p);const A=et-w*.025,v=(V,R,q,H,ft,b=.05)=>h(V,R,q,H,Math.min(A,A-w*b),Math.max(A,A-w*b),ft);for(let V=jt.x0+.15,R=0;V<jt.x1-1.5;V+=1.55,R++)R%5===3?v(V+.12,V+1.43,0,2.38,G,.02):(v(V+.06,V+1.49,.08,.98,o("#dfe3dd",.85),.02),v(V+.06,V+1.49,1.05,2.34,E,.025),v(V+.75,V+.79,1.02,2.36,L,.05)),v(V-.045,V+.045,0,2.45,M,.07),v(V,V+1.55,1,1.06,L,.055);v(jt.x0,jt.x1,2.42,2.72,M,.11),v(jt.x0,jt.x1,2.72,xt,x,.03);for(const V of[-5.2,1.1,7.4])g(St,V,1.72,et-w*.12,1.05,.72,Vi());for(const V of[-2.6,4.9]){const R=w*(Pn-.58);for(let q=0;q<4;q++){const H=V+q*.55;h(H,H+.49,.43,.5,R-.24,R+.24,P),h(H,H+.49,.54,.98,R+w*.22-.035,R+w*.22+.035,P)}for(const q of[V+.1,V+2.06])h(q,q+.07,.08,.43,R-.2,R+.2,D);h(V,V+2.14,.34,.4,R-.04,R+.04,D),u(0,V,V+2.14,R-.28,R+.28)}for(const V of[-3.5,8.1]){const R=w*(Pn-.4);f(V-.17,V+.17,0,.9,R-.17,R+.17,o("#5d3f2c",.7)),h(V-.15,V+.15,.92,1.34,R-.15,R+.15,new hn({color:7127272,transparent:!0,opacity:.7}))}for(const V of[-6.9,2.9])h(V,V+.2,.85,1.45,Math.min(A,A-w*.2),Math.max(A,A-w*.2),_);g(St,0,2.92,et-w*.16,.95,.28,an(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}kt(1),kt(-1);for(const[w,et]of[[jt.z1,Pn],[-Pn,jt.z0]])f(X,at,0,xt,w,et,Y);f(-5.6,8.2,0,.43,4.82,5.34,S),h(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),h(-5.6,8.2,.1,.19,4.74,4.82,M);for(const[w,et]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(w-.06,w+.06,0,1.02,et-.06,et+.06,P);h(-5.9,-4.6,.91,.96,6.485,6.515,P),h(-4.615,-4.585,.91,.96,6.5,7.7,P),f(-6.75,-6.45,.1,1.7,6.3,6.9,D);for(let w=0;w<4;w++)h(-6.45,-6.43,.35+w*.34,.62+w*.34,6.35,6.85,M);const Ht=jt.x0,U=jt.x1,dt=(Ht+U)/2,it=(w,et,St,A,v=0,V=.12,R=Ht,q=U)=>{const H=w*jt.z1,ft=H-w*v,b=H+w*V;h(R,q,et,St,Math.min(ft,b),Math.max(ft,b),A)},mt=[Ht+.2,dt,U-.2];function ut(w,et,St,A,v,V){it(w,et,St,V,.02,.03);const R=(U-Ht)/A;for(let q=0;q<=A;q++){const H=Math.min(U-.08,Ht+q*R);it(w,et,St,v,.09,0,H,H+.08)}for(const q of[et,St-.07])it(w,q,q+.07,v,.1,0)}function Rt(w,et){it(w,et+.98,et+1.05,D,.07,0),it(w,et+.55,et+.59,D,.06,-.01);for(let St=Ht+.1;St<U;St+=1.15)it(w,et,et+1,D,.06,-.01,St,St+.045)}it(1,3.12,3.92,x,.1),it(1,2.94,3.05,_,.3,-.18);for(let w=Ht+.9;w<U;w+=2.5){it(1,2.98,3.2,_,.3,0,w,w+.07);const et=new te(new br(.15,12,8),m);et.position.set(n(w+.7),3.5,s(jt.z1-.2)),c.add(et)}ut(1,3.95,4.28,14,L,F),it(1,4.3,5.12,M,.34),Rt(1,5.12),it(1,6.5,6.57,_,.05,0);for(let w=Ht+1.2;w<U;w+=2.8){const et=new te(new br(.14,10,8),o("#f3f4f2",.4));et.position.set(n(w),6.75,s(jt.z1-.1)),c.add(et)}it(1,6.9,7.62,M,.16),it(1,7.62,8.02,x,.12),ut(1,8.05,9.25,12,L,F),it(1,9.3,10.05,tt,.2),it(1,10.7,11.55,tt,.28),ut(1,12.15,13.55,16,I,E);for(let w=Ht+.8;w<U;w+=2.35)it(1,12.55,13.15,x,.04,-.01,w,w+.48);it(1,13.6,14.4,tt,.22),it(1,14.9,15.75,tt,.34),Rt(1,15.75),it(1,18.55,19.5,tt,.26),Rt(1,19.5),it(1,22,22.65,tt,.2);for(let w=Ht+2;w<U;w+=3.6)it(1,18.3,18.38,m,0,.2,w,w+1.3);it(-1,3.15,3.98,x,.14);for(const w of[dt-2.5,dt+2.5])it(-1,3.4,3.68,m,.2,-.13,w,w+.34);it(-1,3.98,4.62,M,.3),it(-1,4.62,6.82,x,.2),it(-1,6.82,6.96,y,.34);for(let w=0;w<6;w++){const et=(U-Ht)/6,St=Ht+w*et+.26,A=St+et-.52;it(-1,5.1,6.28,F,.225,-.2,St,A);for(const v of[St,(St+A)/2,A])it(-1,5.06,6.32,L,.25,-.2,v-.035,v+.035)}for(const w of[8.2,12,15.8,19.55])it(-1,w-.85,w+.12,tt,.22),it(-1,w+.75,w+.98,tt,.12),w===12||w===19.55?Rt(-1,w+.12):ut(-1,w+1.55,w+2.55,12,L,F);it(-1,22.1,22.7,tt,.2);for(const w of[-1,1])for(const et of mt)it(w,7.95,l-.1,tt,.42,-.02,et-.19,et+.19);for(const w of mt)it(1,5.12,7.95,M,.14,0,w-.17,w+.17);h(Ht,-3.1,2.62,3.14,jt.z0-1.7,jt.z0+.75,M),h(Ht,-3.12,3.14,4.92,jt.z0+.68,jt.z0+.72,E),h(-3.14,-3.12,3.14,4.92,jt.z0-.2,jt.z0+.72,E);for(let w=Ht+.1;w<=-3.1;w+=.7)h(w,w+.05,3.14,4.92,jt.z0+.7,jt.z0+.76,L);for(const w of[3.14,4.1,4.9])h(Ht,-3.09,w,w+.06,jt.z0+.7,jt.z0+.76,L);h(Ht,-3.05,4.96,5.08,jt.z0-.2,jt.z0+.82,x);for(const w of[-.9,6.1])f(w-.16,w+.16,0,xt,jt.z0-.2,jt.z0+.14,M),w>0&&f(w-.58,w-.16,0,xt,jt.z0-.2,jt.z0+.14,_t);for(const w of[-1,1]){for(let et=Ht+1.4;et<U;et+=2.3)h(et,et+.16,3.42,xt,Math.min(w*4.75,w*Pn),Math.max(w*4.75,w*Pn),_t);for(const et of[6.4,8.3])h(Ht,U,3.5,xt,w*et-.08,w*et+.08,_t);for(let et=Ht+2.2;et<U-1;et+=4.6)for(const St of[5.7,9.1])h(et,et+1.35,3.37,3.42,w*St-.07,w*St+.07,m)}const yt=new Fn({color:15332340,side:qe,toneMapped:!1});h(Ht,U,l-.12,l-.09,-2.15,2.15,yt);for(let w=Ht;w<=U;w+=2.325)h(w-.045,w+.045,l-.2,l-.12,-2.15,2.15,M);for(const w of[-2.15,0,2.15])h(Ht,U,l-.2,l-.12,w-.05,w+.05,D);for(const w of[-1,1]){h(Ht,U,l-.35,l-.08,Math.min(w*2.2,w*4.6),Math.max(w*2.2,w*4.6),tt);for(let et=Ht+1;et<U;et+=2.1)h(et,et+.18,l-.58,l-.35,Math.min(w*2.2,w*4.6),Math.max(w*2.2,w*4.6),tt)}for(let w=1;w<e;w++){for(const et of[jt.z0,jt.z1])u(w,zt,at,et-.14,et+.14);u(w,zt,jt.x0,jt.z0,jt.z1),u(w,jt.x1,at,jt.z0,jt.z1)}return c}function u_(i,t){const{sx:e,sz:n,root:s,M:r,surface:a,box:o,rail:c,stairs:l,ramp:h,tree:u,planter:f,bench:d,collisions:g}=t,m=$=>$/e,x=$=>$/n,p=i.frontX+3.6*e,M=i.baseX,S=i.z0-1*n,_=i.z1+1*n,D=($,ht,xt,wt,Ft,Tt=0,zt="brick")=>a($,m((ht+xt)/2),x((wt+Ft)/2),m(xt-ht),x(Ft-wt),Tt,zt);D("Atrio posterior elevado V20",M,p,S,_);const P=3.4*n,L=3.6*n,I=3.6;l("Escalera posterior hacia estacionamiento",m(p+I/2),x(P),L,I,-1.15,0,Math.PI/2);const y=1.85,E=.38,F=p+y/2+.18,G=F+y+E,Y=Math.min(_-2.1,20*n),tt=Y-8,nt=(Y+tt)/2;h("Rampa posterior superior",m(F),x(nt),y,Y-tt,-.575,0,Math.PI),h("Rampa posterior inferior",m(G),x(nt),y,Y-tt,-1.15,-.575,0),D("Descanso intermedio de rampas",F-y/2-.06,G+y/2+.06,tt-1.85,tt,-.575),D("Descanso superior de rampa",p,F+y/2+.06,Y,Y+1.85),D("Descanso inferior hacia estacionamiento",G-y/2-.08,G+y/2+.08,Y,Y+1.85,-1.15);const ot=[[S,P-L/2-.12],[P+L/2+.12,Y-.08],[Y+1.93,_]];for(const[$,ht]of ot)ht-$<.25||(o(s,.24,.62,ht-$,p-.12,.31,($+ht)/2,r.blue,!0),o(s,.28,.06,ht-$,p-.12,.65,($+ht)/2,r.white),c(s,[p-.12,.68,$],[p-.12,.68,ht]),o(s,.04,.045,ht-$,p-.12,1.18,($+ht)/2,r.steel));function _t($,ht,xt){const wt=i.frontX+.2,Ft=p-1.2*e,Tt=ht*i.leftBlockZ/9.5,zt=xt*i.leftBlockZ/9.5,Lt=.12;D($,wt+Lt,Ft-Lt,Tt+Lt,zt-Lt,.025,"grass");for(const[X,at,At,Dt]of[[wt,wt+Lt,Tt,zt],[Ft-Lt,Ft,Tt,zt],[wt+Lt,Ft-Lt,Tt,Tt+Lt],[wt+Lt,Ft-Lt,zt-Lt,zt]]){const It=o(s,at-X,.1,Dt-At,(X+at)/2,.05,(At+Dt)/2,r.white,!0);It.name="Bordillo blanco · "+$;const kt=o(s,at-X,.025,Dt-At,(X+at)/2,.0125,(At+Dt)/2,r.blue,!0);kt.name="Zócalo azul · "+$}}_t("Césped superior frente al bloque blanco",7.1,11.9),_t("Césped superior al costado del portal",-1.65,.75);for(const $ of[S+2.05,_-2.05]){const ht=p-1.25*e;f(m(ht),x($),1.45,2.4,0),$>0&&u(m(ht),x($),.02,!0,!1,3);const xt=$>0?$-3.1:$+3.1;Math.abs(xt-P)>L/2+1.8&&d(m(p-1.45),x(xt),Math.PI/2)}return{edge:p,center:P,rHigh:Y,rLow:tt,uX:F,lX:G}}const av=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Fe=(i,t=.83,e=0)=>new hn({color:i,roughness:t,metalness:e}),f_=_o.clamp;function ov(i,t){const e={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return e?Math.abs(Number(i.pos_x)-e.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2+e.frontOffset))<.03:!1}function lv(i,t){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2-1.5))<.03}function lu(i,t,e,n,s,r){const a=i/2,o=t/2,c=new Oe;c.setAttribute("position",new le([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,e,o,-a,e,o],3)),c.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=c.toNonIndexed();return l.computeVertexNormals(),l}function d_(i,{width:t=56,depth:e=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){const o=new Ie;o.name="Exterior · recorrido del video 1–7",i.add(o);const c=t/56,l=e/38,h=b=>b*c,u=b=>b*l,f=[...r],d=[],g=[],m={blue:Fe(n),white:Fe("#ecece6"),concrete:Fe("#aaa79e"),stone:Fe("#6c706e"),yellow:Fe("#d6ad59"),steel:Fe("#adb7b9",.29,.75),black:Fe("#232e34"),red:Fe("#a53b34"),green:Fe("#78a349"),grass:Fe("#648c40"),foliage:Fe("#34633d"),leaf:Fe("#487a44"),trunk:Fe("#75634d"),glass:Fe("#253d42",.26,.3),orange:Fe("#ed783a"),bag:Fe("#40ac69"),violet:Fe("#a29dc4"),lilac:Fe("#c0badb")},x=new ni(1,1,1),p=new Wo(1,1);function M(b,B,k,C,z,rt,K,Q,Et=!1){const N=new te(x,Q);if(N.scale.set(B,k,C),N.position.set(z,rt,K),N.castShadow=k>.15,N.receiveShadow=!0,b.add(N),Et){N.updateWorldMatrix(!0,!1);const Z=new qn().setFromObject(N);f.push({x0:Z.min.x,x1:Z.max.x,z0:Z.min.z,z1:Z.max.z})}return N}function S(b,B=0,k=0,C=0){const z=new Ie;return z.name=b,z.position.set(B,k,C),o.add(z),g.push(b),z}function _(b,B,k,C=.035,z=m.steel){const rt=new O(...B),K=new O(...k),Q=K.clone().sub(rt),Et=new te(new Kn(C,C,Q.length(),6),z);return Et.position.copy(rt.add(K).multiplyScalar(.5)),Et.quaternion.setFromUnitVectors(new O(0,1,0),Q.normalize()),b.add(Et),Et}function D(b){const B=document.createElement("canvas");B.width=B.height=256;const k=B.getContext("2d");k.fillStyle=b==="asphalt"?"#26292c":b==="road"?"#a8a9a6":b==="brick"?"#8d9290":b==="grass"?"#6f9245":b==="tile"?"#bcbeb9":"#b5b4ad",k.fillRect(0,0,256,256);let C=78;const z=()=>(C=C*1664525+1013904223>>>0,C/4294967296);for(let K=0;K<2400;K++){const Q=z();k.fillStyle=`rgba(${Q>.5?"255,255,230":"40,48,30"},.09)`,k.fillRect(z()*256,z()*256,1+z()*3,1+z()*3)}if(k.strokeStyle=b==="brick"?"#616a68":"#92948e",k.lineWidth=1,b==="brick")for(let K=-32;K<288;K+=32)for(let Q=-64;Q<288;Q+=64)k.strokeRect(Q+(K%64?32:0),K,64,32);else if(b==="tile")for(let K=0;K<4;K++)k.strokeRect(K*64,0,64,256);else if(b==="road"){k.strokeStyle="#7f817e",k.lineWidth=2,k.strokeRect(0,0,256,256),k.lineWidth=1,k.strokeStyle="#8d8f8b";for(let K=0;K<3;K++){k.beginPath();let Q=z()*256,Et=z()*256;k.moveTo(Q,Et);for(let N=0;N<7;N++)Q+=(z()-.5)*60,Et+=(z()-.2)*40,k.lineTo(Q,Et);k.stroke()}}else b!=="grass"&&b!=="asphalt"&&k.strokeRect(0,0,256,256);const rt=new ei(B);return rt.colorSpace=ze,rt.wrapS=rt.wrapT=Mn,b==="brick"&&(rt.center.set(.5,.5),rt.rotation=Math.PI/4),rt}const P={road:D("road"),asphalt:D("asphalt"),brick:D("brick"),concrete:D("concrete"),grass:D("grass"),tile:D("tile")},L=new Map;function I(b,B,k,C,z,rt=0,K="concrete"){B=h(B),k=u(k),C=h(C),z=u(z);const Q=`${K}:${C}:${z}`;if(!L.has(Q)){const N=P[K].clone(),Z=K==="tile"?4:K==="brick"?2:K==="road"?6:4,lt=K==="tile"?1.18:Z;N.repeat.set(C/Z,z/lt),L.set(Q,new hn({map:N,roughness:.97}))}const Et=M(o,C,.12,z,B,rt-.06+(d.length+1)*15e-5,k,L.get(Q));if(Et.name=b,rt>-1.1){const N=rt-.1,Z=M(o,C-.02,N+1.31,z-.02,B,(N-1.31)/2,k,m.concrete);Z.name="Relleno · "+b}return d.push({x0:B-C/2,x1:B+C/2,z0:k-z/2,z1:k+z/2,y:rt}),Et}function y(b,B,k,C,z,rt,K,Q="#1251cb",Et=0){const N=document.createElement("canvas");N.width=1024,N.height=512;const Z=N.getContext("2d");Z.fillStyle=Q,Z.fillRect(0,0,1024,512),Z.fillStyle="#fff",Z.textAlign="center",Z.textBaseline="middle";const lt=B.split(`
`);Z.font=`bold ${lt.length>3?49:68}px Arial`,lt.forEach((ct,Nt)=>Z.fillText(ct,512,256+(Nt-(lt.length-1)/2)*86,970));const vt=new ei(N);vt.colorSpace=ze;const pt=new te(new On(k,C),new Fn({map:vt,side:qe}));return pt.position.set(z,rt,K),pt.rotation.y=Et,b.add(pt),pt}function E(b,B,k){_(b,[B[0],B[1]+1,B[2]],[k[0],k[1]+1,k[2]]);const C=Math.ceil(Math.hypot(k[0]-B[0],k[2]-B[2])/1.8);for(let z=0;z<=C;z++){let rt=z/C;const K=B.map((Q,Et)=>Q+(k[Et]-Q)*rt);_(b,K,[K[0],K[1]+1,K[2]],.027)}}function F(b,B,k,C,z,rt,K,Q=0,Et=!1){const N=S(b,h(B),0,u(k));N.rotation.y=Q;const Z=8;for(let lt=0;lt<Z;lt++){const vt=(K-rt)*(lt+1)/Z;M(N,C,vt,z/Z,0,rt+vt/2,z/2-(lt+.5)*z/Z,Et?m.yellow:m.stone),M(N,C,.022,.055,0,rt+vt+.012,z/2-lt*z/Z-.04,m.steel)}for(const lt of[-C/2+.16,0,C/2-.16])E(N,[lt,rt,z/2],[lt,K,-z/2]);d.push({x0:h(B)-C/2,x1:h(B)+C/2,z0:u(k)-z/2,z1:u(k)+z/2,stairs:!0,x:h(B),z:u(k),rot:Q,w:C,run:z,low:rt,high:K})}function G(b,B,k,C,z,rt,K,Q=0,Et){const N=S(b,h(B),0,u(k));N.rotation.y=Q;const Z=new te(lu(C,z,rt,K,Et??rt-.13,Et??K-.13),m.concrete);Z.name="Superficie de la rampa",Z.receiveShadow=!0,N.add(Z);for(const lt of[-1,1]){const vt=lt*C/2,pt=new te(lu(.16,z,rt+.69,K+.69,rt-.05,K-.05),lt<0?m.blue:m.white);pt.position.x=vt,pt.castShadow=pt.receiveShadow=!0,N.add(pt),E(N,[vt,rt,z/2],[vt,K,-z/2]),pt.updateWorldMatrix(!0,!1);const ct=new qn().setFromObject(pt);f.push({x0:ct.min.x,x1:ct.max.x,z0:ct.min.z,z1:ct.max.z})}if(Et===void 0)for(let lt=.18;lt<z;lt+=.18){const vt=rt+(K-rt)*lt/z;M(N,C,.012,.018,0,vt+.012,z/2-lt,m.stone)}d.push({ramp:!0,x:h(B),z:u(k),rot:Q,w:C,run:z,low:rt,high:K})}function Y(b,B,k=0,C=!1,z=!1,rt=C?6.3:4.1){b=h(b),B=u(B);const K=S(C?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",b,k,B),Q=rt,Et=C?Q/6.3:1;if(_(K,[0,0,0],[.13*Et,Q,0],C?.21*Et:.15,m.trunk),_(K,[0,0,0],[.025*Et,1.1*Et,0],C?.22*Et:.16,m.white),C)for(let N=0;N<9;N++){let Z=N*Math.PI*2/9;const lt=new te(p,m.leaf);lt.scale.set(.46*Et,.18*Et,2.1*Et),lt.position.set(Math.sin(Z)*1.2*Et,Q-.25*Et,Math.cos(Z)*1.2*Et),lt.rotation.set(-.25,Z,0),K.add(lt)}else for(let N=0;N<5;N++){let Z=N*2.4;_(K,[.06,2.1,0],[Math.cos(Z),Q-.5,Math.sin(Z)],.055,m.trunk);const lt=new te(p,N%2?m.foliage:m.leaf);if(lt.scale.set(1.45,.9,1.35),lt.position.set(Math.cos(Z)*.65,Q-.2+N%2*.35,Math.sin(Z)*.65),lt.castShadow=!0,K.add(lt),z){const vt=new te(p,Fe("#bc684c"));vt.scale.set(.9,.18,.7),vt.position.copy(lt.position).add(new O(0,.8,0)),K.add(vt)}}return f.push({x0:b-.25,x1:b+.25,z0:B-.25,z1:B+.25}),K}function tt(b,B,k,C,z=0,rt=!1){const K=h(b),Q=u(B),Et=h(k),N=u(C),Z=S("Jardinera elevada · piedra y césped");if(M(Z,Et,.45,N,K,z-.22,Q,m.stone,!0),I("Césped",b,B,k-.16,C-.16,z+.02,"grass"),rt)for(let lt=0;lt<Math.ceil(k/.9);lt++){const vt=h(b-k/2+(lt+.5)*k/Math.ceil(k/.9)),pt=new te(p,m.foliage);pt.scale.set(.75,.9,.72),pt.position.set(vt,z+.8,Q),Z.add(pt);for(let ct=0;ct<3;ct++){const Nt=new te(p,ct%2?m.violet:m.lilac);Nt.scale.set(.1,.08,.1),Nt.position.set(vt+.35*Math.cos(lt+ct*2),z+1+ct*.15,Q+.6),Z.add(Nt)}}return Z}function nt(b,B,k=0){const C=S("Agave",h(b),k,u(B));for(let z=0;z<9;z++){const rt=z*2.4,K=new te(new qi(.11,.85,4),m.leaf);K.position.set(Math.cos(rt)*.22,.32,Math.sin(rt)*.22),K.rotation.set(Math.cos(rt)*.5,0,Math.sin(rt)*.5),C.add(K)}}function ot(b,B,k=0,C=0){const z=S("Banca de granito oscuro",h(b),C,u(B));z.rotation.y=k,M(z,3.3,.16,.72,0,.47,0,m.black,!0);for(const rt of[-1.2,1.2])M(z,.24,.4,.62,rt,.2,0,m.stone)}function _t(b,B,k=!1){const C=S(k?"Farola doble":"Poste rojo con luminaria",h(b),-1.15,u(B));M(C,.3,.3,.3,0,.15,0,m.red),_(C,[0,0,0],[0,6,0],.065,k?m.steel:m.red);for(const z of k?[-1,1]:[1])_(C,[0,5.5,0],[z*.95,6.2,0],.045),M(C,.43,.09,.22,z*1,6.2,0,m.white)}function $(b,B,k=-1.15){const C=S("Cono naranja",h(b),k,u(B));M(C,.45,.045,.45,0,.025,0,m.orange);const z=new te(new qi(.19,.67,10),m.orange);z.position.y=.36,C.add(z);const rt=new te(new Kn(.1,.13,.11,10),m.white);rt.position.y=.4,C.add(rt)}function ht(b,B,k,C,z=0,rt=!1){const K=S(b,h(B),0,u(k));K.rotation.y=z;for(let Q=-C/2;Q<=C/2;Q+=rt?.2:.35)M(K,.035,2.45,.035,Q,1.23,0,m.black);for(const Q of[.2,1.2,2.4])M(K,C,.055,.065,0,Q,0,m.black);for(const Q of[-C/2,C/2])M(K,.12,2.65,.12,Q,1.32,0,m.black);rt&&E(K,[-C/2,0,0],[C/2,0,0])}function xt(b,B,k="#d9dfe0",C=0,z=!1,rt=!1){const K=S(z?"Camión de prácticas":rt?"Furgón estacionado":"Auto estacionado",h(b),-1.15,u(B));K.rotation.y=C;const Q=Fe(k,.4,.25);M(K,1.85,.57,z?5.8:4.1,0,.68,0,Q,!0),M(K,1.67,rt?1.55:.82,z?1.7:rt?3.4:2.25,0,rt?1.7:1.28,z?1.85:-.1,Q),M(K,1.52,.52,.035,0,rt?1.95:1.48,z?2.72:rt?1.72:1.04,m.glass);for(const Et of[-1,1]){M(K,.03,.49,z?1.38:1.9,Et*.85,1.45,z?1.85:-.1,m.glass);for(const N of[-1.36,1.36]){const Z=new te(new Kn(.35,.35,.18,12),m.black);Z.rotation.z=Math.PI/2,Z.position.set(Et*.91,.36,N),K.add(Z)}M(K,.39,.15,.04,Et*.55,.75,z?2.93:2.07,m.white)}if(z){M(K,1.88,.16,4,0,1.02,-.9,m.stone);for(const Et of[-2.7,-.9,.8])M(K,1.85,.43,.07,0,1.3,Et,m.white)}}I("Suelo general",4,0,144,112,-1.3),I("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),I("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),I("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const wt=s?s.westX/c:-29;I("Plaza de las zonas de seguridad 3 y 4",(wt-49)/2,0,wt+49,46,0),I("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||I("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),I("Vereda junto a talleres",0,-30.1,88,2.2,-.96),I("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),I("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const Ft=-23.2,Tt=37.2,zt=32.45,Lt=1.3;I("Base del seto (junto al edificio)",(Ft+Tt)/2/c,31.3/l,(Tt-Ft)/c,2.2/l,0,"concrete"),I("Vereda adoquinada de la pista",(Ft+Tt)/2/c,35/l,(Tt-Ft)/c,2.2/l,-.96,"brick"),a||I("Terraza trasera",32.3/c,0,3.9/c,59/l,0,"concrete"),M(o,h(87),.18,.16,0,-1.08,u(31.6),m.yellow),M(o,Tt-Ft,.3,.2,(Ft+Tt)/2,-1,36.2,m.yellow);for(const b of[-28.2,-22.55])M(o,h(89),.16,.14,0,-1.08,u(b),m.yellow);const X=S("Acceso 2 · muro azul y escalinata"),at=-34.4;M(X,Tt-Ft,Lt+1.2,.3,(Ft+Tt)/2,(Lt-1.2)/2,zt,m.blue,!0),M(X,Tt-Ft,.12,.42,(Ft+Tt)/2,Lt+.06,zt,m.white);{const b=S("Seto recortado junto al muro azul"),B=Fe("#3f7d3a",.95),k=Math.round((Tt-Ft)/3);for(let C=0;C<k;C++){const z=(Tt-Ft)/k,rt=Ft+z*(C+.5);M(b,z-.12,Lt+.56,1,rt,(Lt-1.36)/2,33.2,B,!0);for(let K=0;K<5;K++){const Q=new te(p,Fe(K%2?"#4c8c45":"#386f35",.95));Q.scale.set(.42,.32,.55),Q.position.set(rt-z/2+.35+K*(z-.7)/4,Lt-.35,33.2),b.add(Q)}}for(const C of[-14,-2,10,22,33])Y(C/c,33.2/l,-.96,!1,!1,5.4);for(const C of[-8,4,16,28]){const z=S("Palma cica",C,-.96,34.4);for(let rt=0;rt<10;rt++){const K=rt*Math.PI*2/10,Q=new te(new qi(.09,1.5,4),m.leaf);Q.position.set(Math.cos(K)*.5,.8,Math.sin(K)*.5),Q.rotation.set(Math.sin(K)*1,0,-Math.cos(K)*1),z.add(Q)}M(z,.14,.8,.14,0,.4,0,m.trunk)}}F("Escalinata amarilla del inicio",at,24.8,h(5.8),u(3.6),-1.15,0,0,!0);for(let b=0;b<8;b++)M(o,h(.45),.012,u(4.8),h(at+b*.75-2.625),-1.135,u(29),m.white);for(const b of[-8,14])for(let B=0;B<9;B++)M(o,3.2,.012,.5,b,-1.135,37+B*1,m.white);const At=-29,Dt=-18.8,It=24.35;G("Rampa junto al acceso 2",(At+Dt)/2,It,u(2.2),h(Dt-At),-1.15,0,Math.PI/2,-1.27),I("Descanso inferior de la rampa frontal",Dt+.9,It,1.8,2.2,-1.15),M(X,h(2.3),1.03,u(3.25),h(At-1.15),-.635,u(23.825),m.concrete),I("Descanso superior de la rampa frontal",At-1.15,23.825,2.3,3.25,0,"brick"),M(X,h(2.3),.69,.16,h(At-1.15),.345,u(25.45),m.blue,!0);for(const b of[8,-8]){const B=S("Zona de seguridad circular",h(-39),.022,u(b)),k=new te(new Sr(4.3,64),Fe("#83b3a2"));k.rotation.x=-Math.PI/2,B.add(k);const C=new te(new Xo(4.25,4.36,64),m.yellow);C.rotation.x=-Math.PI/2,C.position.y=.005,B.add(C);const z=y(B,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");z.rotation.x=-Math.PI/2}for(const b of[12,-13]){const B=tt(-30.1,b,3.4,5.8,0);nt(-30.5,b-1),nt(-29.4,b+1),Y(-30,b,0),ot(-32.9,b,Math.PI/2),y(B,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,h(-28.25),2,u(b),"#147faa",-Math.PI/2)}if(s){const{westX:b,blueX:B,recessStart:k,recessEnd:C,blueStart:z,doorX:rt,doorZ:K,halfWidth:Q}=s,Et=h(-31.8),N=rt-Et;I("Atrio de concreto de la entrada",(Et+rt)/(2*c),(k+C)/(2*l),N/c,(C-k)/l,0,"concrete");const Z=h(3.6);I("Losetas grises bajo el pórtico",(rt-Z/2)/c,K/l,Z/c,(2*Q+.36)/l,0,"tile");const lt=S("Borde amarillo y rejilla frente al acceso");M(lt,.065,.016,u(2.55),rt-h(2.5),.016,K,m.yellow);const vt=b-h(1.6);M(lt,.58,.018,2*Q+.17,vt,.014,K,m.stone);for(let Te=0;Te<9;Te++)M(lt,.021,.008,2*Q+.11,vt-.25+Te*.062,.026,K,m.black);const pt=.18,ct=b-h(2.6),Nt=K-Q-.55,ne=z-.05,fe=(Te,dn,Rn,ii,gi)=>I(Te,(dn+Rn)/(2*c),(ii+gi)/(2*l),(Rn-dn)/c,(gi-ii)/l,pt,"concrete");fe("Vereda elevada izquierda",ct,b,-u(19),Nt),fe("Vereda elevada derecha",ct,b,ne,u(19)),fe("Vereda elevada bajo el pórtico",b,B,ne,C);for(const[Te,dn]of[[-u(19),Nt],[ne,u(19)]])M(o,.18,pt+.012,dn-Te,ct+.07,(pt+.012)/2,(Te+dn)/2,m.yellow);for(const Te of[Nt,ne])M(o,b-ct,.02,.12,(b+ct)/2,pt+.008,Te,m.yellow);const re=(B-h(.75))/c,Pe=(z+(C-z)*.57)/l;tt(re,Pe,1.1,2.3,pt),Y(re,Pe,pt,!0,!1,2.68),nt(re-.2,Pe+.72,pt);for(const Te of[.34,.82])ot((b-h(.75))/c,(z+(C-z)*Te)/l,Math.PI/2,pt)}const kt=S("Cafetería y caseta técnica",h(-52),0,u(3));M(kt,5,3.5,10,0,1.75,0,m.white,!0),M(kt,5.3,.24,10.4,0,3.6,0,m.blue),M(kt,.04,2.2,5.8,2.51,1.6,0,m.glass),y(kt,"SENATI · CAFETERÍA",7,1.05,2.55,3,0,"#174b96",Math.PI/2);const Ht=S("Caseta con puertas grises y avisos",h(-28.7),0,u(16.2));M(Ht,4.3,2.8,3.1,0,1.4,0,m.white),M(Ht,4.5,.16,3.3,0,2.9,0,m.white);for(const b of[-.8,.8])M(Ht,.04,2.25,1.3,-2.17,1.16,b,m.stone),y(Ht,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,b,"#9b7625",-Math.PI/2);const U=S("Contenedor gris de apoyo",h(-49),0,u(-15));M(U,5.5,2.8,2.7,0,1.4,0,m.stone,!0);for(let b=-2.65;b<2.7;b+=.25)M(U,.035,2.7,.04,b,1.4,1.37,m.concrete);y(o,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,h(-46),3.4,u(-18.8),"#168cbd"),F("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),ht("Reja junto a los contenedores",-47,-20.5,10),ht("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),ht("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const dt=S("Taller longitudinal de vidrio y portones azules",0,-1.15,u(-37));M(dt,h(83),.9,u(11),0,.45,0,m.white,!0),M(dt,h(83),4.9,u(10.5),0,3.35,0,m.glass),M(dt,h(85),.45,u(12),0,6,0,m.stone);for(let b=-40;b<=40;b+=4)M(dt,.1,5.2,.13,h(b),3.1,u(5.3),m.black);for(const b of[-31,-20,12,27]){M(dt,6,4.7,.14,h(b),3,u(5.35),m.blue);for(let B=.9;B<5.3;B+=.14)M(dt,5.94,.019,.04,h(b),B,u(5.44),m.black);y(dt,"TALLER",2.6,.45,h(b),5.6,u(5.45))}for(const b of[-37,-5,31])xt(b,-26.2,"#e5e7df",Math.PI/2,!0),$(b-3,-23.4),$(b+3,-23.4);ht("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const b of[-41,-40,-39,-38])$(b,-25);tt(-9,34.2,40,3.4,-1);for(const b of[-26,-19,-12,-5,2,9])Y(b,34.2,-1,b===-26||b===-12||b===2,b===-5),nt(b+3.2,34.2,-.95);const it=S("Gabinete rojo e hidrante",h(17),-1.15,u(-28.1));M(it,.7,1.45,.28,0,1,0,m.red,!0),y(it,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const b of[-.26,.26])M(it,.05,.35,.06,b,.18,0,m.red);_(o,[h(24),0,u(-18.8)],[h(24),3,u(-18.8)],.075,m.red),_(o,[h(24),.4,u(-18.8)],[h(25),.4,u(-18.8)],.075,m.red);for(const b of[-28.1]){M(o,h(82),.02,.2,0,-1.132,u(b),m.black);for(let B=-40;B<=40;B+=1)M(o,.05,.025,.23,h(B),-1.12,u(b),m.steel)}for(const b of[-25,-8,10,26,40])for(const B of[-25.3,26.4])M(o,.75,.012,.75,h(b),-1.132,u(B),m.stone);for(let b=0;b<10;b++){const B=-27+b*5.8;M(o,7,.012,.08,h(49),-1.135,u(B),m.white),xt(49,B+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][b%4],-Math.PI/2,!1,b===4)}for(let b=0;b<7;b++)M(o,5,.012,.45,h(39),-1.13,u(-17+b*.8),m.white);for(let b=0;b<12;b++){const B=M(o,4,.012,.08,h(38),-1.13,u(3+b*1.2),m.yellow);B.rotation.y=-.6}for(const b of[-8,10]){const B=S("Zona de seguridad del estacionamiento",h(42),-1.13,u(b)),k=new te(new Sr(3.3,48),Fe("#83b3a2"));k.rotation.x=-Math.PI/2,B.add(k);const C=y(B,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");C.rotation.x=-Math.PI/2}const mt=a?u_(a,{sx:c,sz:l,root:o,M:m,surface:I,box:M,rail:E,stairs:F,ramp:G,tree:Y,planter:tt,bench:ot,collisions:f}):null;if(!a){F("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),F("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),G("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),G("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),I("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),I("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),I("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),tt(36,-15.5,4,6,0),Y(36,-17,0,!0),Y(36,-14,0,!1,!0);for(const B of[-8,-3])ot(35.4,B,Math.PI/2);const b=S("Monolito rojizo con pedestal azul",h(36),0,u(-1));M(b,.9,.45,.9,0,.22,0,m.blue,!0),M(b,.65,2.05,.65,0,1.47,0,Fe("#bc7259"));for(let B=0;B<4;B++){const k=new te(new qo(.17,.025,5,12),m.trunk);k.position.set(0,.82+B*.43,.333),b.add(k)}}const ut=S("Toldo azul del jardín exterior",h(37),-1.15,u(39));M(ut,15,.12,6,0,3,0,Fe("#478e9f"));for(const b of[-7,0,7])for(const B of[-2.8,2.8])_(ut,[b,0,B],[b,3,B],.055,m.black),M(ut,.4,.25,.4,b,.12,B,m.yellow);for(const b of[16,24,33])Y(b,34,-1,!1);for(const b of[17,23,30])nt(b,34,-.95);const Rt=S("Mantenimiento de jardines · bolsas y carretilla");for(let b=0;b<13;b++){const B=new te(p,m.bag);B.scale.set(.35+b%3*.05,.32,.3),B.position.set(h(15+b*1.38),-.65,u(32.4+b%2*2.7)),Rt.add(B);const k=new te(new qi(.1,.15,5),m.bag);k.position.copy(B.position).add(new O(0,.35,0)),Rt.add(k)}const yt=S("Carretilla de jardinería",h(17),-1.05,u(29));M(yt,1.3,.15,.85,0,.35,0,m.trunk);for(const b of[-.5,.5]){_(yt,[b,.1,0],[b,1,-.7],.028,m.black);const B=new te(new Kn(.16,.16,.08,10),m.black);B.rotation.z=Math.PI/2,B.position.set(b,.16,.3),yt.add(B)}for(let b=0;b<3;b++)M(yt,.25,.4,.25,-.4+b*.38,.64,0,[m.red,m.yellow,m.green][b]);for(const b of[-15,-3,9,21,31])_t(b/c,36/l);for(const b of[-25,-7,15,31])_t(b,-28);_t(42,-20,!0),_t(-44,22,!0);for(const b of[-14,12]){const B=S("Papelera exterior",h(-32),0,u(b));M(B,.48,.82,.48,0,.41,0,m.black)}const w=S("Señal de salida y punto de reunión",h(37),-1.15,u(-25));_(w,[0,0,0],[0,3,0],.045),y(w,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const et=S("Pabellón colindante blanco y rojo",0,-1.15,u(-53));M(et,h(100),7,5,0,3.5,0,m.white);for(let b=0;b<24;b++)M(et,3,1.1,.04,h(-46+b*4),2+b%3*1.6,2.53,b%3===0?m.red:m.stone);const St=S("Pabellón colindante del inicio",0,-1.15,u(46));M(St,48,6,8,-6,3,0,m.white);for(let b=0;b<11;b++)M(St,2.8,1.4,.06,-27+b*4,4.2,-4.04,m.glass);const A={left:h(-56),right:h(65),back:u(-44),front:u(43)},v=[{n:1,x:h(at),z:u(29),time:"00:00"},{n:2,x:h(at),z:u(21),time:"00:24"},{n:3,x:h(-39),z:u(8),time:"00:51"},{n:4,x:h(-39),z:u(-8),time:"01:12"},{n:5,x:h(0),z:u(-25),time:"02:03"},{n:6,x:h(42),z:u(-21),time:"03:18"},{n:7,x:h(33),z:u(29),time:"04:54"}];function V(b,B,k){const C=B-b.x,z=k-b.z;return{x:Math.cos(b.rot)*C-Math.sin(b.rot)*z,z:Math.sin(b.rot)*C+Math.cos(b.rot)*z}}function R(b,B){for(const C of d.filter(z=>z.ramp||z.stairs)){const z=V(C,b,B);if(Math.abs(z.x)<=C.w/2+.025&&Math.abs(z.z)<=C.run/2+.025)return C.low+(C.high-C.low)*f_((C.run/2-z.z)/C.run,0,1)}let k=-1.15;for(const C of d)C.ramp||C.stairs||b>=C.x0&&b<=C.x1&&B>=C.z0&&B<=C.z1&&(k=Math.max(k,C.y));return k}function q(b,B,k=.18){const{x:C,z}=B;return C<A.left+k||C>A.right-k||z<A.back+k||z>A.front-k||f.some(rt=>C>rt.x0-k&&C<rt.x1+k&&z>rt.z0-k&&z<rt.z1+k)?!1:Math.abs(R(C,z)-R(b.x,b.z))<=.3}const H=new Map;o.updateWorldMatrix(!0,!0);const ft=o.matrixWorld.clone().invert();o.traverse(b=>{if(!b.isMesh||!b.geometry.parameters||b.material.map||Array.isArray(b.material))return;const B=JSON.stringify(b.geometry.parameters)+"/"+b.geometry.type+"/"+b.material.uuid;H.has(B)||H.set(B,[]),H.get(B).push(b)});for(const b of H.values()){if(b.length<3)continue;const B=b[0],k=new Rc(B.geometry,B.material,b.length);k.name="Mobiliario exterior repetido",k.castShadow=b.some(C=>C.castShadow),k.receiveShadow=!0,b.forEach((C,z)=>{k.setMatrixAt(z,ft.clone().multiply(C.matrixWorld)),C.removeFromParent()}),k.instanceMatrix.needsUpdate=!0,o.add(k)}return{root:o,bounds:A,route:v,collisions:f,heightAt:R,canWalk:q,inventory:g,rearAtrium:mt}}class Jo extends te{constructor(){const t=Jo.SkyShader,e=new Ve({name:t.name,uniforms:In.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:en,depthWrite:!1});super(new ni(1,1,1),e),this.isSky=!0}}Jo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},up:{value:new O(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class p_ extends $u{constructor(){super();const t=new ni;t.deleteAttribute("uv");const e=new hn({side:en}),n=new hn,s=new vf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new te(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Rc(t,n,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new te(t,ws(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new te(t,ws(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new te(t,ws(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new te(t,ws(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new te(t,ws(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new te(t,ws(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ws(i){return new mf({color:0,emissive:16777215,emissiveIntensity:i})}const pr=new O(-Math.cos(50*Math.PI/180)*Math.sin(35*Math.PI/180),Math.sin(50*Math.PI/180),Math.cos(50*Math.PI/180)*Math.cos(35*Math.PI/180)).normalize();let hi=null;function m_(){if(hi)return hi;const i=512,t=256,e=new Float32Array(i*t*4);for(let n=0;n<t;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/t,o=Math.PI*a,c=(r-.5)*2*Math.PI,l=Math.cos(o),h=Math.sin(o)*Math.cos(c),u=Math.sin(o)*Math.sin(c),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,h*pr.x+l*pr.y+u*pr.z),g=24*Math.pow(d,1800)+1.7*Math.pow(d,48),m=(n*i+s)*4,x=l>0;e.set([(x?.32+.42*f:.19)+g,(x?.57+.26*f:.17)+g*.89,(x?.98+.04*f:.14)+g*.73,1],m)}return hi=new Bs(e,i,t,vn,Ln),hi.mapping=mr,hi.colorSpace=Ci,hi.minFilter=hi.magFilter=wn,hi.needsUpdate=!0,hi}function g_(i,t=!1){const e=new To(i);let n;try{return t?(n=new p_,e.fromScene(n,.05)):e.fromEquirectangular(m_())}finally{n==null||n.dispose(),e.dispose()}}function Df(i,t,e,n=!1){var s;if(!t.sky){const r=new Jo;r.name="Cielo atmosférico · solo visual",r.scale.setScalar(450),r.material.depthWrite=!1,r.material.fog=!1,r.frustumCulled=!1,r.renderOrder=-1e3;const a=r.material.uniforms;a.turbidity.value=2.2,a.rayleigh.value=1.1,a.mieCoefficient.value=.005,a.mieDirectionalG.value=.8,a.sunPosition.value.copy(pr),i.add(r),t.sky=r}t.sky.visible=e==="day"&&!n,n||((s=i.fog)!=null&&s.isFogExp2||(i.fog=new zo(13623541,.0028)),i.fog.density=e==="rain"?.008:e==="night"?.0035:.0028,i.fog.color.set(e==="day"?13623541:i.background))}function x_(i,t,e){if(!i)return;t?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(pr).multiplyScalar(65),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,t?{left:-e,right:e,top:e,bottom:-e,near:.2,far:35}:{left:-34,right:34,top:28,bottom:-28,near:1,far:110}),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.025,i.shadow.radius=2,i.shadow.needsUpdate=!0}const Zi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const __=new jo(-1,1,1,-1,0,1);class v_ extends Oe{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const M_=new v_;class $o{constructor(t){this._mesh=new te(M_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,__)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class S_ extends ss{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=In.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $o(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cu extends ss{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class y_ extends ss{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class E_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new S_(Zi),this.copyPass.material.blending=Qe,this.clock=new Sf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}cu!==void 0&&(a instanceof cu?n=!0:a instanceof y_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class T_ extends ss{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Jt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const _a={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new bt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ge},cameraProjectionMatrixInverse:{value:new ge},cameraWorldMatrix:{value:new ge},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},va={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ol={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function b_(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=w_(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=e[a],c=2*Math.PI*o/n,l=new O(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Bs(s,t,t);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}function w_(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}const Ma={defines:{SAMPLES:16,SAMPLE_VECTORS:If(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new bt},cameraProjectionMatrixInverse:{value:new ge},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function If(i,t,e){const n=A_(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function A_(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new O(Math.cos(r),Math.sin(r),a))}return n}class R_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,c=Math.floor(t+o),l=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,g=t-f,m=e-d;let x,p;g>m?(x=1,p=0):(x=0,p=1);const M=g-x+h,S=m-p+h,_=g-1+2*h,D=m-1+2*h,P=c&255,L=l&255,I=this.perm[P+this.perm[L]]%12,y=this.perm[P+x+this.perm[L+p]]%12,E=this.perm[P+1+this.perm[L+1]]%12;let F=.5-g*g-m*m;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[I],g,m));let G=.5-M*M-S*S;G<0?s=0:(G*=G,s=G*G*this._dot(this.grad3[y],M,S));let Y=.5-_*_-D*D;return Y<0?r=0:(Y*=Y,r=Y*Y*this._dot(this.grad3[E],_,D)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o;const l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),f=Math.floor(n+l),d=1/6,g=(h+u+f)*d,m=h-g,x=u-g,p=f-g,M=t-m,S=e-x,_=n-p;let D,P,L,I,y,E;M>=S?S>=_?(D=1,P=0,L=0,I=1,y=1,E=0):M>=_?(D=1,P=0,L=0,I=1,y=0,E=1):(D=0,P=0,L=1,I=1,y=0,E=1):S<_?(D=0,P=0,L=1,I=0,y=1,E=1):M<_?(D=0,P=1,L=0,I=0,y=1,E=1):(D=0,P=1,L=0,I=1,y=1,E=0);const F=M-D+d,G=S-P+d,Y=_-L+d,tt=M-I+2*d,nt=S-y+2*d,ot=_-E+2*d,_t=M-1+3*d,$=S-1+3*d,ht=_-1+3*d,xt=h&255,wt=u&255,Ft=f&255,Tt=this.perm[xt+this.perm[wt+this.perm[Ft]]]%12,zt=this.perm[xt+D+this.perm[wt+P+this.perm[Ft+L]]]%12,Lt=this.perm[xt+I+this.perm[wt+y+this.perm[Ft+E]]]%12,X=this.perm[xt+1+this.perm[wt+1+this.perm[Ft+1]]]%12;let at=.6-M*M-S*S-_*_;at<0?s=0:(at*=at,s=at*at*this._dot3(this.grad3[Tt],M,S,_));let At=.6-F*F-G*G-Y*Y;At<0?r=0:(At*=At,r=At*At*this._dot3(this.grad3[zt],F,G,Y));let Dt=.6-tt*tt-nt*nt-ot*ot;Dt<0?a=0:(Dt*=Dt,a=Dt*Dt*this._dot3(this.grad3[Lt],tt,nt,ot));let It=.6-_t*_t-$*$-ht*ht;return It<0?o=0:(It*=It,o=It*It*this._dot3(this.grad3[X],_t,$,ht)),32*(s+r+a+o)}noise4d(t,e,n,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,u,f,d,g;const m=(t+e+n+s)*c,x=Math.floor(t+m),p=Math.floor(e+m),M=Math.floor(n+m),S=Math.floor(s+m),_=(x+p+M+S)*l,D=x-_,P=p-_,L=M-_,I=S-_,y=t-D,E=e-P,F=n-L,G=s-I,Y=y>E?32:0,tt=y>F?16:0,nt=E>F?8:0,ot=y>G?4:0,_t=E>G?2:0,$=F>G?1:0,ht=Y+tt+nt+ot+_t+$,xt=a[ht][0]>=3?1:0,wt=a[ht][1]>=3?1:0,Ft=a[ht][2]>=3?1:0,Tt=a[ht][3]>=3?1:0,zt=a[ht][0]>=2?1:0,Lt=a[ht][1]>=2?1:0,X=a[ht][2]>=2?1:0,at=a[ht][3]>=2?1:0,At=a[ht][0]>=1?1:0,Dt=a[ht][1]>=1?1:0,It=a[ht][2]>=1?1:0,kt=a[ht][3]>=1?1:0,Ht=y-xt+l,U=E-wt+l,dt=F-Ft+l,it=G-Tt+l,mt=y-zt+2*l,ut=E-Lt+2*l,Rt=F-X+2*l,yt=G-at+2*l,w=y-At+3*l,et=E-Dt+3*l,St=F-It+3*l,A=G-kt+3*l,v=y-1+4*l,V=E-1+4*l,R=F-1+4*l,q=G-1+4*l,H=x&255,ft=p&255,b=M&255,B=S&255,k=o[H+o[ft+o[b+o[B]]]]%32,C=o[H+xt+o[ft+wt+o[b+Ft+o[B+Tt]]]]%32,z=o[H+zt+o[ft+Lt+o[b+X+o[B+at]]]]%32,rt=o[H+At+o[ft+Dt+o[b+It+o[B+kt]]]]%32,K=o[H+1+o[ft+1+o[b+1+o[B+1]]]]%32;let Q=.6-y*y-E*E-F*F-G*G;Q<0?h=0:(Q*=Q,h=Q*Q*this._dot4(r[k],y,E,F,G));let Et=.6-Ht*Ht-U*U-dt*dt-it*it;Et<0?u=0:(Et*=Et,u=Et*Et*this._dot4(r[C],Ht,U,dt,it));let N=.6-mt*mt-ut*ut-Rt*Rt-yt*yt;N<0?f=0:(N*=N,f=N*N*this._dot4(r[z],mt,ut,Rt,yt));let Z=.6-w*w-et*et-St*St-A*A;Z<0?d=0:(Z*=Z,d=Z*Z*this._dot4(r[rt],w,et,St,A));let lt=.6-v*v-V*V-R*R-q*q;return lt<0?g=0:(lt*=lt,g=lt*lt*this._dot4(r[K],v,V,R,q)),27*(h+u+f+d+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class Hn extends ss{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=b_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new un(this.width,this.height,{type:An}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ve({defines:Object.assign({},_a.defines),uniforms:In.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,blending:Qe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new pf,this.normalMaterial.blending=Qe,this.pdMaterial=new Ve({defines:Object.assign({},Ma.defines),uniforms:In.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ve({defines:Object.assign({},va.defines),uniforms:In.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:Qe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ve({uniforms:In.clone(Zi.uniforms),vertexShader:Zi.vertexShader,fragmentShader:Zi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ia,blendDst:As,blendEquation:Dn,blendSrcAlpha:Da,blendDstAlpha:As,blendEquationAlpha:Dn}),this.blendMaterial=new Ve({uniforms:In.clone(Ol.uniforms),vertexShader:Ol.vertexShader,fragmentShader:Ol.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:rc,blendSrc:Ia,blendDst:As,blendEquation:Dn,blendSrcAlpha:Da,blendDstAlpha:As,blendEquationAlpha:Dn}),this._fsQuad=new $o(null),this._originalClearColor=new Jt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ko,this.depthTexture.format=ts,this.depthTexture.type=Qi,this.normalRenderTarget=new un(this.width,this.height,{minFilter:on,magFilter:on,type:An,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=If(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Hn.OUTPUT.Off:break;case Hn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Qe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Qe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Qe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Qe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Qe,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new R_,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const c=a,l=o;s[(a*t+o)*4]=(e.noise(c,l)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new Bs(s,t,t,vn,Un);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}}Hn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const C_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Jt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Os extends ss{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new Jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new un(r,a,{type:An});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new un(r,a,{type:An});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=C_;this.highPassUniforms=In.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=In.clone(Zi.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:Zi.vertexShader,fragmentShader:Zi.fragmentShader,blending:Ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Jt,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new $o(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Os.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Os.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Os.BlurDirectionX=new bt(1,0);Os.BlurDirectionY=new bt(0,1);const Sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class P_ extends ss{constructor(){super(),this.uniforms=In.clone(Sa.uniforms),this.material=new df({name:Sa.name,uniforms:this.uniforms,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader}),this._fsQuad=new $o(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ac?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class D_{constructor(t,e,n){const s=t.getSize(new bt),r=new un(Math.max(1,s.x),Math.max(1,s.y),{type:An,depthBuffer:!0,samples:Math.min(4,t.capabilities.maxSamples||0)});this.composer=new E_(t,r),this.renderPass=new T_(e,n),this.ao=new Hn(e,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Hn.OUTPUT.Default,this.ao.blendIntensity=.55,this.ao.updateGtaoMaterial({radius:.38,distanceExponent:1.5,thickness:.35,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Os(s,.15,.22,.92),this.output=new P_;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new bt,this.ratio=0}render(t,e,n,{ao:s=!0,bloom:r=!0}={}){const a=t.getSize(new bt),o=t.getPixelRatio();(!a.equals(this.size)||this.ratio!==o)&&(this.size.copy(a),this.ratio=o,this.composer.setPixelRatio(o),this.composer.setSize(a.x,a.y),this.ao.setSize(Math.max(1,Math.floor(a.x*o*.5)),Math.max(1,Math.floor(a.y*o*.5)))),this.renderPass.scene=e,this.renderPass.camera=n,this.ao.scene=e,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],l=this.ao.render;this.ao.render=function(...h){e.traverseVisible(u=>{var f,d;u.isMesh&&(u.name==="Cielo atmosférico · solo visual"||(f=u.material)!=null&&f.transparent||((d=u.material)==null?void 0:d.alphaTest)>0)&&(c.push(u),u.visible=!1)});try{return l.apply(this,h)}finally{for(const u of c)u.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=l}}dispose(){var t;for(const e of[this.renderPass,this.ao,this.bloom,this.output])(t=e.dispose)==null||t.call(e);this.composer.dispose()}}const zl=new Map;function ya(i,t){let e=Math.imul(i+61,374761393)+Math.imul(t+97,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function ui(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%e+e)%e,c=ya(o(n),o(s)),l=ya(o(n+1),o(s)),h=ya(o(n),o(s+1)),u=ya(o(n+1),o(s+1));return(c+(l-c)*r)*(1-a)+(h+(u-h)*r)*a}function I_(i,t,e){if(i==="tile"){const n=Math.min(t%.25,.25-t%.25,e%.25,.25-e%.25);return Math.min(1,n/.009)*.8+ui(t*16,e*16,16)*.025}return i==="asphalt"?.5+.16*(ui(t*128,e*128,128)-.5)+.12*(ui(t*64,e*64,64)-.5):i==="bark"?.5+.15*Math.sin(t*2*Math.PI*18+ui(t*8,e*8,8)*2)+.12*ui(t*64,e*8,8):i==="fabric"?.5+.08*Math.sin(t*2*Math.PI*48)*Math.sin(e*2*Math.PI*48)+.05*ui(t*16,e*16,16):.5+.2*(ui(t*8,e*8,8)-.5)+.13*(ui(t*32,e*32,32)-.5)+.06*(ui(t*128,e*128,128)-.5)}function Bl(i,t,e){const n=new Bs(i,t,t);return n.wrapS=n.wrapT=Mn,n.repeat.set(e,e),n.magFilter=wn,n.minFilter=di,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Lf(i){if(zl.has(i))return zl.get(i);const t=256,e=new Float32Array(t*t),n=new Uint8Array(t*t*4),s=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let h=0;h<t;h++)e[l*t+h]=I_(i,h/t,l/t);const a=(l,h)=>e[(h+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let h=0;h<t;h++){const u=(l*t+h)*4,f=(a(h+1,l)-a(h-1,l))*2,d=(a(h,l+1)-a(h,l-1))*2,g=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/g)),Math.round(127.5*(1-d/g)),Math.round(127.5*(1+1/g)),255],u);const m=Math.round(_o.clamp((i==="tile"?.85:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(h,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([m,m,m,255],u);const x=Math.round(255*(.76+.24*_o.clamp(a(h,l),0,1)));r.set([x,x,x,255],u)}const o=i==="tile"?5:i==="fabric"?1:3,c={normal:Bl(n,t,o),rough:Bl(s,t,o),ao:Bl(r,t,o)};return zl.set(i,c),c}function L_(i){var e,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(e=i.userData)!=null&&e.senatiAuthored)return null;if(((n=i.userData)==null?void 0:n.senatiSurface)==="fabric")return"fabric";const t=i.map;return t?((s=t.image)==null?void 0:s.width)===128&&t.image.height===128&&t.repeat.x===3&&t.repeat.y===3&&i.roughness>=.85?"concrete":((r=t.image)==null?void 0:r.width)===256&&t.image.height===256&&t.repeat.x===5&&t.repeat.y===5?"tile":null:null}function U_(i,t,e,n){const s=e?Lf(t):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(t==="concrete"?.4:t==="tile"?.23:.22),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Is=new Map,Vl=new Map;function N_(i,t=3,e=3){const n=i+":"+t+":"+e;if(Vl.has(n))return Vl.get(n);const s=Lf(i),r=o=>{const c=o.clone();return c.repeat.set(t,e),c.needsUpdate=!0,c},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return Vl.set(n,a),a}function F_(i,t,e=3,n=3){const s=N_(t,e,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(t==="asphalt"?.45:t==="concrete"?.3:t==="bark"?.42:.23),i.roughness=1,i.metalness=0,i.userData.senatiSurface=t,i.userData.senatiAuthored=!0,i}function O_(i="#0047BA"){return new ns({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function z_(){if(Is.has("office"))return Is.get("office");const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#111820",t.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)t.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",t.fillRect(s*32+4,n*42+4,24,13),t.fillStyle="#202831",t.fillRect(s*32+6,n*42+21,20,17);const e=new ei(i);return e.colorSpace=ze,e.wrapS=e.wrapT=Mn,Is.set("office",e),e}function B_({color:i="#1e2d38",opacity:t=1,office:e=!0}={}){return new ns({color:i,roughness:.08,metalness:.1,ior:1.52,reflectivity:.9,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5,transparent:t<1,opacity:t,depthWrite:t===1,side:t<1?qe:ti,emissive:e?13030627:0,emissiveMap:e?z_():null,emissiveIntensity:e?.12:0})}function V_(i){const t="paint:"+i;return Is.has(t)||Is.set(t,new ns({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Is.get(t)}const hu=new WeakMap,kl=new WeakMap;function k_(i){var n;if(kl.has(i))return kl.get(i);let t=i,e=!1;for(;t;){if((n=t.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){e=!0;break}t=t.parent}return kl.set(i,e),e}function H_(i,t){var l,h,u,f,d;if(!(t!=null&&t.isMeshStandardMaterial)&&!(t!=null&&t.isMeshBasicMaterial)||(l=t.userData)!=null&&l.senatiV20RenderMaterial||(h=t.userData)!=null&&h.senatiAuthored||t.transparent&&t.opacity<=.21)return null;const e=i.name||"",n=(u=t.color)==null?void 0:u.getHexString(),s=t.map;let r=i,a=!1,o=!1,c=!1;for(;r;){const g=r.name||"";a||(a=g.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(g)),c||(c=/^(Árbol de tronco|Palmera de tronco)/.test(g)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(e)?"letters":/^Luz de vestíbulo$/.test(e)?"lamp":/^Texto posterior completo$/.test(e)?"sign":/Mampara posterior| · ventana \d+$/.test(e)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||t.isMeshPhysicalMaterial&&t.transparent&&t.opacity>.21&&!s?"glass":t.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&t.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(e)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(e)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(e)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&t.roughness>=.8?"tile":c&&n==="75634d"?"bark":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(e)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&t.metalness===.25&&t.roughness===.4?"paint":null}function G_(i,t){var s;let e=hu.get(i);if(e||(e=new Map,hu.set(i,e)),e.has(t))return e.get(t);let n;if(["concrete","tile","asphalt","bark"].includes(t)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(F_(n,t,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else t==="glass"?(n=B_({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity):t==="panel"?n=O_(i.color.clone()):t==="paint"?n=V_(i.color.getHexString().replace(/^/,"#")).clone():t==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(t==="letters"||t==="lamp"||t==="sign")&&(n=new hn({color:i.color.clone(),map:i.map||null,roughness:t==="letters"?.25:.55,metalness:0,emissive:t==="lamp"?16768936:14412542,emissiveIntensity:t==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},e.set(t,n),n):i}function W_(i){if(!i.isMesh||Array.isArray(i.material)||!k_(i))return;const t=i.material,e=H_(i,t);e&&(i.material=G_(t,e))}const Pi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0})});function Uf(i,t="alto"){return Object.hasOwn(Pi,i)?i:Object.hasOwn(Pi,t)?t:"alto"}function X_(i,t,e,n,s=1){return Math.max(.55,Math.min(t,i.dpr,Math.sqrt(i.pixels/Math.max(1,e*n)))*Math.max(.65,Math.min(1,s)))}function q_(i,t){return t<48?Math.max(.65,i-.1):t<54?Math.max(.65,i-.05):t>=59?Math.min(1,i+.025):i}const nc=Object.freeze({day:{sky:13623541,ground:9273457,hemi:.75,sun:3,fill:.15,sunColor:16774368,environment:1},sunset:{sky:15841680,ground:9269353,hemi:1.05,sun:1.85,fill:.32,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.58,sun:.3,fill:.32,sunColor:10863862,environment:.32}}),Nf="senati3d.calidad-grafica",Ff="senati3d.resolucion-adaptativa",Of="senati3d.contacto-visual",Hl=new WeakMap;function Y_({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Hc(i,t){try{return localStorage.getItem(i)??t}catch{return t}}function Gc(i,t){try{localStorage.setItem(i,t)}catch{}}function j_(){var i;return Uf(Hc(Nf,Y_({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function zf(){return Hc(Ff,"true")==="true"}function Bf(){return Hc(Of,"false")==="true"}function Z_(i,t){const e=Hs(i);e.contact=!!t,e.postFailed=!1,!e.contact&&e.post&&(e.post.dispose(),e.post=null),Gc(Of,String(e.contact))}function Hs(i){return Hl.has(i)||Hl.set(i,{key:"alto",adaptive:1,auto:zf(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,contact:Bf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Hl.get(i)}function bo(i,t){const e=i.getSize(new bt),n=X_(Pi[t.key],window.devicePixelRatio||1,e.x,e.y,t.auto?t.adaptive:1);Math.abs(n-i.getPixelRatio())>.015&&i.setPixelRatio(n),t.lastDpr=n}function J_(i,t,e){const n=t.preview?"preview":"campus";if(t.environments??(t.environments={}),!t.environments[n])try{t.environments[n]=g_(i,t.preview)}catch(s){console.warn("IBL no disponible",s)}t.environment=t.environments[n]??null}function $_(i,t,e){const n=Pi[t.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;e.traverseVisible(o=>{var c;if(!(!o.isMesh||!o.material)){W_(o);for(const l of Array.isArray(o.material)?o.material:[o.material]){if(!l||r.has(l))continue;r.add(l);const h=L_(l);let u=t.materialState.get(l);if((c=l.userData)!=null&&c.senatiAuthored){u||(u={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},t.materialState.set(l,u));const f=n.bump?u.normalMap:null,d=n.bump?u.roughnessMap:null,g=n.bump?u.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==g)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=g,l.roughness=n.bump?u.roughness:.85,l.needsUpdate=!0)}h&&!u&&(u={kind:h,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},t.materialState.set(l,u)),u&&!u.authored&&U_(l,u.kind,n.bump,u);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const g=Math.min(s,n.anisotropy);d.anisotropy!==g&&(d.anisotropy=g,d.needsUpdate=!0)}}}})}function cv({renderer:i,scene:t,hemi:e,sun:n,fill:s},r="day"){var l;const a=Hs(i),o=Object.hasOwn(nc,r)?r:"day",c=nc[o];a.climate=o,(l=t.background)!=null&&l.isColor?t.background.setHex(c.sky):t.background=new Jt(c.sky),t.fog&&t.fog.color.copy(t.background),Df(t,a,o,a.preview),e&&(e.color.setHex(o==="night"?11192056:11917055),e.groundColor.setHex(c.ground),e.intensity=a.preview?Math.max(1.35,c.hemi):c.hemi),n&&(n.color.setHex(c.sunColor),n.intensity=c.sun),s&&(s.intensity=c.fill),t.environmentIntensity=Pi[a.key].environment*c.environment,i.shadowMap.needsUpdate=!0}function K_(i,t,{persist:e=!0}={}){var h,u;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Uf(t),c=Pi[o],l=Hs(n);if(l.context=i,l.key=o,l.adaptive=1,l.lastScan=-1/0,l.preview=a<10,n.outputColorSpace=ze,n.toneMapping=Ro,n.toneMappingExposure=1.05,n.shadowMap.enabled=c.enabled,n.shadowMap.type=sc,n.shadowMap.autoUpdate=!1,s){s.castShadow=c.enabled;const f=n.capabilities.maxTextureSize||4096,d=Math.max(512,Math.min(c.shadow,f));(s.shadow.mapSize.x!==d||s.shadow.mapSize.y!==d)&&((h=s.shadow.map)==null||h.dispose(),s.shadow.map=null,s.shadow.mapSize.set(d,d)),x_(s,l.preview,a),s.shadow.needsUpdate=!0}return o!=="rendimiento"&&J_(n,l),r.environment=o==="rendimiento"?null:((u=l.environment)==null?void 0:u.texture)??null,Df(r,l,l.climate,l.preview),r.environmentIntensity=c.environment*nc[l.climate].environment,bo(n,l),n.shadowMap.needsUpdate=!0,e&&Gc(Nf,o),o}function Q_(i,t){const e=Hs(i);e.auto=!!t,e.adaptive=1,Gc(Ff,String(e.auto)),bo(i,e)}function hv(i,t,e){var c;const n=Hs(i),s=performance.now(),r=Pi[n.key];if(n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=q_(n.adaptive,n.fps),bo(i,n)),n.stats)){const l=i.getDrawingBufferSize(new bt);n.stats.textContent=n.fps+" FPS · "+l.x+" × "+l.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&($_(i,n,t),bo(i,n),n.lastScan=s);const a=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%a===0&&(i.shadowMap.needsUpdate=!0);const o=n.contact&&!n.postFailed&&n.key!=="rendimiento"&&n.adaptive>=.79&&e.isPerspectiveCamera;if(o)try{n.post||(n.post=new D_(i,t,e)),n.post.render(i,t,e,{ao:!0,bloom:n.key==="alto"||n.key==="ultra"})}catch(l){n.postFailed=!0,(c=n.post)==null||c.dispose(),n.post=null,console.warn("Oclusión desactivada:",l),i.setRenderTarget(null),i.render(t,e)}else i.render(t,e);return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:o&&!n.postFailed}}function uv({container:i,renderer:t,sun:e,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:t,sun:e,scene:n,shadowRadius:s};let o=j_();const c=document.createElement("label");c.className="graphics-quality-control",c.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · Campus PBR";const h=document.createElement("select");h.id="senati-graphics-quality",h.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[M,S]of Object.entries(Pi)){const _=document.createElement("option");_.value=M,_.textContent=S.label,h.append(_)}const u=document.createElement("small");u.className="graphics-quality-caption",u.textContent="Cielo HDR procedural, PBR y sombras. Modo cinematográfico opcional.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=zf(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const g=document.createElement("label");g.style.cssText=f.style.cssText;const m=document.createElement("input");m.type="checkbox",m.checked=Bf(),m.id="senati-contact-visual",g.append(m,document.createTextNode("Modo cinematográfico · GTAO + bloom"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Hs(t).stats=x,c.append(l,h,u,x),i&&i.append(c,f,g),m.addEventListener("change",()=>Z_(t,m.checked));const p=M=>(o=K_(a,M),h.value=o,r&&r(o),o);return h.addEventListener("change",()=>p(h.value)),d.addEventListener("change",()=>Q_(t,d.checked)),p(o),{select:h,apply:p,get value(){return o}}}let Ea=null;function tv(){if(typeof document>"u")return null;if(Ea)return Ea;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");if(!t)return null;t.fillStyle="#e8edf3",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)t.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",t.fillRect(s+2,n+2,60,60),t.fillStyle="rgba(255,255,255,0.17)",t.fillRect(s+3,n+3,58,2);t.strokeStyle="rgba(74,97,123,.19)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();const e=new ei(i);return e.colorSpace=ze,e.wrapS=e.wrapT=Mn,e.repeat.set(5,5),e.anisotropy=8,Ea=e,Ea}const pe=(i,t=.77,e=0)=>new hn({color:i,roughness:t,metalness:e});function Vt(i,t,e,n,s,r,a,o,c=!0){const l=new te(new ni(Math.max(.005,t),Math.max(.005,e),Math.max(.005,n)),o);return l.position.set(s,r,a),l.castShadow=c,l.receiveShadow=!0,i.add(l),l}function $n(i,t,e,n,s){const r=new O(...t),a=new O(...e),o=a.clone().sub(r),c=new te(new Kn(n*.87,n,o.length(),10),s);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new O(0,1,0),o.normalize()),c.castShadow=!0,i.add(c),c}function ki(i,t,e,n,s,r){const a=new Go;s.forEach(([l,h],u)=>u?a.lineTo(-l,h):a.moveTo(-l,h)),a.closePath();const o=new Pr(a,{depth:n-e,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(e,0,0);const c=new te(o,r);return c.name=t,c.castShadow=c.receiveShadow=!0,i.add(c),c}function wo(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function uu(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#f0efec",t.fillRect(0,0,128,128);let e=812;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);for(let r=0;r<2100;r++)t.fillStyle=r%3===0?"#ffffff60":"#60564c23",t.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new ei(i);return s.colorSpace=ze,s.wrapS=s.wrapT=Mn,s.repeat.set(3,3),s}function Ta(i,{width:t,height:e,x:n,y:s,z:r,rotation:a=0,color:o,lines:c=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*e/t)));const h=l.getContext("2d"),u=l.width,f=l.height;if(o&&(h.fillStyle=o,h.fillRect(0,0,u,f)),h.textBaseline="middle",c.length){const x=f*.135;wo(h,u*.14,f*.16,x),h.fillStyle="white",h.font=`800 ${x}px Arial`,h.textAlign="left",h.fillText("SENATI",u*.23,f*.16,u*.68),h.font=`600 ${f*.087}px Arial`,c.forEach((p,M)=>h.fillText(p,u*.095,f*(.35+.109*M),u*.83))}else wo(h,u*.25,f*.5,f*.7),h.fillStyle="white",h.font=`900 ${f*.92}px Arial`,h.textAlign="center",h.fillText("SENATI",u*.56,f*.51,u*.61);const d=new ei(l);d.colorSpace=ze;const g=new Fn({map:d,transparent:!o,depthWrite:!!o}),m=new te(new On(t,e),g);return m.position.set(n,s,r),m.rotation.y=a,i.add(m),m}function ev({shell:i,envelope:t,structure:e,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:c,back:l,walkBounds:h,facadeColor:u,signColor:f}){const d=gt=>gt*s/56,g=gt=>gt*r/38,m=a*o,x=s*(27.8/34),p=d(1.15),M=p-x/2,S=p+x/2,_=pe(u,.91),D=pe(new Jt(u).lerp(new Jt("#d5d0c7"),.3),.87);_.map=D.map=uu();const P=pe("#242c2e",.94),L=pe("#a8aba9",.56,.25),I=pe("#d4d9da",.4,.38),y=pe("#e5e7e7",.74),E=pe(f,.65),F=pe(new Jt(f).multiplyScalar(.64),.7),G=["#2d434d","#455860","#5b727b","#27333a"].map(gt=>pe(gt,.29,.13)),Y=new ns({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:qe}),tt=new hn({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),nt=[],ot=g(6.2),_t=ot/o,$=.6,ht=(gt,Zt)=>(gt>0?c:l)+gt*(g(.14)+ot*(1-Zt/m)),xt=(gt,Zt)=>ht(gt,Zt*a)-gt*_t*.4,wt=(gt,Zt)=>xt(gt,Zt)+gt*.45,Ft=gt=>S-gt*$;Vt(t,x,.48,r-2.4,p,-.18,0,D);for(const gt of[1,-1]){const Zt=new Ie;Zt.name=gt>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Zt);const ee=15;for(let Re=0;Re<o;Re++){const T=Re*a,W=xt(gt,Re),st=Ft(Re),J=st-M,j=(M+st)/2,Mt=J/ee,Ct=T+a*.52,Ot=a*.42;Vt(Zt,J,a,.5,j,T+a/2,W-gt*.25,P),Vt(Zt,J,a*.3,.34,j,T+a*.15,W+gt*.13,D),Vt(Zt,J,a*.26,.62,j,T+a*.87,W+gt*.14,_);for(let Pt=0;Pt<ee;Pt++){const Wt=M+Mt*(Pt+.5),Yt=G[(Re*3+Pt*7+(gt>0?0:2))%G.length];Vt(Zt,Mt-.085,Ot,.05,Wt,Ct,W+gt*.03,Yt,!1),Vt(Zt,.045,Ot,.11,Wt+Mt/2-.025,Ct,W+gt*.07,L,!1),Vt(Zt,Mt-.04,.055,.11,Wt,Ct+Ot*.26,W+gt*.07,L,!1),(Pt+Re)%3===0&&Vt(Zt,.038,Ot*.74,.085,Wt,Ct-Ot*.11,W+gt*.065,L,!1);for(const qt of[.33,.66])Vt(Zt,.03,Ot,.05,Wt-Mt/2+Mt*qt,Ct,W+gt*.06,P,!1)}for(const Pt of[Ct-Ot/2,Ct+Ot/2])Vt(Zt,J,.075,.2,j,Pt,W+gt*.06,L,!1);for(let Pt=0;Pt<=5;Pt++){const Wt=M+J*Pt/5,Yt=W+gt*.27,qt=W+gt*.3;ki(e,"Contrafuerte escalonado",Wt-d(.38),Wt+d(.38),[[Yt-.48,T],[Yt+.48,T],[qt+.25,T+a*.74],[qt-.25,T+a*.74]],_)}for(const[Pt,Wt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Wt!==Re)continue;const Yt=M+Mt*(Pt+.5),qt=T+a*.3+.25;Vt(Zt,.88,.49,.36,Yt,qt,W+gt*.11,y);const ie=new te(new Kn(.17,.17,.024,14),P);ie.rotation.x=Math.PI/2,ie.position.set(Yt-.13,qt,W+gt*.3),Zt.add(ie);for(let ae=0;ae<4;ae++)Vt(Zt,.19,.018,.026,Yt+.22,qt-.12+.08*ae,W+gt*.3,L,!1)}}const $t=xt(gt,o-1)+gt*.1,Kt=Ft(o-1),Gt=(Kt-M)*.97,me=(M+Kt)/2,Le=Math.min(5.6,a*1.45),De=m+Le/2+.17;Vt(i,Gt,Le,.28,me,De,$t,E),Ta(i,{width:Gt-.16,height:Le-.14,x:me,y:De,z:$t+gt*.151,rotation:gt>0?0:Math.PI,color:f});for(let Re=0;Re<10;Re++){const T=me+(Re/9-.5)*Gt*.94;Vt(i,.09,.27,.13,T,m+.14,$t,P),$n(i,[T,m+.08,$t-gt*1.2],[T,De+.18,$t-gt*.15],.028,P)}const We=pe("#7d848a",.62,.3);for(const Re of[me-Gt/2+.08,me+Gt/2-.08]){const T=$t-gt*g(3.6),W=$t-gt*.16;ki(i,"Armazón lateral del letrero",Re-.05,Re+.05,[[T,m+.2],[W,m+.2],[W,De+Le/2]],We);for(const st of[.33,.66])$n(i,[Re,m+.2,T+(W-T)*st],[Re,m+.2+(Le+.1)*st,T+(W-T)*st],.055,P)}const Sn=wt(gt,0)+gt*.3;nt.push({x0:M,x1:S,z0:Math.min(gt>0?c:l,Sn),z1:Math.max(gt>0?c:l,Sn)})}const Tt=h.left,zt=Math.min(Tt-d(4),M-d(.12)),Lt=g(-3.25),X=g(10.6),at=X-Lt,At=(Lt+X)/2,Dt=g(-.75),It=Math.min(1.32,at*.113),kt=Math.min(3.2,a*.67),Ht=a*1.29,U=Ht-.29,dt=It*2+Math.min(.85,at*.067),it=Dt-dt/2,mt=Dt+dt/2,ut=ht(-1,0),Rt=ht(1,0),yt=pe(new Jt(u).multiplyScalar(.79),.94);yt.map=_.map,yt.color.set(u).multiplyScalar(.92);const w=pe(new Jt(f).multiplyScalar(.58),.72),et=[[ut,0],[Lt,0],[Lt,m+.21],[Math.min(Lt-g(2),ht(-1,m)-g(.16)),m+.21]],St=[[X,0],[Rt,0],[Math.max(X+g(1.8),ht(1,m-a*.82)+g(.16)),m-a*.82],[X,m-a*.82]];ki(t,"Muro lateral de concreto junto a la entrada",zt,Tt+.1,et,yt),ki(t,"Volumen inclinado a la derecha de la entrada",zt,Tt+.1,St,yt),nt.push({x0:zt,x1:Tt,z0:ut,z1:Lt},{x0:zt,x1:Tt,z0:X,z1:Rt});const A=new Ie;A.name="Entrada principal · plaza lateral",A.position.set(Tt,0,Dt),A.rotation.y=-Math.PI/2,i.add(A);const v=new Ie;v.name="Puerta principal de vidrio de dos hojas",A.add(v);const V=[];for(const gt of[-1,1]){const Zt=new Ie;Zt.name=gt<0?"Hoja izquierda":"Hoja derecha",Zt.position.x=gt*It,v.add(Zt),V.push(Zt);const ee=-gt*(It-.027)/2,$t=It-.035;Vt(Zt,$t-.075,kt-.11,.043,ee,kt/2,0,Y,!1);for(const Gt of[-1,1])Vt(Zt,.047,kt,.071,ee+Gt*$t/2,kt/2,0,I,!1);for(const Gt of[.035,kt-.025])Vt(Zt,$t,.054,.071,ee,Gt,0,I,!1);Vt(Zt,$t-.087,.29,.015,ee,1.08,.027,tt,!1);const Kt=-gt*(It-.16);$n(Zt,[Kt,.93,.075],[Kt,1.3,.075],.018,I);for(const Gt of[.96,1.27])Vt(Zt,.028,.025,.063,Kt,Gt,.05,I,!1)}function R(){V[0].rotation.y=-Math.PI*.49,V[1].rotation.y=Math.PI*.49}R();const q=dt/2-It;for(const gt of[-1,1])Vt(v,q-.035,kt,.049,gt*(It+q/2),kt/2,0,Y,!1),Vt(v,.063,U,.094,gt*dt/2,U/2,0,I,!1),Vt(v,.061,kt,.097,gt*(It+.04),kt/2,0,I,!1);const H=U-kt;Vt(v,dt,H,.06,0,kt+H/2,0,Y,!1);for(let gt=1;gt<4;gt++)Vt(v,.052,H,.1,-dt/2+dt*gt/4,kt+H/2,.01,I,!1);for(let gt=0;gt<=3;gt++)Vt(v,dt,.055,.1,0,kt+H*gt/3,.01,I,!1);const ft=Math.min(.53,H*.29);Vt(v,2*It,ft,.075,0,kt+ft/2+.09,.058,F);{const gt=2*It-.045,Zt=ft-.03,ee=Ta(v,{width:gt,height:Zt,x:0,y:kt+ft/2+.09,z:.099,color:f}),$t=ee.material.map.image,Kt=$t.getContext("2d"),Gt=$t.width,me=Gt*Zt/gt;Kt.save(),Kt.scale(1,$t.height/me),Kt.fillStyle=f,Kt.fillRect(0,0,Gt,me),wo(Kt,Gt*.17,me*.5,me*.68),Kt.fillStyle="#fff",Kt.textAlign="left",Kt.textBaseline="middle",Kt.font=`800 ${me*.62}px Arial`,Kt.fillText("SENATI",Gt*.34,me*.53,Gt*.58),Kt.restore(),ee.material.map.needsUpdate=!0}const b=mt+.045,B=X-b,k=b+B*.5,C=Math.min(1.05,B*.085),z=Ht-.22,rt=z*.6,K=new Ie;K.name="Muro azul y directorio de escuelas",i.add(K);const Q=Tt-Math.min(d(2.3),Tt-zt-1),Et=Tt+.1-Q,N=Q+Et/2;Vt(K,Et,z,k-C/2-b,N,z/2,(b+k-C/2)/2,w),Vt(K,Et,z,X-k-C/2,N,z/2,(X+k+C/2)/2,w),Vt(K,Et,rt,C,N,rt/2,k,w),Vt(K,.09,z-rt,C,Q+.55,(rt+z)/2,k,P),nt.push({x0:Q,x1:Tt,z0:b,z1:X}),Vt(K,.28,z,it-Lt,Tt-.04,z/2,(it+Lt)/2,_);const Z=(k-C/2-b)*.91;Ta(K,{width:Z,height:z*.69,x:Q-.014,y:z*.6,z:b+Z*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const lt=Tt-zt,vt=new Ie;vt.name="Vuelos, barandas y paños azules del lateral",t.add(vt);const pt=[Ht,a*1.72,a*3.52];for(const gt of pt){if(gt>=m-.55||gt===Ht)continue;if(gt>a*2.5){const Gt=lt-.9;Vt(vt,Gt,.3,at,Tt+.1-Gt/2,gt,At,yt),Vt(vt,Gt,.055,at,Tt+.1-Gt/2,gt-.18,At,w);continue}const Zt=Ht-.22,ee=gt-.2,$t=zt+.3;Vt(vt,Tt+.1-$t,ee-Zt,at,(Tt+.1+$t)/2,(ee+Zt)/2,At,_),Vt(vt,Tt+.1-$t,.07,at,(Tt+.1+$t)/2,Zt-.03,At,y);const Kt=$t+.08;for(const Gt of[ee+.32,ee+.55])$n(vt,[Kt,Gt,Lt+.12],[Kt,Gt,X-.12],.024,I);for(let Gt=0;Gt<=16;Gt++){const me=Lt+.12+(at-.24)*Gt/16;$n(vt,[Kt,ee,me],[Kt,ee+.58,me],.027,I)}}const ct=a*1.72-.2,Nt=Math.min(m-.55,a*3.52-.33);if(Nt>ct){const gt=Nt-ct,Zt=(Nt+ct)/2,ee=k-C/2-b,$t=X-(k+C/2);Vt(vt,.3,gt,ee,Tt-.22,Zt,b+ee/2,w),Vt(vt,.3,gt,$t,Tt-.22,Zt,X-$t/2,w),Vt(vt,.09,gt,C,Tt+.03,Zt,k,P);const Kt=b-Lt,Gt=pe(new Jt(u).multiplyScalar(.4),.95);Vt(vt,.12,gt,Kt,Tt+.05,Zt,Lt+Kt/2,Gt);const me=Math.min(1.3,lt-.4),Le=4,De=T=>Lt+Kt*T/Le,We=T=>ct+gt*T/Le,Sn=[[Lt,ct],[b,ct]];for(let T=Le-1;T>=0;T--)Sn.push([De(T+1),We(T+1)],[De(T),We(T+1)]);ki(vt,"Escalera de concreto pegada a la pared sobre la puerta",Tt+.1-me,Tt+.1,Sn,pe(new Jt(u).multiplyScalar(.5),.95));const Re=pe(new Jt(u).lerp(new Jt("#e4e0d8"),.35),.97);Re.map=_.map;for(let T=1;T<=Le;T++){const W=(De(T)+De(T-1))/2,st=Kt/Le;Vt(vt,me+.22,.1,st+.08,Tt+.1-(me+.22)/2,We(T)+.05,W,Re,!1),Vt(vt,.1,.26,st,Tt+.1-me-.12,We(T)-.1,W,pe(new Jt(u).multiplyScalar(.62),.95),!1),Vt(vt,.05,gt/Le-.3,st-.04,Tt+.1-me-.1,We(T)-.28-(gt/Le-.3)/2,W,y,!1)}}Vt(vt,.24,m-Nt,at,Tt+.06,(m+Nt)/2,At,_);for(const gt of[a*3.98,a*4.62]){if(gt>=m-.65)continue;const Zt=12,ee=at/Zt,$t=a*.3;for(let Kt=0;Kt<Zt;Kt++){const Gt=Lt+(Kt+.5)*ee;Vt(vt,.085,$t,ee-.05,Tt-.25,gt,Gt,G[Kt%G.length],!1),Vt(vt,.12,$t,.055,Tt-.29,gt,Gt+ee/2,y,!1)}for(const Kt of[-1,1])Vt(vt,.14,.08,at,Tt-.3,gt+Kt*$t/2,At,y,!1)}ne();function ne(){const gt=new Ie;gt.name="Fachada SENATI · volúmenes de la referencia",i.add(gt);const Zt=pe("#d9dcda",.78),ee=pe("#b4b8b6",.85),$t=Tt-zt,Kt=a*1.02,Gt=m-Kt/2+.4,me=$t+1.35,Le=Tt-me/2+.1;Vt(gt,me,Kt,at*.97,Le,Gt,At,Zt);for(let Ct=1;Ct<12;Ct++)Vt(gt,.025,Kt-.12,.05,Le-me/2-.012,Gt,At+at*.97*(Ct/12-.5),ee,!1);const De=m-a*.82;ki(gt,"Cierre superior del paño derecho",Tt+.9,Tt+1.25,[[X,De-.1],[ht(1,De),De-.1],[ht(1,m),m+.2],[X,m+.2]],_);const We=Math.min(g(3.5),at*.27),Sn=m+a*.86,Re=Tt+.8,T=zt-1.45,W=yt.clone();W.color.multiplyScalar(1.08),Vt(gt,Re-T,Sn+1.35,We,(Re+T)/2,(Sn-1.35)/2,X+We/2-.12,W),nt.push({x0:T,x1:zt,z0:X-.12,z1:X+We-.12});for(let Ct=0;Ct<6;Ct++){const Ot=Lt-g(2.6)+Ct*(at+g(1.6))/6;$n(gt,[zt+.35,m,Ot],[zt+.35,m+1.55,Ot],.03,I),Vt(gt,.22,.24,.3,zt+.28,m+1.6,Ot,y)}const st=Math.min(g(2.7),at*.2),J=a*1.18,j=.55,Mt=(Ct,Ot,Pt,Wt,Yt,qt,ie,ae)=>{const _e=Ta(gt,{width:Ot,height:Pt,x:Wt,y:Yt,z:qt,rotation:ie,color:ae}),de=_e.material.map.image,se=de.getContext("2d"),Xt=de.width,ce=Xt*Pt/Ot;se.save(),se.scale(1,de.height/ce),se.fillStyle=ae,se.fillRect(0,0,Xt,ce),wo(se,Xt*.22,ce*.075,Xt*.17),se.fillStyle="#fff",se.textAlign="left",se.textBaseline="middle",se.font=`800 ${Xt*.14}px Arial`,se.fillText("SENATI",Xt*.35,ce*.075,Xt*.55),se.textAlign="center",se.font=`800 ${Xt*.13}px Arial`,Ct.forEach((Ue,be)=>se.fillText(Ue,Xt*.5,ce*(.18+.095*be),Xt*.9)),se.fillStyle="#35b8e8",se.fillRect(Xt*.08,ce*.43,Xt*.84,ce*.012);for(let Ue=0;Ue<7;Ue++)se.fillRect(Xt*.12,ce*(.5+.06*Ue),Xt*(.76-.07*(Ue%3)),ce*.009);se.restore(),_e.material.map.needsUpdate=!0,_e.name="Banderola · "+Ct.join(" ");const Qt={x:Math.sin(ie),z:Math.cos(ie)},Se={x:Math.cos(ie),z:-Math.sin(ie)},tn=Vt(gt,Ot+.1,Pt+.1,.12,Wt-Qt.x*.07,Yt,qt-Qt.z*.07,I);tn.rotation.y=ie;for(const Ue of[-.32,.32])for(const be of[-.3,.3]){const ve=Wt+Se.x*Ot*be,Me=qt+Se.z*Ot*be;$n(gt,[ve-Qt.x*.12,Yt+Pt*Ue,Me-Qt.z*.12],[ve-Qt.x*j,Yt+Pt*Ue,Me-Qt.z*j],.035,I)}};Mt(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],st,J,zt-j,J/2+.62,Lt-st/2-g(.35),-Math.PI/2,"#0b3f9c"),Mt(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,$t*.8),J*.9,zt+(Tt-zt)*.42,J*.45+.62,Lt+j,0,"#0a6f9e")}const fe=1.35,re=-.012,Pe=ht(-1,0)-.86,Te=ht(1,0)+.86,dn=(gt,Zt,ee,$t,Kt,Gt,me=re)=>{const Le=Vt(i,ee-Zt,fe+me,Kt-$t,(Zt+ee)/2,(me-fe)/2,($t+Kt)/2,Gt);Le.name=gt};dn("Relleno de la base",Tt,S+.3,Pe+.2,Te-.2,_,-.4),dn("Base del paño izquierdo",zt+.02,Tt,Pe+.2,Lt,_),dn("Base del paño derecho",zt+.02,Tt,X,Te-.2,_);for(const[gt,Zt]of[[Pe-.08,Pe+.22],[Te-.22,Te+.08]])dn("Muro azul de la base",zt,S+.55,gt,Zt,E,.1);dn("Muro azul del extremo",S+.25,S+.55,Pe+.22,Te-.22,E,.1);for(let gt=0;gt<o;gt++){const Zt=xt(-1,gt)-.2,ee=xt(1,gt)+.2,$t=Ft(gt);Vt(t,.43,a,ee-Zt,$t+.115,gt*a+a/2,(Zt+ee)/2,_),Vt(t,.9,a*.26,ee-Zt+.5,$t+.1,gt*a+a*.87,(Zt+ee)/2,_)}const Rn=(()=>{const gt=new Ie;gt.name="Posterior V17 · volúmenes y portal abierto",t.add(gt);const Zt=S,ee=Ut=>Zt+d(Ut),$t=g,Kt=m,Gt=a,me=pe("#eaeae4",.78),Le=pe("#f3f4f0",.66),De=pe("#BFA78F",.91),We=pe("#8A7B6E",.96),Sn=uu();De.map=We.map=Sn,De.bumpMap=We.bumpMap=Sn,De.bumpScale=.045,We.bumpScale=.035;const Re=pe("#0047AB",.62),T=pe("#162631",.26,.23),W=pe("#17467A",.21,.2),st=new ns({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:qe}),J=(Ut,ye,Ce,Ze,Je,$e,gn,xn,zn=!0)=>{const Zn=Vt(gt,Ce-ye,Je-Ze,gn-$e,(ye+Ce)/2,(Ze+Je)/2,($e+gn)/2,xn,zn);return Zn.name=Ut,Zn},j=(Ut,ye,Ce,Ze,Je,$e,gn,xn)=>{const zn=J(Ut,ye,Ce,Ze,Je,$e,gn,xn);return Je>1&&nt.push({x0:ye,x1:Ce,z0:$e,z1:gn}),zn},Mt=ee(10),Ct=Mt-4,Ot=Ct-.24,Pt=Mt-.7,Wt=Pt-1.35,Yt=Mt+3.2,qt=$t(-14.6);for(const Ut of[1,-1]){const ye=Ut>0?$t(14.65):qt,Ce=ht(Ut,0),Ze=ht(Ut,Kt),Je=Ut>0?Wt-.18:Ct;ki(gt,Ut>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ee(-4.1),Je,[[ye,0],[Ce,0],[Ze,Kt+.12],[ye,Kt+.12]],De),nt.push({x0:ee(-4.1),x1:Je,z0:Math.min(ye,Ce),z1:Math.max(ye,Ce)})}j("Aleta azul SENATI",ee(-.2),Wt,0,Kt+2.85,$t(12.7),$t(15.05),Re);function ie({name:Ut,x0:ye,x1:Ce,y0:Ze,y1:Je,z0:$e,z1:gn,winY0:xn,winY1:zn,count:Zn,gap:Li,material:yn,glass:os=T}){const si=Ce-.24,jc=(gn-$e)/Zn;J(Ut+" · fondo",ye,si,Ze,Je,$e,gn,yn),J(Ut+" · antepecho",si,Ce,Ze,xn,$e,gn,yn),J(Ut+" · dintel",si,Ce,zn,Je,$e,gn,yn);for(let Fr=0;Fr<Zn;Fr++){const tl=$e+Fr*jc,Zc=tl+jc,Jc=tl+Li/2,$c=Zc-Li/2;J(Ut+" · machón",si,Ce,xn,zn,tl,Jc,yn),J(Ut+" · ventana "+(Fr+1),si+.025,si+.065,xn+.035,zn-.035,Jc+.035,$c-.035,os,!1),J(Ut+" · machón",si,Ce,xn,zn,$c,Zc,yn)}}const ae=$t(6.9),_e=$t(12.2);for(let Ut=0;Ut<2;Ut++)ie({name:"Bloque blanco inferior N"+(Ut+1),x0:ee(.05),x1:Pt,y0:Ut*Gt,y1:(Ut+1)*Gt,z0:ae,z1:_e,winY0:Ut*Gt+Gt*.3,winY1:Ut*Gt+Gt*.72,count:1,gap:(_e-ae)*.58,material:me});nt.push({x0:ee(.05),x1:Pt,z0:ae,z1:_e});const de=$t(.65),se=$t(12.55),Xt=Kt-.13,ce=Kt-Gt*1.85;ie({name:"Voladizo superior blanco",x0:ee(-.85),x1:Yt,y0:ce,y1:Xt,z0:de,z1:se,winY0:ce+Gt*.47,winY1:ce+Gt*.88,count:7,gap:(se-de)/7*.48,material:me}),J("Sofito del gran voladizo blanco",Mt,Yt-.015,ce-.1,ce-.008,de,se,Le),J("Paño oscuro bajo voladizo blanco",ee(.1),Wt-.28,2*Gt,ce-.11,ae,_e,T);for(const Ut of[2*Gt+.11,2*Gt+.61])J("Baranda de bloque blanco",Pt-.1,Pt-.055,Ut,Ut+.045,ae,_e,I,!1);for(let Ut=ae+.12;Ut<_e;Ut+=.9)J("Poste de baranda de bloque blanco",Pt-.12,Pt-.045,2*Gt,2*Gt+.66,Ut,Ut+.045,I,!1);for(let Ut=1;Ut<7;Ut++)J("Junta de revestimiento blanco",Yt+.002,Yt+.008,ce+Gt*.91,Xt-.08,de+(se-de)*Ut/7-.009,de+(se-de)*Ut/7+.009,Le,!1);const Qt=$t(-9.65),Se=$t(-1.1),tn=(Qt+Se)/2,Ue=Se-Qt,be=Math.min(Gt*2-.18,Kt*.45),ve=Mt+.55,Me=ve-3.5,Xe=ee(.65),Ne=g(.56),He=$t(-10.65),xi=$t(.6);j("Jamba estructural posterior derecha",ee(-.25),Mt,0,be,He,Qt-Ne,De),j("Jamba estructural posterior izquierda",ee(-.25),Mt,0,be,Se+Ne,xi,De);for(const[Ut,ye,Ce]of[["derecha",Qt-Ne,Qt],["izquierda",Se,Se+Ne]])j("Marco blanco lateral "+Ut,Xe,ve,0,be+.38,ye,Ce,Le);J("Gran marquesina de concreto",Me-.65,ve+.22,be,be+.55,Qt-Ne,Se+Ne,De),J("Sofito blanco del portal",Me-.65,ve+.2,be-.065,be-.008,Qt-Ne,Se+Ne,Le,!1),J("Cielo raso del portal",Xe,Me-.65,be-.09,be,Qt,Se,me),J("Pavimento del vestíbulo",Xe,ve+.22,-.09,.035,Qt-Ne,Se+Ne,me,!1);const pn=[.035,Math.min(2.5,be*.32),be*.53,be*.765,be-.025],_i=Ue/4;for(let Ut=0;Ut<4;Ut++)for(let ye=0;ye<4;ye++){const Ce=Qt+ye*_i,Ze=Ce+_i,Je=pn[Ut]+.055,$e=pn[Ut+1]-.055,gn=J("Mampara posterior "+(Ut+1)+"×"+(ye+1),Me-.035,Me+.015,Je,$e,Ce+.055,Ze-.055,Ut===0?st:Ut===1&&ye%2===0?W:ye===1?T:W,!1);Ut===0&&[1,2].includes(ye)&&(gn.name+=" · hoja corrediza")}for(let Ut=0;Ut<=4;Ut++)J("Montante aluminio",Me+.025,Me+.13,pn[0],be,Qt+_i*Ut-.045,Qt+_i*Ut+.045,I,!1);for(const Ut of pn)J("Travesaño aluminio",Me+.025,Me+.13,Ut-.035,Ut+.035,Qt,Se,I,!1);for(const Ut of[tn-.22,tn+.22])J("Tirador de puerta",Me+.15,Me+.22,.92,1.52,Ut-.027,Ut+.027,I,!1);J("Carril de puertas corredizas",Me-.12,Me+.2,pn[1]-.045,pn[1]+.045,Qt+_i,Se-_i,I,!1),J("Fondo del vestíbulo posterior",Xe,Xe+.2,0,be-.09,Qt,Se,pe("#364954",.85),!1);const Vf=new Fn({color:"#fff4d9"});for(const Ut of[tn-_i,tn,tn+_i])J("Luz de vestíbulo",Xe+.55,Me-.8,be-.15,be-.11,Ut-.12,Ut+.12,Vf,!1);const rs=be+.55,Ko=Math.max(rs+.9,Kt-Gt*1.72);J("Cuerpo beige del logotipo SENATI",ee(-.3),Mt,rs,Ko,He,xi,De),J("Remate vertical del cuerpo central",ee(-.3),Mt,Ko,Kt,He,xi,De);const Dr=$t(-14.6),Ir=He;j("Zócalo del ala posterior derecha",ee(-.3),Ct,0,Gt,Dr,Ir,De);for(let Ut=1;Ut<o;Ut++){const ye=Ut*Gt,Ce=(Ut+1)*Gt,Ze=Ot-Ut*.1;ie({name:"Concreto escalonado alto "+Ut,x0:ee(-.3),x1:Ze,y0:ye,y1:Ce,z0:Dr,z1:Ir,winY0:ye+Gt*.27,winY1:ye+Gt*.66,count:2,gap:(Ir-Dr)*.07,material:De,glass:Ut===o-2?W:T}),J("Fascia de concreto "+Ut,Ze,Ct,Ce-.21,Ce,Dr,Ir,We)}for(let Ut=rs+Gt;Ut<Kt-.2;Ut+=Gt)J("Junta horizontal de concreto",Mt+.003,Mt+.009,Ut,Ut+.023,He+.05,xi-.05,We,!1);function Wc(Ut,ye,Ce,Ze,Je,$e,gn=[]){const xn=new Go;ye.forEach(([Li,yn],os)=>os?xn.lineTo(Li*Je,yn*$e):xn.moveTo(Li*Je,yn*$e)),xn.closePath();for(const Li of gn){const yn=new Eo;Li.forEach(([os,Qo],si)=>si?yn.lineTo(os*Je,Qo*$e):yn.moveTo(os*Je,Qo*$e)),yn.closePath(),xn.holes.push(yn)}const zn=new Pr(xn,{depth:.1,bevelEnabled:!1});zn.rotateY(Math.PI/2);const Zn=new te(zn,Le);Zn.position.set(Mt+.035,Ze,Ce),Zn.name=Ut,Zn.castShadow=!0,gt.add(Zn)}const Gs=Ko-rs,kf=rs+Gs*.7,Hf=Math.min(g(2.7),Gs*.56),Gf=Gs*.44;Wc("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],tn,kf,Hf,Gf);const Wf={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},Xf=Math.min(g(6.8),Ue*.83),Xc=Xf/7.1,qf=Math.min(Gt*.45,Gs*.27);[..."SENATI"].forEach((Ut,ye)=>Wc("Letra "+Ut,Wf[Ut].map(([Ce,Ze])=>[Ce-.5,Ze-.5]),tn+(2.5-ye)*Xc*1.18,rs+Gs*.245,Xc,qf,Ut==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Ws=$t(-15.1),Xs=$t(12.25),as=Math.min(2.65,Gt*.73),Lr=Kt+.4+as/2,Ur=Mt+.35,qc=Xs-Ws;J("Cartel azul posterior completo",Ur-.22,Ur,Lr-as/2,Lr+as/2,Ws,Xs,Re);const mn=document.createElement("canvas");mn.width=3072,mn.height=Math.round(mn.width*as/qc);const vi=mn.getContext("2d");vi.fillStyle="#0047AB",vi.fillRect(0,0,mn.width,mn.height),vi.fillStyle="#fff",vi.font=`700 ${Math.floor(mn.height*.38)}px Arial`,vi.textBaseline="middle",vi.textAlign="center",vi.fillText("Excelencia en",mn.width/2,mn.height*.28,mn.width*.93),vi.fillText("Formación Tecnológica",mn.width/2,mn.height*.72,mn.width*.93);const Yc=new ei(mn);Yc.colorSpace=ze;const Nr=new te(new On(qc-.06,as-.06),new Fn({map:Yc}));Nr.name="Texto posterior completo",Nr.rotation.y=Math.PI/2,Nr.position.set(Ur+.018,Lr,(Ws+Xs)/2),gt.add(Nr);for(const Ut of[Ws+.3,Xs-.3,(Ws+Xs)/2])$n(gt,[ee(.7),Kt+.18,Ut],[Ur-.23,Lr-as*.34,Ut],.09,L);return nt.push({x0:ee(-.25),x1:Me+.03,z0:Qt,z1:Se}),{baseX:ee(-.35),frontX:Math.max(ve+.22,Pt,Mt),lowFace:Pt,logoFace:Mt,cantFace:Yt,wingFace:Ct,blueFace:Wt,doorX:Me,doorZ:tn,doorZ0:Qt,doorZ1:Se,z0:ht(-1,0),z1:ht(1,0),leftBlockZ:$t(9.5)}})(),ii=Tt-.06,gi=S+1.35;return Vt(n,gi-ii,.45,xt(1,o-1)-xt(-1,o-1)+1,(ii+gi)/2,m+.15,(xt(1,o-1)+xt(-1,o-1))/2,D),{entry:{side:"left",x:Tt,z:Dt,halfWidth:It,frontZ:c,approach:{x:zt-d(6.6),z:Dt,yaw:-Math.PI/2}},entranceLayout:{westX:zt,blueX:Q,recessStart:Lt,recessEnd:X,blueStart:b,doorX:Tt,doorZ:Dt,halfWidth:It},rightBoundary:S+.7,obstacles:nt,rear:Rn,setDoorOpen:R}}function fu({shell:i,envelope:t,roof:e,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,t])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",t.visible=s!=="estructura",n.visible=s!=="exterior",e.visible=!!r&&s!=="estructura"}function nv(i,t,e){const n=r=>({...r,x0:t(r.x0),x1:t(r.x1),z0:e(r.z0),z1:e(r.z1)}),s=r=>({...r,x:t(r.x),xMin:t(r.xMin),xMax:t(r.xMax),zTop:e(r.zTop),zBottom:e(r.zBottom),...r.accessZ===void 0?{}:{z:e(r.z),accessZ:e(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:t(r.x),z:e(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function fv(i,{width:t=tc,depth:e=ec,levelHeight:n=e_,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:c="#1251cb"}={}){const l=new Ie;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:h,z:u}=n_(t,e);l.scale.set(1,1,1);const f=R=>R*h,d=R=>R*u,g=nv(Ds,f,d),m=Rf.map(R=>({...R,x0:f(R.x0),x1:f(R.x1),z0:d(R.z0),z1:d(R.z1)})),x=a_.map(R=>({...R,x:f(R.x),z:d(R.z)})),p=r_.map(R=>({axis:R.axis,x0:f(R.x0),x1:f(R.x1),z0:d(R.z0),z1:d(R.z1)})),M=o_.map(R=>({...R,x:f(R.x),xMin:f(R.xMin),xMax:f(R.xMax),zTop:d(R.zTop),zBottom:d(R.zBottom)})),S=kc.map(R=>({...R,x:f(R.x),xMin:f(R.xMin),xMax:f(R.xMax),z:d(R.z),zTop:d(R.zTop),zBottom:d(R.zBottom),accessZ:d(R.accessZ)})),_=S[0],D=s_.map(R=>({...R,x0:f(R.x0),x1:f(R.x1),z0:d(R.z0),z1:d(R.z1)})),P=new Ie;P.name="Fachada",l.add(P);const L=new Ie;L.name="Soportes inclinados visibles",l.add(L);const I=new Ie;I.name="Muros envolventes",l.add(I);const y=new Ie;y.name="Losas esquemáticas (no verificadas)",l.add(y);const E=new Ie;E.name="Azotea",l.add(E);const F=new Ie;F.name="Acceso y entorno referencial",l.add(F);const G=pe(c,.48),Y=new ns({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:qe}),tt=n*s,nt={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ot=Math.max(e/2-2.2,nt.front+.2),_t=Math.min(-e/2+1.16,nt.back-.2),$=ev({shell:P,envelope:I,structure:L,roof:E,width:t,depth:e,levelHeight:n,levels:s,front:ot,back:_t,walkBounds:nt,facadeColor:o,signColor:c}),ht=new hn({color:16777215,roughness:.82,map:tv()}),xt=pe(5268851,.58,.26),wt=pe(15001835,.63),Ft=pe(15921386,.88),Tt=pe(16317179,.43),zt=pe(9727050,.77);pe(4685223,.73);const Lt=pe(5465979,.34,.62),X=new Ie;X.name="Dos escaleras · comunicación vertical",y.add(X);const at=new Ie;at.name="Ascensor didáctico · cabina y puertas",y.add(at);const At=[],Dt=Array.from({length:s},()=>[]),It=.12,kt=n-.17,Ht=[...M.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})),...S.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom}))];function U(R,q){const H=g.atrium,ft={x0:H.x0,x1:H.x1,z0:H.z0,z1:H.z1},b=q?[...Ht,ft,...Math.abs(R-n)<.001?g.stairs.map(C=>({x0:C.xMin,x1:C.xMax,z0:C.zTop,z1:C.zBottom})):[]]:[],B=[nt.left,nt.right,...q?b.flatMap(C=>[C.x0,C.x1]):[]].sort((C,z)=>C-z),k=[nt.back,nt.front,...q?b.flatMap(C=>[C.z0,C.z1]):[]].sort((C,z)=>C-z);for(let C=0;C<B.length-1;C++)for(let z=0;z<k.length-1;z++){const rt=B[C],K=B[C+1],Q=k[z],Et=k[z+1],N=(rt+K)/2,Z=(Q+Et)/2;q&&b.some(lt=>N>lt.x0&&N<lt.x1&&Z>lt.z0&&Z<lt.z1)||K-rt<.01||Et-Q<.01||Vt(y,K-rt,.15,Et-Q,N,R,(Q+Et)/2,ht,!1)}}const dt=(R,q,H,ft,b,B=kt)=>{ft-H>.04&&Vt(R,It,B,ft-H,q,b+B/2,(H+ft)/2,Ft,!1)},it=(R,q,H,ft,b,B=kt)=>{ft-H>.04&&Vt(R,ft-H,B,It,(H+ft)/2,b+B/2,q,Ft,!1)};function mt(R,q="#24527a"){const H=document.createElement("canvas");H.width=1024,H.height=192;const ft=H.getContext("2d");ft.fillStyle=q,ft.fillRect(0,0,H.width,H.height),ft.fillStyle="#fff",ft.textAlign="center",ft.textBaseline="middle",ft.font="bold 79px Arial",ft.fillText(R,512,96,996);const b=new ei(H);return b.colorSpace=ze,new Fn({map:b,side:qe})}function ut(R,q,H,ft,b=2.7,B="#24527a",k=.06){const C=new te(new On(b,.36),mt(q,B));C.rotation.x=-Math.PI/2,C.position.set(H,k,ft),R.add(C)}function Rt(R,q,H,ft){const b=.72*h,B=2*b-.04,k=new Ie;k.position.set(q.x-b+.02,ft,q.z),R.add(k),Vt(k,B,2.4,.052,B/2,1.22,0,q.kind==="bathroom"?Ft:Y,!1),Vt(k,.04,2.4,.07,B-.02,1.22,0,Lt,!1),At.push({floor:H,id:q.id,label:q.label,x:q.x,z:q.z,side:"z",pivot:k,rotation:(q.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:b}),it(R,q.z,q.x-b,q.x+b,ft+2.44,Math.max(.05,kt-2.44))}function yt(R,q,H,ft,b,B){const k=B("#506573",.58,.26);function C(z,rt,K,Q){b(R,z,1.05,rt,K,ft+.6,Q,k,!1),H.push({x0:K-z/2,x1:K+z/2,z0:Q-rt/2,z1:Q+rt/2})}for(const z of q){for(const rt of[z.xMin-.07,z.xMax+.07])C(.1,z.zBottom-z.zTop,rt,(z.zTop+z.zBottom)/2);C(z.xMax-z.xMin+.2,.1,z.x,z.zBottom+.07)}}function w(R,q,H,ft,b,B,k,C,z){const rt=C("#f7f8f4",.34),K=C("#b8d7db",.67),Q=C("#e0e7e8",.81),Et=C("#7a8994",.45,.35);function N(Z,lt,vt,pt,ct,Nt,ne){k(R,Z,lt,vt,pt,b+ct,Nt,ne,!1),ft.push({x0:pt-Z/2,x1:pt+Z/2,z0:Nt-vt/2,z1:Nt+vt/2})}for(const Z of q){const lt=(Z.x0+Z.x1)/2,vt=(Z.z0+Z.z1)/2,pt=Z.x1-Z.x0,ct=Z.z1-Z.z0,Nt=Z.side==="upper"?-1:1,ne=Nt<0?Z.z0:Z.z1;k(R,pt-.16,.018,ct-.16,lt,b+.09,vt,K,!1),z(R,Z.label,lt,vt,Math.min(pt-.3,3.2),"#17677b",b+.113);const fe=ne-Nt*.83;for(const re of[-pt*.24,pt*.24]){const Pe=lt+re;N(.48,.39,.66,Pe,.25,fe,rt),N(.48,.44,.22,Pe,.65,fe+Nt*.25,rt),k(R,.44,.045,.46,Pe,b+.48,fe-Nt*.05,rt,!1)}N(.1,2.02,Math.min(2,ct*.27),lt,1.02,ne-Nt*Math.min(1,ct*.135),Q);for(const re of[vt-.55,vt+.55]){const Pe=Z.x0+.43;N(.64,.1,.78,Pe,.82,re,rt),N(.28,.65,.26,Pe,.41,re,rt),k(R,.045,.19,.045,Pe-.16,b+.96,re,Et,!1)}k(R,.035,.8,1.65,Z.x0+.07,b+1.49,vt,Et,!1)}for(const Z of H){for(const lt of[Z.xMin-.075,Z.xMax+.075])N(.12,B-.17,Z.zBottom-Z.zTop,lt,(B-.17)/2,(Z.zTop+Z.zBottom)/2,Q);z(R,Z.name,Z.x,Z.zBottom+.85,3.25,"#20684b",b+.101),z(R,"ESCALERA / SALIDA",Z.x,Z.zTop-.85,3.1,"#20684b",b+.101)}}for(let R=0;R<s;R++){const q=R*n;U(q,R!==0);const H=new Ie;H.name=`Planta ${R+1} · salas, pasillos, dos escaleras y ascensor`,y.add(H);const ft=R===0?g.rooms:m,b=R===0?g.bathrooms:D,B=R===0?g.stairs:M,k=R===0?g.elevators:S;for(const C of R===0?g.walls:p)C.axis==="z"?it(H,C.z0,C.x0,C.x1,q):dt(H,C.x0,C.z0,C.z1,q),Dt[R].push({x0:Math.min(C.x0,C.x1)-.11,x1:Math.max(C.x0,C.x1)+.11,z0:Math.min(C.z0,C.z1)-.11,z1:Math.max(C.z0,C.z1)+.11});for(const C of k)Dt[R].push({x0:C.xMin-.12,x1:C.xMin+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMax-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zBottom+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zTop-.12,z1:C.zTop+.12},{x0:C.xMin-.12,x1:C.xMax+.12,z0:C.zBottom-.12,z1:C.zBottom+.12});for(const C of R===0?g.doors:x)Rt(H,C,R,q);R!==0&&w(H,b,B,Dt[R],q,n,Vt,pe,ut);for(const C of ft){const z=(C.x0+C.x1)/2,rt=(C.z0+C.z1)/2;if(R!==0&&ut(H,`${R+1} · ${C.label}`,z,rt,Math.min(2.8,C.x1-C.x0-.2),"#2e5680",q+.09),C.pcs){const K=z+(C.side==="lower"?-1.7*h:0),Q=C.z0+.75;Vt(H,Math.min(1.6,C.x1-C.x0-.22),.8,.07,K,q+1.69,C.z0+.18,Tt,!1),Vt(H,1.05,.08,.56,K,q+.78,Q,zt);for(const Et of[-.44,.44])Vt(H,.07,.74,.45,K+Et,q+.39,Q,zt,!1);Dt[R].push({x0:K-.525,x1:K+.525,z0:Q-.28,z1:Q+.28})}}R!==0&&ut(H,"GALERÍA · PISO "+(R+1),0,d(5.55),4.1,"#246a61",q+.092),R===1&&yt(H,g.stairs,Dt[R],q,Vt,pe);for(const C of k){ut(H,C.id.toUpperCase(),C.x,C.accessZ+.2,1.85,"#126f7a",q+.075);const z=new te(new On(1.65,.4),mt(C.id.toUpperCase()+" · "+(R+1),"#125b71"));z.position.set(C.x,q+2.9,C.zBottom+.08),H.add(z)}}h_({parent:y,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:Dt,put:Vt,mat:pe});for(const[R,q,H]of[...g.stairs.map(ft=>[ft,0,Math.min(1,s-1)]),...M.map(ft=>[ft,1,s-1])]){const b=(R.zBottom-R.zTop)/21;for(let B=q;B<H;B++)for(let k=0;k<21;k++){const C=(k+1)*n/21,z=R.zBottom-(k+.5)*b;if(Vt(X,R.xMax-R.xMin-.16,.13,b+.02,R.x,B*n+C-.06,z,wt,!1),k%4===0)for(const rt of[R.xMin+.1,R.xMax-.1])$n(X,[rt,B*n+C+.06,z],[rt,B*n+C+1.03,z],.019,xt)}for(let B=q;B<H;B++)for(const k of[R.xMin+.1,R.xMax-.1])$n(X,[k,B*n+1.11,R.zBottom],[k,(B+1)*n+1.11,R.zTop],.03,xt)}for(const[R,q,H]of[...g.elevators.map(ft=>[ft,0,1]),...S.map(ft=>[ft,1,s])]){if(H<=q)continue;const ft=(H-q)*n,b=(q+H)*n/2;for(const B of[R.xMin,R.xMax])Vt(at,.11,ft,R.zBottom-R.zTop,B,b,(R.zBottom+R.zTop)/2,Lt,!1);Vt(at,R.xMax-R.xMin,ft,.11,R.x,b,R.zTop,Lt,!1);for(let B=q;B<H;B++){const k=B*n;for(const C of[R.x-.5,R.x+.5])Vt(at,.96,2.48,.07,C,k+1.28,R.zBottom,Y,!1);Vt(at,R.xMax-R.xMin,.12,.08,R.x,k+2.57,R.zBottom,Lt,!1),Vt(at,.14,.38,.1,R.xMax+.12,k+1.35,R.zBottom+.22,G,!1)}}function et(R,q,H){const ft=At.find(b=>b.floor===R&&b.id===q);return ft?(ft.open=!!H,ft.pivot.rotation.y=ft.open?ft.rotation:0,!0):!1}const St=M,A=_,v={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},V=d_(F,{width:t,depth:e*1.14,signColor:c,entrance:$.entranceLayout,buildingObstacles:$.obstacles,rear:$.rear});for(const R of[P,I])R.traverse(q=>{if(q.isMesh&&q.material){if(q.position.y>tt+.45)return;q.userData.originalMaterial=q.material;const H=q.material.clone();H.transparent=!0,H.opacity=.2,H.depthWrite=!1,q.userData.ghostMaterial=H}});return fu({shell:P,envelope:I,roof:E,interior:y,mode:r,roofVisible:a}),{root:l,roof:E,shell:P,envelope:I,interior:y,structure:L,environment:F,campus:V,footprint:{left:nt.left,right:$.rightBoundary,back:_t,front:ot},classroomDoors:At,setClassroomDoorOpen:et,classroomBounds:v,scaleX:h,scaleZ:u,width:t,depth:e,setDoorOpen:$.setDoorOpen,entry:$.entry,stairs:St[1],staircases:St,elevator:A,elevators:S,rooms:m,bathrooms:D,ground:g,roomsByFloor:R=>R===0?g.rooms:m,stairsByFloor:R=>R===0?g.stairs:R===1?[...g.stairs,...M]:M,elevatorsByFloor:R=>R===0?g.elevators:S,firstFloorWalls:Dt[0],floorWallBoxes:Dt,firstFloorIsEV52:!0,walkBounds:{left:nt.left,right:nt.right,back:nt.back,front:nt.front},setMode(R,q){fu({shell:P,envelope:I,roof:E,interior:y,mode:R,roofVisible:q})}}}export{n_ as $,Ro as A,qn as B,Jt as C,dp as D,Fd as E,Ac as F,Ie as G,hp as H,ni as I,Vo as J,br as K,ac as L,ns as M,Go as N,Pr as O,bn as P,vf as Q,pp as R,$u as S,qo as T,ei as U,O as V,t_ as W,Fn as X,Rc as Y,ke as Z,Mn as _,sc as a,rv as a0,c_ as a1,Kn as a2,Bc as a3,rf as a4,qi as a5,Dc as a6,sv as a7,av as a8,ef as a9,Pd as aa,Qu as ab,Ds as ac,Rf as ad,K_ as ae,zf as af,Bf as ag,j_ as ah,Q_ as ai,Z_ as aj,zc as ak,_p as al,Yf as am,jf as an,zs as ao,mp as ap,Rr as aq,Nn as ar,ze as b,wi as c,qe as d,_o as e,e_ as f,ec as g,tc as h,bt as i,ov as j,lv as k,Sf as l,uv as m,hn as n,te as o,xp as p,cv as q,hv as r,Oe as s,fn as t,Nd as u,nf as v,On as w,gp as x,fv as y,Cc as z};
