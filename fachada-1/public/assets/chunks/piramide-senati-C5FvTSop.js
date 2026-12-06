/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od={ROTATE:0,DOLLY:1,PAN:2},ad={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,Zl=1,Rh=2,uc=1,hc=2,ii=3,oi=0,ln=1,He=2,sn=0,ts=1,Lo=2,Jl=3,$l=4,fc=5,On=100,Ch=101,Ph=102,Dh=103,Ih=104,Is=200,Lh=201,Uh=202,Nh=203,Uo=204,No=205,zo=206,zh=207,Fo=208,Fh=209,Oh=210,Bh=211,Vh=212,kh=213,Hh=214,Oo=0,Bo=1,Vo=2,is=3,ko=4,Ho=5,Go=6,Wo=7,La=0,Gh=1,Wh=2,Mi=0,dc=1,pc=2,mc=3,Ua=4,gc=5,xc=6,_c=7,vc=300,ss=301,rs=302,xr=303,Xo=304,Ar=306,wn=1e3,Ni=1001,qo=1002,mn=1003,Xh=1004,ar=1005,Nn=1006,Co=1007,vi=1008,Vn=1009,Mc=1010,Sc=1011,Fs=1012,Na=1013,Fi=1014,Bn=1015,zn=1016,za=1017,Fa=1018,os=1020,yc=35902,Ec=35899,bc=1021,Tc=1022,Tn=1023,Os=1026,as=1027,Oa=1028,Ba=1029,wc=1030,Va=1031,ka=1033,ur=33776,hr=33777,fr=33778,dr=33779,Yo=35840,jo=35841,Zo=35842,Jo=35843,$o=36196,Ko=37492,Qo=37496,ta=37808,ea=37809,na=37810,ia=37811,sa=37812,ra=37813,oa=37814,aa=37815,la=37816,ca=37817,ua=37818,ha=37819,fa=37820,da=37821,pa=36492,ma=36494,ga=36495,xa=36283,_a=36284,va=36285,Ma=36286,qh=3200,Yh=3201,Rr=0,jh=1,_i="",Ve="srgb",Oi="srgb-linear",_r="linear",De="srgb",Zi=7680,Kl=519,Zh=512,Jh=513,$h=514,Ac=515,Kh=516,Qh=517,tf=518,ef=519,Sa=35044,nf=35048,Ql="300 es",Jn=2e3,vr=2001;class Bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const Us=Math.PI/180,Mr=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Rc(i,t){return(i%t+t)%t}function ld(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cd(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function ud(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function hd(i,t=1){return t-Math.abs(Rc(i,t*2)-t)}function fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function md(i,t){return i+Math.random()*(t-i)}function gd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(cu=i);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _d(i){return i*Us}function vd(i){return i*Mr}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ya={DEG2RAD:Us,RAD2DEG:Mr,generateUUID:ri,clamp:ve,euclideanModulo:Rc,mapLinear:ld,inverseLerp:cd,lerp:pr,damp:ud,pingpong:hd,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:_d,radToDeg:vd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:yd,setQuaternionFromProperEuler:Ed,normalize:Le,denormalize:jn};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let x=1-a;const p=c*f+l*d+u*m+h*g,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const I=Math.sqrt(y),C=Math.atan2(I,p*S);x=Math.sin(x*C)/I,a=Math.sin(a*C)/I}const M=a*S;if(c=c*x+f*M,l=l*x+d*M,u=u*x+m*M,h=h*x+g*M,x===1-a){const I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-a*d,t[e+2]=l*m+u*d+a*f-c*h,t[e+3]=u*m-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new B,uu=new Gs;class me{constructor(t,e,n,s,r,o,a,c,l){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],S=s[1],y=s[4],M=s[7],I=s[2],C=s[5],N=s[8];return r[0]=o*g+a*S+c*I,r[3]=o*x+a*y+c*C,r[6]=o*p+a*M+c*N,r[1]=l*g+u*S+h*I,r[4]=l*x+u*y+h*C,r[7]=l*p+u*M+h*N,r[2]=f*g+d*S+m*I,r[5]=f*x+d*y+m*C,r[8]=f*p+d*M+m*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return t[0]=h*g,t[1]=(s*l-u*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const al=new me;function sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=Ea("canvas");return i.style.display="block",i}const hu={};function Sr(i){i in hu||(hu[i]=!0,console.warn(i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fu=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:De,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const be=Td();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ds;class of{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Ea("canvas")),ds.width=t.width,ds.height=t.height;const s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wd=0;class Ha{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const cl=new B;class cn extends Bi{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Ni,s=Ni,r=Nn,o=vi,a=Tn,c=Vn,l=cn.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ri(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=vc;cn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(d+1)/2,I=(p+1)/2,C=(u+f)/4,N=(h+g)/4,U=(m+x)/4;return y>M&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=N/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=N/r,s=U/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-g)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new cn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cc extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),kr.subVectors(this.max,Js),ps.subVectors(t.a,Js),ms.subVectors(t.b,Js),gs.subVectors(t.c,Js),wi.subVectors(ms,ps),Ai.subVectors(gs,ms),Hi.subVectors(ps,gs);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Hi.z,Hi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Hi.z,0,-Hi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Hi.y,Hi.x,0];return!ul(e,ps,ms,gs,kr)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,ps,ms,gs,kr))?!1:(Hr.crossVectors(wi,Ai),e=[Hr.x,Hr.y,Hr.z],ul(e,ps,ms,gs,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ui=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,Vr=new Kn,ps=new B,ms=new B,gs=new B,wi=new B,Ai=new B,Hi=new B,Js=new B,kr=new B,Hr=new B,Gi=new B;function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Rd=new Kn,$s=new B,hl=new B;class Vi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(hl)),this.expandByPoint($s.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const hi=new B,fl=new B,Gr=new B,Ri=new B,dl=new B,Wr=new B,pl=new B;class Cr{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(fl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=Ri.dot(this.direction),c=-Ri.dot(Gr),l=Ri.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fl).addScaledVector(Gr,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){dl.subVectors(e,t),Wr.subVectors(n,t),pl.crossVectors(dl,Wr);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);const c=a*this.direction.dot(Wr.crossVectors(Ri,Wr));if(c<0)return null;const l=a*this.direction.dot(dl.cross(Ri));if(l<0||c+l>o)return null;const u=-a*Ri.dot(pl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,m,g,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,g=l*h;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,g=l*h;e[0]=f-g*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,m=a*u,g=a*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=g-f*h,e[8]=m*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-g*h}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Pd)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ci.crossVectors(n,Cn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ci.crossVectors(n,Cn)),Ci.normalize(),Xr.crossVectors(Cn,Ci),s[0]=Ci.x,s[4]=Xr.x,s[8]=Cn.x,s[1]=Ci.y,s[5]=Xr.y,s[9]=Cn.y,s[2]=Ci.z,s[6]=Xr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],S=n[3],y=n[7],M=n[11],I=n[15],C=s[0],N=s[4],U=s[8],E=s[12],T=s[1],F=s[5],X=s[9],Z=s[13],it=s[2],st=s[6],ht=s[10],Et=s[14],nt=s[3],pt=s[7],bt=s[11],Rt=s[15];return r[0]=o*C+a*T+c*it+l*nt,r[4]=o*N+a*F+c*st+l*pt,r[8]=o*U+a*X+c*ht+l*bt,r[12]=o*E+a*Z+c*Et+l*Rt,r[1]=u*C+h*T+f*it+d*nt,r[5]=u*N+h*F+f*st+d*pt,r[9]=u*U+h*X+f*ht+d*bt,r[13]=u*E+h*Z+f*Et+d*Rt,r[2]=m*C+g*T+x*it+p*nt,r[6]=m*N+g*F+x*st+p*pt,r[10]=m*U+g*X+x*ht+p*bt,r[14]=m*E+g*Z+x*Et+p*Rt,r[3]=S*C+y*T+M*it+I*nt,r[7]=S*N+y*F+M*st+I*pt,r[11]=S*U+y*X+M*ht+I*bt,r[15]=S*E+y*Z+M*Et+I*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],S=h*x*l-g*f*l+g*c*d-a*x*d-h*c*p+a*f*p,y=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,M=u*g*l-m*h*l+m*a*d-o*g*d-u*a*p+o*h*p,I=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,C=e*S+n*y+s*M+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/C;return t[0]=S*N,t[1]=(g*f*r-h*x*r-g*s*d+n*x*d+h*s*p-n*f*p)*N,t[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*p+n*c*p)*N,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*N,t[4]=y*N,t[5]=(u*x*r-m*f*r+m*s*d-e*x*d-u*s*p+e*f*p)*N,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*p-e*c*p)*N,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*N,t[8]=M*N,t[9]=(m*h*r-u*g*r-m*n*d+e*g*d+u*n*p-e*h*p)*N,t[10]=(o*g*r-m*a*r+m*n*l-e*g*l-o*n*p+e*a*p)*N,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*N,t[12]=I*N,t[13]=(u*g*s-m*h*s+m*n*f-e*g*f-u*n*x+e*h*x)*N,t[14]=(m*a*s-o*g*s-m*n*c+e*g*c+o*n*x-e*a*x)*N,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,g=o*u,x=o*h,p=a*h,S=c*l,y=c*u,M=c*h,I=n.x,C=n.y,N=n.z;return s[0]=(1-(g+p))*I,s[1]=(d+M)*I,s[2]=(m-y)*I,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(m+y)*N,s[9]=(x-S)*N,s[10]=(1-(f+g))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),a=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const l=1/r,u=1/o,h=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Jn,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Jn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===vr)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new B,Wn=new Ee,Cd=new B(0,0,0),Pd=new B(1,1,1),Ci=new B,Xr=new B,Cn=new B,pu=new Ee,mu=new Gs;class kn{constructor(t=0,e=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dd=0;const gu=new B,_s=new Gs,fi=new Ee,qr=new B,Ks=new B,Id=new B,Ld=new Gs,xu=new B(1,0,0),_u=new B(0,1,0),vu=new B(0,0,1),Mu={type:"added"},Ud={type:"removed"},vs={type:"childadded",child:null},ml={type:"childremoved",child:null};class qe extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new B,e=new kn,n=new Gs,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new me}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ks,qr,this.up):fi.lookAt(qr,Ks,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(fi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ud),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}qe.DEFAULT_UP=new B(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new B,di=new B,gl=new B,pi=new B,Ms=new B,Ss=new B,Su=new B,xl=new B,_l=new B,vl=new B,Ml=new Ue,Sl=new Ue,yl=new Ue;class bn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),di.subVectors(n,e),gl.subVectors(t,e);const o=Xn.dot(Xn),a=Xn.dot(di),c=Xn.dot(gl),l=di.dot(di),u=di.dot(gl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ml.setScalar(0),Sl.setScalar(0),yl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),yl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(Sl,r.y),o.addScaledVector(yl,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),di.subVectors(t,e),Xn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Xn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ms.subVectors(s,n),Ss.subVectors(r,n),xl.subVectors(t,n);const c=Ms.dot(xl),l=Ss.dot(xl);if(c<=0&&l<=0)return e.copy(n);_l.subVectors(t,s);const u=Ms.dot(_l),h=Ss.dot(_l);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ms,o);vl.subVectors(t,r);const d=Ms.dot(vl),m=Ss.dot(vl);if(m>=0&&d<=m)return e.copy(r);const g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ss,a);const x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return Su.subVectors(r,s),a=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(Su,a);const p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(Ms,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function El(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Rc(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return be.workingToColorSpace(dn.copy(this),t),Math.round(ve(dn.r*255,0,255))*65536+Math.round(ve(dn.g*255,0,255))*256+Math.round(ve(dn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(dn.copy(this),e);const n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ve){be.workingToColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,s=dn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Yr);const n=pr(Pi.h,Yr.h,e),s=pr(Pi.s,Yr.s,e),r=pr(Pi.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Qt;Qt.NAMES=cf;let Nd=0;class Qn extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ts,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=No,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uo&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pn extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new B,jr=new At;let zd=0;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class Pc extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dc extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fd=0;const Fn=new Ee,bl=new qe,ys=new B,Pn=new Kn,Qs=new Kn,nn=new B;class Fe extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?Dc:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Pn.min,Qs.min),Pn.expandByPoint(nn),nn.addVectors(Pn.max,Qs.max),Pn.expandByPoint(nn)):(Pn.expandByPoint(Qs.min),Pn.expandByPoint(Qs.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(t,l),nn.add(ys)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new B,c[U]=new B;const l=new B,u=new B,h=new B,f=new At,d=new At,m=new At,g=new B,x=new B;function p(U,E,T){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(F),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(F),a[U].add(g),a[E].add(g),a[T].add(g),c[U].add(x),c[E].add(x),c[T].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,E=S.length;U<E;++U){const T=S[U],F=T.start,X=T.count;for(let Z=F,it=F+X;Z<it;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const y=new B,M=new B,I=new B,C=new B;function N(U){I.fromBufferAttribute(s,U),C.copy(I);const E=a[U];y.copy(E),y.sub(I.multiplyScalar(I.dot(E))).normalize(),M.crossVectors(C,E);const F=M.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,F)}for(let U=0,E=S.length;U<E;++U){const T=S[U],F=T.start,X=T.count;for(let Z=F,it=F+X;Z<it;Z+=3)N(t.getX(Z+0)),N(t.getX(Z+1)),N(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new un(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yu=new Ee,Wi=new Cr,Zr=new Vi,Eu=new B,Jr=new B,$r=new B,Kr=new B,Tl=new B,Qr=new B,bu=new B,to=new B;class Jt extends qe{constructor(t=new Fe,e=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Tl.fromBufferAttribute(h,t),o?Qr.addScaledVector(Tl,u):Qr.addScaledVector(Tl.sub(e),u))}e.add(Qr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Zr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Zr,Eu)===null||Wi.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=a.getX(M),N=a.getX(M+1),U=a.getX(M+2);s=eo(this,p,t,n,l,u,h,C,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=a.getX(x),y=a.getX(x+1),M=a.getX(x+2);s=eo(this,o,t,n,l,u,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){const x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=M,N=M+1,U=M+2;s=eo(this,p,t,n,l,u,h,C,N,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){const S=x,y=x+1,M=x+2;s=eo(this,o,t,n,l,u,h,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function Od(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;to.copy(a),to.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(to);return l<e.near||l>e.far?null:{distance:l,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Jr),i.getVertexPosition(c,$r),i.getVertexPosition(l,Kr);const u=Od(i,t,e,n,Jr,$r,Kr,bu);if(u){const h=new B;bn.getBarycoord(bu,Jr,$r,Kr,h),s&&(u.uv=bn.getInterpolatedAttribute(s,a,c,l,h,new At)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,c,l,h,new At)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new B,materialIndex:0};bn.getNormal(Jr,$r,Kr,f.normal),u.face=f,u.barycoord=h}return u}class ti extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(h,2));function m(g,x,p,S,y,M,I,C,N,U,E){const T=M/N,F=I/U,X=M/2,Z=I/2,it=C/2,st=N+1,ht=U+1;let Et=0,nt=0;const pt=new B;for(let bt=0;bt<ht;bt++){const Rt=bt*F-Z;for(let mt=0;mt<st;mt++){const yt=mt*T-X;pt[g]=yt*S,pt[x]=Rt*y,pt[p]=it,l.push(pt.x,pt.y,pt.z),pt[g]=0,pt[x]=0,pt[p]=C>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(mt/N),h.push(1-bt/U),Et+=1}}for(let bt=0;bt<U;bt++)for(let Rt=0;Rt<N;Rt++){const mt=f+Rt+st*bt,yt=f+Rt+st*(bt+1),kt=f+(Rt+1)+st*(bt+1),Nt=f+(Rt+1)+st*bt;c.push(mt,yt,Nt),c.push(yt,kt,Nt),nt+=6}a.addGroup(d,nt,E),d+=nt,f+=Et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){const t={};for(let e=0;e<i.length;e++){const n=Bs(i[e]);for(const s in n)t[s]=n[s]}return t}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}const Zn={clone:Bs,merge:xn};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ic extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new B,Tu=new At,wu=new At;class Ln extends Ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,wu),e.subVectors(wu,Tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,bs=1;class hf extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ln(Es,bs,t,e);s.layers=this.layers,this.add(s);const r=new Ln(Es,bs,t,e);r.layers=this.layers,this.add(r);const o=new Ln(Es,bs,t,e);o.layers=this.layers,this.add(o);const a=new Ln(Es,bs,t,e);a.layers=this.layers,this.add(a);const c=new Ln(Es,bs,t,e);c.layers=this.layers,this.add(c);const l=new Ln(Es,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lc extends cn{constructor(t=[],e=ss,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ff extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:sn});r.uniforms.tEquirect.value=e;const o=new Jt(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=Nn),new hf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ze extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hd={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const x=e.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Wa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new Wa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Uc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new Uc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class df extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new B;class yr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class mf extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const tr=new B,ws=new B,As=new B,Rs=new At,er=new At,gf=new Ee,no=new B,nr=new B,io=new B,Au=new At,wl=new At,Ru=new At;class Gd extends qe{constructor(t=new mf){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new yr(n,3,0,!1)),Ts.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new At(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-As.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;so(no.set(-.5,-.5,0),As,o,ws,s,r),so(nr.set(.5,-.5,0),As,o,ws,s,r),so(io.set(.5,.5,0),As,o,ws,s,r),Au.set(0,0),wl.set(1,0),Ru.set(1,1);let a=t.ray.intersectTriangle(no,nr,io,!1,tr);if(a===null&&(so(nr.set(-.5,.5,0),As,o,ws,s,r),wl.set(0,1),a=t.ray.intersectTriangle(no,io,nr,!1,tr),a===null))return;const c=t.ray.origin.distanceTo(tr);c<t.near||c>t.far||e.push({distance:c,point:tr.clone(),uv:bn.getInterpolation(tr,no,nr,io,Au,wl,Ru,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function so(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(er.x=r*Rs.x-s*Rs.y,er.y=s*Rs.x+r*Rs.y):er.copy(Rs),i.copy(t),i.x+=er.x,i.y+=er.y,i.applyMatrix4(gf)}class Ws extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,u=mn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tc extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new Ee,Cu=new Ee,ro=[],Pu=new Kn,Wd=new Ee,ir=new Jt,sr=new Vi;class Nc extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),Pu.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Pu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),sr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Cu.multiplyMatrices(n,Cs),ir.matrixWorld=Cu,ir.raycast(t,ro);for(let o=0,a=ro.length;o<a;o++){const c=ro[o];c.instanceId=r,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Oa,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Al=new B,Xd=new B,qd=new me;class Li{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Al.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new Vi,Yd=new At(.5,.5),oo=new B;class Xa{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],y=r[13],M=r[14],I=r[15];if(s[0].setComponents(l-o,d-u,p-m,I-S).normalize(),s[1].setComponents(l+o,d+u,p+m,I+S).normalize(),s[2].setComponents(l+a,d+h,p+g,I+y).normalize(),s[3].setComponents(l-a,d-h,p-g,I-y).normalize(),n)s[4].setComponents(c,f,x,M).normalize(),s[5].setComponents(l-c,d-f,p-x,I-M).normalize();else if(s[4].setComponents(l-c,d-f,p-x,I-M).normalize(),e===Jn)s[5].setComponents(l+c,d+f,p+x,I+M).normalize();else if(e===vr)s[5].setComponents(c,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=Yd.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pr extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ba=new B,Ta=new B,Du=new Ee,rr=new Cr,ao=new Vi,Rl=new B,Iu=new B;class xf extends qe{constructor(t=new Fe,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ta);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;Du.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=u.getX(g),S=u.getX(g+1),y=lo(this,t,rr,c,p,S,g);y&&e.push(y)}if(this.isLineLoop){const g=u.getX(m-1),x=u.getX(d),p=lo(this,t,rr,c,g,x,m-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){const p=lo(this,t,rr,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=lo(this,t,rr,c,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(ba,Ta,Rl,Iu)>n)return;Rl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Lu=new B,Uu=new B;class qa extends xf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Uu);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zc extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nu=new Ee,ec=new Cr,co=new Vi,uo=new B;class _f extends qe{constructor(t=new Fe,e=new zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Nu.copy(s).invert(),ec.copy(t.ray).applyMatrix4(Nu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){const x=l.getX(m);uo.fromBufferAttribute(h,x),zu(uo,x,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)uo.fromBufferAttribute(h,m),zu(uo,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zu(i,t,e,n,s,r,o){const a=ec.distanceSqToPoint(i);if(a<e){const c=new B;ec.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Un extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ya extends cn{constructor(t,e,n=Fi,s,r,o,a=mn,c=mn,l,u=Os,h=1){if(u!==Os&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fc extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oc extends Fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,m=n*2+r,g=s+1,x=new B,p=new B;for(let S=0;S<=m;S++){let y=0,M=0,I=0,C=0;if(S<=n){const E=S/n,T=E*Math.PI/2;M=-u-t*Math.cos(T),I=t*Math.sin(T),C=-t*Math.cos(T),y=E*h}else if(S<=n+r){const E=(S-n)/r;M=-u+E*e,I=t,C=0,y=h+E*f}else{const E=(S-n-r)/n,T=E*Math.PI/2;M=u+t*Math.sin(T),I=t*Math.cos(T),C=t*Math.sin(T),y=h+f+E*h}const N=Math.max(0,Math.min(1,y/d));let U=0;S===0?U=.5/s:S===m&&(U=-.5/s);for(let E=0;E<=s;E++){const T=E/s,F=T*Math.PI*2,X=Math.sin(F),Z=Math.cos(F);p.x=-I*Z,p.y=M,p.z=I*X,a.push(p.x,p.y,p.z),x.set(-I*Z,C,I*X),x.normalize(),c.push(x.x,x.y,x.z),l.push(T+U,N)}if(S>0){const E=(S-1)*g;for(let T=0;T<s;T++){const F=E+T,X=E+T+1,Z=S*g+T,it=S*g+T+1;o.push(F,X,Z),o.push(X,it,Z)}}}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Er extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new B,u=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class En extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const g=[],x=n/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function S(){const M=new B,I=new B;let C=0;const N=(e-t)/n;for(let U=0;U<=r;U++){const E=[],T=U/r,F=T*(e-t)+t;for(let X=0;X<=s;X++){const Z=X/s,it=Z*c+a,st=Math.sin(it),ht=Math.cos(it);I.x=F*st,I.y=-T*n+x,I.z=F*ht,h.push(I.x,I.y,I.z),M.set(st,N,ht).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-T),E.push(m++)}g.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){const T=g[E][U],F=g[E+1][U],X=g[E+1][U+1],Z=g[E][U+1];(t>0||E!==0)&&(u.push(T,F,Z),C+=3),(e>0||E!==r-1)&&(u.push(F,X,Z),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const I=m,C=new At,N=new B;let U=0;const E=M===!0?t:e,T=M===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,x*T,0),f.push(0,T,0),d.push(.5,.5),m++;const F=m;for(let X=0;X<=s;X++){const it=X/s*c+a,st=Math.cos(it),ht=Math.sin(it);N.x=E*ht,N.y=x*T,N.z=E*st,h.push(N.x,N.y,N.z),f.push(0,T,0),C.x=st*.5+.5,C.y=ht*.5*T+.5,d.push(C.x,C.y),m++}for(let X=0;X<s;X++){const Z=I+X,it=F+X;M===!0?u.push(it,it+1,Z):u.push(it+1,it,Z),U+=3}l.addGroup(p,U,M===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ui extends En{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ui(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dr extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new B,M=new B,I=new B;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],M),d(e[C+2],I),c(y,M,I,S)}function c(S,y,M,I){const C=I+1,N=[];for(let U=0;U<=C;U++){N[U]=[];const E=S.clone().lerp(M,U/C),T=y.clone().lerp(M,U/C),F=C-U;for(let X=0;X<=F;X++)X===0&&U===C?N[U][X]=E:N[U][X]=E.clone().lerp(T,X/F)}for(let U=0;U<C;U++)for(let E=0;E<2*(C-U)-1;E++){const T=Math.floor(E/2);E%2===0?(f(N[U][T+1]),f(N[U+1][T]),f(N[U][T])):(f(N[U][T+1]),f(N[U+1][T+1]),f(N[U+1][T]))}}function l(S){const y=new B;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(S),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const S=new B;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const M=x(S)/2/Math.PI+.5,I=p(S)/Math.PI+.5;o.push(M,1-I)}m(),h()}function h(){for(let S=0;S<o.length;S+=6){const y=o[S+0],M=o[S+2],I=o[S+4],C=Math.max(y,M,I),N=Math.min(y,M,I);C>.9&&N<.1&&(y<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const M=S*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const S=new B,y=new B,M=new B,I=new B,C=new At,N=new At,U=new At;for(let E=0,T=0;E<r.length;E+=9,T+=6){S.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),C.set(o[T+0],o[T+1]),N.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),I.copy(S).add(y).add(M).divideScalar(3);const F=x(I);g(C,T+0,S,F),g(N,T+2,y,F),g(U,T+4,M,F)}}function g(S,y,M,I){I<0&&S.x===1&&(o[y]=S.x-1),M.x===0&&M.z===0&&(o[y]=I/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.vertices,t.indices,t.radius,t.details)}}const ho=new B,fo=new B,Cl=new B,po=new bn;class jd extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Us*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:g,b:x,c:p}=po;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),po.getNormal(Cl),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=h[S],I=h[y],C=po[u[S]],N=po[u[y]],U=`${M}_${I}`,E=`${I}_${M}`;E in f&&f[E]?(Cl.dot(f[E].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(N.x,N.y,N.z)),f[E]=null):U in f||(f[U]={index0:l[S],index1:l[y],normal:Cl.clone()})}}for(const m in f)if(f[m]){const{index0:g,index1:x}=f[m];ho.fromBufferAttribute(a,g),fo.fromBufferAttribute(a,x),d.push(ho.x,ho.y,ho.z),d.push(fo.x,fo.y,fo.z)}this.setAttribute("position",new ge(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,s=[],r=[],o=[],a=new B,c=new Ee;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ja extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vf extends ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const mo=new B,Pl=new Bc,Dl=new Bc,Il=new Bc;class Mf extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Pl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,x),Dl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,x),Il.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Dl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Il.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Pl.calc(c),Dl.calc(c),Il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Fu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Zd(i,t){const e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function mr(i,t,e,n){return Zd(i,t)+Jd(i,e)+$d(i,n)}function Kd(i,t){const e=1-i;return e*e*e*t}function Qd(i,t){const e=1-i;return 3*e*e*i*t}function tp(i,t){return 3*(1-i)*i*i*t}function ep(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Kd(i,t)+Qd(i,e)+tp(i,n)+ep(i,s)}class Vc extends ei{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends ei{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(gr(t,s.x,r.x,o.x,a.x),gr(t,s.y,r.y,o.y,a.y),gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kc extends ei{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends ei{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hc extends ei{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends ei{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wc extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,c.x,l.x,u.x,h.x),Fu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new At().fromArray(s))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:Mf,CubicBezierCurve:Vc,CubicBezierCurve3:Sf,EllipseCurve:ja,LineCurve:kc,LineCurve3:yf,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Gc,SplineCurve:Wc});class Ef extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}}class Aa extends Ef{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new kc(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hc(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Vc(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Wc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new ja(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class es extends Aa{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Aa().fromJSON(s))}return this}}function np(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=bf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ap(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return br(r,o,e,a,c,l,0),o}function bf(i,t,e,n,s){let r;if(s===_p(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ou(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ou(o/n|0,i[o],i[o+1],r);return r&&Vs(r,r.next)&&(wr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Ge(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?sp(i,n,s,r):ip(i)){t.push(c.i,i.i,l.i),wr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rp(ls(i),t),br(i,t,e,n,s,r,2)):o===2&&op(i,t,e,n,s,r):br(ls(i),t,e,n,s,r,1);break}}}function ip(i){const t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&lr(s,a,r,c,o,l,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),g=Math.max(a,c,l),x=Math.max(u,h,f),p=nc(d,m,t,e,n),S=nc(g,x,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&lr(a,u,c,h,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&lr(a,u,c,h,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&lr(a,u,c,h,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&lr(a,u,c,h,l,f,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Vs(n,s)&&wf(n,e,e.next,s)&&Tr(n,s)&&Tr(s,n)&&(t.push(n.i,e.i,s.i),wr(e),wr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function op(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mp(o,a)){let c=Af(o,a);o=ls(o,o.next),c=ls(c,c.next),br(o,t,e,n,s,r,0),br(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ap(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=bf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(pp(l))}s.sort(lp);for(let r=0;r<s.length;r++)e=cp(s[r],e);return e}function lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cp(i,t){const e=up(i,t);if(!e)return t;const n=Af(e,i);return ls(n,n.next),ls(e,e.next)}function up(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Tf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Tr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&hp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function hp(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function fp(i,t,e,n){let s=i;do s.z===0&&(s.z=nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Tf(i,t,e,n,s,r,o,a)}function mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gp(i,t)&&(Tr(i,t)&&Tr(t,i)&&xp(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Vs(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function wf(i,t,e,n){const s=xo(Ge(i,t,e)),r=xo(Ge(i,t,n)),o=xo(Ge(e,n,i)),a=xo(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&go(i,e,t)||r===0&&go(i,n,t)||o===0&&go(e,i,n)||a===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function gp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function xp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){const e=ic(i.i,i.x,i.y),n=ic(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(i,t,e,n){const s=ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vp{static triangulate(t,e,n=2){return np(t,e,n)}}class Qi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Bu(t),Vu(n,t);let o=t.length;e.forEach(Bu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Vu(n,e[c]);const a=vp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zi extends Fe{constructor(t=new es([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mp;let y,M=!1,I,C,N,U;p&&(y=p.getSpacedPoints(u),M=!0,f=!1,I=p.computeFrenetFrames(u,!1),C=new B,N=new B,U=new B),f||(x=0,d=0,m=0,g=0);const E=a.extractPoints(l);let T=E.shape;const F=E.holes;if(!Qi.isClockWise(T)){T=T.reverse();for(let vt=0,ft=F.length;vt<ft;vt++){const dt=F[vt];Qi.isClockWise(dt)&&(F[vt]=dt.reverse())}}function Z(vt){const dt=10000000000000001e-36;let xt=vt[0];for(let _t=1;_t<=vt.length;_t++){const wt=_t%vt.length,Pt=vt[wt],ie=Pt.x-xt.x,ee=Pt.y-xt.y,P=ie*ie+ee*ee,b=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(xt.x),Math.abs(xt.y)),Q=dt*b*b;if(P<=Q){vt.splice(wt,1),_t--;continue}xt=Pt}}Z(T),F.forEach(Z);const it=F.length,st=T;for(let vt=0;vt<it;vt++){const ft=F[vt];T=T.concat(ft)}function ht(vt,ft,dt){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(ft,dt)}const Et=T.length;function nt(vt,ft,dt){let xt,_t,wt;const Pt=vt.x-ft.x,ie=vt.y-ft.y,ee=dt.x-vt.x,P=dt.y-vt.y,b=Pt*Pt+ie*ie,Q=Pt*P-ie*ee;if(Math.abs(Q)>Number.EPSILON){const D=Math.sqrt(b),tt=Math.sqrt(ee*ee+P*P),q=ft.x-ie/D,A=ft.y+Pt/D,L=dt.x-P/tt,k=dt.y+ee/tt,V=((L-q)*P-(k-A)*ee)/(Pt*P-ie*ee);xt=q+Pt*V-vt.x,_t=A+ie*V-vt.y;const R=xt*xt+_t*_t;if(R<=2)return new At(xt,_t);wt=Math.sqrt(R/2)}else{let D=!1;Pt>Number.EPSILON?ee>Number.EPSILON&&(D=!0):Pt<-Number.EPSILON?ee<-Number.EPSILON&&(D=!0):Math.sign(ie)===Math.sign(P)&&(D=!0),D?(xt=-ie,_t=Pt,wt=Math.sqrt(b)):(xt=Pt,_t=ie,wt=Math.sqrt(b/2))}return new At(xt/wt,_t/wt)}const pt=[];for(let vt=0,ft=st.length,dt=ft-1,xt=vt+1;vt<ft;vt++,dt++,xt++)dt===ft&&(dt=0),xt===ft&&(xt=0),pt[vt]=nt(st[vt],st[dt],st[xt]);const bt=[];let Rt,mt=pt.concat();for(let vt=0,ft=it;vt<ft;vt++){const dt=F[vt];Rt=[];for(let xt=0,_t=dt.length,wt=_t-1,Pt=xt+1;xt<_t;xt++,wt++,Pt++)wt===_t&&(wt=0),Pt===_t&&(Pt=0),Rt[xt]=nt(dt[xt],dt[wt],dt[Pt]);bt.push(Rt),mt=mt.concat(Rt)}let yt;if(x===0)yt=Qi.triangulateShape(st,F);else{const vt=[],ft=[];for(let dt=0;dt<x;dt++){const xt=dt/x,_t=d*Math.cos(xt*Math.PI/2),wt=m*Math.sin(xt*Math.PI/2)+g;for(let Pt=0,ie=st.length;Pt<ie;Pt++){const ee=ht(st[Pt],pt[Pt],wt);gt(ee.x,ee.y,-_t),xt===0&&vt.push(ee)}for(let Pt=0,ie=it;Pt<ie;Pt++){const ee=F[Pt];Rt=bt[Pt];const P=[];for(let b=0,Q=ee.length;b<Q;b++){const D=ht(ee[b],Rt[b],wt);gt(D.x,D.y,-_t),xt===0&&P.push(D)}xt===0&&ft.push(P)}}yt=Qi.triangulateShape(vt,ft)}const kt=yt.length,Nt=m+g;for(let vt=0;vt<Et;vt++){const ft=f?ht(T[vt],mt[vt],Nt):T[vt];M?(N.copy(I.normals[0]).multiplyScalar(ft.x),C.copy(I.binormals[0]).multiplyScalar(ft.y),U.copy(y[0]).add(N).add(C),gt(U.x,U.y,U.z)):gt(ft.x,ft.y,0)}for(let vt=1;vt<=u;vt++)for(let ft=0;ft<Et;ft++){const dt=f?ht(T[ft],mt[ft],Nt):T[ft];M?(N.copy(I.normals[vt]).multiplyScalar(dt.x),C.copy(I.binormals[vt]).multiplyScalar(dt.y),U.copy(y[vt]).add(N).add(C),gt(U.x,U.y,U.z)):gt(dt.x,dt.y,h/u*vt)}for(let vt=x-1;vt>=0;vt--){const ft=vt/x,dt=d*Math.cos(ft*Math.PI/2),xt=m*Math.sin(ft*Math.PI/2)+g;for(let _t=0,wt=st.length;_t<wt;_t++){const Pt=ht(st[_t],pt[_t],xt);gt(Pt.x,Pt.y,h+dt)}for(let _t=0,wt=F.length;_t<wt;_t++){const Pt=F[_t];Rt=bt[_t];for(let ie=0,ee=Pt.length;ie<ee;ie++){const P=ht(Pt[ie],Rt[ie],xt);M?gt(P.x,P.y+y[u-1].y,y[u-1].x+dt):gt(P.x,P.y,h+dt)}}}lt(),ut();function lt(){const vt=s.length/3;if(f){let ft=0,dt=Et*ft;for(let xt=0;xt<kt;xt++){const _t=yt[xt];Dt(_t[2]+dt,_t[1]+dt,_t[0]+dt)}ft=u+x*2,dt=Et*ft;for(let xt=0;xt<kt;xt++){const _t=yt[xt];Dt(_t[0]+dt,_t[1]+dt,_t[2]+dt)}}else{for(let ft=0;ft<kt;ft++){const dt=yt[ft];Dt(dt[2],dt[1],dt[0])}for(let ft=0;ft<kt;ft++){const dt=yt[ft];Dt(dt[0]+Et*u,dt[1]+Et*u,dt[2]+Et*u)}}n.addGroup(vt,s.length/3-vt,0)}function ut(){const vt=s.length/3;let ft=0;Ct(st,ft),ft+=st.length;for(let dt=0,xt=F.length;dt<xt;dt++){const _t=F[dt];Ct(_t,ft),ft+=_t.length}n.addGroup(vt,s.length/3-vt,1)}function Ct(vt,ft){let dt=vt.length;for(;--dt>=0;){const xt=dt;let _t=dt-1;_t<0&&(_t=vt.length-1);for(let wt=0,Pt=u+x*2;wt<Pt;wt++){const ie=Et*wt,ee=Et*(wt+1),P=ft+xt+ie,b=ft+_t+ie,Q=ft+_t+ee,D=ft+xt+ee;qt(P,b,Q,D)}}}function gt(vt,ft,dt){c.push(vt),c.push(ft),c.push(dt)}function Dt(vt,ft,dt){ue(vt),ue(ft),ue(dt);const xt=s.length/3,_t=S.generateTopUV(n,s,xt-3,xt-2,xt-1);O(_t[0]),O(_t[1]),O(_t[2])}function qt(vt,ft,dt,xt){ue(vt),ue(ft),ue(xt),ue(ft),ue(dt),ue(xt);const _t=s.length/3,wt=S.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);O(wt[0]),O(wt[1]),O(wt[3]),O(wt[1]),O(wt[2]),O(wt[3])}function ue(vt){s.push(c[vt*3+0]),s.push(c[vt*3+1]),s.push(c[vt*3+2])}function O(vt){r.push(vt.x),r.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new zi(n,t.options)}}const Mp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new At(r,o),new At(a,c),new At(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-h),new At(f,1-m),new At(g,1-p)]:[new At(a,1-c),new At(u,1-h),new At(d,1-m),new At(x,1-p)]}};function Sp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Za extends Dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Xc extends Dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class an extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],m=[],g=[],x=[];for(let p=0;p<u;p++){const S=p*f-o;for(let y=0;y<l;y++){const M=y*h-r;m.push(M,-S,0),g.push(0,0,1),x.push(y/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,M=S+l*(p+1),I=S+1+l*(p+1),C=S+1+l*p;d.push(y,M,C),d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ja extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/s,d=new B,m=new At;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){const p=r+x/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let g=0;g<s;g++){const x=g*(n+1);for(let p=0;p<n;p++){const S=p+x,y=S,M=S+n+1,I=S+n+2,C=S+1;a.push(y,M,C),a.push(M,I,C)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ks extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new B,f=new B,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const C=I/e;h.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(C+M,1-y),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=u[p][S+1],M=u[p][S],I=u[p+1][S],C=u[p+1][S+1];(p!==0||o>0)&&d.push(y,M,C),(p!==n-1||c<Math.PI)&&d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $a extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const g=m/s*r,x=d/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(g),h.y=(t+e*Math.cos(x))*Math.sin(g),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(g,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qc extends Fe{constructor(t=new Gc(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new B,c=new B,l=new At;let u=new B;const h=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function g(){for(let y=0;y<e;y++)x(y);x(r===!1?e:0),S(),p()}function x(y){u=t.getPointAt(y/e,u);const M=o.normals[y],I=o.binormals[y];for(let C=0;C<=s;C++){const N=C/s*Math.PI*2,U=Math.sin(N),E=-Math.cos(N);c.x=E*M.x+U*I.x,c.y=E*M.y+U*I.y,c.z=E*M.z+U*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const I=(s+1)*(y-1)+(M-1),C=(s+1)*y+(M-1),N=(s+1)*y+M,U=(s+1)*(y-1)+M;m.push(I,C,U),m.push(C,N,U)}}function S(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qc(new wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Rf extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ai extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cf extends Qn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Pf extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Df extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ka extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yp extends Ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ll=new Ee,ku=new B,Hu=new B;class Lf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gu=new Ee,or=new B,Ul=new B;class Ep extends Lf{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),Ul.copy(n.position),Ul.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ul),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,n.coordinateSystem,n.reversedDepth)}}class Yc extends Ka{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ep}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qa extends Ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bp extends Lf{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Uf extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Nf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Wu=new Ee;class wp{constructor(t,e,n=0,s=1/0){this.ray=new Cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sc(t[s],this,n,e);return n.sort(Xu),n}}function Xu(i,t){return i.distance-t.distance}function sc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)sc(r[o],t,e,!0)}}class Ap{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rp extends qa{constructor(t=10,e=10,n=4473924,s=8947848){n=new Qt(n),s=new Qt(s);const r=e/2,o=t/e,a=t/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=e;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);const g=f===r?n:s;g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3}const u=new Fe;u.setAttribute("position",new ge(c,3)),u.setAttribute("color",new ge(l,3));const h=new Pr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const _o=new Kn;class Cp extends qa{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Fe;r.setIndex(new un(n,1)),r.setAttribute("position",new un(s,3)),super(r,new Pr({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_o.setFromObject(this.object),_o.isEmpty())return;const t=_o.min,e=_o.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pp extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function qu(i,t,e,n){const s=Dp(n);switch(e){case bc:return i*t;case Oa:return i*t/s.components*s.byteLength;case Ba:return i*t/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xa:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case Vn:case Mc:return{byteLength:1,components:1};case Fs:case Sc:case zn:return{byteLength:2,components:1};case za:case Fa:return{byteLength:2,components:4};case Fi:case Na:case Bn:return{byteLength:4,components:1};case yc:case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Lp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:um,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Em,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:km,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:Qm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:y0,specularmap_pars_fragment:E0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:D0,background_vert:I0,background_frag:L0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:z0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:V0,distanceRGBA_frag:k0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:j0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:Q0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:ug,sprite_frag:hg},Gt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Yn={basic:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:xn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:xn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:xn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:xn([Gt.points,Gt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:xn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:xn([Gt.common,Gt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:xn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:xn([Gt.sprite,Gt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:xn([Gt.common,Gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:xn([Gt.lights,Gt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Yn.physical={uniforms:xn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const vo={r:0,b:0,g:0},qi=new kn,fg=new Ee;function dg(i,t,e,n,s,r,o){const a=new Qt(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function g(y){let M=!1;const I=m(y);I===null?p(a,c):I&&I.isColor&&(p(I,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){const I=m(M);I&&(I.isCubeTexture||I.mapping===Ar)?(u===void 0&&(u=new Jt(new ti(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Bs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,N,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(qi)),u.material.toneMapped=be.getTransfer(I.colorSpace)!==De,(h!==I||f!==I.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=I,f=I.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Jt(new an(2,2),new Xe({name:"BackgroundMaterial",uniforms:Bs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=be.getTransfer(I.colorSpace)!==De,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(vo,uf(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,M,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:x,dispose:S}}function pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(T,F,X,Z,it){let st=!1;const ht=h(Z,X,F);r!==ht&&(r=ht,l(r.object)),st=d(T,Z,X,it),st&&m(T,Z,X,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,M(T,F,X,Z),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function h(T,F,X){const Z=X.wireframe===!0;let it=n[T.id];it===void 0&&(it={},n[T.id]=it);let st=it[F.id];st===void 0&&(st={},it[F.id]=st);let ht=st[Z];return ht===void 0&&(ht=f(c()),st[Z]=ht),ht}function f(T){const F=[],X=[],Z=[];for(let it=0;it<e;it++)F[it]=0,X[it]=0,Z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:Z,object:T,attributes:{},index:null}}function d(T,F,X,Z){const it=r.attributes,st=F.attributes;let ht=0;const Et=X.getAttributes();for(const nt in Et)if(Et[nt].location>=0){const bt=it[nt];let Rt=st[nt];if(Rt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Rt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Rt=T.instanceColor)),bt===void 0||bt.attribute!==Rt||Rt&&bt.data!==Rt.data)return!0;ht++}return r.attributesNum!==ht||r.index!==Z}function m(T,F,X,Z){const it={},st=F.attributes;let ht=0;const Et=X.getAttributes();for(const nt in Et)if(Et[nt].location>=0){let bt=st[nt];bt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(bt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(bt=T.instanceColor));const Rt={};Rt.attribute=bt,bt&&bt.data&&(Rt.data=bt.data),it[nt]=Rt,ht++}r.attributes=it,r.attributesNum=ht,r.index=Z}function g(){const T=r.newAttributes;for(let F=0,X=T.length;F<X;F++)T[F]=0}function x(T){p(T,0)}function p(T,F){const X=r.newAttributes,Z=r.enabledAttributes,it=r.attributeDivisors;X[T]=1,Z[T]===0&&(i.enableVertexAttribArray(T),Z[T]=1),it[T]!==F&&(i.vertexAttribDivisor(T,F),it[T]=F)}function S(){const T=r.newAttributes,F=r.enabledAttributes;for(let X=0,Z=F.length;X<Z;X++)F[X]!==T[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function y(T,F,X,Z,it,st,ht){ht===!0?i.vertexAttribIPointer(T,F,X,it,st):i.vertexAttribPointer(T,F,X,Z,it,st)}function M(T,F,X,Z){g();const it=Z.attributes,st=X.getAttributes(),ht=F.defaultAttributeValues;for(const Et in st){const nt=st[Et];if(nt.location>=0){let pt=it[Et];if(pt===void 0&&(Et==="instanceMatrix"&&T.instanceMatrix&&(pt=T.instanceMatrix),Et==="instanceColor"&&T.instanceColor&&(pt=T.instanceColor)),pt!==void 0){const bt=pt.normalized,Rt=pt.itemSize,mt=t.get(pt);if(mt===void 0)continue;const yt=mt.buffer,kt=mt.type,Nt=mt.bytesPerElement,lt=kt===i.INT||kt===i.UNSIGNED_INT||pt.gpuType===Na;if(pt.isInterleavedBufferAttribute){const ut=pt.data,Ct=ut.stride,gt=pt.offset;if(ut.isInstancedInterleavedBuffer){for(let Dt=0;Dt<nt.locationSize;Dt++)p(nt.location+Dt,ut.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<nt.locationSize;Dt++)x(nt.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Dt=0;Dt<nt.locationSize;Dt++)y(nt.location+Dt,Rt/nt.locationSize,kt,bt,Ct*Nt,(gt+Rt/nt.locationSize*Dt)*Nt,lt)}else{if(pt.isInstancedBufferAttribute){for(let ut=0;ut<nt.locationSize;ut++)p(nt.location+ut,pt.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ut=0;ut<nt.locationSize;ut++)x(nt.location+ut);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ut=0;ut<nt.locationSize;ut++)y(nt.location+ut,Rt/nt.locationSize,kt,bt,Rt*Nt,Rt/nt.locationSize*ut*Nt,lt)}}else if(ht!==void 0){const bt=ht[Et];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(nt.location,bt);break;case 3:i.vertexAttrib3fv(nt.location,bt);break;case 4:i.vertexAttrib4fv(nt.location,bt);break;default:i.vertexAttrib1fv(nt.location,bt)}}}}S()}function I(){U();for(const T in n){const F=n[T];for(const X in F){const Z=F[X];for(const it in Z)u(Z[it].object),delete Z[it];delete F[X]}delete n[T]}}function C(T){if(n[T.id]===void 0)return;const F=n[T.id];for(const X in F){const Z=F[X];for(const it in Z)u(Z[it].object),delete Z[it];delete F[X]}delete n[T.id]}function N(T){for(const F in n){const X=n[F];if(X[T.id]===void 0)continue;const Z=X[T.id];for(const it in Z)u(Z[it].object),delete Z[it];delete X[T.id]}}function U(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:N,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function mg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Tn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){const U=N===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Vn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Bn&&!U)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:C}}function xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Li,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{const S=r?0:n,y=S*4;let M=p.clippingState||null;c.value=M,M=u(m,f,y,d);for(let I=0;I!==y;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const g=h!==null?h.length:0;let x=null;if(g!==0){if(x=c.value,m!==!0||x===null){const p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=d;y!==g;++y,M+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function _g(i){let t=new WeakMap;function e(o,a){return a===xr?o.mapping=ss:a===Xo&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===xr||a===Xo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ff(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ls=4,Yu=[.125,.215,.35,.446,.526,.582],$i=20,Nl=new Qa,ju=new Qt;let zl=null,Fl=0,Ol=0,Bl=!1;const Ji=(1+Math.sqrt(5))/2,Ps=1/Ji,Zu=[new B(-Ji,Ps,0),new B(Ji,Ps,0),new B(-Ps,0,Ji),new B(Ps,0,Ji),new B(0,Ji,-Ps),new B(0,Ji,Ps),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],vg=new B;class Ra{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=vg}=r;zl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Fl,Ol),this._renderer.xr.enabled=Bl,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:zn,format:Tn,colorSpace:Oi,depthBuffer:!1},s=Ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,n,s,r){const c=new Ln(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ju),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const g=new pn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new Jt(new ti,g);let p=!1;const S=t.background;S?S.isColor&&(g.color.copy(S),t.background=null,p=!0):(g.color.copy(ju),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const I=this._cubeSize;Mo(s,M*I,y>2?I:0,I,I),h.setRenderTarget(s),p&&h.render(x,c),h.render(t,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Nl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(s-r-1)%Zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Jt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):$i;x>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$i}`);const p=[];let S=0;for(let N=0;N<$i;++N){const U=N/g,E=Math.exp(-U*U/2);p.push(E),N===0?S+=E:N<x&&(S+=2*E)}for(let N=0;N<p.length;N++)p[N]=p[N]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const M=this._sizeLods[s],I=3*M*(s>y-Ls?s-y+Ls:0),C=4*(this._cubeSize-M);Mo(e,I,C,3*M,2*M),c.setRenderTarget(e),c.render(h,Nl)}}function Mg(i){const t=[],e=[],n=[];let s=i;const r=i-Ls+1+Yu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ls?c=Yu[o-i+Ls-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),y=new Float32Array(x*m*d),M=new Float32Array(p*m*d);for(let C=0;C<d;C++){const N=C%3*2/3-1,U=C>2?0:-1,E=[N,U,0,N+2/3,U,0,N+2/3,U+1,0,N,U,0,N+2/3,U+1,0,N,U+1,0];S.set(E,g*m*C),y.set(f,x*m*C);const T=[C,C,C,C,C,C];M.set(T,p*m*C)}const I=new Fe;I.setAttribute("position",new un(S,g)),I.setAttribute("uv",new un(y,x)),I.setAttribute("faceIndex",new un(M,p)),t.push(I),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ju(i,t,e){const n=new _n(i,t,e);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sg(i,t,e){const n=new Float32Array($i),s=new B(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function $u(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:sn,depthTest:!1,depthWrite:!1})}function Ku(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sn,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function yg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xr||c===Xo,u=c===ss||c===rs;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ra(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ra(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let y=0,M=S.length;y<M;y+=3){const I=S[y+0],C=S[y+1],N=S[y+2];f.push(I,C,C,N,N,I)}}else if(m!==void 0){const S=m.array;g=m.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const I=y+0,C=y+1,N=y+2;f.push(I,C,C,N,N,I)}}else return;const x=new(sf(f)?Dc:Pc)(f,1);x.version=g;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function h(f,d,m,g){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,t,e){const n=new WeakMap,s=new Ue;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let E=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*I*4*h),N=new Cc(C,M,I,h);N.type=Bn,N.needsUpdate=!0;const U=y*4;for(let T=0;T<h;T++){const F=x[T],X=p[T],Z=S[T],it=M*I*4*T;for(let st=0;st<F.count;st++){const ht=st*U;d===!0&&(s.fromBufferAttribute(F,st),C[it+ht+0]=s.x,C[it+ht+1]=s.y,C[it+ht+2]=s.z,C[it+ht+3]=0),m===!0&&(s.fromBufferAttribute(X,st),C[it+ht+4]=s.x,C[it+ht+5]=s.y,C[it+ht+6]=s.z,C[it+ht+7]=0),g===!0&&(s.fromBufferAttribute(Z,st),C[it+ht+8]=s.x,C[it+ht+9]=s.y,C[it+ht+10]=s.z,C[it+ht+11]=Z.itemSize===4?s.w:1)}}f={count:h,texture:N,size:new At(M,I)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ff=new cn,Qu=new Ya(1,1),Of=new Cc,Bf=new lf,Vf=new Lc,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=th[s];if(r===void 0&&(r=new Float32Array(s),th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),$e(e,n)}}function Ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),$e(e,n)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),$e(e,n)}}function zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Ac,r=Qu):r=Ff,e.setTexture2D(t||r,s)}function Xg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vf,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function jg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Dg;case 35666:return Ig;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return zg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return Vg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function ux(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ff,r[o])}function hx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bf,r[o])}function fx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vf,r[o])}function dx(i,t,e){const n=this.cache,s=t.length,r=tl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function px(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}class mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}}class gx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}}class xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){const n=i.name,s=n.length;for(Vl.lastIndex=0;;){const r=Vl.exec(n),o=Vl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rh(e,l===void 0?new mx(a,i,t):new gx(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new xx(a),rh(e,h)),e=h}}}class Do{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_x(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function oh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vx=37297;let Mx=0;function Sx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ah=new me;function yx(i){be._getMatrix(ah,be.workingColorSpace,i);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Sx(i.getShaderSource(t),a)}else return r}function Ex(i,t){const e=yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,t){let e;switch(t){case dc:e="Linear";break;case pc:e="Reinhard";break;case mc:e="Cineon";break;case Ua:e="ACESFilmic";break;case xc:e="AgX";break;case _c:e="Neutral";break;case gc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const So=new B;function Tx(){be.getLuminanceCoefficients(So);const i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Ax(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function ch(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(Cx,Dx)}const Px=new Map;function Dx(i,t){let e=_e[t];if(e===void 0){const n=Px.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(Ix,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ux(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Fx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case La:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ux(e),l=Nx(e),u=zx(e),h=Fx(e),f=Ox(e),d=wx(e),m=Ax(r),g=s.createProgram();let x,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(x=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Mi?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Tx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=rc(o),o=ch(o,e),o=uh(o,e),a=rc(a),a=ch(a,e),a=uh(a,e),o=hh(o),a=hh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+x+o,M=S+p+a,I=oh(s,s.VERTEX_SHADER,y),C=oh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,I),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function N(F){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(g)||"",Z=s.getShaderInfoLog(I)||"",it=s.getShaderInfoLog(C)||"",st=X.trim(),ht=Z.trim(),Et=it.trim();let nt=!0,pt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,C);else{const bt=lh(s,I,"vertex"),Rt=lh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+bt+`
`+Rt)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(ht===""||Et==="")&&(pt=!1);pt&&(F.diagnostics={runnable:nt,programLog:st,vertexShader:{log:ht,prefix:x},fragmentShader:{log:Et,prefix:p}})}s.deleteShader(I),s.deleteShader(C),U=new Do(s,g),E=Rx(s,g)}let U;this.getUniforms=function(){return U===void 0&&N(this),U};let E;this.getAttributes=function(){return E===void 0&&N(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,vx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=C,this}let Vx=0;class kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hx(t),e.set(t,n)),n}}class Hx{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}}function Gx(i,t,e,n,s,r,o){const a=new Ga,c=new kx,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function x(E,T,F,X,Z){const it=X.fog,st=Z.geometry,ht=E.isMeshStandardMaterial?X.environment:null,Et=(E.isMeshStandardMaterial?e:t).get(E.envMap||ht),nt=Et&&Et.mapping===Ar?Et.image.height:null,pt=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const bt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Rt=bt!==void 0?bt.length:0;let mt=0;st.morphAttributes.position!==void 0&&(mt=1),st.morphAttributes.normal!==void 0&&(mt=2),st.morphAttributes.color!==void 0&&(mt=3);let yt,kt,Nt,lt;if(pt){const ne=Yn[pt];yt=ne.vertexShader,kt=ne.fragmentShader}else yt=E.vertexShader,kt=E.fragmentShader,c.update(E),Nt=c.getVertexShaderID(E),lt=c.getFragmentShaderID(E);const ut=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),gt=Z.isInstancedMesh===!0,Dt=Z.isBatchedMesh===!0,qt=!!E.map,ue=!!E.matcap,O=!!Et,vt=!!E.aoMap,ft=!!E.lightMap,dt=!!E.bumpMap,xt=!!E.normalMap,_t=!!E.displacementMap,wt=!!E.emissiveMap,Pt=!!E.metalnessMap,ie=!!E.roughnessMap,ee=E.anisotropy>0,P=E.clearcoat>0,b=E.dispersion>0,Q=E.iridescence>0,D=E.sheen>0,tt=E.transmission>0,q=ee&&!!E.anisotropyMap,A=P&&!!E.clearcoatMap,L=P&&!!E.clearcoatNormalMap,k=P&&!!E.clearcoatRoughnessMap,V=Q&&!!E.iridescenceMap,R=Q&&!!E.iridescenceThicknessMap,G=D&&!!E.sheenColorMap,et=D&&!!E.sheenRoughnessMap,ot=!!E.specularMap,at=!!E.specularColorMap,_=!!E.specularIntensityMap,v=tt&&!!E.transmissionMap,z=tt&&!!E.thicknessMap,j=!!E.gradientMap,J=!!E.alphaMap,Y=E.alphaTest>0,H=!!E.alphaHash,Mt=!!E.extensions;let Ut=Mi;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ut=i.toneMapping);const zt={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:yt,fragmentShader:kt,defines:E.defines,customVertexShaderID:Nt,customFragmentShaderID:lt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&Z._colorsTexture!==null,instancing:gt,instancingColor:gt&&Z.instanceColor!==null,instancingMorph:gt&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Oi,alphaToCoverage:!!E.alphaToCoverage,map:qt,matcap:ue,envMap:O,envMapMode:O&&Et.mapping,envMapCubeUVHeight:nt,aoMap:vt,lightMap:ft,bumpMap:dt,normalMap:xt,displacementMap:f&&_t,emissiveMap:wt,normalMapObjectSpace:xt&&E.normalMapType===jh,normalMapTangentSpace:xt&&E.normalMapType===Rr,metalnessMap:Pt,roughnessMap:ie,anisotropy:ee,anisotropyMap:q,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:L,clearcoatRoughnessMap:k,dispersion:b,iridescence:Q,iridescenceMap:V,iridescenceThicknessMap:R,sheen:D,sheenColorMap:G,sheenRoughnessMap:et,specularMap:ot,specularColorMap:at,specularIntensityMap:_,transmission:tt,transmissionMap:v,thicknessMap:z,gradientMap:j,opaque:E.transparent===!1&&E.blending===ts&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:Y,alphaHash:H,combine:E.combine,mapUv:qt&&g(E.map.channel),aoMapUv:vt&&g(E.aoMap.channel),lightMapUv:ft&&g(E.lightMap.channel),bumpMapUv:dt&&g(E.bumpMap.channel),normalMapUv:xt&&g(E.normalMap.channel),displacementMapUv:_t&&g(E.displacementMap.channel),emissiveMapUv:wt&&g(E.emissiveMap.channel),metalnessMapUv:Pt&&g(E.metalnessMap.channel),roughnessMapUv:ie&&g(E.roughnessMap.channel),anisotropyMapUv:q&&g(E.anisotropyMap.channel),clearcoatMapUv:A&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:L&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:R&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:G&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:et&&g(E.sheenRoughnessMap.channel),specularMapUv:ot&&g(E.specularMap.channel),specularColorMapUv:at&&g(E.specularColorMap.channel),specularIntensityMapUv:_&&g(E.specularIntensityMap.channel),transmissionMapUv:v&&g(E.transmissionMap.channel),thicknessMapUv:z&&g(E.thicknessMap.channel),alphaMapUv:J&&g(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(xt||ee),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!st.attributes.uv&&(qt||J),fog:!!it,useFog:E.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ct,skinning:Z.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:mt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:qt&&E.map.isVideoTexture===!0&&be.getTransfer(E.map.colorSpace)===De,decodeVideoTextureEmissive:wt&&E.emissiveMap.isVideoTexture===!0&&be.getTransfer(E.emissiveMap.colorSpace)===De,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===He,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function p(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)T.push(F),T.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(T,E),y(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function S(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function y(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const T=m[E.type];let F;if(T){const X=Yn[T];F=Zn.clone(X.uniforms)}else F=E.uniforms;return F}function I(E,T){let F;for(let X=0,Z=u.length;X<Z;X++){const it=u[X];if(it.cacheKey===T){F=it,++F.usedTimes;break}}return F===void 0&&(F=new Bx(i,T,E,r),u.push(F)),F}function C(E){if(--E.usedTimes===0){const T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function N(E){c.remove(E)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:C,releaseShaderCache:N,programs:u,dispose:U}}function Wx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ph(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),t++,p}function a(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,m,g,x){const p=o(h,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Xx),n.length>1&&n.sort(f||dh),s.length>1&&s.sort(f||dh)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ph,i.set(n,[o])):s>=r.length?(o=new ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Qt};break;case"SpotLight":e={position:new B,direction:new B,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function jx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Zx=0;function Jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $x(i){const t=new Yx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new Ee,o=new Ee;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,y=0,M=0,I=0,C=0,N=0;l.sort(Jx);for(let E=0,T=l.length;E<T;E++){const F=l[E],X=F.color,Z=F.intensity,it=F.distance,st=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=X.r*Z,h+=X.g*Z,f+=X.b*Z;else if(F.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(F.sh.coefficients[ht],Z);N++}else if(F.isDirectionalLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Et=F.shadow,nt=e.get(F);nt.shadowIntensity=Et.intensity,nt.shadowBias=Et.bias,nt.shadowNormalBias=Et.normalBias,nt.shadowRadius=Et.radius,nt.shadowMapSize=Et.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=F.shadow.matrix,S++}n.directional[d]=ht,d++}else if(F.isSpotLight){const ht=t.get(F);ht.position.setFromMatrixPosition(F.matrixWorld),ht.color.copy(X).multiplyScalar(Z),ht.distance=it,ht.coneCos=Math.cos(F.angle),ht.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ht.decay=F.decay,n.spot[g]=ht;const Et=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,Et.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[g]=Et.matrix,F.castShadow){const nt=e.get(F);nt.shadowIntensity=Et.intensity,nt.shadowBias=Et.bias,nt.shadowNormalBias=Et.normalBias,nt.shadowRadius=Et.radius,nt.shadowMapSize=Et.mapSize,n.spotShadow[g]=nt,n.spotShadowMap[g]=st,M++}g++}else if(F.isRectAreaLight){const ht=t.get(F);ht.color.copy(X).multiplyScalar(Z),ht.halfWidth.set(F.width*.5,0,0),ht.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ht,x++}else if(F.isPointLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),ht.distance=F.distance,ht.decay=F.decay,F.castShadow){const Et=F.shadow,nt=e.get(F);nt.shadowIntensity=Et.intensity,nt.shadowBias=Et.bias,nt.shadowNormalBias=Et.normalBias,nt.shadowRadius=Et.radius,nt.shadowMapSize=Et.mapSize,nt.shadowCameraNear=Et.camera.near,nt.shadowCameraFar=Et.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=F.shadow.matrix,y++}n.point[m]=ht,m++}else if(F.isHemisphereLight){const ht=t.get(F);ht.skyColor.copy(F.color).multiplyScalar(Z),ht.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[p]=ht,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==g||U.rectAreaLength!==x||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==y||U.numSpotShadows!==M||U.numSpotMaps!==I||U.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=N,U.directionalLength=d,U.pointLength=m,U.spotLength=g,U.rectAreaLength=x,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=y,U.numSpotShadows=M,U.numSpotMaps=I,U.numLightProbes=N,n.version=Zx++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0;const x=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function mh(i){const t=new $x(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Kx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new mh(i),t.set(s,[a])):r>=o.length?(a=new mh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`;function e1(i,t,e){let n=new Xa;const s=new At,r=new At,o=new Ue,a=new Df({depthPacking:Yh}),c=new If,l={},u=e.maxTextureSize,h={[oi]:ln,[ln]:oi,[He]:He},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Qx,fragmentShader:t1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Fe;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Jt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let p=this.type;this.render=function(C,N,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(sn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Z=p!==ii&&this.type===ii,it=p===ii&&this.type!==ii;for(let st=0,ht=C.length;st<ht;st++){const Et=C[st],nt=Et.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",Et,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);const pt=nt.getFrameExtents();if(s.multiply(pt),r.copy(nt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,nt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,nt.mapSize.y=r.y)),nt.map===null||Z===!0||it===!0){const Rt=this.type!==ii?{minFilter:mn,magFilter:mn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new _n(s.x,s.y,Rt),nt.map.texture.name=Et.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();const bt=nt.getViewportCount();for(let Rt=0;Rt<bt;Rt++){const mt=nt.getViewport(Rt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),X.viewport(o),nt.updateMatrices(Et,Rt),n=nt.getFrustum(),M(N,U,nt.camera,Et,this.type)}nt.isPointLightShadow!==!0&&this.type===ii&&S(nt,U),nt.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,T,F)};function S(C,N){const U=t.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(N,null,U,f,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(N,null,U,d,g,null)}function y(C,N,U,E){let T=null;const F=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)T=F;else if(T=U.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const X=T.uuid,Z=N.uuid;let it=l[X];it===void 0&&(it={},l[X]=it);let st=it[Z];st===void 0&&(st=T.clone(),it[Z]=st,N.addEventListener("dispose",I)),T=st}if(T.visible=N.visible,T.wireframe=N.wireframe,E===ii?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:h[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const X=i.properties.get(T);X.light=U}return T}function M(C,N,U,E,T){if(C.visible===!1)return;if(C.layers.test(N.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===ii)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const Z=t.update(C),it=C.material;if(Array.isArray(it)){const st=Z.groups;for(let ht=0,Et=st.length;ht<Et;ht++){const nt=st[ht],pt=it[nt.materialIndex];if(pt&&pt.visible){const bt=y(C,pt,E,T);C.onBeforeShadow(i,C,N,U,Z,bt,nt),i.renderBufferDirect(U,null,Z,bt,C,nt),C.onAfterShadow(i,C,N,U,Z,bt,nt)}}}else if(it.visible){const st=y(C,it,E,T);C.onBeforeShadow(i,C,N,U,Z,st,null),i.renderBufferDirect(U,null,Z,st,C,null),C.onAfterShadow(i,C,N,U,Z,st,null)}}const X=C.children;for(let Z=0,it=X.length;Z<it;Z++)M(X[Z],N,U,E,T)}function I(C){C.target.removeEventListener("dispose",I);for(const U in l){const E=l[U],T=C.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const n1={[Oo]:Bo,[Vo]:Go,[ko]:Wo,[is]:Ho,[Bo]:Oo,[Go]:Vo,[Wo]:ko,[Ho]:is};function i1(i,t){function e(){let v=!1;const z=new Ue;let j=null;const J=new Ue(0,0,0,0);return{setMask:function(Y){j!==Y&&!v&&(i.colorMask(Y,Y,Y,Y),j=Y)},setLocked:function(Y){v=Y},setClear:function(Y,H,Mt,Ut,zt){zt===!0&&(Y*=Ut,H*=Ut,Mt*=Ut),z.set(Y,H,Mt,Ut),J.equals(z)===!1&&(i.clearColor(Y,H,Mt,Ut),J.copy(z))},reset:function(){v=!1,j=null,J.set(-1,0,0,0)}}}function n(){let v=!1,z=!1,j=null,J=null,Y=null;return{setReversed:function(H){if(z!==H){const Mt=t.get("EXT_clip_control");H?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),z=H;const Ut=Y;Y=null,this.setClear(Ut)}},getReversed:function(){return z},setTest:function(H){H?ut(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(H){j!==H&&!v&&(i.depthMask(H),j=H)},setFunc:function(H){if(z&&(H=n1[H]),J!==H){switch(H){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=H}},setLocked:function(H){v=H},setClear:function(H){Y!==H&&(z&&(H=1-H),i.clearDepth(H),Y=H)},reset:function(){v=!1,j=null,J=null,Y=null,z=!1}}}function s(){let v=!1,z=null,j=null,J=null,Y=null,H=null,Mt=null,Ut=null,zt=null;return{setTest:function(ne){v||(ne?ut(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ne){z!==ne&&!v&&(i.stencilMask(ne),z=ne)},setFunc:function(ne,le,Me){(j!==ne||J!==le||Y!==Me)&&(i.stencilFunc(ne,le,Me),j=ne,J=le,Y=Me)},setOp:function(ne,le,Me){(H!==ne||Mt!==le||Ut!==Me)&&(i.stencilOp(ne,le,Me),H=ne,Mt=le,Ut=Me)},setLocked:function(ne){v=ne},setClear:function(ne){zt!==ne&&(i.clearStencil(ne),zt=ne)},reset:function(){v=!1,z=null,j=null,J=null,Y=null,H=null,Mt=null,Ut=null,zt=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,N=new Qt(0,0,0),U=0,E=!1,T=null,F=null,X=null,Z=null,it=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ht=!1,Et=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(Et=parseFloat(/^WebGL (\d)/.exec(nt)[1]),ht=Et>=1):nt.indexOf("OpenGL ES")!==-1&&(Et=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),ht=Et>=2);let pt=null,bt={};const Rt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),yt=new Ue().fromArray(Rt),kt=new Ue().fromArray(mt);function Nt(v,z,j,J){const Y=new Uint8Array(4),H=i.createTexture();i.bindTexture(v,H),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<j;Mt++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(z+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return H}const lt={};lt[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(is),dt(!1),xt(Zl),ut(i.CULL_FACE),vt(sn);function ut(v){u[v]!==!0&&(i.enable(v),u[v]=!0)}function Ct(v){u[v]!==!1&&(i.disable(v),u[v]=!1)}function gt(v,z){return h[v]!==z?(i.bindFramebuffer(v,z),h[v]=z,v===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=z),v===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=z),!0):!1}function Dt(v,z){let j=d,J=!1;if(v){j=f.get(z),j===void 0&&(j=[],f.set(z,j));const Y=v.textures;if(j.length!==Y.length||j[0]!==i.COLOR_ATTACHMENT0){for(let H=0,Mt=Y.length;H<Mt;H++)j[H]=i.COLOR_ATTACHMENT0+H;j.length=Y.length,J=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,J=!0);J&&i.drawBuffers(j)}function qt(v){return m!==v?(i.useProgram(v),m=v,!0):!1}const ue={[On]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};ue[Dh]=i.MIN,ue[Ih]=i.MAX;const O={[Is]:i.ZERO,[Lh]:i.ONE,[Uh]:i.SRC_COLOR,[Uo]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Fo]:i.DST_COLOR,[zo]:i.DST_ALPHA,[Nh]:i.ONE_MINUS_SRC_COLOR,[No]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(v,z,j,J,Y,H,Mt,Ut,zt,ne){if(v===sn){g===!0&&(Ct(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),v!==fc){if(v!==x||ne!==E){if((p!==On||M!==On)&&(i.blendEquation(i.FUNC_ADD),p=On,M=On),ne)switch(v){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}S=null,y=null,I=null,C=null,N.set(0,0,0),U=0,x=v,E=ne}return}Y=Y||z,H=H||j,Mt=Mt||J,(z!==p||Y!==M)&&(i.blendEquationSeparate(ue[z],ue[Y]),p=z,M=Y),(j!==S||J!==y||H!==I||Mt!==C)&&(i.blendFuncSeparate(O[j],O[J],O[H],O[Mt]),S=j,y=J,I=H,C=Mt),(Ut.equals(N)===!1||zt!==U)&&(i.blendColor(Ut.r,Ut.g,Ut.b,zt),N.copy(Ut),U=zt),x=v,E=!1}function ft(v,z){v.side===He?Ct(i.CULL_FACE):ut(i.CULL_FACE);let j=v.side===ln;z&&(j=!j),dt(j),v.blending===ts&&v.transparent===!1?vt(sn):vt(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),o.setFunc(v.depthFunc),o.setTest(v.depthTest),o.setMask(v.depthWrite),r.setMask(v.colorWrite);const J=v.stencilWrite;a.setTest(J),J&&(a.setMask(v.stencilWriteMask),a.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),a.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),wt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(v){T!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),T=v)}function xt(v){v!==Ah?(ut(i.CULL_FACE),v!==F&&(v===Zl?i.cullFace(i.BACK):v===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),F=v}function _t(v){v!==X&&(ht&&i.lineWidth(v),X=v)}function wt(v,z,j){v?(ut(i.POLYGON_OFFSET_FILL),(Z!==z||it!==j)&&(i.polygonOffset(z,j),Z=z,it=j)):Ct(i.POLYGON_OFFSET_FILL)}function Pt(v){v?ut(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function ie(v){v===void 0&&(v=i.TEXTURE0+st-1),pt!==v&&(i.activeTexture(v),pt=v)}function ee(v,z,j){j===void 0&&(pt===null?j=i.TEXTURE0+st-1:j=pt);let J=bt[j];J===void 0&&(J={type:void 0,texture:void 0},bt[j]=J),(J.type!==v||J.texture!==z)&&(pt!==j&&(i.activeTexture(j),pt=j),i.bindTexture(v,z||lt[v]),J.type=v,J.texture=z)}function P(){const v=bt[pt];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function D(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function tt(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function A(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function L(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function k(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function V(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function R(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function G(v){yt.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),yt.copy(v))}function et(v){kt.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),kt.copy(v))}function ot(v,z){let j=l.get(z);j===void 0&&(j=new WeakMap,l.set(z,j));let J=j.get(v);J===void 0&&(J=i.getUniformBlockIndex(z,v.name),j.set(v,J))}function at(v,z){const J=l.get(z).get(v);c.get(z)!==J&&(i.uniformBlockBinding(z,J,v.__bindingPointIndex),c.set(z,J))}function _(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pt=null,bt={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,N=new Qt(0,0,0),U=0,E=!1,T=null,F=null,X=null,Z=null,it=null,yt.set(0,0,i.canvas.width,i.canvas.height),kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ct,bindFramebuffer:gt,drawBuffers:Dt,useProgram:qt,setBlending:vt,setMaterial:ft,setFlipSided:dt,setCullFace:xt,setLineWidth:_t,setPolygonOffset:wt,setScissorTest:Pt,activeTexture:ie,bindTexture:ee,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:Q,texImage2D:V,texImage3D:R,updateUBOMapping:ot,uniformBlockBinding:at,texStorage2D:L,texStorage3D:k,texSubImage2D:D,texSubImage3D:tt,compressedTexSubImage2D:q,compressedTexSubImage3D:A,scissor:G,viewport:et,reset:_}}function s1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return d?new OffscreenCanvas(P,b):Ea("canvas")}function g(P,b,Q){let D=1;const tt=ee(P);if((tt.width>Q||tt.height>Q)&&(D=Q/Math.max(tt.width,tt.height)),D<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(D*tt.width),A=Math.floor(D*tt.height);h===void 0&&(h=m(q,A));const L=b?m(q,A):h;return L.width=q,L.height=A,L.getContext("2d").drawImage(P,0,0,q,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+A+")."),L}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,b,Q,D,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=b;if(b===i.RED&&(Q===i.FLOAT&&(q=i.R32F),Q===i.HALF_FLOAT&&(q=i.R16F),Q===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.R8UI),Q===i.UNSIGNED_SHORT&&(q=i.R16UI),Q===i.UNSIGNED_INT&&(q=i.R32UI),Q===i.BYTE&&(q=i.R8I),Q===i.SHORT&&(q=i.R16I),Q===i.INT&&(q=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(q=i.RG32F),Q===i.HALF_FLOAT&&(q=i.RG16F),Q===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RG8UI),Q===i.UNSIGNED_SHORT&&(q=i.RG16UI),Q===i.UNSIGNED_INT&&(q=i.RG32UI),Q===i.BYTE&&(q=i.RG8I),Q===i.SHORT&&(q=i.RG16I),Q===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Q===i.UNSIGNED_INT&&(q=i.RGB32UI),Q===i.BYTE&&(q=i.RGB8I),Q===i.SHORT&&(q=i.RGB16I),Q===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Q===i.UNSIGNED_INT&&(q=i.RGBA32UI),Q===i.BYTE&&(q=i.RGBA8I),Q===i.SHORT&&(q=i.RGBA16I),Q===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(Q===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){const A=tt?_r:be.getTransfer(D);Q===i.FLOAT&&(q=i.RGBA32F),Q===i.HALF_FLOAT&&(q=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(q=A===De?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(P,b){let Q;return P?b===null||b===Fi||b===os?Q=i.DEPTH24_STENCIL8:b===Bn?Q=i.DEPTH32F_STENCIL8:b===Fs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fi||b===os?Q=i.DEPTH_COMPONENT24:b===Bn?Q=i.DEPTH_COMPONENT32F:b===Fs&&(Q=i.DEPTH_COMPONENT16),Q}function I(P,b){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function C(P){const b=P.target;b.removeEventListener("dispose",C),U(b),b.isVideoTexture&&u.delete(b)}function N(P){const b=P.target;b.removeEventListener("dispose",N),T(b)}function U(P){const b=n.get(P);if(b.__webglInit===void 0)return;const Q=P.source,D=f.get(Q);if(D){const tt=D[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(P),Object.keys(D).length===0&&f.delete(Q)}n.remove(P)}function E(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const Q=P.source,D=f.get(Q);delete D[b.__cacheKey],o.memory.textures--}function T(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(b.__webglFramebuffer[D]))for(let tt=0;tt<b.__webglFramebuffer[D].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[D][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[D]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[D])}else{if(Array.isArray(b.__webglFramebuffer))for(let D=0;D<b.__webglFramebuffer.length;D++)i.deleteFramebuffer(b.__webglFramebuffer[D]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let D=0;D<b.__webglColorRenderbuffer.length;D++)b.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[D]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Q=P.textures;for(let D=0,tt=Q.length;D<tt;D++){const q=n.get(Q[D]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(Q[D])}n.remove(P)}let F=0;function X(){F=0}function Z(){const P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function it(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function st(P,b){const Q=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){const D=P.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Q,P,b);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function ht(P,b){const Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){lt(Q,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function Et(P,b){const Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){lt(Q,P,b);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function nt(P,b){const Q=n.get(P);if(P.version>0&&Q.__version!==P.version){ut(Q,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}const pt={[wn]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},bt={[mn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Zh]:i.NEVER,[ef]:i.ALWAYS,[Jh]:i.LESS,[Ac]:i.LEQUAL,[$h]:i.EQUAL,[tf]:i.GEQUAL,[Kh]:i.GREATER,[Qh]:i.NOTEQUAL};function mt(P,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Nn||b.magFilter===Co||b.magFilter===ar||b.magFilter===vi||b.minFilter===Nn||b.minFilter===Co||b.minFilter===ar||b.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,bt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==ar&&b.minFilter!==vi||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function yt(P,b){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",C));const D=b.source;let tt=f.get(D);tt===void 0&&(tt={},f.set(D,tt));const q=it(b);if(q!==P.__cacheKey){tt[q]===void 0&&(tt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),tt[q].usedTimes++;const A=tt[P.__cacheKey];A!==void 0&&(tt[P.__cacheKey].usedTimes--,A.usedTimes===0&&E(b)),P.__cacheKey=q,P.__webglTexture=tt[q].texture}return Q}function kt(P,b,Q){return Math.floor(Math.floor(P/Q)/b)}function Nt(P,b,Q,D){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Q,D,b.data);else{q.sort((R,G)=>R.start-G.start);let A=0;for(let R=1;R<q.length;R++){const G=q[A],et=q[R],ot=G.start+G.count,at=kt(et.start,b.width,4),_=kt(G.start,b.width,4);et.start<=ot+1&&at===_&&kt(et.start+et.count-1,b.width,4)===at?G.count=Math.max(G.count,et.start+et.count-G.start):(++A,q[A]=et)}q.length=A+1;const L=i.getParameter(i.UNPACK_ROW_LENGTH),k=i.getParameter(i.UNPACK_SKIP_PIXELS),V=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let R=0,G=q.length;R<G;R++){const et=q[R],ot=Math.floor(et.start/4),at=Math.ceil(et.count/4),_=ot%b.width,v=Math.floor(ot/b.width),z=at,j=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_),i.pixelStorei(i.UNPACK_SKIP_ROWS,v),e.texSubImage2D(i.TEXTURE_2D,0,_,v,z,j,Q,D,b.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,L),i.pixelStorei(i.UNPACK_SKIP_PIXELS,k),i.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function lt(P,b,Q){let D=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(D=i.TEXTURE_3D);const tt=yt(P,b),q=b.source;e.bindTexture(D,P.__webglTexture,i.TEXTURE0+Q);const A=n.get(q);if(q.version!==A.__version||tt===!0){e.activeTexture(i.TEXTURE0+Q);const L=be.getPrimaries(be.workingColorSpace),k=b.colorSpace===_i?null:be.getPrimaries(b.colorSpace),V=b.colorSpace===_i||L===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let R=g(b.image,!1,s.maxTextureSize);R=ie(b,R);const G=r.convert(b.format,b.colorSpace),et=r.convert(b.type);let ot=y(b.internalFormat,G,et,b.colorSpace,b.isVideoTexture);mt(D,b);let at;const _=b.mipmaps,v=b.isVideoTexture!==!0,z=A.__version===void 0||tt===!0,j=q.dataReady,J=I(b,R);if(b.isDepthTexture)ot=M(b.format===as,b.type),z&&(v?e.texStorage2D(i.TEXTURE_2D,1,ot,R.width,R.height):e.texImage2D(i.TEXTURE_2D,0,ot,R.width,R.height,0,G,et,null));else if(b.isDataTexture)if(_.length>0){v&&z&&e.texStorage2D(i.TEXTURE_2D,J,ot,_[0].width,_[0].height);for(let Y=0,H=_.length;Y<H;Y++)at=_[Y],v?j&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,G,et,at.data):e.texImage2D(i.TEXTURE_2D,Y,ot,at.width,at.height,0,G,et,at.data);b.generateMipmaps=!1}else v?(z&&e.texStorage2D(i.TEXTURE_2D,J,ot,R.width,R.height),j&&Nt(b,R,G,et)):e.texImage2D(i.TEXTURE_2D,0,ot,R.width,R.height,0,G,et,R.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){v&&z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,J,ot,_[0].width,_[0].height,R.depth);for(let Y=0,H=_.length;Y<H;Y++)if(at=_[Y],b.format!==Tn)if(G!==null)if(v){if(j)if(b.layerUpdates.size>0){const Mt=qu(at.width,at.height,b.format,b.type);for(const Ut of b.layerUpdates){const zt=at.data.subarray(Ut*Mt/at.data.BYTES_PER_ELEMENT,(Ut+1)*Mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Ut,at.width,at.height,1,G,zt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,at.width,at.height,R.depth,G,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ot,at.width,at.height,R.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,at.width,at.height,R.depth,G,et,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,ot,at.width,at.height,R.depth,0,G,et,at.data)}else{v&&z&&e.texStorage2D(i.TEXTURE_2D,J,ot,_[0].width,_[0].height);for(let Y=0,H=_.length;Y<H;Y++)at=_[Y],b.format!==Tn?G!==null?v?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,G,at.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,ot,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?j&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,G,et,at.data):e.texImage2D(i.TEXTURE_2D,Y,ot,at.width,at.height,0,G,et,at.data)}else if(b.isDataArrayTexture)if(v){if(z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,J,ot,R.width,R.height,R.depth),j)if(b.layerUpdates.size>0){const Y=qu(R.width,R.height,b.format,b.type);for(const H of b.layerUpdates){const Mt=R.data.subarray(H*Y/R.data.BYTES_PER_ELEMENT,(H+1)*Y/R.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,R.width,R.height,1,G,et,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,G,et,R.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,R.width,R.height,R.depth,0,G,et,R.data);else if(b.isData3DTexture)v?(z&&e.texStorage3D(i.TEXTURE_3D,J,ot,R.width,R.height,R.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,G,et,R.data)):e.texImage3D(i.TEXTURE_3D,0,ot,R.width,R.height,R.depth,0,G,et,R.data);else if(b.isFramebufferTexture){if(z)if(v)e.texStorage2D(i.TEXTURE_2D,J,ot,R.width,R.height);else{let Y=R.width,H=R.height;for(let Mt=0;Mt<J;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,ot,Y,H,0,G,et,null),Y>>=1,H>>=1}}else if(_.length>0){if(v&&z){const Y=ee(_[0]);e.texStorage2D(i.TEXTURE_2D,J,ot,Y.width,Y.height)}for(let Y=0,H=_.length;Y<H;Y++)at=_[Y],v?j&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,G,et,at):e.texImage2D(i.TEXTURE_2D,Y,ot,G,et,at);b.generateMipmaps=!1}else if(v){if(z){const Y=ee(R);e.texStorage2D(i.TEXTURE_2D,J,ot,Y.width,Y.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,G,et,R)}else e.texImage2D(i.TEXTURE_2D,0,ot,G,et,R);x(b)&&p(D),A.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ut(P,b,Q){if(b.image.length!==6)return;const D=yt(P,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);const q=n.get(tt);if(tt.version!==q.__version||D===!0){e.activeTexture(i.TEXTURE0+Q);const A=be.getPrimaries(be.workingColorSpace),L=b.colorSpace===_i?null:be.getPrimaries(b.colorSpace),k=b.colorSpace===_i||A===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const V=b.isCompressedTexture||b.image[0].isCompressedTexture,R=b.image[0]&&b.image[0].isDataTexture,G=[];for(let H=0;H<6;H++)!V&&!R?G[H]=g(b.image[H],!0,s.maxCubemapSize):G[H]=R?b.image[H].image:b.image[H],G[H]=ie(b,G[H]);const et=G[0],ot=r.convert(b.format,b.colorSpace),at=r.convert(b.type),_=y(b.internalFormat,ot,at,b.colorSpace),v=b.isVideoTexture!==!0,z=q.__version===void 0||D===!0,j=tt.dataReady;let J=I(b,et);mt(i.TEXTURE_CUBE_MAP,b);let Y;if(V){v&&z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,J,_,et.width,et.height);for(let H=0;H<6;H++){Y=G[H].mipmaps;for(let Mt=0;Mt<Y.length;Mt++){const Ut=Y[Mt];b.format!==Tn?ot!==null?v?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt,0,0,Ut.width,Ut.height,ot,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt,_,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt,0,0,Ut.width,Ut.height,ot,at,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt,_,Ut.width,Ut.height,0,ot,at,Ut.data)}}}else{if(Y=b.mipmaps,v&&z){Y.length>0&&J++;const H=ee(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,J,_,H.width,H.height)}for(let H=0;H<6;H++)if(R){v?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,G[H].width,G[H].height,ot,at,G[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,_,G[H].width,G[H].height,0,ot,at,G[H].data);for(let Mt=0;Mt<Y.length;Mt++){const zt=Y[Mt].image[H].image;v?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt+1,0,0,zt.width,zt.height,ot,at,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt+1,_,zt.width,zt.height,0,ot,at,zt.data)}}else{v?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ot,at,G[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,_,ot,at,G[H]);for(let Mt=0;Mt<Y.length;Mt++){const Ut=Y[Mt];v?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt+1,0,0,ot,at,Ut.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt+1,_,ot,at,Ut.image[H])}}}x(b)&&p(i.TEXTURE_CUBE_MAP),q.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ct(P,b,Q,D,tt,q){const A=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),k=y(Q.internalFormat,A,L,Q.colorSpace),V=n.get(b),R=n.get(Q);if(R.__renderTarget=b,!V.__hasExternalTextures){const G=Math.max(1,b.width>>q),et=Math.max(1,b.height>>q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,q,k,G,et,b.depth,0,A,L,null):e.texImage2D(tt,q,k,G,et,0,A,L,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,tt,R.__webglTexture,0,_t(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,tt,R.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(P,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const D=b.depthTexture,tt=D&&D.isDepthTexture?D.type:null,q=M(b.stencilBuffer,tt),A=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=_t(b);wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L,q,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,L,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,P)}else{const D=b.textures;for(let tt=0;tt<D.length;tt++){const q=D[tt],A=r.convert(q.format,q.colorSpace),L=r.convert(q.type),k=y(q.internalFormat,A,L,q.colorSpace),V=_t(b);Q&&wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,V,k,b.width,b.height):wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,k,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,k,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const D=n.get(b.depthTexture);D.__renderTarget=b,(!D.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),st(b.depthTexture,0);const tt=D.__webglTexture,q=_t(b);if(b.depthTexture.format===Os)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===as)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function qt(P){const b=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const D=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),D){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,D.removeEventListener("dispose",tt)};D.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=D}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");const D=P.texture.mipmaps;D&&D.length>0?Dt(b.__webglFramebuffer[0],P):Dt(b.__webglFramebuffer,P)}else if(Q){b.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[D]),b.__webglDepthbuffer[D]===void 0)b.__webglDepthbuffer[D]=i.createRenderbuffer(),gt(b.__webglDepthbuffer[D],P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}else{const D=P.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),gt(b.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,b,Q){const D=n.get(P);b!==void 0&&Ct(D.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&qt(P)}function O(P){const b=P.texture,Q=n.get(P),D=n.get(b);P.addEventListener("dispose",N);const tt=P.textures,q=P.isWebGLCubeRenderTarget===!0,A=tt.length>1;if(A||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=b.version,o.memory.textures++),q){Q.__webglFramebuffer=[];for(let L=0;L<6;L++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[L]=[];for(let k=0;k<b.mipmaps.length;k++)Q.__webglFramebuffer[L][k]=i.createFramebuffer()}else Q.__webglFramebuffer[L]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let L=0;L<b.mipmaps.length;L++)Q.__webglFramebuffer[L]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(A)for(let L=0,k=tt.length;L<k;L++){const V=n.get(tt[L]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&wt(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let L=0;L<tt.length;L++){const k=tt[L];Q.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[L]);const V=r.convert(k.format,k.colorSpace),R=r.convert(k.type),G=y(k.internalFormat,V,R,k.colorSpace,P.isXRRenderTarget===!0),et=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,G,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,Q.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),mt(i.TEXTURE_CUBE_MAP,b);for(let L=0;L<6;L++)if(b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)Ct(Q.__webglFramebuffer[L][k],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,k);else Ct(Q.__webglFramebuffer[L],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);x(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(A){for(let L=0,k=tt.length;L<k;L++){const V=tt[L],R=n.get(V);let G=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,R.__webglTexture),mt(G,V),Ct(Q.__webglFramebuffer,P,V,i.COLOR_ATTACHMENT0+L,G,0),x(V)&&p(G)}e.unbindTexture()}else{let L=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,D.__webglTexture),mt(L,b),b.mipmaps&&b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)Ct(Q.__webglFramebuffer[k],P,b,i.COLOR_ATTACHMENT0,L,k);else Ct(Q.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,L,0);x(b)&&p(L),e.unbindTexture()}P.depthBuffer&&qt(P)}function vt(P){const b=P.textures;for(let Q=0,D=b.length;Q<D;Q++){const tt=b[Q];if(x(tt)){const q=S(P),A=n.get(tt).__webglTexture;e.bindTexture(q,A),p(q),e.unbindTexture()}}}const ft=[],dt=[];function xt(P){if(P.samples>0){if(wt(P)===!1){const b=P.textures,Q=P.width,D=P.height;let tt=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=n.get(P),L=b.length>1;if(L)for(let V=0;V<b.length;V++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer);const k=P.texture.mipmaps;k&&k.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let V=0;V<b.length;V++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,A.__webglColorRenderbuffer[V]);const R=n.get(b[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,Q,D,0,0,Q,D,tt,i.NEAREST),c===!0&&(ft.length=0,dt.length=0,ft.push(i.COLOR_ATTACHMENT0+V),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(q),dt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let V=0;V<b.length;V++){e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,A.__webglColorRenderbuffer[V]);const R=n.get(b[V]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function wt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function ie(P,b){const Q=P.colorSpace,D=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Oi&&Q!==_i&&(be.getTransfer(Q)===De?(D!==Tn||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),b}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=Et,this.setTextureCube=nt,this.rebindTextures=ue,this.setupRenderTarget=O,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=wt}function kf(i,t){function e(n,s=_i){let r;const o=be.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===Tn)return i.RGBA;if(n===Os)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===wc)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===ur||n===hr||n===fr||n===dr)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===jo||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Ko||n===Qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Ko)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ta)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===_a||n===va||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`;class a1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Fc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:r1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l1 extends Bi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const g=typeof XRWebGLBinding<"u",x=new a1,p={},S=e.getContextAttributes();let y=null,M=null;const I=[],C=[],N=new At;let U=null;const E=new Ln;E.viewport=new Ue;const T=new Ln;T.viewport=new Ue;const F=[E,T],X=new Uf;let Z=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let ut=I[lt];return ut===void 0&&(ut=new Po,I[lt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(lt){let ut=I[lt];return ut===void 0&&(ut=new Po,I[lt]=ut),ut.getGripSpace()},this.getHand=function(lt){let ut=I[lt];return ut===void 0&&(ut=new Po,I[lt]=ut),ut.getHandSpace()};function st(lt){const ut=C.indexOf(lt.inputSource);if(ut===-1)return;const Ct=I[ut];Ct!==void 0&&(Ct.update(lt.inputSource,lt.frame,l||o),Ct.dispatchEvent({type:lt.type,data:lt.inputSource}))}function ht(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",ht),s.removeEventListener("inputsourceschange",Et);for(let lt=0;lt<I.length;lt++){const ut=C[lt];ut!==null&&(C[lt]=null,I[lt].disconnect(ut))}Z=null,it=null,x.reset();for(const lt in p)delete p[lt];t.setRenderTarget(y),d=null,f=null,h=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",ht),s.addEventListener("inputsourceschange",Et),S.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(N),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,gt=null,Dt=null;S.depth&&(Dt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=S.stencil?as:Os,gt=S.stencil?os:Fi);const qt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:Tn,type:Vn,depthTexture:new Ya(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _n(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Et(lt){for(let ut=0;ut<lt.removed.length;ut++){const Ct=lt.removed[ut],gt=C.indexOf(Ct);gt>=0&&(C[gt]=null,I[gt].disconnect(Ct))}for(let ut=0;ut<lt.added.length;ut++){const Ct=lt.added[ut];let gt=C.indexOf(Ct);if(gt===-1){for(let qt=0;qt<I.length;qt++)if(qt>=C.length){C.push(Ct),gt=qt;break}else if(C[qt]===null){C[qt]=Ct,gt=qt;break}if(gt===-1)break}const Dt=I[gt];Dt&&Dt.connect(Ct)}}const nt=new B,pt=new B;function bt(lt,ut,Ct){nt.setFromMatrixPosition(ut.matrixWorld),pt.setFromMatrixPosition(Ct.matrixWorld);const gt=nt.distanceTo(pt),Dt=ut.projectionMatrix.elements,qt=Ct.projectionMatrix.elements,ue=Dt[14]/(Dt[10]-1),O=Dt[14]/(Dt[10]+1),vt=(Dt[9]+1)/Dt[5],ft=(Dt[9]-1)/Dt[5],dt=(Dt[8]-1)/Dt[0],xt=(qt[8]+1)/qt[0],_t=ue*dt,wt=ue*xt,Pt=gt/(-dt+xt),ie=Pt*-dt;if(ut.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(ie),lt.translateZ(Pt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Dt[10]===-1)lt.projectionMatrix.copy(ut.projectionMatrix),lt.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const ee=ue+Pt,P=O+Pt,b=_t-ie,Q=wt+(gt-ie),D=vt*O/P*ee,tt=ft*O/P*ee;lt.projectionMatrix.makePerspective(b,Q,D,tt,ee,P),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function Rt(lt,ut){ut===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(ut.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let ut=lt.near,Ct=lt.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),X.near=T.near=E.near=ut,X.far=T.far=E.far=Ct,(Z!==X.near||it!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),Z=X.near,it=X.far),X.layers.mask=lt.layers.mask|6,E.layers.mask=X.layers.mask&3,T.layers.mask=X.layers.mask&5;const gt=lt.parent,Dt=X.cameras;Rt(X,gt);for(let qt=0;qt<Dt.length;qt++)Rt(Dt[qt],gt);Dt.length===2?bt(X,E,T):X.projectionMatrix.copy(E.projectionMatrix),mt(lt,X,gt)};function mt(lt,ut,Ct){Ct===null?lt.matrix.copy(ut.matrixWorld):(lt.matrix.copy(Ct.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(ut.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(ut.projectionMatrix),lt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Mr*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(X)},this.getCameraTexture=function(lt){return p[lt]};let yt=null;function kt(lt,ut){if(u=ut.getViewerPose(l||o),m=ut,u!==null){const Ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;Ct.length!==X.cameras.length&&(X.cameras.length=0,gt=!0);for(let O=0;O<Ct.length;O++){const vt=Ct[O];let ft=null;if(d!==null)ft=d.getViewport(vt);else{const xt=h.getViewSubImage(f,vt);ft=xt.viewport,O===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let dt=F[O];dt===void 0&&(dt=new Ln,dt.layers.enable(O),dt.viewport=new Ue,F[O]=dt),dt.matrix.fromArray(vt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(vt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(ft.x,ft.y,ft.width,ft.height),O===0&&(X.matrix.copy(dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),gt===!0&&X.cameras.push(dt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const O=h.getDepthInformation(Ct[0]);O&&O.isValid&&O.texture&&x.init(O,s.renderState)}if(Dt&&Dt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let O=0;O<Ct.length;O++){const vt=Ct[O].camera;if(vt){let ft=p[vt];ft||(ft=new Fc,p[vt]=ft);const dt=h.getCameraImage(vt);ft.sourceTexture=dt}}}}for(let Ct=0;Ct<I.length;Ct++){const gt=C[Ct],Dt=I[Ct];gt!==null&&Dt!==void 0&&Dt.update(gt,ut,l||o)}yt&&yt(lt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}const Nt=new zf;Nt.setAnimationLoop(kt),this.setAnimationLoop=function(lt){yt=lt},this.dispose=function(){}}}const Yi=new kn,c1=new Ee;function u1(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===ln&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===ln&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,Yi.copy(M),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),x.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Yi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const S=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(m(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",x));const I=y.program;n.updateUBOMapping(S,I);const C=t.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function u(S){const y=h();S.__bindingPointIndex=y;const M=i.createBuffer(),I=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],M=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,N=M.length;C<N;C++){const U=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,T=U.length;E<T;E++){const F=U[E];if(d(F,C,E,I)===!0){const X=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value];let it=0;for(let st=0;st<Z.length;st++){const ht=Z[st],Et=g(ht);typeof ht=="number"||typeof ht=="boolean"?(F.__data[0]=ht,i.bufferSubData(i.UNIFORM_BUFFER,X+it,F.__data)):ht.isMatrix3?(F.__data[0]=ht.elements[0],F.__data[1]=ht.elements[1],F.__data[2]=ht.elements[2],F.__data[3]=0,F.__data[4]=ht.elements[3],F.__data[5]=ht.elements[4],F.__data[6]=ht.elements[5],F.__data[7]=0,F.__data[8]=ht.elements[6],F.__data[9]=ht.elements[7],F.__data[10]=ht.elements[8],F.__data[11]=0):(ht.toArray(F.__data,it),it+=Et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,M,I){const C=S.value,N=y+"_"+M;if(I[N]===void 0)return typeof C=="number"||typeof C=="boolean"?I[N]=C:I[N]=C.clone(),!0;{const U=I[N];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return I[N]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function m(S){const y=S.uniforms;let M=0;const I=16;for(let N=0,U=y.length;N<U;N++){const E=Array.isArray(y[N])?y[N]:[y[N]];for(let T=0,F=E.length;T<F;T++){const X=E[T],Z=Array.isArray(X.value)?X.value:[X.value];for(let it=0,st=Z.length;it<st;it++){const ht=Z[it],Et=g(ht),nt=M%I,pt=nt%Et.boundary,bt=nt+pt;M+=pt,bt!==0&&I-bt<Et.storage&&(M+=I-bt),X.__data=new Float32Array(Et.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=Et.storage}}}const C=M%I;return C>0&&(M+=I-C),S.__size=M,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class f1{constructor(t={}){const{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=Ve;let C=0,N=0,U=null,E=-1,T=null;const F=new Ue,X=new Ue;let Z=null;const it=new Qt(0);let st=0,ht=e.width,Et=e.height,nt=1,pt=null,bt=null;const Rt=new Ue(0,0,ht,Et),mt=new Ue(0,0,ht,Et);let yt=!1;const kt=new Xa;let Nt=!1,lt=!1;const ut=new Ee,Ct=new B,gt=new Ue,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function ue(){return U===null?nt:1}let O=n;function vt(w,W){return e.getContext(w,W)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",Y,!1),O===null){const W="webgl2";if(O=vt(W,w),O===null)throw vt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ft,dt,xt,_t,wt,Pt,ie,ee,P,b,Q,D,tt,q,A,L,k,V,R,G,et,ot,at,_;function v(){ft=new Eg(O),ft.init(),ot=new kf(O,ft),dt=new gg(O,ft,t,ot),xt=new i1(O,ft),dt.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),_t=new wg(O),wt=new Wx,Pt=new s1(O,ft,xt,wt,dt,ot,_t),ie=new _g(M),ee=new yg(M),P=new Ip(O),at=new pg(O,P),b=new bg(O,P,_t,at),Q=new Rg(O,b,P,_t),R=new Ag(O,dt,Pt),L=new xg(wt),D=new Gx(M,ie,ee,ft,dt,at,L),tt=new u1(M,wt),q=new qx,A=new Kx(ft),V=new dg(M,ie,ee,xt,Q,d,c),k=new e1(M,Q,dt),_=new h1(O,_t,dt,xt),G=new mg(O,ft,_t),et=new Tg(O,ft,_t),_t.programs=D.programs,M.capabilities=dt,M.extensions=ft,M.properties=wt,M.renderLists=q,M.shadowMap=k,M.state=xt,M.info=_t}v();const z=new l1(M,O);this.xr=z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(ht,Et,!1))},this.getSize=function(w){return w.set(ht,Et)},this.setSize=function(w,W,rt=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,Et=W,e.width=Math.floor(w*nt),e.height=Math.floor(W*nt),rt===!0&&(e.style.width=w+"px",e.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(ht*nt,Et*nt).floor()},this.setDrawingBufferSize=function(w,W,rt){ht=w,Et=W,nt=rt,e.width=Math.floor(w*rt),e.height=Math.floor(W*rt),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,W,rt,$){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,W,rt,$),xt.viewport(F.copy(Rt).multiplyScalar(nt).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,W,rt,$){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,W,rt,$),xt.scissor(X.copy(mt).multiplyScalar(nt).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(w){xt.setScissorTest(yt=w)},this.setOpaqueSort=function(w){pt=w},this.setTransparentSort=function(w){bt=w},this.getClearColor=function(w){return w.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,rt=!0){let $=0;if(w){let K=!1;if(U!==null){const Tt=U.texture.format;K=Tt===ka||Tt===Va||Tt===Ba}if(K){const Tt=U.texture.type,It=Tt===Vn||Tt===Fi||Tt===Fs||Tt===os||Tt===za||Tt===Fa,Vt=V.getClearColor(),Lt=V.getClearAlpha(),jt=Vt.r,Kt=Vt.g,$t=Vt.b;It?(m[0]=jt,m[1]=Kt,m[2]=$t,m[3]=Lt,O.clearBufferuiv(O.COLOR,0,m)):(g[0]=jt,g[1]=Kt,g[2]=$t,g[3]=Lt,O.clearBufferiv(O.COLOR,0,g))}else $|=O.COLOR_BUFFER_BIT}W&&($|=O.DEPTH_BUFFER_BIT),rt&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),V.dispose(),q.dispose(),A.dispose(),wt.dispose(),ie.dispose(),ee.dispose(),Q.dispose(),at.dispose(),_.dispose(),D.dispose(),z.dispose(),z.removeEventListener("sessionstart",Me),z.removeEventListener("sessionend",Ke),ke.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=_t.autoReset,W=k.enabled,rt=k.autoUpdate,$=k.needsUpdate,K=k.type;v(),_t.autoReset=w,k.enabled=W,k.autoUpdate=rt,k.needsUpdate=$,k.type=K}function Y(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function H(w){const W=w.target;W.removeEventListener("dispose",H),Mt(W)}function Mt(w){Ut(w),wt.remove(w)}function Ut(w){const W=wt.get(w).programs;W!==void 0&&(W.forEach(function(rt){D.releaseProgram(rt)}),w.isShaderMaterial&&D.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,rt,$,K,Tt){W===null&&(W=Dt);const It=K.isMesh&&K.matrixWorld.determinant()<0,Vt=Ht(w,W,rt,$,K);xt.setMaterial($,It);let Lt=rt.index,jt=1;if($.wireframe===!0){if(Lt=b.getWireframeAttribute(rt),Lt===void 0)return;jt=2}const Kt=rt.drawRange,$t=rt.attributes.position;let oe=Kt.start*jt,pe=(Kt.start+Kt.count)*jt;Tt!==null&&(oe=Math.max(oe,Tt.start*jt),pe=Math.min(pe,(Tt.start+Tt.count)*jt)),Lt!==null?(oe=Math.max(oe,0),pe=Math.min(pe,Lt.count)):$t!=null&&(oe=Math.max(oe,0),pe=Math.min(pe,$t.count));const Te=pe-oe;if(Te<0||Te===1/0)return;at.setup(K,$,Vt,rt,Lt);let Se,ae=G;if(Lt!==null&&(Se=P.get(Lt),ae=et,ae.setIndex(Se)),K.isMesh)$.wireframe===!0?(xt.setLineWidth($.wireframeLinewidth*ue()),ae.setMode(O.LINES)):ae.setMode(O.TRIANGLES);else if(K.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),xt.setLineWidth(Zt*ue()),K.isLineSegments?ae.setMode(O.LINES):K.isLineLoop?ae.setMode(O.LINE_LOOP):ae.setMode(O.LINE_STRIP)}else K.isPoints?ae.setMode(O.POINTS):K.isSprite&&ae.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Zt=K._multiDrawStarts,xe=K._multiDrawCounts,se=K._multiDrawCount,Re=Lt?P.get(Lt).bytesPerElement:1,rn=wt.get($).currentProgram.getUniforms();for(let Oe=0;Oe<se;Oe++)rn.setValue(O,"_gl_DrawID",Oe),ae.render(Zt[Oe]/Re,xe[Oe])}else if(K.isInstancedMesh)ae.renderInstances(oe,Te,K.count);else if(rt.isInstancedBufferGeometry){const Zt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,xe=Math.min(rt.instanceCount,Zt);ae.renderInstances(oe,Te,xe)}else ae.render(oe,Te)};function zt(w,W,rt){w.transparent===!0&&w.side===He&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Yt(w,W,rt),w.side=oi,w.needsUpdate=!0,Yt(w,W,rt),w.side=He):Yt(w,W,rt)}this.compile=function(w,W,rt=null){rt===null&&(rt=w),p=A.get(rt),p.init(W),y.push(p),rt.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),w!==rt&&w.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const $=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const Vt=Tt[It];zt(Vt,rt,K),$.add(Vt)}else zt(Tt,rt,K),$.add(Tt)}),p=y.pop(),$},this.compileAsync=function(w,W,rt=null){const $=this.compile(w,W,rt);return new Promise(K=>{function Tt(){if($.forEach(function(It){wt.get(It).currentProgram.isReady()&&$.delete(It)}),$.size===0){K(w);return}setTimeout(Tt,10)}ft.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ne=null;function le(w){ne&&ne(w)}function Me(){ke.stop()}function Ke(){ke.start()}const ke=new zf;ke.setAnimationLoop(le),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(w){ne=w,z.setAnimationLoop(w),w===null?ke.stop():ke.start()},z.addEventListener("sessionstart",Me),z.addEventListener("sessionend",Ke),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(W),W=z.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,W,U),p=A.get(w,y.length),p.init(W),y.push(p),ut.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),kt.setFromProjectionMatrix(ut,Jn,W.reversedDepth),lt=this.localClippingEnabled,Nt=L.init(this.clippingPlanes,lt),x=q.get(w,S.length),x.init(),S.push(x),z.enabled===!0&&z.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&hn(Tt,W,-1/0,M.sortObjects)}hn(w,W,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(pt,bt),qt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,qt&&V.addToRenderList(x,w),this.info.render.frame++,Nt===!0&&L.beginShadows();const rt=p.state.shadowsArray;k.render(rt,w,W),Nt===!0&&L.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=x.opaque,K=x.transmissive;if(p.setupLights(),W.isArrayCamera){const Tt=W.cameras;if(K.length>0)for(let It=0,Vt=Tt.length;It<Vt;It++){const Lt=Tt[It];ct($,K,w,Lt)}qt&&V.render(w);for(let It=0,Vt=Tt.length;It<Vt;It++){const Lt=Tt[It];li(x,w,Lt,Lt.viewport)}}else K.length>0&&ct($,K,w,W),qt&&V.render(w),li(x,w,W);U!==null&&N===0&&(Pt.updateMultisampleRenderTarget(U),Pt.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,W),at.resetDefaultState(),E=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],Nt===!0&&L.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function hn(w,W,rt,$){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||kt.intersectsSprite(w)){$&&gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);const It=Q.update(w),Vt=w.material;Vt.visible&&x.push(w,It,Vt,rt,gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||kt.intersectsObject(w))){const It=Q.update(w),Vt=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),gt.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),gt.copy(It.boundingSphere.center)),gt.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Vt)){const Lt=It.groups;for(let jt=0,Kt=Lt.length;jt<Kt;jt++){const $t=Lt[jt],oe=Vt[$t.materialIndex];oe&&oe.visible&&x.push(w,It,oe,rt,gt.z,$t)}}else Vt.visible&&x.push(w,It,Vt,rt,gt.z,null)}}const Tt=w.children;for(let It=0,Vt=Tt.length;It<Vt;It++)hn(Tt[It],W,rt,$)}function li(w,W,rt,$){const K=w.opaque,Tt=w.transmissive,It=w.transparent;p.setupLightsView(rt),Nt===!0&&L.setGlobalState(M.clippingPlanes,rt),$&&xt.viewport(F.copy($)),K.length>0&&Bt(K,W,rt),Tt.length>0&&Bt(Tt,W,rt),It.length>0&&Bt(It,W,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ct(w,W,rt,$){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?zn:Vn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[$.id],It=$.viewport||F;Tt.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const Vt=M.getRenderTarget(),Lt=M.getActiveCubeFace(),jt=M.getActiveMipmapLevel();M.setRenderTarget(Tt),M.getClearColor(it),st=M.getClearAlpha(),st<1&&M.setClearColor(16777215,.5),M.clear(),qt&&V.render(rt);const Kt=M.toneMapping;M.toneMapping=Mi;const $t=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Nt===!0&&L.setGlobalState(M.clippingPlanes,$),Bt(w,rt,$),Pt.updateMultisampleRenderTarget(Tt),Pt.updateRenderTargetMipmap(Tt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let pe=0,Te=W.length;pe<Te;pe++){const Se=W[pe],ae=Se.object,Zt=Se.geometry,xe=Se.material,se=Se.group;if(xe.side===He&&ae.layers.test($.layers)){const Re=xe.side;xe.side=ln,xe.needsUpdate=!0,Wt(ae,rt,$,Zt,xe,se),xe.side=Re,xe.needsUpdate=!0,oe=!0}}oe===!0&&(Pt.updateMultisampleRenderTarget(Tt),Pt.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Vt,Lt,jt),M.setClearColor(it,st),$t!==void 0&&($.viewport=$t),M.toneMapping=Kt}function Bt(w,W,rt){const $=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Tt=w.length;K<Tt;K++){const It=w[K],Vt=It.object,Lt=It.geometry,jt=It.group;let Kt=It.material;Kt.allowOverride===!0&&$!==null&&(Kt=$),Vt.layers.test(rt.layers)&&Wt(Vt,W,rt,Lt,Kt,jt)}}function Wt(w,W,rt,$,K,Tt){w.onBeforeRender(M,W,rt,$,K,Tt),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(M,W,rt,$,w,Tt),K.transparent===!0&&K.side===He&&K.forceSinglePass===!1?(K.side=ln,K.needsUpdate=!0,M.renderBufferDirect(rt,W,$,K,w,Tt),K.side=oi,K.needsUpdate=!0,M.renderBufferDirect(rt,W,$,K,w,Tt),K.side=He):M.renderBufferDirect(rt,W,$,K,w,Tt),w.onAfterRender(M,W,rt,$,K,Tt)}function Yt(w,W,rt){W.isScene!==!0&&(W=Dt);const $=wt.get(w),K=p.state.lights,Tt=p.state.shadowsArray,It=K.state.version,Vt=D.getParameters(w,K.state,Tt,W,rt),Lt=D.getProgramCacheKey(Vt);let jt=$.programs;$.environment=w.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(w.isMeshStandardMaterial?ee:ie).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,jt===void 0&&(w.addEventListener("dispose",H),jt=new Map,$.programs=jt);let Kt=jt.get(Lt);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===It)return St(w,Vt),Kt}else Vt.uniforms=D.getUniforms(w),w.onBeforeCompile(Vt,M),Kt=D.acquireProgram(Vt,Lt),jt.set(Lt,Kt),$.uniforms=Vt.uniforms;const $t=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($t.clippingPlanes=L.uniform),St(w,Vt),$.needsLights=re(w),$.lightsStateVersion=It,$.needsLights&&($t.ambientLightColor.value=K.state.ambient,$t.lightProbe.value=K.state.probe,$t.directionalLights.value=K.state.directional,$t.directionalLightShadows.value=K.state.directionalShadow,$t.spotLights.value=K.state.spot,$t.spotLightShadows.value=K.state.spotShadow,$t.rectAreaLights.value=K.state.rectArea,$t.ltc_1.value=K.state.rectAreaLTC1,$t.ltc_2.value=K.state.rectAreaLTC2,$t.pointLights.value=K.state.point,$t.pointLightShadows.value=K.state.pointShadow,$t.hemisphereLights.value=K.state.hemi,$t.directionalShadowMap.value=K.state.directionalShadowMap,$t.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$t.spotShadowMap.value=K.state.spotShadowMap,$t.spotLightMatrix.value=K.state.spotLightMatrix,$t.spotLightMap.value=K.state.spotLightMap,$t.pointShadowMap.value=K.state.pointShadowMap,$t.pointShadowMatrix.value=K.state.pointShadowMatrix),$.currentProgram=Kt,$.uniformsList=null,Kt}function te(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=Do.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function St(w,W){const rt=wt.get(w);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function Ht(w,W,rt,$,K){W.isScene!==!0&&(W=Dt),Pt.resetTextureUnits();const Tt=W.fog,It=$.isMeshStandardMaterial?W.environment:null,Vt=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Oi,Lt=($.isMeshStandardMaterial?ee:ie).get($.envMap||It),jt=$.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Kt=!!rt.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$t=!!rt.morphAttributes.position,oe=!!rt.morphAttributes.normal,pe=!!rt.morphAttributes.color;let Te=Mi;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Te=M.toneMapping);const Se=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ae=Se!==void 0?Se.length:0,Zt=wt.get($),xe=p.state.lights;if(Nt===!0&&(lt===!0||w!==T)){const Be=w===T&&$.id===E;L.setState($,w,Be)}let se=!1;$.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==xe.state.version||Zt.outputColorSpace!==Vt||K.isBatchedMesh&&Zt.batching===!1||!K.isBatchedMesh&&Zt.batching===!0||K.isBatchedMesh&&Zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Zt.instancing===!1||!K.isInstancedMesh&&Zt.instancing===!0||K.isSkinnedMesh&&Zt.skinning===!1||!K.isSkinnedMesh&&Zt.skinning===!0||K.isInstancedMesh&&Zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Zt.instancingMorph===!1&&K.morphTexture!==null||Zt.envMap!==Lt||$.fog===!0&&Zt.fog!==Tt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==L.numPlanes||Zt.numIntersection!==L.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==Kt||Zt.morphTargets!==$t||Zt.morphNormals!==oe||Zt.morphColors!==pe||Zt.toneMapping!==Te||Zt.morphTargetsCount!==ae)&&(se=!0):(se=!0,Zt.__version=$.version);let Re=Zt.currentProgram;se===!0&&(Re=Yt($,W,K));let rn=!1,Oe=!1,Ie=!1;const we=Re.getUniforms(),Ae=Zt.uniforms;if(xt.useProgram(Re.program)&&(rn=!0,Oe=!0,Ie=!0),$.id!==E&&(E=$.id,Oe=!0),rn||T!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(O,"projectionMatrix",w.projectionMatrix),we.setValue(O,"viewMatrix",w.matrixWorldInverse);const Ye=we.map.cameraPosition;Ye!==void 0&&Ye.setValue(O,Ct.setFromMatrixPosition(w.matrixWorld)),dt.logarithmicDepthBuffer&&we.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&we.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Oe=!0,Ie=!0)}if(K.isSkinnedMesh){we.setOptional(O,K,"bindMatrix"),we.setOptional(O,K,"bindMatrixInverse");const Be=K.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),we.setValue(O,"boneTexture",Be.boneTexture,Pt))}K.isBatchedMesh&&(we.setOptional(O,K,"batchingTexture"),we.setValue(O,"batchingTexture",K._matricesTexture,Pt),we.setOptional(O,K,"batchingIdTexture"),we.setValue(O,"batchingIdTexture",K._indirectTexture,Pt),we.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&we.setValue(O,"batchingColorTexture",K._colorsTexture,Pt));const Ze=rt.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&R.update(K,rt,Re),(Oe||Zt.receiveShadow!==K.receiveShadow)&&(Zt.receiveShadow=K.receiveShadow,we.setValue(O,"receiveShadow",K.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ae.envMap.value=Lt,Ae.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(Ae.envMapIntensity.value=W.environmentIntensity),Oe&&(we.setValue(O,"toneMappingExposure",M.toneMappingExposure),Zt.needsLights&&ce(Ae,Ie),Tt&&$.fog===!0&&tt.refreshFogUniforms(Ae,Tt),tt.refreshMaterialUniforms(Ae,$,nt,Et,p.state.transmissionRenderTarget[w.id]),Do.upload(O,te(Zt),Ae,Pt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Do.upload(O,te(Zt),Ae,Pt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&we.setValue(O,"center",K.center),we.setValue(O,"modelViewMatrix",K.modelViewMatrix),we.setValue(O,"normalMatrix",K.normalMatrix),we.setValue(O,"modelMatrix",K.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Be=$.uniformsGroups;for(let Ye=0,Ei=Be.length;Ye<Ei;Ye++){const vn=Be[Ye];_.update(vn,Re),_.bind(vn,Re)}}return Re}function ce(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function re(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,W,rt){const $=wt.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),wt.get(w.texture).__webglTexture=W,wt.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:rt,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){const rt=wt.get(w);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0};const de=O.createFramebuffer();this.setRenderTarget=function(w,W=0,rt=0){U=w,C=W,N=rt;let $=!0,K=null,Tt=!1,It=!1;if(w){const Lt=wt.get(w);if(Lt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(Lt.__webglFramebuffer===void 0)Pt.setupRenderTarget(w);else if(Lt.__hasExternalTextures)Pt.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(Lt.__boundDepthTexture!==$t){if($t!==null&&wt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(w)}}const jt=w.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const Kt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?K=Kt[W][rt]:K=Kt[W],Tt=!0):w.samples>0&&Pt.useMultisampledRTT(w)===!1?K=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?K=Kt[rt]:K=Kt,F.copy(w.viewport),X.copy(w.scissor),Z=w.scissorTest}else F.copy(Rt).multiplyScalar(nt).floor(),X.copy(mt).multiplyScalar(nt).floor(),Z=yt;if(rt!==0&&(K=de),xt.bindFramebuffer(O.FRAMEBUFFER,K)&&$&&xt.drawBuffers(w,K),xt.viewport(F),xt.scissor(X),xt.setScissorTest(Z),Tt){const Lt=wt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,rt)}else if(It){const Lt=W;for(let jt=0;jt<w.textures.length;jt++){const Kt=wt.get(w.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,Kt.__webglTexture,rt,Lt)}}else if(w!==null&&rt!==0){const Lt=wt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,rt)}E=-1},this.readRenderTargetPixels=function(w,W,rt,$,K,Tt,It,Vt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt){xt.bindFramebuffer(O.FRAMEBUFFER,Lt);try{const jt=w.textures[Vt],Kt=jt.format,$t=jt.type;if(!dt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-$&&rt>=0&&rt<=w.height-K&&(w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt),O.readPixels(W,rt,$,K,ot.convert(Kt),ot.convert($t),Tt))}finally{const jt=U!==null?wt.get(U).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(w,W,rt,$,K,Tt,It,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt)if(W>=0&&W<=w.width-$&&rt>=0&&rt<=w.height-K){xt.bindFramebuffer(O.FRAMEBUFFER,Lt);const jt=w.textures[Vt],Kt=jt.format,$t=jt.type;if(!dt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt),O.readPixels(W,rt,$,K,ot.convert(Kt),ot.convert($t),0);const pe=U!==null?wt.get(U).__webglFramebuffer:null;xt.bindFramebuffer(O.FRAMEBUFFER,pe);const Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bd(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(oe),O.deleteSync(Te),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,rt=0){const $=Math.pow(2,-rt),K=Math.floor(w.image.width*$),Tt=Math.floor(w.image.height*$),It=W!==null?W.x:0,Vt=W!==null?W.y:0;Pt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,rt,0,0,It,Vt,K,Tt),xt.unbindTexture()};const Ce=O.createFramebuffer(),he=O.createFramebuffer();this.copyTextureToTexture=function(w,W,rt=null,$=null,K=0,Tt=null){Tt===null&&(K!==0?(Sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=K,K=0):Tt=0);let It,Vt,Lt,jt,Kt,$t,oe,pe,Te;const Se=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(rt!==null)It=rt.max.x-rt.min.x,Vt=rt.max.y-rt.min.y,Lt=rt.isBox3?rt.max.z-rt.min.z:1,jt=rt.min.x,Kt=rt.min.y,$t=rt.isBox3?rt.min.z:0;else{const Ze=Math.pow(2,-K);It=Math.floor(Se.width*Ze),Vt=Math.floor(Se.height*Ze),w.isDataArrayTexture?Lt=Se.depth:w.isData3DTexture?Lt=Math.floor(Se.depth*Ze):Lt=1,jt=0,Kt=0,$t=0}$!==null?(oe=$.x,pe=$.y,Te=$.z):(oe=0,pe=0,Te=0);const ae=ot.convert(W.format),Zt=ot.convert(W.type);let xe;W.isData3DTexture?(Pt.setTexture3D(W,0),xe=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Pt.setTexture2DArray(W,0),xe=O.TEXTURE_2D_ARRAY):(Pt.setTexture2D(W,0),xe=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const se=O.getParameter(O.UNPACK_ROW_LENGTH),Re=O.getParameter(O.UNPACK_IMAGE_HEIGHT),rn=O.getParameter(O.UNPACK_SKIP_PIXELS),Oe=O.getParameter(O.UNPACK_SKIP_ROWS),Ie=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$t);const we=w.isDataArrayTexture||w.isData3DTexture,Ae=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){const Ze=wt.get(w),Be=wt.get(W),Ye=wt.get(Ze.__renderTarget),Ei=wt.get(Be.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ye.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let vn=0;vn<Lt;vn++)we&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,K,$t+vn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,Tt,Te+vn)),O.blitFramebuffer(jt,Kt,It,Vt,oe,pe,It,Vt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||wt.has(w)){const Ze=wt.get(w),Be=wt.get(W);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Ce),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,he);for(let Ye=0;Ye<Lt;Ye++)we?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,K,$t+Ye):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,K),Ae?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.__webglTexture,Tt,Te+Ye):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,Tt),K!==0?O.blitFramebuffer(jt,Kt,It,Vt,oe,pe,It,Vt,O.COLOR_BUFFER_BIT,O.NEAREST):Ae?O.copyTexSubImage3D(xe,Tt,oe,pe,Te+Ye,jt,Kt,It,Vt):O.copyTexSubImage2D(xe,Tt,oe,pe,jt,Kt,It,Vt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ae?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(xe,Tt,oe,pe,Te,It,Vt,Lt,ae,Zt,Se.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(xe,Tt,oe,pe,Te,It,Vt,Lt,ae,Se.data):O.texSubImage3D(xe,Tt,oe,pe,Te,It,Vt,Lt,ae,Zt,Se):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,oe,pe,It,Vt,ae,Zt,Se.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,oe,pe,Se.width,Se.height,ae,Se.data):O.texSubImage2D(O.TEXTURE_2D,Tt,oe,pe,It,Vt,ae,Zt,Se);O.pixelStorei(O.UNPACK_ROW_LENGTH,se),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re),O.pixelStorei(O.UNPACK_SKIP_PIXELS,rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Oe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie),Tt===0&&W.generateMipmaps&&O.generateMipmap(xe),xt.unbindTexture()},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&Pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Pt.setTextureCube(w,0):w.isData3DTexture?Pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Pt.setTexture2DArray(w,0):Pt.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){C=0,N=0,U=null,xt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}const b_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ua,AddEquation:On,AddOperation:Wh,AdditiveBlending:Lo,AgXToneMapping:xc,AlphaFormat:bc,AlwaysCompare:ef,AlwaysDepth:Bo,AlwaysStencilFunc:Kl,ArcCurve:vf,ArrayCamera:Uf,BackSide:ln,BasicDepthPacking:qh,Box3:Kn,BoxGeometry:ti,BoxHelper:Cp,BufferAttribute:un,BufferGeometry:Fe,ByteType:Mc,Camera:Ic,CanvasTexture:Un,CapsuleGeometry:Oc,CatmullRomCurve3:Mf,CineonToneMapping:mc,CircleGeometry:Er,ClampToEdgeWrapping:Ni,Clock:Nf,Color:Qt,ColorManagement:be,ConeGeometry:Ui,ConstantAlphaFactor:kh,ConstantColorFactor:Bh,Controls:Pp,CubeCamera:hf,CubeReflectionMapping:ss,CubeRefractionMapping:rs,CubeTexture:Lc,CubeUVReflectionMapping:Ar,CubicBezierCurve:Vc,CubicBezierCurve3:Sf,CullFaceBack:Zl,CullFaceFront:Rh,CullFaceNone:Ah,Curve:ei,CurvePath:Ef,CustomBlending:fc,CustomToneMapping:gc,CylinderGeometry:En,Data3DTexture:lf,DataArrayTexture:Cc,DataTexture:Ws,DepthFormat:Os,DepthStencilFormat:as,DepthTexture:Ya,DirectionalLight:Tp,DoubleSide:He,DstAlphaFactor:zo,DstColorFactor:Fo,DynamicDrawUsage:nf,EdgesGeometry:jd,EllipseCurve:ja,EqualCompare:$h,EqualDepth:ko,EquirectangularReflectionMapping:xr,EquirectangularRefractionMapping:Xo,Euler:kn,EventDispatcher:Bi,ExternalTexture:Fc,ExtrudeGeometry:zi,Float32BufferAttribute:ge,FloatType:Bn,Fog:Uc,FogExp2:Wa,FrontSide:oi,Frustum:Xa,GLSL3:Ql,GreaterCompare:Kh,GreaterDepth:Go,GreaterEqualCompare:tf,GreaterEqualDepth:Ho,GridHelper:Rp,Group:ze,HalfFloatType:zn,HemisphereLight:yp,IcosahedronGeometry:Za,ImageUtils:of,InstancedBufferAttribute:tc,InstancedMesh:Nc,IntType:Na,InterleavedBuffer:pf,InterleavedBufferAttribute:yr,KeepStencilOp:Zi,Layers:Ga,LessCompare:Jh,LessDepth:Vo,LessEqualCompare:Ac,LessEqualDepth:is,Light:Ka,Line:xf,LineBasicMaterial:Pr,LineCurve:kc,LineCurve3:yf,LineSegments:qa,LinearFilter:Nn,LinearMipmapLinearFilter:vi,LinearMipmapNearestFilter:Co,LinearSRGBColorSpace:Oi,LinearToneMapping:dc,LinearTransfer:_r,MOUSE:od,Material:Qn,MathUtils:ya,Matrix3:me,Matrix4:Ee,MaxEquation:Ih,Mesh:Jt,MeshBasicMaterial:pn,MeshDepthMaterial:Df,MeshDistanceMaterial:If,MeshLambertMaterial:Pf,MeshNormalMaterial:Cf,MeshPhysicalMaterial:ai,MeshStandardMaterial:on,MinEquation:Dh,MirroredRepeatWrapping:qo,MixOperation:Gh,MultiplyBlending:$l,MultiplyOperation:La,NearestFilter:mn,NearestMipmapLinearFilter:ar,NearestMipmapNearestFilter:Xh,NeutralToneMapping:_c,NeverCompare:Zh,NeverDepth:Oo,NoBlending:sn,NoColorSpace:_i,NoToneMapping:Mi,NormalBlending:ts,NotEqualCompare:Qh,NotEqualDepth:Wo,Object3D:qe,ObjectSpaceNormalMap:jh,OctahedronGeometry:Xc,OneFactor:Lh,OneMinusConstantAlphaFactor:Hh,OneMinusConstantColorFactor:Vh,OneMinusDstAlphaFactor:zh,OneMinusDstColorFactor:Fh,OneMinusSrcAlphaFactor:No,OneMinusSrcColorFactor:Nh,OrthographicCamera:Qa,PCFShadowMap:uc,PCFSoftShadowMap:hc,PMREMGenerator:Ra,Path:Aa,PerspectiveCamera:Ln,Plane:Li,PlaneGeometry:an,PointLight:Yc,Points:_f,PointsMaterial:zc,PolyhedronGeometry:Dr,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Gc,Quaternion:Gs,RED_GREEN_RGTC2_Format:va,RED_RGTC1_Format:xa,REVISION:"180",RGBADepthPacking:Yh,RGBAFormat:Tn,RGBAIntegerFormat:ka,RGBA_ASTC_10x10_Format:ha,RGBA_ASTC_10x5_Format:la,RGBA_ASTC_10x6_Format:ca,RGBA_ASTC_10x8_Format:ua,RGBA_ASTC_12x10_Format:fa,RGBA_ASTC_12x12_Format:da,RGBA_ASTC_4x4_Format:ta,RGBA_ASTC_5x4_Format:ea,RGBA_ASTC_5x5_Format:na,RGBA_ASTC_6x5_Format:ia,RGBA_ASTC_6x6_Format:sa,RGBA_ASTC_8x5_Format:ra,RGBA_ASTC_8x6_Format:oa,RGBA_ASTC_8x8_Format:aa,RGBA_BPTC_Format:pa,RGBA_ETC2_EAC_Format:Qo,RGBA_PVRTC_2BPPV1_Format:Jo,RGBA_PVRTC_4BPPV1_Format:Zo,RGBA_S3TC_DXT1_Format:hr,RGBA_S3TC_DXT3_Format:fr,RGBA_S3TC_DXT5_Format:dr,RGBFormat:Tc,RGB_BPTC_SIGNED_Format:ma,RGB_BPTC_UNSIGNED_Format:ga,RGB_ETC1_Format:$o,RGB_ETC2_Format:Ko,RGB_PVRTC_2BPPV1_Format:jo,RGB_PVRTC_4BPPV1_Format:Yo,RGB_S3TC_DXT1_Format:ur,RGFormat:wc,RGIntegerFormat:Va,RawShaderMaterial:Rf,Ray:Cr,Raycaster:wp,RedFormat:Oa,RedIntegerFormat:Ba,ReinhardToneMapping:pc,RenderTarget:af,RepeatWrapping:wn,ReverseSubtractEquation:Ph,RingGeometry:Ja,SIGNED_RED_GREEN_RGTC2_Format:Ma,SIGNED_RED_RGTC1_Format:_a,SRGBColorSpace:Ve,SRGBTransfer:De,Scene:df,ShaderChunk:_e,ShaderLib:Yn,ShaderMaterial:Xe,Shape:es,ShapeUtils:Qi,ShortType:Sc,Source:Ha,Sphere:Vi,SphereGeometry:ks,Spherical:Ap,SplineCurve:Wc,Sprite:Gd,SpriteMaterial:mf,SrcAlphaFactor:Uo,SrcAlphaSaturateFactor:Oh,SrcColorFactor:Uh,StaticDrawUsage:Sa,SubtractEquation:Ch,SubtractiveBlending:Jl,TOUCH:ad,TangentSpaceNormalMap:Rr,Texture:cn,TorusGeometry:$a,Triangle:bn,TubeGeometry:qc,UVMapping:vc,Uint16BufferAttribute:Pc,Uint32BufferAttribute:Dc,UniformsLib:Gt,UniformsUtils:Zn,UnsignedByteType:Vn,UnsignedInt101111Type:Ec,UnsignedInt248Type:os,UnsignedInt5999Type:yc,UnsignedIntType:Fi,UnsignedShort4444Type:za,UnsignedShort5551Type:Fa,UnsignedShortType:Fs,VSMShadowMap:ii,Vector2:At,Vector3:B,Vector4:Ue,WebGLCoordinateSystem:Jn,WebGLCubeRenderTarget:ff,WebGLRenderTarget:_n,WebGLRenderer:f1,WebGLUtils:kf,WebGPUCoordinateSystem:vr,WebXRController:Po,ZeroFactor:Is,createCanvasElement:rf},Symbol.toStringTag,{value:"Module"})),oc=56,ac=38,d1=3.8,p1=(i=oc,t=ac)=>({x:i/oc,z:t/ac});function m1(){const i=[],t=[],e=[],n=[],s=new Set,r=(l,u,h,f,d,m,g,x,p)=>Object.freeze({id:l,label:u,x0:h,x1:f,z0:d,z1:m,pcs:g,side:x,kind:p});for(let l=0;l<5;l++){let u=-13.7+5.8*l,h=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),u,h,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),u,h,6.5,14.5,4,"lower","classroom"))}t.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function o(l,u,h,f,d){const m=[l,u,h,f,d].map(g=>typeof g=="number"?g.toFixed(6):g).join(":");s.has(m)||(s.add(m),e.push(Object.freeze({axis:l,x0:u,z0:h,x1:f,z1:d})))}for(const l of[...i,...t]){const{x0:u,x1:h,z0:f,z1:d,side:m}=l,g=(u+h)/2,x=m==="upper"?d:f,p=m==="upper"?f:d;o("z",u,p,h,p),o("x",u,f,u,d),o("x",h,f,h,d),o("z",u,x,g-.72,x),o("z",g+.72,x,h,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:g,z:x,side:"z",roomSide:m,kind:l.kind}))}const a=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],c=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(t),walls:Object.freeze(e),doors:Object.freeze(n),stairs:Object.freeze(a.map(Object.freeze)),elevators:Object.freeze(c.map(Object.freeze))}}const qs=m1(),Hf=qs.rooms,g1=qs.bathrooms,x1=qs.walls,_1=qs.doors,v1=qs.stairs,Zc=qs.elevators;Zc[0];function M1(){const i=[],t=[],e=[],n=[],s=new Set;function r(d,m,g,x,p){const S=[d,m,g,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:m,z0:g,x1:x,z1:p}))}const o=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),a=o.D.z0,c=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:o.divider,x1:o.right,doorX:(o.C.x0+o.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:o.left,x1:o.divider,doorX:-18,aforo:20}];for(const d of c)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:o.back,z1:a,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,o.back,d.x1,o.back),r("x",d.x0,o.back,d.x0,a),r("x",d.x1,o.back,d.x1,a),r("z",d.x0,a,d.doorX-.72,a),r("z",d.doorX+.72,a,d.x1,a),e.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:a,side:"z",roomSide:"upper",kind:"classroom"});t.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),t.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const l=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],u=Zc.map(d=>({...d}));return{rooms:i,bathrooms:t,doors:e,walls:n,stairs:l,elevators:u,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:o}}const xi=M1(),S1=(i=1)=>i===0?xi.rooms:Hf;function T_(i=1,t=1,e=1){const n=[];for(const s of S1(e).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,o=(s.z0+s.z1)/2;for(const a of[-1.35,1.05])for(const c of e===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+c)*i,z:(o+a)*t,room:s.id})}return n}const Ft=xi.atrium,Dn=10.2;function $n(i,t,e,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const o=new Un(r);return o.colorSpace=Ve,o.anisotropy=8,s&&(o.wrapS=o.wrapT=wn,o.repeat.set(...s)),n?new pn({map:o,toneMapped:!1,side:He}):new on({map:o,roughness:.8,side:He})}function Jc(i,t,e,n,s,r){let o=7;const a=()=>(o=o*16807%2147483647)/2147483647;for(let c=0;c<n;c++)i.fillStyle=s[c%s.length],i.fillRect(a()*t,a()*e,r*(.5+a()),r*(.5+a()))}function mi(i,t){return $n(256,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),Jc(e,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:t})}function kl(i,t,e){return $n(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Jc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let o=0;o<70;o++)n.fillStyle="#8b857b1a",n.fillRect(o*67%s,o*37%r,2,22+o%5*7);n.strokeStyle=t,n.lineWidth=2;for(let o=0;o<=2;o++)n.beginPath(),n.moveTo(o*128,0),n.lineTo(o*128,r),n.moveTo(0,o*128),n.lineTo(s,o*128),n.stroke()},{lit:!1,repeat:e})}function Gf(i,t,e,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r,a=t+n*Math.cos(o),c=e+n*Math.sin(o);r?i.lineTo(a,c):i.moveTo(a,c)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(t+n*.45,e-n*.34),i.lineTo(t-n*.3,e-n*.34),i.lineTo(t-n*.42,e-n*.05),i.lineTo(t+n*.42,e+n*.05),i.lineTo(t+n*.3,e+n*.34),i.lineTo(t-n*.45,e+n*.34),i.stroke()}function Ki(i,t,e,n,s,r){t.forEach((o,a)=>i.fillText(o,e,n+a*s,r))}function gh(i,t,e){const s=Math.round(512*e/t);return $n(512,s,r=>{const o=i==="idiomas",a=s*.58;r.fillStyle=o?"#5aa9d6":"#17306f",r.fillRect(0,0,512,a),r.fillStyle="#f4f5f6",r.fillRect(0,a,512,s-a),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const c=s*.19;if(o){r.strokeRect(150,c-135,105,75),r.strokeRect(255,c-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,c,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,c+135),r.lineTo(l-45,c+70),r.lineTo(l+45,c+70),r.lineTo(l+55,c+135),r.stroke()}else r.strokeRect(165,c-70,182,128),r.beginPath(),r.moveTo(165,c+20),r.lineTo(347,c+20),r.moveTo(256,c+58),r.lineTo(256,c+105),r.moveTo(205,c+108),r.lineTo(307,c+108),r.stroke();r.textAlign="center",r.textBaseline="middle",o?(r.font="900 76px Arial",r.fillStyle="#fff",Ki(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Ki(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Ki(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Ki(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${o?60:52}px Arial`,Ki(r,o?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,o?s*.675:s*.637,s*(o?.03:.027),420),Gf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(o?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(o?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function We(i,t,e,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:o=800}={}){const c=Math.max(64,Math.round(768*t/i));return $n(768,c,l=>{l.fillStyle=n,l.fillRect(0,0,768,c),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const u=c/e.length;l.font=`${o} ${Math.round(u*r)}px Arial`,e.forEach((h,f)=>l.fillText(h,768/2,u*(f+.53),744))})}function Ii(){return $n(512,320,(i,t,e)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,t,e),i.fillStyle="#1b4a8c",i.fillRect(0,0,t,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let o=0;o<6;o++)i.fillRect(s+7,r+52+o*9,50+o*13%18,3)}})}function Hl(i,t,e){return $n(256,Math.round(256*t/i),(n,s,r)=>{n.fillStyle=e?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Gf(n,52,r*.55,30,e?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=e?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function xh(i,t){return $n(256,Math.round(256*t/i),(e,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,o)=>{e.fillStyle=r,e.fillRect(0,o*s/6,n,s/6+1)}),e.fillStyle="#fff",e.fillRect(55,12,146,40),e.fillStyle="#10295c",e.textAlign="center",e.textBaseline="middle",e.font="800 24px Arial",e.fillText("SENATI",n/2,33),e.fillStyle="#fff",e.font="900 43px Arial",Ki(e,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),e.fillStyle="#ffd23f",e.font="900 31px Arial",Ki(e,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),e.fillStyle="#fff",e.fillRect(n/2-34,s*.79,68,68),e.fillStyle="#111";for(let r=0;r<30;r++)e.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function y1({parent:i,levelHeight:t,levels:e,X:n,Z:s,floorWallBoxes:r,put:o,mat:a}){const c=new ze;c.name="Hall central SENATI · primer piso según fotos",i.add(c);const l=t*e;r[0];const u=(_,v,z,j,J,Y,H)=>o(c,n(v-_),j-z,s(Y-J),n((_+v)/2),(z+j)/2,s((J+Y)/2),H,!1),h=(_,v,z,j,J)=>r[_].push({x0:n(v),x1:n(z),z0:s(j),z1:s(J)}),f=(_,v,z,j,J,Y,H)=>{u(_,v,z,j,J,Y,H),h(0,_,v,J,Y)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function m(_,v,z,j,J,Y,H,Mt){const Ut=_[1]==="x"?s(1):n(1),zt=new Jt(new an(J*Ut,Y),H);return zt.position.set(n(v),z,s(j)),zt.rotation.y=d[_],Mt&&(zt.name=Mt),c.add(zt),zt}const g=new pn({color:16645360,toneMapped:!1}),x=a("#e9eae6",.88),p=a("#ece9df",.9),S=a("#1750a4",.62),y=a("#132e63",.7),M=a("#a5262a",.55,.2),I=a("#8f989e",.42,.5),C=a("#202429",.55,.25),N=a("#dfe3e4",.4,.3),U=a("#8c3a28",.65),E=a("#4a4f55",.8),T=new on({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),F=new on({color:13622493,roughness:.7,emissive:3161150}),X=new on({color:15986650,roughness:.9,emissive:6972752}),Z=mi("#7d6c5c",[3,7]),it=mi("#8b7a69",[8,1]),st=mi("#7f8b8d",[1,8]),ht=mi("#aa9a83",[5,2]),Et=mi("#8e8a82",[1,2]),nt=kl("#bcb9b1","#8f8c84",[28,18]);function pt(_,v,z,j,J,Y){const H=new Jt(new an(n(v-_),s(j-z)),J);H.rotation.x=-Math.PI/2,H.position.set(n((_+v)/2),Y,s((z+j)/2)),c.add(H)}pt(-21.43,23.8,-15,13.5,nt,.081),pt(-7.4,Ft.x1,5.35,Dn,kl("#ae9a80","#877560",[18,5]),.084);const bt=t-.09,Rt=(_,v,z,j,J=p)=>f(_,v,0,bt,z,j,J),mt=xi.zigzag;Rt(-21.43,mt.A.x0,-2.57,-2.45,ht),Rt(mt.A.x1,-7.65,-2.57,-2.45,ht),Rt(-21.43,-16.06,.95,1.07,S),Rt(-12.74,-7.65,.95,1.07,p),u(-12.74,-7.65,0,1.05,.935,.95,S);const yt=.12,kt=(_,v,z,j,J=p)=>Rt(_,v,z,j,J);kt(mt.A.x0-yt,mt.A.x0,mt.B.z1,-2.45),kt(mt.A.x1,mt.A.x1+yt,mt.B.z0-yt,-2.45),kt(mt.C.x0-yt,mt.A.x0,mt.B.z1,mt.B.z1+yt),kt(mt.C.x1,mt.A.x1,mt.B.z0-yt,mt.B.z0),kt(mt.C.x0-yt,mt.C.x0,mt.D.z1,mt.B.z1),kt(mt.C.x1,mt.C.x1+yt,mt.D.z0,mt.B.z0),kt(mt.D.xEnd-yt,mt.C.x0,mt.D.z1,mt.D.z1+yt),kt(mt.D.xEnd-yt,mt.D.xEnd,mt.D.z0,mt.D.z1+yt);for(const _ of xi.doors){const v=_.id==="p1-S110";m("+z",_.x,2.76,_.z+.075,1.15,.42,We(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),m("+z",_.x-.95,1.9,_.z+.07,.34,.3,We(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),v&&m("+z",_.x-.95,1.55,_.z+.07,.34,.18,We(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=xi.doors[0].x,v=xi.doors[0].z;u(_-.76,_+.76,2.38,2.5,v-.07,v+.07,N);for(const z of[_-.76,_,_+.76])u(z-.035,z+.035,0,2.5,v-.07,v+.07,N)}{const v=mt.D.z1;u(-16.2-.5,-16.2+.5,0,2.2,v-.035,v,a("#8d9195",.55,.2)),m("-z",-16.2+.2,1.55,v-.04,.3,.42,We(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),m("-z",-16.2-.2,1.2,v-.04,.34,.28,We(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=mt.D.xEnd,v=(mt.D.z0+mt.D.z1)/2;u(_+.005,_+.05,0,2.15,v-.45,v+.45,N),u(_+.045,_+.06,.1,2.08,v-.38,v+.38,F)}m("-x",mt.A.x1-.01,1.9,-3.6,.5,.7,We(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),m("+z",-15,2.76,mt.D.z0+.075,.95,.28,We(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),m("+z",mt.A.x1-.9,1.72,mt.B.z0+.01,1.1,.8,Ii(),"Panel de avisos (zigzag)"),u(mt.A.x0+.1,mt.A.x0+.19,3,3.09,mt.B.z1,-2.45,M),u(mt.C.x0,mt.A.x0,3,3.09,mt.B.z1-.19,mt.B.z1-.1,M),u(mt.C.x0+.1,mt.C.x0+.19,3,3.09,mt.D.z1,mt.B.z1,M),u(mt.D.xEnd,mt.C.x0,3,3.09,mt.D.z1-.19,mt.D.z1-.1,M);for(const[_,v]of[[.95,4.4],[5.6,9.8],[11,13.5]])Rt(-16.06,-15.94,_,v);for(const[_,v]of[[1.07,6.4],[7.8,13.5]])Rt(-12.86,-12.74,_,v);Rt(-16.06,-12.74,13.5,13.62),m("-z",-14.4,1.75,13.485,1.5,1,Ii());for(const _ of[4.4,9.8,6.4]){const v=_===6.4?-12.8:-16,z=_===6.4?1.4:1.2;u(v-.09,v+.09,2.5,bt,_,_+z,p);for(const j of[_,_+z])u(v-.1,v+.1,0,2.5,j-.045,j+.045,S)}m("-x",-12.875,2.85,7.1,1.35,.5,We(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),u(-12.97,-12.89,.02,2.42,7.84,9.1,a("#b9c4c9",.5,.3)),Rt(-12.86,-7.65,7.8,7.92),Rt(-7.65,-7.4,4.6,7.92,Z);for(const _ of xi.stairs)for(const v of[_.xMin-.08,_.xMax+.08])f(v-.05,v+.05,0,1.1,_.zTop,_.zBottom,a("#d5d9da",.8));const Nt=a("#f6f7f4",.3),lt=kl("#bcd3d6","#8fadb3",[4,4]);for(const _ of xi.bathrooms){const v=_.id==="WC1",z=(_.z0+_.z1)/2;pt(_.x0,_.x1,_.z0,_.z1,lt,.086),Rt(_.x0-.12,_.x0,_.z0,_.z1),Rt(_.x0,-16.06,_.z0-.06,_.z0+.06),Rt(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const J of[_.z0+.65,_.z1-.65])f(_.x0+.2,_.x0+.85,.1,.52,J-.24,J+.24,Nt),u(_.x0+.05,_.x0+.24,.4,.95,J-.26,J+.26,Nt);f(_.x0,_.x0+1.6,0,2,z-.05,z+.05,a("#cdd7da",.7));for(const J of[-18.2,-17.1])f(J-.3,J+.3,.78,.92,_.z0+.06,_.z0+.5,Nt),m("+z",J,1.65,_.z0+.075,.62,.7,a("#9fc0cc",.12,.7));const j=v?5:10.4;m("+x",-15.925,2.76,j,1.3,.42,We(1.3,.42,[v?"♂  HOMBRES":"♀  MUJERES"],{bg:v?"#1251a8":"#9b2c63"}),"SS. HH. "+(v?"Hombres":"Mujeres")),m("+x",-15.925,1.6,j-.92,.34,.5,We(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,v,z]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])m("-x",_,2.98,v,1.75,.34,We(1.75,.34,[z]),z);u(-20.55,-20.3,2.78,bt,-2.45,.95,S),m("-x",-20.57,3.22,-.75,2.6,.72,We(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),u(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const _ of[-17.5,-11.4])u(_-.52,_+.52,.02,2.42,-2.45,-2.4,N),u(_-.45,_+.45,.1,2.34,-2.4,-2.385,a("#b7c3c5",.6)),u(_+.26,_+.34,1.1,1.16,-2.385,-2.34,I);u(-16.72,-16.52,.55,1.18,-2.45,-2.28,M),f(-17.05,-16.55,0,bt,.62,.95,ht),m("-z",-18.15,1.72,.935,1.35,1.15,Ii()),m("-z",-20,1.65,.935,.72,1,We(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),m("-z",-10.1,1.72,.92,1.7,1.1,Ii());for(const _ of[-2.2,.65]){u(-21.2,-7.6,3.36,3.45,_,_+.09,M);for(let v=-20;v<-8;v+=2.4)u(v,v+.07,3.36,bt,_-.02,_+.11,M)}u(-21,-7.7,3.5,3.56,.2,.32,I);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])u(_-.12,_+.12,3.59,3.63,-1.35,-.15,g);for(const _ of[3,10])u(-15,-13.8,3.59,3.63,_-.1,_+.1,g);for(const[_,v]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])u(_-.3,_+.3,3.59,3.63,v-.1,v+.1,g);const ut=Ft.x0-.25;u(ut,Ft.x0,0,l-.05,Ft.z0,-2.45,Z),u(ut,Ft.x0,0,l-.05,.95,Ft.z1,Z),u(ut,Ft.x0,3.12,l-.05,-2.45,.95,Z),h(0,ut,Ft.x0,Ft.z0,-2.45),h(0,ut,Ft.x0,.95,Ft.z1),f(ut,Ft.x0,0,bt,Ft.z1,4.6,Z),f(ut,Ft.x0,0,bt,7.92,Dn,Z),f(ut,Ft.x0,0,bt,-Dn,Ft.z0,Z),f(Ft.x0,-6.55,0,l-.7,1.35,3.85,st);for(const _ of[6.4,19.4])m("+x",-6.53,_,2.6,.62,.46,We(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");m("+x",Ft.x0+.02,3.36,-.75,1.25,.36,We(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Ct=(_,v,z,j,J,Y)=>{f(_-.06,_,.12,j+.12,v-z/2,v+z/2,C),m("+x",_+.006,j/2+.12,v,z,j,J,Y),h(0,_-.25,_+.06,v-z/2,v+z/2),u(_-.28,_+.14,.08,.13,v-z/2,v+z/2,I)};Ct(-6.15,4.35,.86,2.15,Hl(.86,2.15,!1),"Roll-up ETI SENATI"),Ct(-6.15,3.18,.9,2.2,xh(.9,2.2),"Roll-up Dale play 1"),Ct(-6.15,2.16,.9,2.2,xh(.9,2.2),"Roll-up Dale play 2"),m("+x",Ft.x0+.02,1.72,5.75,1.3,1.05,Ii()),u(Ft.x0,Ft.x0+.015,1.1,2.35,1.02,1.34,g),m("+x",Ft.x0+.02,2.65,1.16,.3,.34,We(.3,.34,["S"],{bg:"#17824a",size:.75}));const gt=Ft.x1,Dt=Ft.x1+.28,qt=-.45,ue=.85;u(gt,Dt,0,l-.05,Ft.z0,qt,Z),u(gt,Dt,0,l-.05,ue,Ft.z1,Z),u(gt,Dt,2.55,l-.05,qt,ue,Z),h(0,gt,Dt,Ft.z0,qt),h(0,gt,Dt,ue,Ft.z1);for(const _ of[qt,ue])u(gt-.035,gt+.1,0,2.55,_-.05,_+.05,N);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])u(gt-.07,gt,_-.62,_+.62,-.31,.71,N),u(gt-.085,gt-.07,_-.52,_+.52,-.21,.61,X),u(gt-.095,gt-.085,_-.52,_-.46,-.21,.61,I),u(gt-.1,gt-.09,_+.2,_+.46,.2,.52,g),u(gt-.05,gt,_+.9,_+1.04,-.36,.76,N);m("-x",gt-.09,11.25,-2.4,2.65,13.6,gh("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),m("-x",gt-.09,10.85,2.8,2.65,13.4,gh("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),u(gt-.26,gt-.12,3.25,3.38,-Dn+.2,Dn-.2,M);for(let _=-9;_<10;_+=1.65)u(gt-.2,gt,3.2,3.43,_,_+.08,M);const O=We(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(gt-.68,gt-.02,0,2.05,-3.55,-2.55,a("#b8161d",.5)),m("-x",gt-.69,1.08,-3.05,.88,1.82,O,"Máquina Coca-Cola"),f(gt-.68,gt-.02,0,2.05,-2.45,-1.4,C),m("-x",gt-.69,1.12,-1.93,.92,1.7,We(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),m("-x",gt-.015,1.7,-4.05,.85,1.05,Ii()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,v)=>{const z=1.14+v*.37;f(gt-.52,gt-.14,.08,.88,z,z+.31,a(_,.65)),u(gt-.54,gt-.13,.88,.95,z-.01,z+.32,E),m("-x",gt-.528,.52,z+.155,.19,.2,We(.19,.2,["♻"],{bg:_,fg:v?"#fff":"#26603c",size:.9}))}),m("-x",gt-.02,1.2,1.87,1.55,.24,We(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(gt-.55,gt-.1,0,1.45,2.68,3.14,a("#16806d",.6)),m("-x",gt-.56,1.16,2.91,.4,.45,We(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(gt-.35,gt-.24,.08,2.05,3.22,3.86,C),m("-x",gt-.36,1.06,3.54,.64,1.96,Hl(.64,1.96,!0),"Roll-up negro ETI"),m("-x",gt-.02,1.68,4.22,.68,1.55,Ii());function vt(_){const v=_*Dn,z=_>0?"-z":"+z";f(Ft.x0,Ft.x1,0,bt,Math.min(v,v+_*.14),Math.max(v,v+_*.14),p);const j=v-_*.025,J=(Y,H,Mt,Ut,zt,ne=.05)=>u(Y,H,Mt,Ut,Math.min(j,j-_*ne),Math.max(j,j-_*ne),zt);for(let Y=Ft.x0+.15,H=0;Y<Ft.x1-1.5;Y+=1.55,H++)H%5===3?J(Y+.12,Y+1.43,0,2.38,X,.02):(J(Y+.06,Y+1.49,.08,.98,a("#dfe3dd",.85),.02),J(Y+.06,Y+1.49,1.05,2.34,T,.025),J(Y+.75,Y+.79,1.02,2.36,N,.05)),J(Y-.045,Y+.045,0,2.45,S,.07),J(Y,Y+1.55,1,1.06,N,.055);J(Ft.x0,Ft.x1,2.42,2.72,S,.11),J(Ft.x0,Ft.x1,2.72,bt,x,.03);for(const Y of[-5.2,1.1,7.4])m(z,Y,1.72,v-_*.12,1.05,.72,Ii());for(const Y of[-2.6,4.9]){const H=_*(Dn-.58);for(let Mt=0;Mt<4;Mt++){const Ut=Y+Mt*.55;u(Ut,Ut+.49,.43,.5,H-.24,H+.24,C),u(Ut,Ut+.49,.54,.98,H+_*.22-.035,H+_*.22+.035,C)}for(const Mt of[Y+.1,Y+2.06])u(Mt,Mt+.07,.08,.43,H-.2,H+.2,I);u(Y,Y+2.14,.34,.4,H-.04,H+.04,I),h(0,Y,Y+2.14,H-.28,H+.28)}for(const Y of[-3.5,8.1]){const H=_*(Dn-.4);f(Y-.17,Y+.17,0,.9,H-.17,H+.17,a("#5d3f2c",.7)),u(Y-.15,Y+.15,.92,1.34,H-.15,H+.15,new on({color:7127272,transparent:!0,opacity:.7}))}for(const Y of[-6.9,2.9])u(Y,Y+.2,.85,1.45,Math.min(j,j-_*.2),Math.max(j,j-_*.2),M);m(z,0,2.92,v-_*.16,.95,.28,We(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}vt(1),vt(-1);for(const[_,v]of[[Ft.z1,Dn],[-Dn,Ft.z0]])f(gt,Dt,0,bt,_,v,Z);f(-5.6,8.2,0,.43,4.82,5.34,y),u(-5.62,8.22,.43,.5,4.76,5.4,a("#1c2d52",.65)),u(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[_,v]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(_-.06,_+.06,0,1.02,v-.06,v+.06,C);u(-5.9,-4.6,.91,.96,6.485,6.515,C),u(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let _=0;_<4;_++)u(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,S);const ft=Ft.x0,dt=Ft.x1,xt=(ft+dt)/2,_t=(_,v,z,j,J=0,Y=.12,H=ft,Mt=dt)=>{const Ut=_*Ft.z1,zt=Ut-_*J,ne=Ut+_*Y;u(H,Mt,v,z,Math.min(zt,ne),Math.max(zt,ne),j)},wt=[ft+.2,xt,dt-.2];function Pt(_,v,z,j,J,Y){_t(_,v,z,Y,.02,.03);const H=(dt-ft)/j;for(let Mt=0;Mt<=j;Mt++){const Ut=Math.min(dt-.08,ft+Mt*H);_t(_,v,z,J,.09,0,Ut,Ut+.08)}for(const Mt of[v,z-.07])_t(_,Mt,Mt+.07,J,.1,0)}function ie(_,v){_t(_,v+.98,v+1.05,I,.07,0),_t(_,v+.55,v+.59,I,.06,-.01);for(let z=ft+.1;z<dt;z+=1.15)_t(_,v,v+1,I,.06,-.01,z,z+.045)}_t(1,3.12,3.92,x,.1),_t(1,2.94,3.05,M,.3,-.18);for(let _=ft+.9;_<dt;_+=2.5){_t(1,2.98,3.2,M,.3,0,_,_+.07);const v=new Jt(new ks(.15,12,8),g);v.position.set(n(_+.7),3.5,s(Ft.z1-.2)),c.add(v)}Pt(1,3.95,4.28,14,N,F),_t(1,4.3,5.12,S,.34),ie(1,5.12),_t(1,6.5,6.57,M,.05,0);for(let _=ft+1.2;_<dt;_+=2.8){const v=new Jt(new ks(.14,10,8),a("#f3f4f2",.4));v.position.set(n(_),6.75,s(Ft.z1-.1)),c.add(v)}_t(1,6.9,7.62,S,.16),_t(1,7.62,8.02,x,.12),Pt(1,8.05,9.25,12,N,F),_t(1,9.3,10.05,it,.2),_t(1,10.7,11.55,it,.28),Pt(1,12.15,13.55,16,U,T);for(let _=ft+.8;_<dt;_+=2.35)_t(1,12.55,13.15,x,.04,-.01,_,_+.48);_t(1,13.6,14.4,it,.22),_t(1,14.9,15.75,it,.34),ie(1,15.75),_t(1,18.55,19.5,it,.26),ie(1,19.5),_t(1,22,22.65,it,.2);for(let _=ft+2;_<dt;_+=3.6)_t(1,18.3,18.38,g,0,.2,_,_+1.3);_t(-1,3.15,3.98,x,.14);for(const _ of[xt-2.5,xt+2.5])_t(-1,3.4,3.68,g,.2,-.13,_,_+.34);_t(-1,3.98,4.62,S,.3),_t(-1,4.62,6.82,x,.2),_t(-1,6.82,6.96,E,.34);for(let _=0;_<6;_++){const v=(dt-ft)/6,z=ft+_*v+.26,j=z+v-.52;_t(-1,5.1,6.28,F,.225,-.2,z,j);for(const J of[z,(z+j)/2,j])_t(-1,5.06,6.32,N,.25,-.2,J-.035,J+.035)}for(const _ of[8.2,12,15.8,19.55])_t(-1,_-.85,_+.12,it,.22),_t(-1,_+.75,_+.98,it,.12),_===12||_===19.55?ie(-1,_+.12):Pt(-1,_+1.55,_+2.55,12,N,F);_t(-1,22.1,22.7,it,.2);for(const _ of[-1,1])for(const v of wt)_t(_,7.95,l-.1,it,.42,-.02,v-.19,v+.19);for(const _ of wt)_t(1,5.12,7.95,S,.14,0,_-.17,_+.17);u(ft,-3.1,2.62,3.14,Ft.z0-1.7,Ft.z0+.75,S),u(ft,-3.12,3.14,4.92,Ft.z0+.68,Ft.z0+.72,T),u(-3.14,-3.12,3.14,4.92,Ft.z0-.2,Ft.z0+.72,T);for(let _=ft+.1;_<=-3.1;_+=.7)u(_,_+.05,3.14,4.92,Ft.z0+.7,Ft.z0+.76,N);for(const _ of[3.14,4.1,4.9])u(ft,-3.09,_,_+.06,Ft.z0+.7,Ft.z0+.76,N);u(ft,-3.05,4.96,5.08,Ft.z0-.2,Ft.z0+.82,x);for(const _ of[-.9,6.1])f(_-.16,_+.16,0,bt,Ft.z0-.2,Ft.z0+.14,S),_>0&&f(_-.58,_-.16,0,bt,Ft.z0-.2,Ft.z0+.14,Et);for(const _ of[-1,1]){for(let v=ft+1.4;v<dt;v+=2.3)u(v,v+.16,3.42,bt,Math.min(_*4.75,_*Dn),Math.max(_*4.75,_*Dn),Et);for(const v of[6.4,8.3])u(ft,dt,3.5,bt,_*v-.08,_*v+.08,Et);for(let v=ft+2.2;v<dt-1;v+=4.6)for(const z of[5.7,9.1])u(v,v+1.35,3.37,3.42,_*z-.07,_*z+.07,g)}const ee=new pn({color:15332340,side:He,toneMapped:!1});u(ft,dt,l-.12,l-.09,-2.15,2.15,ee);for(let _=ft;_<=dt;_+=2.325)u(_-.045,_+.045,l-.2,l-.12,-2.15,2.15,S);for(const _ of[-2.15,0,2.15])u(ft,dt,l-.2,l-.12,_-.05,_+.05,I);for(const _ of[-1,1]){u(ft,dt,l-.35,l-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it);for(let v=ft+1;v<dt;v+=2.1)u(v,v+.18,l-.58,l-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it)}for(let _=1;_<e;_++){for(const v of[Ft.z0,Ft.z1])h(_,ut,Dt,v-.14,v+.14);h(_,ut,Ft.x0,Ft.z0,Ft.z1),h(_,Ft.x1,Dt,Ft.z0,Ft.z1)}c.userData.visualRevision="ATRIO-R3";const P=mi("#796253",[4,8]),b=mi("#6b5d50",[8,2]),Q=mi("#8d999a",[2,9]);P.roughness=.91,b.roughness=.88,Q.roughness=.86;for(const _ of[P,b,Q])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const D=a("#0B3B8C",.46),tt=a("#d5d1c9",.75),q=mi("#79746c",[6,2]);q.bumpMap=q.map,q.bumpScale=.018;const A=new ai({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:He,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),L=$n(512,512,(_,v,z)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,v,z);let j=923;const J=()=>(j=Math.imul(j,1664525)+1013904223>>>0)/4294967296;for(let Y=0;Y<220;Y++){const H=J()*v,Mt=J()*z;_.strokeStyle=Y%3?"#827b7045":"#f5efe366",_.lineWidth=.7+J()*2,_.beginPath(),_.moveTo(H,Mt),_.lineTo(H+J()*10-5,Mt+40+J()*120),_.stroke()}Jc(_,v,z,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,v,z),_.beginPath(),_.moveTo(v/2,0),_.lineTo(v/2,z),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,v-4,z-4)},{lit:!1,repeat:[(Ft.x1-Ft.x0)/1.2,(Ft.z1-Ft.z0)/1.2]});L.roughness=.42,L.metalness=.02,L.envMapIntensity=.95,L.bumpMap=L.map,L.bumpScale=.012,L.userData.senatiAuthored=!0;const k=new Jt(new an(n(Ft.x1-Ft.x0),s(Ft.z1-Ft.z0)),L);k.name="Atrio · porcelanato pulido de referencia",k.rotation.x=-Math.PI/2,k.position.set(n((Ft.x0+Ft.x1)/2),.093,0),k.receiveShadow=!0,c.add(k);for(const _ of c.children){if(!_.isMesh||_===k)continue;const v=_.position;_.geometry.parameters;const z=v.x/n(1),j=v.z/s(1);z<Ft.x0-.4||z>Ft.x1+.4||Math.abs(j)>Dn+.25||(_.material===Z&&v.y>3.15?_.material=P:_.material===it&&v.y>7.5?_.material=b:_.material===st&&v.y>3?_.material=Q:_.material===S&&v.y>3.8?_.material=D:_.material===x&&v.y>3.8?_.material=tt:_.material===T&&v.y>3.1?_.material=A:_.material===Et&&v.y>3.35&&v.y<t&&(_.material=q),[P,b,Q,q,D,tt].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==tt))}for(const[_,v,z,j,J]of[[Ft.x0+3,l-4,0,220,22],[Ft.x1-3,l-4,0,190,22],[Ft.x0+2.7,3.15,0,55,9],[Ft.x1-2.7,3.15,0,55,9]]){const Y=new Yc(16771795,j,J,2);Y.position.set(n(_),v,s(z)),Y.castShadow=!1,c.add(Y)}const V=$n(64,64,(_,v,z)=>{const j=_.createLinearGradient(0,0,0,z);j&&(j.addColorStop(0,"#30251f40"),j.addColorStop(1,"#30251f00"),_.fillStyle=j,_.fillRect(0,0,v,z))});V.transparent=!0,V.depthWrite=!1,V.side=He;for(const _ of[-1,1]){const v=new Jt(new an(n(Ft.x1-Ft.x0),s(.8)),V);v.rotation.x=-Math.PI/2,v.rotation.z=_===1?0:Math.PI,v.position.set(n((Ft.x0+Ft.x1)/2),.096,s(_*(Ft.z1-.4))),c.add(v)}for(const _ of c.children)_.isMesh&&_.material===ee&&(_.material=new pn({color:16050648,side:He,toneMapped:!1}));const R=[];function G(_,v,z,j,J={}){return _.userData.hallAction={kind:v,title:z,body:j,...J},R.push(_),_}function et(_){return $n(512,1024,(v,z,j)=>{v.fillStyle=_?"#ae2026":"#15191d",v.fillRect(0,0,z,j),v.fillStyle="#edf2f5",v.fillRect(24,24,464,118),v.fillStyle=_?"#b21f26":"#1a2838",v.textAlign="center",v.font="900 52px Arial",v.fillText(_?"BEBIDAS":"SNACKS",256,100),v.fillStyle="#111c25",v.fillRect(32,158,350,620);const J=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let Y=0;Y<4;Y++){for(let H=0;H<3;H++){const Mt=46+H*110,Ut=180+Y*148;v.fillStyle=J[(Y*3+H)%6],v.fillRect(Mt,Ut,76,98),v.fillStyle="#ffffffbd",v.fillRect(Mt+10,Ut+32,56,24),v.fillStyle="#111a22",v.font="bold 18px Arial",v.fillText(String(Y*3+H+1),Mt+38,Ut+88)}v.fillStyle="#89949a",v.fillRect(37,292+Y*148,337,6)}v.fillStyle="#8496a22b",v.fillRect(32,158,350,620),v.fillStyle="#242c32",v.fillRect(395,198,91,230),v.fillStyle="#63d7a6",v.fillRect(407,215,67,48),v.fillStyle="#f0f3f4";for(let Y=0;Y<9;Y++)v.fillRect(408+Y%3*23,290+Math.floor(Y/3)*24,16,16);v.fillStyle="#090e12",v.fillRect(88,831,335,115),v.fillStyle="#8a9499",v.fillRect(96,831,318,13),v.fillStyle="#eef2f3",v.font="bold 26px Arial",v.fillText("RECOGE AQUÍ",256,991)})}for(const _ of c.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const v=_.name==="Máquina Coca-Cola",z=et(v);_.material=new on({map:z.map,emissiveMap:z.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:He}),_.name=v?"Máquina Coca-Cola":"Máquina de snacks";const j=new Jt(v?new En(.055,.055,.18,10):new ti(.12,.16,.045),a(v?"#247bbc":"#e3ad34",.53));j.visible=!1,j.position.copy(_.position),j.position.x-=.12,j.position.y=.4,c.add(j);let J=0;G(_,"vending",v?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:v?"drink":"snack",use:()=>{const Y=++J;j.visible=!0;const H=performance.now();function Mt(Ut){if(Y!==J)return;const zt=Math.min(1,(Ut-H)/420);j.position.y=.68-.35*zt,j.rotation.z=zt*.85,zt<1?requestAnimationFrame(Mt):setTimeout(()=>{Y===J&&(j.visible=!1)},1200)}requestAnimationFrame(Mt)}})}else _.name==="Roll-up ETI SENATI"?G(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&G(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const ot=$n(256,512,(_,v,z)=>{_.clearRect(0,0,v,z),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});ot.transparent=!0,ot.alphaTest=.4,ot.depthWrite=!0;for(const _ of[.85,1.46]){const v=m("+x",-6.1,1.03,_,.58,2.06,ot,"Figura promocional del atrio");G(v,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const at=m("+x",-6.41,1.35,6.6,.31,.4,Hl(.31,.4,!1),"Folleto ETI manipulable");return G(at,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{at.visible=!_}}),c.userData.hallActions=R,c}function E1(i,t){const{sx:e,sz:n,root:s,M:r,surface:o,box:a,rail:c,stairs:l,ramp:u,tree:h,planter:f,bench:d,collisions:m}=t,g=nt=>nt/e,x=nt=>nt/n,p=i.frontX+3.6*e,S=i.baseX,y=i.z0-1*n,M=i.z1+1*n,I=(nt,pt,bt,Rt,mt,yt=0,kt="brick")=>o(nt,g((pt+bt)/2),x((Rt+mt)/2),g(bt-pt),x(mt-Rt),yt,kt);I("Atrio posterior elevado V20",S,p,y,M);const C=3.4*n,N=3.6*n,U=3.6;l("Escalera posterior hacia estacionamiento",g(p+U/2),x(C),N,U,-1.15,0,Math.PI/2);const E=1.85,T=.38,F=p+E/2+.18,X=F+E+T,Z=Math.min(M-2.1,20*n),it=Z-8,st=(Z+it)/2;u("Rampa posterior superior",g(F),x(st),E,Z-it,-.575,0,Math.PI),u("Rampa posterior inferior",g(X),x(st),E,Z-it,-1.15,-.575,0),I("Descanso intermedio de rampas",F-E/2-.06,X+E/2+.06,it-1.85,it,-.575),I("Descanso superior de rampa",p,F+E/2+.06,Z,Z+1.85),I("Descanso inferior hacia estacionamiento",X-E/2-.08,X+E/2+.08,Z,Z+1.85,-1.15);const ht=[[y,C-N/2-.12],[C+N/2+.12,Z-.08],[Z+1.93,M]];for(const[nt,pt]of ht)pt-nt<.25||(a(s,.24,.62,pt-nt,p-.12,.31,(nt+pt)/2,r.blue,!0),a(s,.28,.06,pt-nt,p-.12,.65,(nt+pt)/2,r.white),c(s,[p-.12,.68,nt],[p-.12,.68,pt]),a(s,.04,.045,pt-nt,p-.12,1.18,(nt+pt)/2,r.steel));function Et(nt,pt,bt){const Rt=i.frontX+.2,mt=p-1.2*e,yt=pt*i.leftBlockZ/9.5,kt=bt*i.leftBlockZ/9.5,Nt=.12;I(nt,Rt+Nt,mt-Nt,yt+Nt,kt-Nt,.025,"grass");for(const[lt,ut,Ct,gt]of[[Rt,Rt+Nt,yt,kt],[mt-Nt,mt,yt,kt],[Rt+Nt,mt-Nt,yt,yt+Nt],[Rt+Nt,mt-Nt,kt-Nt,kt]]){const Dt=a(s,ut-lt,.1,gt-Ct,(lt+ut)/2,.05,(Ct+gt)/2,r.white,!0);Dt.name="Bordillo blanco · "+nt;const qt=a(s,ut-lt,.025,gt-Ct,(lt+ut)/2,.0125,(Ct+gt)/2,r.blue,!0);qt.name="Zócalo azul · "+nt}}Et("Césped superior frente al bloque blanco",7.1,11.9),Et("Césped superior al costado del portal",-1.65,.75);for(const nt of[y+2.05,M-2.05]){const pt=p-1.25*e;f(g(pt),x(nt),1.45,2.4,0),nt>0&&h(g(pt),x(nt),.02,!0,!1,3);const bt=nt>0?nt-3.1:nt+3.1;Math.abs(bt-C)>N/2+1.8&&d(g(p-1.45),x(bt),Math.PI/2)}return{edge:p,center:C,rHigh:Z,rLow:it,uX:F,lX:X}}const w_=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],fe=(i,t=.83,e=0)=>new on({color:i,roughness:t,metalness:e}),b1=ya.clamp;function A_(i,t){const e={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return e?Math.abs(Number(i.pos_x)-e.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2+e.frontOffset))<.03:!1}function R_(i,t){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2-1.5))<.03}function _h(i,t,e,n,s,r){const o=i/2,a=t/2,c=new Fe;c.setAttribute("position",new ge([-o,r,-a,o,r,-a,o,s,a,-o,s,a,-o,n,-a,o,n,-a,o,e,a,-o,e,a],3)),c.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=c.toNonIndexed();return l.computeVertexNormals(),l}function T1(i,{width:t=56,depth:e=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:o}={}){const a=new ze;a.name="Exterior · recorrido del video 1–7",i.add(a);const c=t/56,l=e/38,u=A=>A*c,h=A=>A*l,f=[...r],d=[],m=[],g={blue:fe(n),white:fe("#ecece6"),concrete:fe("#aaa79e"),stone:fe("#6c706e"),yellow:fe("#d6ad59"),steel:fe("#adb7b9",.29,.75),black:fe("#232e34"),red:fe("#a53b34"),green:fe("#78a349"),grass:fe("#648c40"),foliage:fe("#34633d"),leaf:fe("#487a44"),trunk:fe("#75634d"),glass:fe("#253d42",.26,.3),orange:fe("#ed783a"),bag:fe("#40ac69"),violet:fe("#a29dc4"),lilac:fe("#c0badb")},x=new ti(1,1,1),p=new Za(1,1);function S(A,L,k,V,R,G,et,ot,at=!1){const _=new Jt(x,ot);if(_.scale.set(L,k,V),_.position.set(R,G,et),_.castShadow=k>.15,_.receiveShadow=!0,A.add(_),at){_.updateWorldMatrix(!0,!1);const v=new Kn().setFromObject(_);f.push({x0:v.min.x,x1:v.max.x,z0:v.min.z,z1:v.max.z})}return _}function y(A,L=0,k=0,V=0){const R=new ze;return R.name=A,R.position.set(L,k,V),a.add(R),m.push(A),R}function M(A,L,k,V=.035,R=g.steel){const G=new B(...L),et=new B(...k),ot=et.clone().sub(G),at=new Jt(new En(V,V,ot.length(),6),R);return at.position.copy(G.add(et).multiplyScalar(.5)),at.quaternion.setFromUnitVectors(new B(0,1,0),ot.normalize()),A.add(at),at}function I(A){const L=document.createElement("canvas");L.width=L.height=256;const k=L.getContext("2d");k.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",k.fillRect(0,0,256,256);let V=78;const R=()=>(V=V*1664525+1013904223>>>0,V/4294967296);for(let et=0;et<2400;et++){const ot=R();k.fillStyle=`rgba(${ot>.5?"255,255,230":"40,48,30"},.09)`,k.fillRect(R()*256,R()*256,1+R()*3,1+R()*3)}if(k.strokeStyle=A==="brick"?"#616a68":"#92948e",k.lineWidth=1,A==="brick")for(let et=-32;et<288;et+=32)for(let ot=-64;ot<288;ot+=64)k.strokeRect(ot+(et%64?32:0),et,64,32);else if(A==="tile")for(let et=0;et<4;et++)k.strokeRect(et*64,0,64,256);else if(A==="road"){k.strokeStyle="#7f817e",k.lineWidth=2,k.strokeRect(0,0,256,256),k.lineWidth=1,k.strokeStyle="#8d8f8b";for(let et=0;et<3;et++){k.beginPath();let ot=R()*256,at=R()*256;k.moveTo(ot,at);for(let _=0;_<7;_++)ot+=(R()-.5)*60,at+=(R()-.2)*40,k.lineTo(ot,at);k.stroke()}}else A!=="grass"&&A!=="asphalt"&&k.strokeRect(0,0,256,256);const G=new Un(L);return G.colorSpace=Ve,G.wrapS=G.wrapT=wn,A==="brick"&&(G.center.set(.5,.5),G.rotation=Math.PI/4),G}const C={road:I("road"),asphalt:I("asphalt"),brick:I("brick"),concrete:I("concrete"),grass:I("grass"),tile:I("tile")},N=new Map;function U(A,L,k,V,R,G=0,et="concrete"){L=u(L),k=h(k),V=u(V),R=h(R);const ot=`${et}:${V}:${R}`;if(!N.has(ot)){const _=C[et].clone(),v=et==="tile"?4:et==="brick"?2:et==="road"?6:4,z=et==="tile"?1.18:v;_.repeat.set(V/v,R/z),N.set(ot,new on({map:_,roughness:.97}))}const at=S(a,V,.12,R,L,G-.06+(d.length+1)*15e-5,k,N.get(ot));if(at.name=A,G>-1.1){const _=G-.1,v=S(a,V-.02,_+1.31,R-.02,L,(_-1.31)/2,k,g.concrete);v.name="Relleno · "+A}return d.push({x0:L-V/2,x1:L+V/2,z0:k-R/2,z1:k+R/2,y:G}),at}function E(A,L,k,V,R,G,et,ot="#1251cb",at=0){const _=document.createElement("canvas");_.width=1024,_.height=512;const v=_.getContext("2d");v.fillStyle=ot,v.fillRect(0,0,1024,512),v.fillStyle="#fff",v.textAlign="center",v.textBaseline="middle";const z=L.split(`
`);v.font=`bold ${z.length>3?49:68}px Arial`,z.forEach((Y,H)=>v.fillText(Y,512,256+(H-(z.length-1)/2)*86,970));const j=new Un(_);j.colorSpace=Ve;const J=new Jt(new an(k,V),new pn({map:j,side:He}));return J.position.set(R,G,et),J.rotation.y=at,A.add(J),J}function T(A,L,k){M(A,[L[0],L[1]+1,L[2]],[k[0],k[1]+1,k[2]]);const V=Math.ceil(Math.hypot(k[0]-L[0],k[2]-L[2])/1.8);for(let R=0;R<=V;R++){let G=R/V;const et=L.map((ot,at)=>ot+(k[at]-ot)*G);M(A,et,[et[0],et[1]+1,et[2]],.027)}}function F(A,L,k,V,R,G,et,ot=0,at=!1){const _=y(A,u(L),0,h(k));_.rotation.y=ot;const v=8;for(let z=0;z<v;z++){const j=(et-G)*(z+1)/v;S(_,V,j,R/v,0,G+j/2,R/2-(z+.5)*R/v,at?g.yellow:g.stone),S(_,V,.022,.055,0,G+j+.012,R/2-z*R/v-.04,g.steel)}for(const z of[-V/2+.16,0,V/2-.16])T(_,[z,G,R/2],[z,et,-R/2]);d.push({x0:u(L)-V/2,x1:u(L)+V/2,z0:h(k)-R/2,z1:h(k)+R/2,stairs:!0,x:u(L),z:h(k),rot:ot,w:V,run:R,low:G,high:et})}function X(A,L,k,V,R,G,et,ot=0,at){const _=y(A,u(L),0,h(k));_.rotation.y=ot;const v=new Jt(_h(V,R,G,et,at??G-.13,at??et-.13),g.concrete);v.name="Superficie de la rampa",v.receiveShadow=!0,_.add(v);for(const z of[-1,1]){const j=z*V/2,J=new Jt(_h(.16,R,G+.69,et+.69,G-.05,et-.05),z<0?g.blue:g.white);J.position.x=j,J.castShadow=J.receiveShadow=!0,_.add(J),T(_,[j,G,R/2],[j,et,-R/2]),J.updateWorldMatrix(!0,!1);const Y=new Kn().setFromObject(J);f.push({x0:Y.min.x,x1:Y.max.x,z0:Y.min.z,z1:Y.max.z})}if(at===void 0)for(let z=.18;z<R;z+=.18){const j=G+(et-G)*z/R;S(_,V,.012,.018,0,j+.012,R/2-z,g.stone)}d.push({ramp:!0,x:u(L),z:h(k),rot:ot,w:V,run:R,low:G,high:et})}function Z(A,L,k=0,V=!1,R=!1,G=V?6.3:4.1){A=u(A),L=h(L);const et=y(V?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,k,L),ot=G,at=V?ot/6.3:1;if(M(et,[0,0,0],[.13*at,ot,0],V?.21*at:.15,g.trunk),M(et,[0,0,0],[.025*at,1.1*at,0],V?.22*at:.16,g.white),V)for(let _=0;_<9;_++){let v=_*Math.PI*2/9;const z=new Jt(p,g.leaf);z.scale.set(.46*at,.18*at,2.1*at),z.position.set(Math.sin(v)*1.2*at,ot-.25*at,Math.cos(v)*1.2*at),z.rotation.set(-.25,v,0),et.add(z)}else for(let _=0;_<5;_++){let v=_*2.4;M(et,[.06,2.1,0],[Math.cos(v),ot-.5,Math.sin(v)],.055,g.trunk);const z=new Jt(p,_%2?g.foliage:g.leaf);if(z.scale.set(1.45,.9,1.35),z.position.set(Math.cos(v)*.65,ot-.2+_%2*.35,Math.sin(v)*.65),z.castShadow=!0,et.add(z),R){const j=new Jt(p,fe("#bc684c"));j.scale.set(.9,.18,.7),j.position.copy(z.position).add(new B(0,.8,0)),et.add(j)}}return f.push({x0:A-.25,x1:A+.25,z0:L-.25,z1:L+.25}),et}function it(A,L,k,V,R=0,G=!1){const et=u(A),ot=h(L),at=u(k),_=h(V),v=y("Jardinera elevada · piedra y césped");if(S(v,at,.45,_,et,R-.22,ot,g.stone,!0),U("Césped",A,L,k-.16,V-.16,R+.02,"grass"),G)for(let z=0;z<Math.ceil(k/.9);z++){const j=u(A-k/2+(z+.5)*k/Math.ceil(k/.9)),J=new Jt(p,g.foliage);J.scale.set(.75,.9,.72),J.position.set(j,R+.8,ot),v.add(J);for(let Y=0;Y<3;Y++){const H=new Jt(p,Y%2?g.violet:g.lilac);H.scale.set(.1,.08,.1),H.position.set(j+.35*Math.cos(z+Y*2),R+1+Y*.15,ot+.6),v.add(H)}}return v}function st(A,L,k=0){const V=y("Agave",u(A),k,h(L));for(let R=0;R<9;R++){const G=R*2.4,et=new Jt(new Ui(.11,.85,4),g.leaf);et.position.set(Math.cos(G)*.22,.32,Math.sin(G)*.22),et.rotation.set(Math.cos(G)*.5,0,Math.sin(G)*.5),V.add(et)}}function ht(A,L,k=0,V=0){const R=y("Banca de granito oscuro",u(A),V,h(L));R.rotation.y=k,S(R,3.3,.16,.72,0,.47,0,g.black,!0);for(const G of[-1.2,1.2])S(R,.24,.4,.62,G,.2,0,g.stone)}function Et(A,L,k=!1){const V=y(k?"Farola doble":"Poste rojo con luminaria",u(A),-1.15,h(L));S(V,.3,.3,.3,0,.15,0,g.red),M(V,[0,0,0],[0,6,0],.065,k?g.steel:g.red);for(const R of k?[-1,1]:[1])M(V,[0,5.5,0],[R*.95,6.2,0],.045),S(V,.43,.09,.22,R*1,6.2,0,g.white)}function nt(A,L,k=-1.15){const V=y("Cono naranja",u(A),k,h(L));S(V,.45,.045,.45,0,.025,0,g.orange);const R=new Jt(new Ui(.19,.67,10),g.orange);R.position.y=.36,V.add(R);const G=new Jt(new En(.1,.13,.11,10),g.white);G.position.y=.4,V.add(G)}function pt(A,L,k,V,R=0,G=!1){const et=y(A,u(L),0,h(k));et.rotation.y=R;for(let ot=-V/2;ot<=V/2;ot+=G?.2:.35)S(et,.035,2.45,.035,ot,1.23,0,g.black);for(const ot of[.2,1.2,2.4])S(et,V,.055,.065,0,ot,0,g.black);for(const ot of[-V/2,V/2])S(et,.12,2.65,.12,ot,1.32,0,g.black);G&&T(et,[-V/2,0,0],[V/2,0,0])}function bt(A,L,k="#d9dfe0",V=0,R=!1,G=!1){const et=y(R?"Camión de prácticas":G?"Furgón estacionado":"Auto estacionado",u(A),-1.15,h(L));et.rotation.y=V;const ot=fe(k,.4,.25);S(et,1.85,.57,R?5.8:4.1,0,.68,0,ot,!0),S(et,1.67,G?1.55:.82,R?1.7:G?3.4:2.25,0,G?1.7:1.28,R?1.85:-.1,ot),S(et,1.52,.52,.035,0,G?1.95:1.48,R?2.72:G?1.72:1.04,g.glass);for(const at of[-1,1]){S(et,.03,.49,R?1.38:1.9,at*.85,1.45,R?1.85:-.1,g.glass);for(const _ of[-1.36,1.36]){const v=new Jt(new En(.35,.35,.18,12),g.black);v.rotation.z=Math.PI/2,v.position.set(at*.91,.36,_),et.add(v)}S(et,.39,.15,.04,at*.55,.75,R?2.93:2.07,g.white)}if(R){S(et,1.88,.16,4,0,1.02,-.9,g.stone);for(const at of[-2.7,-.9,.8])S(et,1.85,.43,.07,0,1.3,at,g.white)}}U("Suelo general",4,0,144,112,-1.3),U("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),U("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),U("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const Rt=s?s.westX/c:-29;U("Plaza de las zonas de seguridad 3 y 4",(Rt-49)/2,0,Rt+49,46,0),U("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),o||U("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),U("Vereda junto a talleres",0,-30.1,88,2.2,-.96),U("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),U("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const mt=-23.2,yt=37.2,kt=32.45,Nt=1.3;U("Base del seto (junto al edificio)",(mt+yt)/2/c,31.3/l,(yt-mt)/c,2.2/l,0,"concrete"),U("Vereda adoquinada de la pista",(mt+yt)/2/c,35/l,(yt-mt)/c,2.2/l,-.96,"brick"),o||U("Terraza trasera",32.3/c,0,3.9/c,59/l,0,"concrete"),S(a,u(87),.18,.16,0,-1.08,h(31.6),g.yellow),S(a,yt-mt,.3,.2,(mt+yt)/2,-1,36.2,g.yellow);for(const A of[-28.2,-22.55])S(a,u(89),.16,.14,0,-1.08,h(A),g.yellow);const lt=y("Acceso 2 · muro azul y escalinata"),ut=-34.4;S(lt,yt-mt,Nt+1.2,.3,(mt+yt)/2,(Nt-1.2)/2,kt,g.blue,!0),S(lt,yt-mt,.12,.42,(mt+yt)/2,Nt+.06,kt,g.white);{const A=y("Seto recortado junto al muro azul"),L=fe("#3f7d3a",.95),k=Math.round((yt-mt)/3);for(let V=0;V<k;V++){const R=(yt-mt)/k,G=mt+R*(V+.5);S(A,R-.12,Nt+.56,1,G,(Nt-1.36)/2,33.2,L,!0);for(let et=0;et<5;et++){const ot=new Jt(p,fe(et%2?"#4c8c45":"#386f35",.95));ot.scale.set(.42,.32,.55),ot.position.set(G-R/2+.35+et*(R-.7)/4,Nt-.35,33.2),A.add(ot)}}for(const V of[-14,-2,10,22,33])Z(V/c,33.2/l,-.96,!1,!1,5.4);for(const V of[-8,4,16,28]){const R=y("Palma cica",V,-.96,34.4);for(let G=0;G<10;G++){const et=G*Math.PI*2/10,ot=new Jt(new Ui(.09,1.5,4),g.leaf);ot.position.set(Math.cos(et)*.5,.8,Math.sin(et)*.5),ot.rotation.set(Math.sin(et)*1,0,-Math.cos(et)*1),R.add(ot)}S(R,.14,.8,.14,0,.4,0,g.trunk)}}F("Escalinata amarilla del inicio",ut,24.8,u(5.8),h(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(a,u(.45),.012,h(4.8),u(ut+A*.75-2.625),-1.135,h(29),g.white);for(const A of[-8,14])for(let L=0;L<9;L++)S(a,3.2,.012,.5,A,-1.135,37+L*1,g.white);const Ct=-29,gt=-18.8,Dt=24.35;X("Rampa junto al acceso 2",(Ct+gt)/2,Dt,h(2.2),u(gt-Ct),-1.15,0,Math.PI/2,-1.27),U("Descanso inferior de la rampa frontal",gt+.9,Dt,1.8,2.2,-1.15),S(lt,u(2.3),1.03,h(3.25),u(Ct-1.15),-.635,h(23.825),g.concrete),U("Descanso superior de la rampa frontal",Ct-1.15,23.825,2.3,3.25,0,"brick"),S(lt,u(2.3),.69,.16,u(Ct-1.15),.345,h(25.45),g.blue,!0);for(const A of[8,-8]){const L=y("Zona de seguridad circular",u(-39),.022,h(A)),k=new Jt(new Er(4.3,64),fe("#83b3a2"));k.rotation.x=-Math.PI/2,L.add(k);const V=new Jt(new Ja(4.25,4.36,64),g.yellow);V.rotation.x=-Math.PI/2,V.position.y=.005,L.add(V);const R=E(L,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");R.rotation.x=-Math.PI/2}for(const A of[12,-13]){const L=it(-30.1,A,3.4,5.8,0);st(-30.5,A-1),st(-29.4,A+1),Z(-30,A,0),ht(-32.9,A,Math.PI/2),E(L,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,u(-28.25),2,h(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:L,recessStart:k,recessEnd:V,blueStart:R,doorX:G,doorZ:et,halfWidth:ot}=s,at=u(-31.8),_=G-at;U("Atrio de concreto de la entrada",(at+G)/(2*c),(k+V)/(2*l),_/c,(V-k)/l,0,"concrete");const v=u(3.6);U("Losetas grises bajo el pórtico",(G-v/2)/c,et/l,v/c,(2*ot+.36)/l,0,"tile");const z=y("Borde amarillo y rejilla frente al acceso");S(z,.065,.016,h(2.55),G-u(2.5),.016,et,g.yellow);const j=A-u(1.6);S(z,.58,.018,2*ot+.17,j,.014,et,g.stone);for(let le=0;le<9;le++)S(z,.021,.008,2*ot+.11,j-.25+le*.062,.026,et,g.black);const J=.18,Y=A-u(2.6),H=et-ot-.55,Mt=R-.05,Ut=(le,Me,Ke,ke,hn)=>U(le,(Me+Ke)/(2*c),(ke+hn)/(2*l),(Ke-Me)/c,(hn-ke)/l,J,"concrete");Ut("Vereda elevada izquierda",Y,A,-h(19),H),Ut("Vereda elevada derecha",Y,A,Mt,h(19)),Ut("Vereda elevada bajo el pórtico",A,L,Mt,V);for(const[le,Me]of[[-h(19),H],[Mt,h(19)]])S(a,.18,J+.012,Me-le,Y+.07,(J+.012)/2,(le+Me)/2,g.yellow);for(const le of[H,Mt])S(a,A-Y,.02,.12,(A+Y)/2,J+.008,le,g.yellow);const zt=(L-u(.75))/c,ne=(R+(V-R)*.57)/l;it(zt,ne,1.1,2.3,J),Z(zt,ne,J,!0,!1,2.68),st(zt-.2,ne+.72,J);for(const le of[.34,.82])ht((A-u(.75))/c,(R+(V-R)*le)/l,Math.PI/2,J)}{let H=function(St,Ht,ce,re,de,Ce,he,w,W=!1){const rt=S(A,u(Ht),ce,h(re),u(de),Ce,h(he),w,W);return rt.name=St,rt},Mt=function(St,Ht,ce,re,de,Ce){const he=re-ce,w=Ce-de,W=(ce+re)/2,rt=(de+Ce)/2;H(St,.028,w,he,Ht,rt,W,z,!0);for(const $ of[ce,re])H("Montante de mampara",.075,w+.06,.065,Ht+.018,rt,$,G);for(const $ of[de,Ce])H("Marco horizontal",.075,.065,he,Ht+.018,$,W,G);H("Travesaño negro superior",.06,.048,he,Ht+.026,Ce-.56,W,G);for(const $ of[1.1,1.29])H("Franja ámbar del vidrio",.014,.064,he-.1,Ht+.029,$,W,ot)},ct=function(St,Ht,ce,re,de,Ce){const he=new Jt(Ht,ce);return he.name=St,he.position.set(u(re),de,h(Ce)),he.castShadow=he.receiveShadow=!0,A.add(he),he},Bt=function(St,Ht,ce=!1){ct("Mesa redonda de cafetería",hn,ce?v:V,St,.77,Ht),ct("Pie de mesa",li,G,St,.38,Ht);const re=u(-52+St),de=h(3+Ht);f.push({x0:re-.46,x1:re+.46,z0:de-.46,z1:de+.46});for(const Ce of[-1,1]){H("Asiento de silla",.38,.09,.38,St+.74*Ce,.45,Ht,v),H("Respaldo de silla",.065,.37,.39,St+.93*Ce,.68,Ht,v);for(const he of[-.14,.14])for(const w of[-.14,.14])H("Pata de silla",.032,.43,.032,St+.74*Ce+he,.22,Ht+w,G)}};const A=y("Cafetería y caseta técnica",u(-52),0,h(3));A.userData.photoReference="CAFETERIA-R13";const L=fe("#164189",.79),k=fe("#123064",.77),V=fe("#aaa49a",.92),R=fe("#b7b7ac",.87),G=fe("#242b30",.43,.52),et=fe("#bfc4c5",.3,.72),ot=fe("#ce8d36",.57),at=fe("#843f36",.8),_=fe("#a39c90",.96),v=fe("#9d7748",.75);v.name="Madera cafetería",v.userData.senatiSurface="wood";const z=new ai({color:"#a9c1bf",metalness:0,roughness:.21,transparent:!0,opacity:.32,depthWrite:!1,side:He,envMapIntensity:.8,clearcoat:.25});z.userData.senatiAuthored=!0;const j=fe("#eeebe0",.9),J=fe("#535753",.88),Y=new on({color:"#f0e5c7",emissive:"#fff0c8",emissiveIntensity:.65,roughness:.7});U("Cafetería · piso y paso lateral",-52,3,7.6,12.2,0,"road"),U("Cafetería · terraza de concreto",-50.5,-5.65,10.1,6.5,0,"tile"),H("Muro posterior de cafetería",.18,3.15,8.1,-2.4,1.575,-.95,J,!0),H("Muro lateral derecho azul",4.75,3.15,.18,0,1.575,-5.03,L,!0),H("Muro lateral del salón hacia pasillo",4.75,3.15,.18,0,1.575,3.12,k,!0),H("Muro alto del corredor izquierdo",5,5.15,.3,-.05,2.575,5.65,V,!0),H("Zócalo azul del corredor",5.05,1.05,.34,-.05,.525,5.46,L);for(const St of[-1.65,-.1,1.45]){H("Ventana lateral del corredor",1.25,1.34,.06,St,1.83,5.44,z);for(const Ht of[St-.625,St+.625])H("Marco lateral del corredor",.065,1.44,.085,Ht,1.83,5.39,G);for(const Ht of[1.16,2.5])H("Marco horizontal lateral",1.28,.065,.085,St,Ht,5.39,G)}for(const[St,[Ht,ce]]of[[-4.88,-3.2],[-3.15,-1.47],[-1.42,.26],[.31,1.45]].entries())Mt("Mampara cafetería "+(St+1),2.42,Ht,ce,.09,2.77);H("Jamba azul central",.26,2.91,.42,2.44,1.455,-1.58,L,!0),H("Jamba azul derecha",.27,2.91,.32,2.44,1.455,-5.02,L,!0),H("Jamba azul izquierda del acceso",.28,2.91,.24,2.44,1.455,3.11,L,!0),Mt("Hoja de acceso recogida",2.23,2.67,3,.1,2.76),H("Dintel de acceso",.16,.12,1.38,2.46,2.8,2.25,G),H("Umbral sin desnivel",.48,.024,1.18,2.43,.012,2.17,et),H("Marquesina azul frontal",.68,.78,10.55,2.69,3.1,.19,L),H("Techo y volado de cafetería",5.83,.2,10.66,.04,3.43,.19,k),H("Sofito claro del volado",.94,.12,10.46,2.5,2.71,.19,R),H("Remate superior azul",.73,.075,10.59,2.69,3.53,.19,k);for(const St of[-4.15,-2.1,.15,2.12,4.35])H("Luminaria bajo marquesina",.32,.035,.48,2.53,2.63,St,Y);const Ut=document.createElement("canvas");Ut.width=2048,Ut.height=192;const zt=Ut.getContext("2d");zt.clearRect(0,0,2048,192),zt.textAlign="center",zt.textBaseline="middle",zt.font="900 112px Arial",zt.lineJoin="round",zt.lineWidth=8,zt.strokeStyle="#102346",zt.fillStyle="#e6e2d5",zt.strokeText("CAFETERÍA",625,100,1e3),zt.fillText("CAFETERÍA",625,96,1e3);const ne=1300,le=96,Me=69;zt.beginPath();for(let St=0;St<6;St++){const Ht=St*Math.PI/3,ce=ne+Me*Math.cos(Ht),re=le+Me*Math.sin(Ht);St?zt.lineTo(ce,re):zt.moveTo(ce,re)}zt.closePath(),zt.fill(),zt.strokeStyle="#17396d",zt.lineWidth=14,zt.lineCap="square",zt.beginPath(),zt.moveTo(ne+Me*.45,le-Me*.34),zt.lineTo(ne-Me*.3,le-Me*.34),zt.lineTo(ne-Me*.42,le-Me*.05),zt.lineTo(ne+Me*.42,le+Me*.05),zt.lineTo(ne+Me*.3,le+Me*.34),zt.lineTo(ne-Me*.45,le+Me*.34),zt.stroke(),zt.font="900 105px Arial",zt.fillStyle="#e6e2d5",zt.strokeStyle="#102346",zt.lineWidth=7,zt.strokeText("SENATI",1660,100,620),zt.fillText("SENATI",1660,96,620);const Ke=new Un(Ut);Ke.colorSpace=Ve;const ke=new Jt(new an(h(10.2),.64),new pn({map:Ke,transparent:!0,depthWrite:!1,alphaTest:.08}));ke.name="Letrero CAFETERÍA · isotipo · SENATI",ke.position.set(u(3.043),3.1,h(.19)),ke.rotation.y=Math.PI/2,A.add(ke);for(const St of[-3.15,-.05]){const Ht=H("Cubierta inclinada posterior",3.9,.11,3.08,-.4,3.79,St,R);Ht.rotation.x=.16,H("Remate azul de cubierta",3.92,.16,.12,-.4,4.02,St+1.5,L)}H("Mostrador de atención",.72,1,3.8,-1.65,.5,-2.35,v,!0),H("Encimera del mostrador",.86,.12,3.95,-1.65,1.06,-2.35,J),H("Mueble del fondo",.27,1.92,2.8,-2.2,1.09,-2.5,J);for(const St of[-3.65,-2.55,-1.45])H("Panel del menú interior",.055,.56,.95,-1.98,2.22,St,V);const hn=new En(.51,.51,.1,16),li=new En(.045,.045,.75,10);Bt(.25,-3.65),Bt(.25,-.38);const Wt=5.35,Yt=-8;H("Murete frontal de terraza · piedra",.4,.53,5.9,Wt,.265,Yt,_,!0),H("Coronación rojiza del murete",.52,.1,6.01,Wt,.58,Yt,at),H("Retorno lateral del murete",4.75,.53,.39,3.16,.265,-10.9,_,!0),H("Coronación rojiza lateral",4.85,.1,.52,3.16,.58,-10.9,at);for(const St of[-5.2,-7.2,-9.2,-10.74])H("Poste de baranda",.045,.51,.045,Wt-.1,.87,St,et);H("Pasamanos de terraza",.065,.055,5.58,Wt-.1,1.1,-7.97,et);const te=new Ui(1.28,.36,8);for(const[St,Ht]of[[.18,-7.2],[2.68,-9.15]])Bt(St,Ht,!0),H("Mástil de sombrilla",.06,2.35,.06,St,1.19,Ht,G),ct("Sombrilla blanca octogonal",te,j,St,2.4,Ht).scale.set(1.12,1,1.02),ct("Remate superior de sombrilla",new ks(.055,8,6),j,St,2.62,Ht);H("Jardinera pequeña de la terraza",.65,.32,.93,3.62,.16,-5.25,at,!0);for(let St=0;St<6;St++){const Ht=new Jt(p,g.leaf);Ht.name="Vegetación de jardinera cafetería",Ht.position.set(u(3.62+(St%2-.5)*.24),.45+St%3*.035,h(-5.58+St*.13)),Ht.scale.set(.16,.22,.13),A.add(Ht)}for(const St of[-4.82,-4.29])H("Papelera azul frente a cafetería",.37,.66,.38,3.03,.33,St,L,!0)}{let _=function(ct,Bt,Wt,Yt,te,St,Ht,ce,re=!1){const de=S(A,u(Bt),Wt,h(Yt),u(te),St,h(Ht),ce,re);return de.name=ct,de},le=function(ct,Bt,Wt,Yt,te,St,Ht,ce="center"){const re=document.createElement("canvas");re.width=2048,re.height=Math.round(2048*Yt/Wt);const de=re.getContext("2d");de.clearRect(0,0,re.width,re.height),de.font="900 "+Math.round(re.height*Ht)+"px Arial",de.textAlign=ce,de.textBaseline="middle";const Ce=ce==="left"?42:re.width/2,he=re.height/Bt.length;for(const[rt,$]of Bt.entries()){const K=he*(rt+.5);de.fillStyle="#142741",de.fillText($,Ce+13,K+17,re.width-85),de.fillStyle="#a7a393",de.fillText($,Ce+6,K+8,re.width-85),de.fillStyle="#eee8d6",de.fillText($,Ce,K,re.width-85)}const w=new Un(re);w.colorSpace=Ve;const W=new Jt(new an(h(Wt),Yt),new pn({map:w,transparent:!0,alphaTest:.08,depthWrite:!1}));W.name=ct,W.rotation.y=Math.PI/2,W.position.set(u(.43),St,h(te)),A.add(W)};const A=y("Escuela de Administración Industrial",u(-47.2),0,h(15.8));A.userData.photoReference="CAFETERIA-R13",A.userData.visualRevision="ADMIN-R14";const L=fe("#1244a1",.88),k=fe("#103478",.84),V=fe("#8d8273",.94),R=fe("#9fa7a9",.38,.65),G=fe("#e7e2cf",.54,.12),et=fe("#b31d29",.52,.15),ot=fe("#20242a",.67),at=fe("#557d9b",.61,.15);U("Administración · vereda local",-50,15.8,8.8,12.2,0,"road");const v=[[-5.5,0],[5.5,0],[4.28,5.4],[4.15,6.18],[-4.62,6.18],[-4.72,5.78],[-5.36,5.42]],z=new es;v.forEach(([ct,Bt],Wt)=>Wt?z.lineTo(h(ct),Bt):z.moveTo(h(ct),Bt)),z.closePath();const j=new zi(z,{depth:u(.42),bevelEnabled:!1}),J=new Jt(j,L);J.name="Muro azul principal trapezoidal",J.rotation.y=Math.PI/2,J.castShadow=J.receiveShadow=!0,A.add(J),f.push({x0:u(-47.2),x1:u(-46.78),z0:h(10.3),z1:h(21.3)}),_("Volumen posterior de concreto",4.15,4.22,9.35,-2.1,2.11,.53,V,!0),_("Remate posterior de concreto",4.3,.17,9.45,-2.1,4.3,.53,V),_("Zócalo azul inferior",.44,.12,10.85,.2,.06,0,k);const Y=new es;for(let ct=0;ct<6;ct++){const Bt=ct*Math.PI/3,Wt=h(.57*Math.cos(Bt)),Yt=.57*Math.sin(Bt);ct?Y.lineTo(Wt,Yt):Y.moveTo(Wt,Yt)}Y.closePath();const H=new Jt(new zi(Y,{depth:.075,bevelEnabled:!1}),G);H.name="Isotipo SENATI en relieve",H.rotation.y=Math.PI/2,H.position.set(u(.425),4.96,h(3.04)),H.castShadow=!0,A.add(H);const Mt=document.createElement("canvas");Mt.width=Mt.height=256;const Ut=Mt.getContext("2d");Ut.clearRect(0,0,256,256),Ut.strokeStyle="#123478",Ut.lineWidth=22,Ut.lineCap="square",Ut.lineJoin="miter",Ut.beginPath();for(const[ct,[Bt,Wt]]of[[190,76],[87,76],[65,117],[181,137],[159,180],[66,180]].entries())ct?Ut.lineTo(Bt,Wt):Ut.moveTo(Bt,Wt);Ut.stroke();const zt=new Un(Mt);zt.colorSpace=Ve;const ne=new Jt(new an(h(1.1),1.1),new pn({map:zt,transparent:!0,alphaTest:.08,depthWrite:!1}));ne.name="Marca azul del isotipo",ne.rotation.y=Math.PI/2,ne.position.set(u(.425)+.079,4.96,h(3.04)),A.add(ne),le("Texto SENATI",["SENATI"],3.1,.67,3.04,3.92,.81),le("Texto Escuela de Administración Industrial",["Escuela de","Administración","Industrial"],5.55,2,-1.3,4.68,.29,"left"),_("Hueco oscuro bajo toldo",.045,.56,2.52,.435,2.15,1.9,ot);for(const ct of[.95,1.9,2.85])_("Marco de ventana bajo toldo",.065,.59,.055,.46,2.15,ct,k);const Me=_("Toldo azul inclinado",.75,.14,2.73,.82,2.48,1.9,at);Me.rotation.z=-.17;for(const ct of[.65,1.9,3.15])M(A,[u(.45),1.77,h(ct)],[u(1.16),2.42,h(ct)],.055,k);_("Gabinete rojo de extintor",.25,.87,.5,.55,1.15,-3.72,et),_("Hueco negro del gabinete",.025,.67,.35,.687,1.15,-3.72,ot);const Ke=new Jt(new En(.09,.09,.47,12),et);Ke.name="Extintor de la escuela",Ke.position.set(u(.7),1.12,h(-3.72)),A.add(Ke),_("Etiqueta del extintor",.03,.16,.14,.79,1.19,-3.72,G),_("Visor transparente del gabinete",.018,.68,.36,.81,1.15,-3.72,new ai({color:"#c9d7df",roughness:.27,transparent:!0,opacity:.18,depthWrite:!1}));for(const ct of[-3.72,-4.15])_("Placa de seguridad",.03,.3,.22,.45,2.13,ct,G);_("Placa eléctrica lateral",.035,.37,.34,.45,2.34,4.32,R),_("Murete azul hacia cafetería",.43,.79,1.62,.2,.395,-6.28,L,!0),_("Remate del murete",.47,.06,1.66,.2,.82,-6.28,k);const ke=new es;ke.moveTo(0,0),ke.lineTo(h(1.45),0),ke.lineTo(h(1.45),.81),ke.lineTo(0,2.04),ke.closePath();const hn=new Jt(new zi(ke,{depth:u(.22),bevelEnabled:!1}),L);hn.name="Retorno inclinado junto al árbol",hn.rotation.y=Math.PI/2,hn.position.set(u(-1.45),0,h(-5.02)),A.add(hn);const li=Z(-49,9.72,0,!1,!0,6.65);li.name="Árbol florido de Administración Industrial";for(const ct of[.95,2.25,3.5])M(A,[u(ct),0,h(5.82)],[u(ct),.94,h(5.82)],.036,R);M(A,[u(.95),.94,h(5.82)],[u(3.5),.94,h(5.82)],.044,R);for(const ct of[2.3,-1.9])M(A,[u(-.12),6.16,h(ct)],[u(-.12),6.96,h(ct)],.035,R),_("Foco sobre fachada",.27,.18,.36,.02,6.98,ct,ot),_("Difusor de foco",.025,.12,.27,.17,6.97,ct,G)}const qt=y("Caseta con puertas grises y avisos",u(-28.7),0,h(16.2));S(qt,4.3,2.8,3.1,0,1.4,0,g.white),S(qt,4.5,.16,3.3,0,2.9,0,g.white);for(const A of[-.8,.8])S(qt,.04,2.25,1.3,-2.17,1.16,A,g.stone),E(qt,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const ue=y("Contenedor gris de apoyo",u(-49),0,h(-15));S(ue,5.5,2.8,2.7,0,1.4,0,g.stone,!0);for(let A=-2.65;A<2.7;A+=.25)S(ue,.035,2.7,.04,A,1.4,1.37,g.concrete);E(a,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,u(-46),3.4,h(-18.8),"#168cbd"),F("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),pt("Reja junto a los contenedores",-47,-20.5,10),pt("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),pt("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const O=y("Taller longitudinal de vidrio y portones azules",0,-1.15,h(-37));S(O,u(83),.9,h(11),0,.45,0,g.white,!0),S(O,u(83),4.9,h(10.5),0,3.35,0,g.glass),S(O,u(85),.45,h(12),0,6,0,g.stone);for(let A=-40;A<=40;A+=4)S(O,.1,5.2,.13,u(A),3.1,h(5.3),g.black);for(const A of[-31,-20,12,27]){S(O,6,4.7,.14,u(A),3,h(5.35),g.blue);for(let L=.9;L<5.3;L+=.14)S(O,5.94,.019,.04,u(A),L,h(5.44),g.black);E(O,"TALLER",2.6,.45,u(A),5.6,h(5.45))}for(const A of[-37,-5,31])bt(A,-26.2,"#e5e7df",Math.PI/2,!0),nt(A-3,-23.4),nt(A+3,-23.4);pt("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const A of[-41,-40,-39,-38])nt(A,-25);it(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])Z(A,34.2,-1,A===-26||A===-12||A===2,A===-5),st(A+3.2,34.2,-.95);const vt=y("Gabinete rojo e hidrante",u(17),-1.15,h(-28.1));S(vt,.7,1.45,.28,0,1,0,g.red,!0),E(vt,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(vt,.05,.35,.06,A,.18,0,g.red);M(a,[u(24),0,h(-18.8)],[u(24),3,h(-18.8)],.075,g.red),M(a,[u(24),.4,h(-18.8)],[u(25),.4,h(-18.8)],.075,g.red);for(const A of[-28.1]){S(a,u(82),.02,.2,0,-1.132,h(A),g.black);for(let L=-40;L<=40;L+=1)S(a,.05,.025,.23,u(L),-1.12,h(A),g.steel)}for(const A of[-25,-8,10,26,40])for(const L of[-25.3,26.4])S(a,.75,.012,.75,u(A),-1.132,h(L),g.stone);for(let A=0;A<10;A++){const L=-27+A*5.8;S(a,7,.012,.08,u(49),-1.135,h(L),g.white),bt(49,L+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(a,5,.012,.45,u(39),-1.13,h(-17+A*.8),g.white);for(let A=0;A<12;A++){const L=S(a,4,.012,.08,u(38),-1.13,h(3+A*1.2),g.yellow);L.rotation.y=-.6}for(const A of[-8,10]){const L=y("Zona de seguridad del estacionamiento",u(42),-1.13,h(A)),k=new Jt(new Er(3.3,48),fe("#83b3a2"));k.rotation.x=-Math.PI/2,L.add(k);const V=E(L,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");V.rotation.x=-Math.PI/2}const ft=o?E1(o,{sx:c,sz:l,root:a,M:g,surface:U,box:S,rail:T,stairs:F,ramp:X,tree:Z,planter:it,bench:ht,collisions:f}):null;if(!o){F("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),F("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),X("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),X("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),U("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),U("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),U("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),it(36,-15.5,4,6,0),Z(36,-17,0,!0),Z(36,-14,0,!1,!0);for(const L of[-8,-3])ht(35.4,L,Math.PI/2);const A=y("Monolito rojizo con pedestal azul",u(36),0,h(-1));S(A,.9,.45,.9,0,.22,0,g.blue,!0),S(A,.65,2.05,.65,0,1.47,0,fe("#bc7259"));for(let L=0;L<4;L++){const k=new Jt(new $a(.17,.025,5,12),g.trunk);k.position.set(0,.82+L*.43,.333),A.add(k)}}const dt=y("Toldo azul del jardín exterior",u(37),-1.15,h(39));S(dt,15,.12,6,0,3,0,fe("#478e9f"));for(const A of[-7,0,7])for(const L of[-2.8,2.8])M(dt,[A,0,L],[A,3,L],.055,g.black),S(dt,.4,.25,.4,A,.12,L,g.yellow);for(const A of[16,24,33])Z(A,34,-1,!1);for(const A of[17,23,30])st(A,34,-.95);const xt=y("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const L=new Jt(p,g.bag);L.scale.set(.35+A%3*.05,.32,.3),L.position.set(u(15+A*1.38),-.65,h(32.4+A%2*2.7)),xt.add(L);const k=new Jt(new Ui(.1,.15,5),g.bag);k.position.copy(L.position).add(new B(0,.35,0)),xt.add(k)}const _t=y("Carretilla de jardinería",u(17),-1.05,h(29));S(_t,1.3,.15,.85,0,.35,0,g.trunk);for(const A of[-.5,.5]){M(_t,[A,.1,0],[A,1,-.7],.028,g.black);const L=new Jt(new En(.16,.16,.08,10),g.black);L.rotation.z=Math.PI/2,L.position.set(A,.16,.3),_t.add(L)}for(let A=0;A<3;A++)S(_t,.25,.4,.25,-.4+A*.38,.64,0,[g.red,g.yellow,g.green][A]);for(const A of[-15,-3,9,21,31])Et(A/c,36/l);for(const A of[-25,-7,15,31])Et(A,-28);Et(42,-20,!0),Et(-44,22,!0);for(const A of[-14,12]){const L=y("Papelera exterior",u(-32),0,h(A));S(L,.48,.82,.48,0,.41,0,g.black)}const wt=y("Señal de salida y punto de reunión",u(37),-1.15,h(-25));M(wt,[0,0,0],[0,3,0],.045),E(wt,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Pt=y("Pabellón colindante blanco y rojo",0,-1.15,h(-53));S(Pt,u(100),7,5,0,3.5,0,g.white);for(let A=0;A<24;A++)S(Pt,3,1.1,.04,u(-46+A*4),2+A%3*1.6,2.53,A%3===0?g.red:g.stone);const ie=y("Pabellón colindante del inicio",0,-1.15,h(46));S(ie,48,6,8,-6,3,0,g.white);for(let A=0;A<11;A++)S(ie,2.8,1.4,.06,-27+A*4,4.2,-4.04,g.glass);const ee={left:u(-56),right:u(65),back:h(-44),front:h(43)},P=[{n:1,x:u(ut),z:h(29),time:"00:00"},{n:2,x:u(ut),z:h(21),time:"00:24"},{n:3,x:u(-39),z:h(8),time:"00:51"},{n:4,x:u(-39),z:h(-8),time:"01:12"},{n:5,x:u(0),z:h(-25),time:"02:03"},{n:6,x:u(42),z:h(-21),time:"03:18"},{n:7,x:u(33),z:h(29),time:"04:54"}];function b(A,L,k){const V=L-A.x,R=k-A.z;return{x:Math.cos(A.rot)*V-Math.sin(A.rot)*R,z:Math.sin(A.rot)*V+Math.cos(A.rot)*R}}function Q(A,L){for(const V of d.filter(R=>R.ramp||R.stairs)){const R=b(V,A,L);if(Math.abs(R.x)<=V.w/2+.025&&Math.abs(R.z)<=V.run/2+.025)return V.low+(V.high-V.low)*b1((V.run/2-R.z)/V.run,0,1)}let k=-1.15;for(const V of d)V.ramp||V.stairs||A>=V.x0&&A<=V.x1&&L>=V.z0&&L<=V.z1&&(k=Math.max(k,V.y));return k}function D(A,L,k=.18){const{x:V,z:R}=L;return V<ee.left+k||V>ee.right-k||R<ee.back+k||R>ee.front-k||f.some(G=>V>G.x0-k&&V<G.x1+k&&R>G.z0-k&&R<G.z1+k)?!1:Math.abs(Q(V,R)-Q(A.x,A.z))<=.3}const tt=new Map;a.updateWorldMatrix(!0,!0);const q=a.matrixWorld.clone().invert();a.traverse(A=>{var k;if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material)||((k=A.parent)==null?void 0:k.userData.photoReference)==="CAFETERIA-R13")return;const L=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;tt.has(L)||tt.set(L,[]),tt.get(L).push(A)});for(const A of tt.values()){if(A.length<3)continue;const L=A[0],k=new Nc(L.geometry,L.material,A.length);k.name="Mobiliario exterior repetido",k.castShadow=A.some(V=>V.castShadow),k.receiveShadow=!0,A.forEach((V,R)=>{k.setMatrixAt(R,q.clone().multiply(V.matrixWorld)),V.removeFromParent()}),k.instanceMatrix.needsUpdate=!0,a.add(k)}return{root:a,bounds:ee,route:P,collisions:f,heightAt:Q,canWalk:D,inventory:m,rearAtrium:ft}}const yi=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1,reflections:!1,particles:0,post:!1,ao:!1,bloom:!1,msaa:0}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0,reflections:!0,particles:100,post:!1,ao:!1,bloom:!1,msaa:2}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0,reflections:!0,particles:180,post:!0,ao:!0,bloom:!1,msaa:2}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0,reflections:!0,particles:320,post:!0,ao:!0,bloom:!0,msaa:4})});function $c(i,t="alto"){return Object.hasOwn(yi,i)?i:Object.hasOwn(yi,t)?t:"alto"}function w1(i,t,e,n,s=1){return Math.max(.55,Math.min(t,i.dpr,Math.sqrt(i.pixels/Math.max(1,e*n)))*Math.max(.65,Math.min(1,s)))}function A1(i,t){return t<48?Math.max(.65,i-.1):t<54?Math.max(.65,i-.05):t>=59?Math.min(1,i+.025):i}const Ca=Object.freeze({day:{sky:13889023,ground:11314074,hemi:1.48,sun:2.28,fill:.36,sunColor:16774630,environment:1.18},sunset:{sky:15841680,ground:9269353,hemi:1.15,sun:1.68,fill:.4,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.75,sun:.24,fill:.42,sunColor:10863862,environment:.32}}),R1=Object.freeze(["shadows","reflections","particles","post","ao","bloom"]);function Kc(i={}){const t={};for(const e of R1)typeof(i==null?void 0:i[e])=="boolean"&&(t[e]=i[e]);return typeof(i==null?void 0:i.resolution)=="number"&&Number.isFinite(i.resolution)&&(t.resolution=Math.max(.65,Math.min(1,i.resolution))),typeof(i==null?void 0:i.cycle)=="number"&&Number.isFinite(i.cycle)&&(t.cycle=Math.max(60,Math.min(1800,i.cycle))),t}function Ir(i,t={}){const e=yi[$c(i)],n=Kc(t);return{shadows:n.shadows??e.enabled,reflections:n.reflections??e.reflections,particles:n.particles===!1?0:n.particles===!0?Math.max(100,e.particles):e.particles,post:n.post??e.post,ao:n.ao??e.ao,bloom:n.bloom??e.bloom,resolution:n.resolution??1,cycle:n.cycle??360}}function C1(i={}){return{exposure:Math.max(.65,Math.min(1.65,Number.isFinite(i.exposure)?i.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(i.fov)?i.fov:55)),hideParticles:i.hideParticles===!0}}const vh=360;function P1(i,t=vh){t=Math.max(60,Number(t)||vh);const e=(i%t+t)%t/t*4,n=Math.floor(e),s=e-n,r=["day","sunset","night","sunset"];return{from:r[n],to:r[(n+1)%4],mix:s*s*(3-2*s)}}const Mh={rain:["#60788d","#adbfce","#c0cbd3"],day:["#4b9cec","#d3edff","#f4f9ff"],sunset:["#7967ab","#f3bb83","#ffe0b3"],night:["#111c43","#263f66","#667c9b"]};function lc(i){return{...Ca[i]||Ca.day,hemiColor:i==="night"?11192056:11917055,palette:Mh[i]||Mh.day,night:i==="night"?1:0,cloudAmount:i==="rain"?.96:i==="night"?.27:.69}}function Wf(i,t,e){const n=(o,a)=>o+(a-o)*e,s=(o,a)=>new Qt(o).lerp(new Qt(a),e),r={};for(const o of["hemi","sun","fill","environment","night","cloudAmount"])r[o]=n(i[o],t[o]);for(const o of["sky","ground","hemiColor","sunColor"])r[o]=s(i[o],t[o]);return r.palette=i.palette.map((o,a)=>s(o,t.palette[a])),r}function Pa(i,t,e){var c,l;const{scene:n,hemi:s,sun:r,fill:o}=i;t.currentClimate=e,(c=n.background)!=null&&c.isColor?n.background.set(e.sky):n.background=new Qt(e.sky),(l=n.fog)==null||l.color.copy(n.background);const a=t.preview?0:t.interiorBlend||0;if(s&&(s.intensity=e.hemi+(Math.max(.95,e.hemi)-e.hemi)*a,s.groundColor.set(e.ground),s.color.set(e.hemiColor)),r&&(r.color.set(e.sunColor),r.intensity=e.sun),o&&(o.intensity=e.fill+.16*a),n.environmentIntensity=t.environmentBase*e.environment,t.sky){t.sky.visible=!t.preview;const u=t.sky.material.uniforms;for(const[h,f]of["zenith","horizon","cloud"].entries())u[f].value.set(e.palette[h]);u.night.value=e.night,u.cloudAmount.value=e.cloudAmount}}function D1(i,t,e){var o;const{from:n,to:s,mix:r}=P1(e,(o=t.features)==null?void 0:o.cycle);Pa(i,t,Wf(lc(n),lc(s),r))}function I1(i=320){const t=new Fe,e=new Float32Array(i*6),n=[];let s=71;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296);for(let c=0;c<i;c++)n.push([(r()-.5)*24,r()*12,(r()-.5)*24,7+r()*4]);t.setAttribute("position",new un(e,3).setUsage(nf)),t.setDrawRange(0,i*2);const o=new Pr({color:12049407,transparent:!0,opacity:.28,depthWrite:!1}),a=new qa(t,o);return a.name="Lluvia visual de sesión",a.frustumCulled=!1,a.visible=!1,a.userData.visualOnly=!0,{mesh:a,update(c,l,u=i){a.position.set(l.x,l.y-3,l.z);const h=Math.min(i,u);t.setDrawRange(0,h*2);for(let f=0;f<h;f++){const d=n[f];d[1]-=d[3]*Math.min(.05,Math.max(0,c)),d[1]<0&&(d[1]+=12);const m=f*6;e.set([d[0],d[1],d[2],d[0]+.055,d[1]+.36,d[2]+.035],m)}t.attributes.position.needsUpdate=!0},dispose(){a.removeFromParent(),t.dispose(),o.dispose()}}}function L1(i=64){const t=new Fe,e=new Float32Array(i*3);for(let r=0;r<i;r++){const o=r*2.399963,a=4+r%17*.78;e.set([Math.cos(o)*a,r%11*.6,Math.sin(o)*a],r*3)}t.setAttribute("position",new un(e,3));const n=new zc({color:16769968,size:.045,transparent:!0,opacity:.28,depthWrite:!1,sizeAttenuation:!0}),s=new _f(t,n);return s.name="Partículas ambientales · solo visual",s.userData.visualOnly=!0,s.frustumCulled=!1,s.visible=!1,{mesh:s,update(r,o,a){s.position.set(o.x,o.y-3+Math.sin(r*4e-4)*.4,o.z),s.rotation.y=r*35e-6,t.setDrawRange(0,Math.min(i,a))}}}function U1(){const i=new Xe({uniforms:{zenith:{value:new Qt("#4b9cec")},horizon:{value:new Qt("#d3edff")},cloud:{value:new Qt("#f4f9ff")},time:{value:0},night:{value:0},cloudAmount:{value:.7}},vertexShader:`varying vec3 vDirection;
   void main(){vDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position.z=gl_Position.w;}`,fragmentShader:`varying vec3 vDirection;uniform vec3 zenith;uniform vec3 horizon;uniform vec3 cloud;uniform float time,night,cloudAmount;
   float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
   void main(){vec3 d=normalize(vDirection);float y=max(d.y,0.0);
   vec3 color=mix(horizon,zenith,pow(y,0.55));
   vec2 p=d.xz/max(0.18,d.y+0.28)*3.0+vec2(time*0.018,time*0.006);
   float n=noise(p)*0.55+noise(p*2.1+13.0)*0.28+noise(p*4.3)*0.17;
   float clouds=smoothstep(0.57,0.74,n)*smoothstep(0.02,0.20,d.y)*cloudAmount;
   color=mix(color,cloud,clouds);vec2 starCell=floor(d.xz/max(.12,d.y+.14)*155.);float stars=step(.996,hash(starCell))*smoothstep(.2,.7,d.y)*night; color+=vec3(.62,.74,1.)*stars*(1.-clouds);
   gl_FragColor=vec4(color,1.0);
   #include <colorspace_fragment>
   }`,side:ln,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),t=new Jt(new ti(1,1,1),i);return t.name="Cielo atmosférico · solo visual",t.scale.setScalar(450),t.frustumCulled=!1,t.renderOrder=-1e3,t.userData.visualRevision="R6.1-CAMPUS",t}function N1(i,t){const e=Math.max(6,Math.min(180,Number(t)||56));return i?{left:-e,right:e,top:e,bottom:-e,near:.2,far:35}:{left:-e,right:e,top:e*.83,bottom:-e*.83,near:1,far:e*3.6}}class z1 extends df{constructor(){super();const t=new ti;t.deleteAttribute("uv");const e=new on({side:ln}),n=new on,s=new Yc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Nc(t,n,6),a=new qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const c=new Jt(t,Ds(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Jt(t,Ds(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new Jt(t,Ds(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new Jt(t,Ds(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new Jt(t,Ds(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Jt(t,Ds(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ds(i){return new Pf({color:0,emissive:16777215,emissiveIntensity:i})}const Io=new B(Math.cos(48*Math.PI/180)*Math.sin(46*Math.PI/180),Math.sin(48*Math.PI/180),Math.cos(48*Math.PI/180)*Math.cos(46*Math.PI/180)).normalize();let gi=null;function F1(){if(gi)return gi;const i=512,t=256,e=new Float32Array(i*t*4);for(let n=0;n<t;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,o=(n+.5)/t,a=Math.PI*o,c=(r-.5)*2*Math.PI,l=Math.cos(a),u=Math.sin(a)*Math.cos(c),h=Math.sin(a)*Math.sin(c),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,u*Io.x+l*Io.y+h*Io.z),m=24*Math.pow(d,1800)+1.7*Math.pow(d,48),g=(n*i+s)*4,x=l>0;e.set([(x?.32+.42*f:.19)+m,(x?.57+.26*f:.17)+m*.89,(x?.98+.04*f:.14)+m*.73,1],g)}return gi=new Ws(e,i,t,Tn,Bn),gi.mapping=xr,gi.colorSpace=Oi,gi.minFilter=gi.magFilter=Nn,gi.needsUpdate=!0,gi}function O1(i,t=!1){const e=new Ra(i);let n;try{return t?(n=new z1,e.fromScene(n,.05)):e.fromEquirectangular(F1())}finally{n==null||n.dispose(),e.dispose()}}function Xf(i,t,e,n=!1){var s;if(!t.sky){const r=U1();i.add(r),t.sky=r}t.sky.visible=!n,n||(i.fog||(i.fog=new Wa(13623541,.0028)),i.fog.isFogExp2&&(i.fog.density=e==="rain"?.005:e==="night"?.0032:.0016),i.fog.color.copy((s=i.background)!=null&&s.isColor?i.background:new Qt(13889023)))}function B1(i,t,e){if(!i)return;t?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(Io).multiplyScalar(Math.max(65,e*1.65)),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,N1(t,e)),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.028,i.shadow.radius=2.5,i.shadow.needsUpdate=!0}const ns={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const V1=new Qa(-1,1,1,-1,0,1);class k1 extends Fe{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const H1=new k1;class el{constructor(t){this._mesh=new Jt(H1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class G1 extends cs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zn.clone(t.uniforms),this.material=new Xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new el(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sh extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class W1 extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class X1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new G1(ns),this.copyPass.material.blending=sn,this.clock=new Nf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(o instanceof Sh?n=!0:o instanceof W1&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q1 extends cs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const yo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ee},cameraProjectionMatrixInverse:{value:new Ee},cameraWorldMatrix:{value:new Ee},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new B(-1,-1,-1)},sceneBoxMax:{value:new B(1,1,1)}},vertexShader:`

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
		}`},Eo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Gl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Y1(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=j1(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=e[o],c=2*Math.PI*a/n,l=new B(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Ws(s,t,t);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}function j1(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}const bo={defines:{SAMPLES:16,SAMPLE_VECTORS:qf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraProjectionMatrixInverse:{value:new Ee},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qf(i,t,e){const n=Z1(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Z1(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new B(Math.cos(r),Math.sin(r),o))}return n}class J1{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),u=(3-Math.sqrt(3))/6,h=(c+l)*u,f=c-h,d=l-h,m=t-f,g=e-d;let x,p;m>g?(x=1,p=0):(x=0,p=1);const S=m-x+u,y=g-p+u,M=m-1+2*u,I=g-1+2*u,C=c&255,N=l&255,U=this.perm[C+this.perm[N]]%12,E=this.perm[C+x+this.perm[N+p]]%12,T=this.perm[C+1+this.perm[N+1]]%12;let F=.5-m*m-g*g;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[U],m,g));let X=.5-S*S-y*y;X<0?s=0:(X*=X,s=X*X*this._dot(this.grad3[E],S,y));let Z=.5-M*M-I*I;return Z<0?r=0:(Z*=Z,r=Z*Z*this._dot(this.grad3[T],M,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a;const l=(t+e+n)*.3333333333333333,u=Math.floor(t+l),h=Math.floor(e+l),f=Math.floor(n+l),d=1/6,m=(u+h+f)*d,g=u-m,x=h-m,p=f-m,S=t-g,y=e-x,M=n-p;let I,C,N,U,E,T;S>=y?y>=M?(I=1,C=0,N=0,U=1,E=1,T=0):S>=M?(I=1,C=0,N=0,U=1,E=0,T=1):(I=0,C=0,N=1,U=1,E=0,T=1):y<M?(I=0,C=0,N=1,U=0,E=1,T=1):S<M?(I=0,C=1,N=0,U=0,E=1,T=1):(I=0,C=1,N=0,U=1,E=1,T=0);const F=S-I+d,X=y-C+d,Z=M-N+d,it=S-U+2*d,st=y-E+2*d,ht=M-T+2*d,Et=S-1+3*d,nt=y-1+3*d,pt=M-1+3*d,bt=u&255,Rt=h&255,mt=f&255,yt=this.perm[bt+this.perm[Rt+this.perm[mt]]]%12,kt=this.perm[bt+I+this.perm[Rt+C+this.perm[mt+N]]]%12,Nt=this.perm[bt+U+this.perm[Rt+E+this.perm[mt+T]]]%12,lt=this.perm[bt+1+this.perm[Rt+1+this.perm[mt+1]]]%12;let ut=.6-S*S-y*y-M*M;ut<0?s=0:(ut*=ut,s=ut*ut*this._dot3(this.grad3[yt],S,y,M));let Ct=.6-F*F-X*X-Z*Z;Ct<0?r=0:(Ct*=Ct,r=Ct*Ct*this._dot3(this.grad3[kt],F,X,Z));let gt=.6-it*it-st*st-ht*ht;gt<0?o=0:(gt*=gt,o=gt*gt*this._dot3(this.grad3[Nt],it,st,ht));let Dt=.6-Et*Et-nt*nt-pt*pt;return Dt<0?a=0:(Dt*=Dt,a=Dt*Dt*this._dot3(this.grad3[lt],Et,nt,pt)),32*(s+r+o+a)}noise4d(t,e,n,s){const r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let u,h,f,d,m;const g=(t+e+n+s)*c,x=Math.floor(t+g),p=Math.floor(e+g),S=Math.floor(n+g),y=Math.floor(s+g),M=(x+p+S+y)*l,I=x-M,C=p-M,N=S-M,U=y-M,E=t-I,T=e-C,F=n-N,X=s-U,Z=E>T?32:0,it=E>F?16:0,st=T>F?8:0,ht=E>X?4:0,Et=T>X?2:0,nt=F>X?1:0,pt=Z+it+st+ht+Et+nt,bt=o[pt][0]>=3?1:0,Rt=o[pt][1]>=3?1:0,mt=o[pt][2]>=3?1:0,yt=o[pt][3]>=3?1:0,kt=o[pt][0]>=2?1:0,Nt=o[pt][1]>=2?1:0,lt=o[pt][2]>=2?1:0,ut=o[pt][3]>=2?1:0,Ct=o[pt][0]>=1?1:0,gt=o[pt][1]>=1?1:0,Dt=o[pt][2]>=1?1:0,qt=o[pt][3]>=1?1:0,ue=E-bt+l,O=T-Rt+l,vt=F-mt+l,ft=X-yt+l,dt=E-kt+2*l,xt=T-Nt+2*l,_t=F-lt+2*l,wt=X-ut+2*l,Pt=E-Ct+3*l,ie=T-gt+3*l,ee=F-Dt+3*l,P=X-qt+3*l,b=E-1+4*l,Q=T-1+4*l,D=F-1+4*l,tt=X-1+4*l,q=x&255,A=p&255,L=S&255,k=y&255,V=a[q+a[A+a[L+a[k]]]]%32,R=a[q+bt+a[A+Rt+a[L+mt+a[k+yt]]]]%32,G=a[q+kt+a[A+Nt+a[L+lt+a[k+ut]]]]%32,et=a[q+Ct+a[A+gt+a[L+Dt+a[k+qt]]]]%32,ot=a[q+1+a[A+1+a[L+1+a[k+1]]]]%32;let at=.6-E*E-T*T-F*F-X*X;at<0?u=0:(at*=at,u=at*at*this._dot4(r[V],E,T,F,X));let _=.6-ue*ue-O*O-vt*vt-ft*ft;_<0?h=0:(_*=_,h=_*_*this._dot4(r[R],ue,O,vt,ft));let v=.6-dt*dt-xt*xt-_t*_t-wt*wt;v<0?f=0:(v*=v,f=v*v*this._dot4(r[G],dt,xt,_t,wt));let z=.6-Pt*Pt-ie*ie-ee*ee-P*P;z<0?d=0:(z*=z,d=z*z*this._dot4(r[et],Pt,ie,ee,P));let j=.6-b*b-Q*Q-D*D-tt*tt;return j<0?m=0:(j*=j,m=j*j*this._dot4(r[ot],b,Q,D,tt)),27*(u+h+f+d+m)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class qn extends cs{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Y1(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new _n(this.width,this.height,{type:zn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Xe({defines:Object.assign({},yo.defines),uniforms:Zn.clone(yo.uniforms),vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cf,this.normalMaterial.blending=sn,this.pdMaterial=new Xe({defines:Object.assign({},bo.defines),uniforms:Zn.clone(bo.uniforms),vertexShader:bo.vertexShader,fragmentShader:bo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Xe({defines:Object.assign({},Eo.defines),uniforms:Zn.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:sn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Xe({uniforms:Zn.clone(ns.uniforms),vertexShader:ns.vertexShader,fragmentShader:ns.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Fo,blendDst:Is,blendEquation:On,blendSrcAlpha:zo,blendDstAlpha:Is,blendEquationAlpha:On}),this.blendMaterial=new Xe({uniforms:Zn.clone(Gl.uniforms),vertexShader:Gl.vertexShader,fragmentShader:Gl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:fc,blendSrc:Fo,blendDst:Is,blendEquation:On,blendSrcAlpha:zo,blendDstAlpha:Is,blendEquationAlpha:On}),this._fsQuad=new el(null),this._originalClearColor=new Qt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ya,this.depthTexture.format=as,this.depthTexture.type=os,this.normalRenderTarget=new _n(this.width,this.height,{minFilter:mn,magFilter:mn,type:zn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case qn.OUTPUT.Off:break;case qn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case qn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case qn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case qn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case qn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case qn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=sn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new J1,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new Ws(s,t,t,Tn,Vn);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}}qn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Hs extends cs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new _n(r,o,{type:zn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new _n(r,o,{type:zn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=$1;this.highPassUniforms=Zn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zn.clone(ns.uniforms),this.blendMaterial=new Xe({uniforms:this.copyUniforms,vertexShader:ns.vertexShader,fragmentShader:ns.fragmentShader,blending:Lo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qt,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new el(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Hs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Hs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Hs.BlurDirectionX=new At(1,0);Hs.BlurDirectionY=new At(0,1);const To={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class K1 extends cs{constructor(){super(),this.uniforms=Zn.clone(To.uniforms),this.material=new Rf({name:To.name,uniforms:this.uniforms,vertexShader:To.vertexShader,fragmentShader:To.fragmentShader}),this._fsQuad=new el(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Q1{constructor(t,e,n){const s=t.getSize(new At),r=new _n(Math.max(1,s.x),Math.max(1,s.y),{type:zn,depthBuffer:!0,samples:Math.min(4,t.capabilities.maxSamples||0)});this.composer=new X1(t,r),this.renderPass=new q1(e,n),this.ao=new qn(e,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=qn.OUTPUT.Default,this.ao.blendIntensity=.4,this.ao.updateGtaoMaterial({radius:.46,distanceExponent:1.35,thickness:.23,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Hs(s,.1,.28,1.15),this.output=new K1;for(const o of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(o);this.size=new At,this.ratio=0}render(t,e,n,{ao:s=!0,bloom:r=!0,msaa:o=2,aoScale:a=.5}={}){const c=t.getSize(new At),l=t.getPixelRatio(),u=Math.min(o,t.capabilities.maxSamples||0);this.composer.renderTarget1.samples!==u&&(this.composer.renderTarget1.samples=u,this.composer.renderTarget2.samples=u,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.ratio=0),(!c.equals(this.size)||this.ratio!==l||this.aoScale!==a)&&(this.aoScale=a,this.size.copy(c),this.ratio=l,this.composer.setPixelRatio(l),this.composer.setSize(c.x,c.y),this.ao.setSize(Math.max(1,Math.floor(c.x*l*a)),Math.max(1,Math.floor(c.y*l*a)))),this.renderPass.scene=e,this.renderPass.camera=n,this.ao.scene=e,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const h=[],f=this.ao.render;this.ao.render=function(...d){e.traverseVisible(m=>{var g,x;m.isMesh&&(m.name==="Cielo atmosférico · solo visual"||(Array.isArray(m.material)?m.material.some(p=>p.transparent||p.alphaTest>0):(g=m.material)!=null&&g.transparent||((x=m.material)==null?void 0:x.alphaTest)>0)||m.userData.visualOnly)&&(h.push(m),m.visible=!1)});try{return f.apply(this,d)}finally{for(const m of h)m.visible=!0;h.length=0}};try{this.composer.render()}finally{this.ao.render=f}}dispose(){var t;for(const e of[this.renderPass,this.ao,this.bloom,this.output])(t=e.dispose)==null||t.call(e);this.composer.dispose()}}const Wl=new Map;function wo(i,t){let e=Math.imul(i+61,374761393)+Math.imul(t+97,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function In(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=f=>(f%e+e)%e,c=wo(a(n),a(s)),l=wo(a(n+1),a(s)),u=wo(a(n),a(s+1)),h=wo(a(n+1),a(s+1));return(c+(l-c)*r)*(1-o)+(u+(h-u)*r)*o}function t_(i,t,e){if(i==="tile"){const n=Math.min(t%.25,.25-t%.25,e%.25,.25-e%.25);return Math.min(1,n/.009)*.8+In(t*16,e*16,16)*.025}return i==="asphalt"?.5+.16*(In(t*128,e*128,128)-.5)+.12*(In(t*64,e*64,64)-.5):i==="bark"?.5+.15*Math.sin(t*2*Math.PI*18+In(t*8,e*8,8)*2)+.12*In(t*64,e*8,8):i==="wood"?.5+.12*Math.sin(e*2*Math.PI*18+In(t*8,e*8,8)*1.7)+.04*In(t*32,e*32,32):i==="metal"?.5+.045*In(t*64,e*64,64)+.026*Math.sin(e*2*Math.PI*64):i==="plastic"?.5+.025*In(t*32,e*32,32):i==="fabric"?.5+.08*Math.sin(t*2*Math.PI*48)*Math.sin(e*2*Math.PI*48)+.05*In(t*16,e*16,16):.5+.2*(In(t*8,e*8,8)-.5)+.13*(In(t*32,e*32,32)-.5)+.06*(In(t*128,e*128,128)-.5)}function Xl(i,t,e){const n=new Ws(i,t,t);return n.wrapS=n.wrapT=wn,n.repeat.set(e,e),n.magFilter=Nn,n.minFilter=vi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Yf(i){if(Wl.has(i))return Wl.get(i);const t=256,e=new Float32Array(t*t),n=new Uint8Array(t*t*4),s=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let u=0;u<t;u++)e[l*t+u]=t_(i,u/t,l/t);const o=(l,u)=>e[(u+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let u=0;u<t;u++){const h=(l*t+u)*4,f=(o(u+1,l)-o(u-1,l))*2,d=(o(u,l+1)-o(u,l-1))*2,m=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/m)),Math.round(127.5*(1-d/m)),Math.round(127.5*(1+1/m)),255],h);const g=Math.round(ya.clamp((i==="tile"?.62:i==="wood"?.66:i==="metal"?.4:i==="plastic"?.52:i==="fabric"?.9:i==="asphalt"?.78:.85)+(o(u,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([g,g,g,255],h);const x=Math.round(255*(.76+.24*ya.clamp(o(u,l),0,1)));r.set([x,x,x,255],h)}const a=i==="tile"?5:i==="fabric"?1:3,c={normal:Xl(n,t,a),rough:Xl(s,t,a),ao:Xl(r,t,a)};return Wl.set(i,c),c}function e_(i){var e,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(e=i.userData)!=null&&e.senatiAuthored)return null;if(["fabric","wood","metal","plastic","concrete","tile","asphalt","bark"].includes((n=i.userData)==null?void 0:n.senatiSurface))return i.userData.senatiSurface;if(i.metalness>=.45&&!i.map)return"metal";if(!i.map&&/madera|wood/i.test(i.name))return"wood";if(!i.map&&/pl[aá]stico|plastic/i.test(i.name))return"plastic";const t=i.map;return t?((s=t.image)==null?void 0:s.width)===128&&t.image.height===128&&t.repeat.x===3&&t.repeat.y===3&&i.roughness>=.85?"concrete":((r=t.image)==null?void 0:r.width)===256&&t.image.height===256&&t.repeat.x===5&&t.repeat.y===5?"tile":null:null}function n_(i,t,e,n){const s=e?Yf(t):null,r=s&&!n.normalMap?s.normal:n.normalMap,o=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===o||(i.normalMap=r,i.roughnessMap=o,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(t==="concrete"?.28:t==="tile"?.18:t==="metal"?.08:t==="plastic"?.07:t==="wood"?.16:.2),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const zs=new Map,ql=new Map;function i_(i,t=3,e=3){const n=i+":"+t+":"+e;if(ql.has(n))return ql.get(n);const s=Yf(i),r=a=>{const c=a.clone();return c.repeat.set(t,e),c.needsUpdate=!0,c},o={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return ql.set(n,o),o}function s_(i,t,e=3,n=3){const s=i_(t,e,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(t==="asphalt"?.45:t==="concrete"?.23:t==="bark"?.3:.18),i.roughness=1,i.metalness=0,i.userData.senatiSurface=t,i.userData.senatiAuthored=!0,i}function r_(i="#0047BA"){return new ai({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function o_(){if(zs.has("office"))return zs.get("office");const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#111820",t.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)t.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",t.fillRect(s*32+4,n*42+4,24,13),t.fillStyle="#202831",t.fillRect(s*32+6,n*42+21,20,17);const e=new Un(i);return e.colorSpace=Ve,e.wrapS=e.wrapT=wn,zs.set("office",e),e}function a_({color:i="#1e2d38",opacity:t=1,office:e=!0}={}){return new ai({color:i,roughness:.2,metalness:.05,ior:1.46,reflectivity:.55,clearcoat:.48,clearcoatRoughness:.16,envMapIntensity:1.05,transparent:t<1,opacity:t,depthWrite:t===1,side:t<1?He:oi,emissive:e?13030627:0,emissiveMap:e?o_():null,emissiveIntensity:e?.12:0})}function l_(i){const t="paint:"+i;return zs.has(t)||zs.set(t,new ai({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),zs.get(t)}const yh=new WeakMap,Yl=new WeakMap;function c_(i){var n;if(Yl.has(i))return Yl.get(i);let t=i,e=!1;for(;t;){if((n=t.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){e=!0;break}t=t.parent}return Yl.set(i,e),e}function u_(i,t){var l,u,h,f,d;if(!(t!=null&&t.isMeshStandardMaterial)&&!(t!=null&&t.isMeshBasicMaterial)||(l=t.userData)!=null&&l.senatiV20RenderMaterial||(u=t.userData)!=null&&u.senatiAuthored||t.transparent&&t.opacity<=.21)return null;const e=i.name||"",n=(h=t.color)==null?void 0:h.getHexString(),s=t.map;let r=i,o=!1,a=!1,c=!1;for(;r;){const m=r.name||"";o||(o=m.startsWith("Fachada larga")),a||(a=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(m)),c||(c=/^(Árbol de tronco|Palmera de tronco)/.test(m)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(e)?"letters":/^Luz de vestíbulo$/.test(e)?"lamp":/^Texto posterior completo$/.test(e)?"sign":/Mampara posterior| · ventana \d+$/.test(e)||o&&["2d434d","455860","5b727b","27333a"].includes(n)||t.isMeshPhysicalMaterial&&t.transparent&&t.opacity>.21&&!s?"glass":t.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&t.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(e)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(e)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(e)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&t.roughness>=.8?"tile":c&&n==="75634d"?"bark":c&&["34633d","487a44","78a349","648c40"].includes(n)?"foliage":!s&&["253d42","2d434d","455860","5b727b","27333a"].includes(n)?"glass":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(e)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":a&&!s&&t.metalness===.25&&t.roughness===.4?"paint":null}function h_(i,t){var s;let e=yh.get(i);if(e||(e=new Map,yh.set(i,e)),e.has(t))return e.get(t);let n;if(["concrete","tile","asphalt","bark"].includes(t)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(s_(n,t,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),t==="concrete"&&(n.normalScale.setScalar(.16),n.aoMapIntensity=.38),t==="tile"&&(n.normalScale.setScalar(.18),n.aoMapIntensity=.42),i.map&&i.map.rotation)for(const o of["normalMap","roughnessMap","aoMap"]){const a=n[o].clone();a.rotation=i.map.rotation,a.center.copy(i.map.center),a.offset.copy(i.map.offset),a.needsUpdate=!0,n[o]=a}}else t==="glass"?(n=a_({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity,n.roughness=.23,n.envMapIntensity=1.12,n.clearcoat=.4,n.clearcoatRoughness=.18):t==="panel"?n=r_(i.color.clone()):t==="paint"?n=l_(i.color.getHexString().replace(/^/,"#")).clone():t==="foliage"?(n=i.clone(),n.roughness=.82,n.metalness=0,n.emissive.copy(i.color),n.emissiveIntensity=.075):t==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(t==="letters"||t==="lamp"||t==="sign")&&(n=new on({color:i.color.clone(),map:i.map||null,roughness:t==="letters"?.25:.55,metalness:0,emissive:t==="lamp"?16768936:14412542,emissiveIntensity:t==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},e.set(t,n),n):i}function f_(i){if(!i.isMesh||Array.isArray(i.material)||!c_(i))return;const t=i.material,e=u_(i,t);e&&(i.material=h_(t,e))}const jf="senati3d.calidad-grafica",Zf="senati3d.resolucion-adaptativa",jl=new WeakMap,nl="senati3d.visual-fase1";function cc(){try{return Kc(JSON.parse(Qc(nl,"{}")))}catch{return{}}}function Eh(i){return{...An(i).features}}function bh(i,t,e){const n=An(i);return n.overrides=Kc({...n.overrides,[t]:e}),n.features=Ir(n.key,n.overrides),Lr(nl,JSON.stringify(n.overrides)),n.context&&tu(n.context,n.key,{persist:!1}),{...n.features}}function d_(i){const t=An(i);return t.overrides={},Lr(nl,"{}"),t.context&&tu(t.context,t.key,{persist:!1}),{...t.features}}function C_(i,t=null){An(i).photo=t?C1(t):null}function P_(i,t){An(i).interior=t}function p_({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Qc(i,t){try{return localStorage.getItem(i)??t}catch{return t}}function Lr(i,t){try{localStorage.setItem(i,t)}catch{}}function Jf(){var i;return $c(Qc(jf,p_({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function $f(){return Qc(Zf,"true")==="true"}function Kf(){return cc().ao??Ir(Jf()).ao}function m_(i,t){const e=An(i);e.overrides={...e.overrides,ao:!!t,...t?{post:!0}:{}},e.features=Ir(e.key,e.overrides),e.postFailed=!1,Lr(nl,JSON.stringify(e.overrides))}function An(i){return jl.has(i)||jl.set(i,{key:"alto",adaptive:1,auto:$f(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,overrides:cc(),features:Ir("alto",cc()),contact:Kf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),jl.get(i)}function Da(i,t){const e=i.getSize(new At),n=w1(yi[t.key],window.devicePixelRatio||1,e.x,e.y,t.auto?t.adaptive:1)*t.features.resolution,s=Math.max(.55,n);Math.abs(s-i.getPixelRatio())>.015&&i.setPixelRatio(s),t.lastDpr=s}function g_(i,t,e){const n=t.preview?"preview":"campus";if(t.environments??(t.environments={}),!t.environments[n])try{t.environments[n]=O1(i,t.preview)}catch(s){console.warn("IBL no disponible",s)}t.environment=t.environments[n]??null}function x_(i,t,e){const n=yi[t.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,o=new Set;e.traverseVisible(a=>{var c;if(!(!a.isMesh||!a.material)){f_(a);for(const l of Array.isArray(a.material)?a.material:[a.material]){if(!l||r.has(l))continue;r.add(l);const u=e_(l);let h=t.materialState.get(l);if((c=l.userData)!=null&&c.senatiAuthored){h||(h={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},t.materialState.set(l,h));const f=n.bump?h.normalMap:null,d=n.bump?h.roughnessMap:null,m=n.bump?h.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==m)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=m,l.roughness=n.bump?h.roughness:.85,l.needsUpdate=!0)}u&&!h&&(h={kind:u,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},t.materialState.set(l,h)),h&&!h.authored&&n_(l,h.kind,n.bump,h);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||o.has(d))continue;o.add(d);const m=Math.min(s,n.anisotropy);d.anisotropy!==m&&(d.anisotropy=m,d.needsUpdate=!0)}}}})}function D_(i,t="day"){const{renderer:e,scene:n}=i,s=An(e),r=Object.hasOwn(Ca,t)?t:"day";s.climate=r,s.autoClimate=t==="auto",s.climateContext=i,s.cycleStart=performance.now(),s.lastClimate=-1/0,Xf(n,s,r,s.preview),s.environmentBase=yi[s.key].environment;const o=lc(r);s.currentClimate&&!s.preview&&!s.autoClimate?s.climateTransition={from:s.currentClimate,to:o,start:performance.now()}:(s.climateTransition=null,Pa(i,s,o)),e.shadowMap.needsUpdate=!0}function tu(i,t,{persist:e=!0}={}){var u,h,f;const{renderer:n,sun:s,scene:r,shadowRadius:o=54}=i,a=$c(t),c=yi[a],l=An(n);if(l.context=i,l.key=a,l.adaptive=1,l.lastScan=-1/0,l.preview=o<10,l.features=Ir(a,l.overrides),l.postFailed=!1,n.outputColorSpace=Ve,n.toneMapping=Ua,n.toneMappingExposure=c.exposure,n.shadowMap.enabled=l.features.shadows,n.shadowMap.type=hc,n.shadowMap.autoUpdate=!1,s){s.castShadow=l.features.shadows;const d=n.capabilities.maxTextureSize||4096,m=Math.max(512,Math.min(c.shadow,d));(s.shadow.mapSize.x!==m||s.shadow.mapSize.y!==m)&&((u=s.shadow.map)==null||u.dispose(),s.shadow.map=null,s.shadow.mapSize.set(m,m)),B1(s,l.preview,o),s.shadow.needsUpdate=!0}l.features.reflections&&g_(n,l),r.environment=l.features.reflections?((h=l.environment)==null?void 0:h.texture)??null:null,Xf(r,l,l.climate,l.preview),l.environmentBase=c.environment,r.environmentIntensity=c.environment*(((f=l.currentClimate)==null?void 0:f.environment)??Ca[l.climate].environment),Da(n,l),n.shadowMap.needsUpdate=!0,e&&Lr(jf,a);for(const d of l.controlSync||[])d();return a}function __(i,t){const e=An(i);e.auto=!!t,e.adaptive=1,Lr(Zf,String(e.auto)),Da(i,e)}function I_(i,t,e){const n=An(i);n.weatherOutside=e,n.weatherScene=t}function L_(i,t,e){var m,g,x,p,S,y,M;const n=An(i),s=performance.now(),r=yi[n.key],o=Math.min(.05,Math.max(0,(s-(n.lastWeatherFrame??s))/1e3));if(n.lastWeatherFrame=s,(m=n.sky)!=null&&m.visible&&n.sky.material.uniforms.time&&(n.sky.material.uniforms.time.value=s/1e3),n.climateContext){const I=!n.preview&&((g=n.interior)==null?void 0:g.call(n))===!0?1:0;if(n.interiorBlend=(n.interiorBlend||0)+(I-(n.interiorBlend||0))*Math.min(1,o*3),s-n.lastClimate>=80){if(n.autoClimate&&!n.preview)D1(n.climateContext,n,(s-n.cycleStart)/1e3);else if(n.climateTransition){const C=Math.min(1,(s-n.climateTransition.start)/1400);Pa(n.climateContext,n,Wf(n.climateTransition.from,n.climateTransition.to,C*C*(3-2*C))),C===1&&(n.climateTransition=null)}else n.interior&&n.currentClimate&&Math.abs((n.lastInteriorBlend??-1)-n.interiorBlend)>.005&&(Pa(n.climateContext,n,n.currentClimate),n.lastInteriorBlend=n.interiorBlend);n.lastClimate=s}}const a=n.climate==="rain"&&!n.autoClimate&&!n.preview&&n.weatherScene===t&&((x=n.weatherOutside)==null?void 0:x.call(n))&&n.features.particles>0&&!((p=n.photo)!=null&&p.hideParticles);a&&!n.rain&&(n.rain=I1(),t.add(n.rain.mesh)),n.rain&&(n.rain.mesh.visible=!!a,a&&n.rain.update(o,e.position,n.features.particles));const c=!a&&!n.preview&&n.weatherScene===t&&((S=n.weatherOutside)==null?void 0:S.call(n))&&n.features.particles>0&&!((y=n.photo)!=null&&y.hideParticles);if(c&&!n.motes&&(n.motes=L1(),t.add(n.motes.mesh)),n.motes&&(n.motes.mesh.visible=!!c,c&&n.motes.update(s,e.position,Math.ceil(n.features.particles/5))),n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=A1(n.adaptive,n.fps),Da(i,n)),n.stats)){const I=i.getDrawingBufferSize(new At);n.stats.textContent=n.fps+" FPS · "+I.x+" × "+I.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&(x_(i,n,t),Da(i,n),n.lastScan=s);const l=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%l===0&&(i.shadowMap.needsUpdate=!0);const u=n.features.post&&(n.features.ao||n.features.bloom)&&!n.postFailed&&!n.preview&&n.adaptive>=.79&&e.isPerspectiveCamera,h=i.toneMappingExposure,f=e.fov;n.photo&&(i.toneMappingExposure=n.photo.exposure,e.isPerspectiveCamera&&(e.fov=n.photo.fov,e.updateProjectionMatrix()));let d=!1;try{if(u)try{n.post||(n.post=new Q1(i,t,e)),n.post.render(i,t,e,{ao:n.features.ao,bloom:n.features.bloom,msaa:r.msaa,aoScale:n.key==="ultra"?.7:.5}),d=n.features.ao}catch(I){n.postFailed=!0,(M=n.post)==null||M.dispose(),n.post=null,console.warn("Oclusión desactivada:",I),i.setRenderTarget(null),i.render(t,e)}else i.render(t,e)}finally{n.photo&&(i.toneMappingExposure=h,e.isPerspectiveCamera&&(e.fov=f,e.updateProjectionMatrix()))}return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:d,quality:n.key,features:{...n.features},calls:i.info.render.calls,triangles:i.info.render.triangles}}function U_({container:i,renderer:t,sun:e,scene:n,shadowRadius:s=54,onChange:r}){const o={renderer:t,sun:e,scene:n,shadowRadius:s};let a=Jf();const c=document.createElement("label");c.className="graphics-quality-control",c.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · FASE 1";const u=document.createElement("select");u.id="senati-graphics-quality",u.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,y]of Object.entries(yi)){const M=document.createElement("option");M.value=S,M.textContent=y.label,u.append(M)}const h=document.createElement("small");h.className="graphics-quality-caption",h.textContent="Iluminación estilizada, PBR, reflejos y calidad configurable en vivo.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=$f(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const m=document.createElement("label");m.style.cssText=f.style.cssText;const g=document.createElement("input");g.type="checkbox",g.checked=Kf(),g.id="senati-contact-visual",m.append(g,document.createTextNode("Oclusión ambiental · GTAO"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",An(t).stats=x,c.append(l,u,h,x),i&&(i.append(c,f,m),M_(i,t,{excludeAO:!0})),g.addEventListener("change",()=>m_(t,g.checked));const p=S=>(a=tu(o,S),u.value=a,g.checked=An(t).features.ao,r&&r(a),a);return u.addEventListener("change",()=>p(u.value)),d.addEventListener("change",()=>__(t,d.checked)),p(a),{select:u,apply:p,get value(){return a}}}let Ao=null;function v_(){if(typeof document>"u")return null;if(Ao)return Ao;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");if(!t)return null;t.fillStyle="#e8edf3",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)t.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",t.fillRect(s+2,n+2,60,60),t.fillStyle="rgba(255,255,255,0.17)",t.fillRect(s+3,n+3,58,2);t.strokeStyle="rgba(74,97,123,.19)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();const e=new Un(i);return e.colorSpace=Ve,e.wrapS=e.wrapT=wn,e.repeat.set(5,5),e.anisotropy=8,Ao=e,Ao}function M_(i,t,{excludeAO:e=!1}={}){var c;const n=document.createElement("details");n.className="graphics-quality-control";const s=document.createElement("summary");s.textContent="Ajustes gráficos avanzados",n.append(s);const r=[];for(const[l,u]of[["shadows","Sombras dinámicas"],["reflections","Reflejos ambientales"],["particles","Partículas y lluvia"],["post","Posprocesamiento"],["ao","Oclusión ambiental"],["bloom","Brillo suave"]]){if(l==="ao"&&e)continue;const h=document.createElement("label"),f=document.createElement("input");h.style.cssText="display:flex;gap:7px;align-items:center;font-size:11px",f.type="checkbox",f.onchange=()=>bh(t,l,f.checked),h.append(f,document.createTextNode(u)),n.append(h),r.push(()=>{f.checked=!!Eh(t)[l]})}for(const[l,u,h,f,d]of[["resolution","Escala manual",.65,1,.05],["cycle","Duración ciclo (s)",60,1800,60]]){const m=document.createElement("label"),g=document.createElement("input"),x=document.createElement("small");m.textContent=u,g.type="range",g.min=h,g.max=f,g.step=d,g.oninput=()=>{x.textContent=g.value},g.onchange=()=>bh(t,l,Number(g.value)),m.append(g,x),n.append(m),r.push(()=>{g.value=Eh(t)[l],x.textContent=g.value})}const o=document.createElement("button");o.type="button",o.textContent="Restaurar valores del perfil",o.onclick=()=>{d_(t),a()},n.append(o);const a=()=>r.forEach(l=>l());return((c=An(t)).controlSync??(c.controlSync=[])).push(a),n.addEventListener("toggle",a),n.addEventListener("focusin",a),i.append(n),a(),n}const ye=(i,t=.77,e=0)=>new on({color:i,roughness:t,metalness:e});function Xt(i,t,e,n,s,r,o,a,c=!0){const l=new Jt(new ti(Math.max(.005,t),Math.max(.005,e),Math.max(.005,n)),a);return l.position.set(s,r,o),l.castShadow=c,l.receiveShadow=!0,i.add(l),l}function si(i,t,e,n,s){const r=new B(...t),o=new B(...e),a=o.clone().sub(r),c=new Jt(new En(n*.87,n,a.length(),10),s);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new B(0,1,0),a.normalize()),c.castShadow=!0,i.add(c),c}function ji(i,t,e,n,s,r){const o=new es;s.forEach(([l,u],h)=>h?o.lineTo(-l,u):o.moveTo(-l,u)),o.closePath();const a=new zi(o,{depth:n-e,bevelEnabled:!1});a.rotateY(Math.PI/2),a.translate(e,0,0);const c=new Jt(a,r);return c.name=t,c.castShadow=c.receiveShadow=!0,i.add(c),c}function Ia(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,o],a)=>a?i.lineTo(r,o):i.moveTo(r,o)),i.closePath(),i.fill(),i.restore()}function Th(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#f0efec",t.fillRect(0,0,128,128);let e=812;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);for(let r=0;r<2100;r++)t.fillStyle=r%3===0?"#ffffff60":"#60564c23",t.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new Un(i);return s.colorSpace=Ve,s.wrapS=s.wrapT=wn,s.repeat.set(3,3),s}function Ro(i,{width:t,height:e,x:n,y:s,z:r,rotation:o=0,color:a,lines:c=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*e/t)));const u=l.getContext("2d"),h=l.width,f=l.height;if(a&&(u.fillStyle=a,u.fillRect(0,0,h,f)),u.textBaseline="middle",c.length){const x=f*.135;Ia(u,h*.14,f*.16,x),u.fillStyle="white",u.font=`800 ${x}px Arial`,u.textAlign="left",u.fillText("SENATI",h*.23,f*.16,h*.68),u.font=`600 ${f*.087}px Arial`,c.forEach((p,S)=>u.fillText(p,h*.095,f*(.35+.109*S),h*.83))}else Ia(u,h*.25,f*.5,f*.7),u.fillStyle="white",u.font=`900 ${f*.92}px Arial`,u.textAlign="center",u.fillText("SENATI",h*.56,f*.51,h*.61);const d=new Un(l);d.colorSpace=Ve;const m=new pn({map:d,transparent:!a,depthWrite:!!a}),g=new Jt(new an(t,e),m);return g.position.set(n,s,r),g.rotation.y=o,i.add(g),g}function S_({shell:i,envelope:t,structure:e,roof:n,width:s,depth:r,levelHeight:o,levels:a,front:c,back:l,walkBounds:u,facadeColor:h,signColor:f}){const d=ct=>ct*s/56,m=ct=>ct*r/38,g=o*a,x=s*(27.8/34),p=d(1.15),S=p-x/2,y=p+x/2,M=ye(h,.91),I=ye(new Qt(h).lerp(new Qt("#d5d0c7"),.3),.87);M.map=I.map=Th();const C=ye("#242c2e",.94),N=ye("#a8aba9",.56,.25),U=ye("#d4d9da",.4,.38),E=ye("#e5e7e7",.74),T=ye(f,.65),F=ye(new Qt(f).multiplyScalar(.64),.7),X=["#2d434d","#455860","#5b727b","#27333a"].map(ct=>ye(ct,.29,.13)),Z=new ai({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:He}),it=new on({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),st=[],ht=m(6.2),Et=ht/a,nt=.6,pt=(ct,Bt)=>(ct>0?c:l)+ct*(m(.14)+ht*(1-Bt/g)),bt=(ct,Bt)=>pt(ct,Bt*o)-ct*Et*.4,Rt=(ct,Bt)=>bt(ct,Bt)+ct*.45,mt=ct=>y-ct*nt;Xt(t,x,.48,r-2.4,p,-.18,0,I);for(const ct of[1,-1]){const Bt=new ze;Bt.name=ct>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Bt);const Wt=15;for(let he=0;he<a;he++){const w=he*o,W=bt(ct,he),rt=mt(he),$=rt-S,K=(S+rt)/2,Tt=$/Wt,It=w+o*.52,Vt=o*.42;Xt(Bt,$,o,.5,K,w+o/2,W-ct*.25,C),Xt(Bt,$,o*.3,.34,K,w+o*.15,W+ct*.13,I),Xt(Bt,$,o*.26,.62,K,w+o*.87,W+ct*.14,M);for(let Lt=0;Lt<Wt;Lt++){const jt=S+Tt*(Lt+.5),Kt=X[(he*3+Lt*7+(ct>0?0:2))%X.length];Xt(Bt,Tt-.085,Vt,.05,jt,It,W+ct*.03,Kt,!1),Xt(Bt,.045,Vt,.11,jt+Tt/2-.025,It,W+ct*.07,N,!1),Xt(Bt,Tt-.04,.055,.11,jt,It+Vt*.26,W+ct*.07,N,!1),(Lt+he)%3===0&&Xt(Bt,.038,Vt*.74,.085,jt,It-Vt*.11,W+ct*.065,N,!1);for(const $t of[.33,.66])Xt(Bt,.03,Vt,.05,jt-Tt/2+Tt*$t,It,W+ct*.06,C,!1)}for(const Lt of[It-Vt/2,It+Vt/2])Xt(Bt,$,.075,.2,K,Lt,W+ct*.06,N,!1);for(let Lt=0;Lt<=5;Lt++){const jt=S+$*Lt/5,Kt=W+ct*.27,$t=W+ct*.3;ji(e,"Contrafuerte escalonado",jt-d(.38),jt+d(.38),[[Kt-.48,w],[Kt+.48,w],[$t+.25,w+o*.74],[$t-.25,w+o*.74]],M)}for(const[Lt,jt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(jt!==he)continue;const Kt=S+Tt*(Lt+.5),$t=w+o*.3+.25;Xt(Bt,.88,.49,.36,Kt,$t,W+ct*.11,E);const oe=new Jt(new En(.17,.17,.024,14),C);oe.rotation.x=Math.PI/2,oe.position.set(Kt-.13,$t,W+ct*.3),Bt.add(oe);for(let pe=0;pe<4;pe++)Xt(Bt,.19,.018,.026,Kt+.22,$t-.12+.08*pe,W+ct*.3,N,!1)}}const Yt=bt(ct,a-1)+ct*.1,te=mt(a-1),St=(te-S)*.97,Ht=(S+te)/2,ce=Math.min(5.6,o*1.45),re=g+ce/2+.17;Xt(i,St,ce,.28,Ht,re,Yt,T),Ro(i,{width:St-.16,height:ce-.14,x:Ht,y:re,z:Yt+ct*.151,rotation:ct>0?0:Math.PI,color:f});for(let he=0;he<10;he++){const w=Ht+(he/9-.5)*St*.94;Xt(i,.09,.27,.13,w,g+.14,Yt,C),si(i,[w,g+.08,Yt-ct*1.2],[w,re+.18,Yt-ct*.15],.028,C)}const de=ye("#7d848a",.62,.3);for(const he of[Ht-St/2+.08,Ht+St/2-.08]){const w=Yt-ct*m(3.6),W=Yt-ct*.16;ji(i,"Armazón lateral del letrero",he-.05,he+.05,[[w,g+.2],[W,g+.2],[W,re+ce/2]],de);for(const rt of[.33,.66])si(i,[he,g+.2,w+(W-w)*rt],[he,g+.2+(ce+.1)*rt,w+(W-w)*rt],.055,C)}const Ce=Rt(ct,0)+ct*.3;st.push({x0:S,x1:y,z0:Math.min(ct>0?c:l,Ce),z1:Math.max(ct>0?c:l,Ce)})}const yt=u.left,kt=Math.min(yt-d(4),S-d(.12)),Nt=m(-3.25),lt=m(10.6),ut=lt-Nt,Ct=(Nt+lt)/2,gt=m(-.75),Dt=Math.min(1.32,ut*.113),qt=Math.min(3.2,o*.67),ue=o*1.29,O=ue-.29,vt=Dt*2+Math.min(.85,ut*.067),ft=gt-vt/2,dt=gt+vt/2,xt=pt(-1,0),_t=pt(1,0),wt=ye(new Qt(h).multiplyScalar(.79),.94);wt.map=M.map,wt.color.set(h).multiplyScalar(.92);const Pt=ye(new Qt(f).multiplyScalar(.58),.72),ie=[[xt,0],[Nt,0],[Nt,g+.21],[Math.min(Nt-m(2),pt(-1,g)-m(.16)),g+.21]],ee=[[lt,0],[_t,0],[Math.max(lt+m(1.8),pt(1,g-o*.82)+m(.16)),g-o*.82],[lt,g-o*.82]];ji(t,"Muro lateral de concreto junto a la entrada",kt,yt+.1,ie,wt),ji(t,"Volumen inclinado a la derecha de la entrada",kt,yt+.1,ee,wt),st.push({x0:kt,x1:yt,z0:xt,z1:Nt},{x0:kt,x1:yt,z0:lt,z1:_t});const P=new ze;P.name="Entrada principal · plaza lateral",P.position.set(yt,0,gt),P.rotation.y=-Math.PI/2,i.add(P);const b=new ze;b.name="Puerta principal de vidrio de dos hojas",P.add(b);const Q=[];for(const ct of[-1,1]){const Bt=new ze;Bt.name=ct<0?"Hoja izquierda":"Hoja derecha",Bt.position.x=ct*Dt,b.add(Bt),Q.push(Bt);const Wt=-ct*(Dt-.027)/2,Yt=Dt-.035;Xt(Bt,Yt-.075,qt-.11,.043,Wt,qt/2,0,Z,!1);for(const St of[-1,1])Xt(Bt,.047,qt,.071,Wt+St*Yt/2,qt/2,0,U,!1);for(const St of[.035,qt-.025])Xt(Bt,Yt,.054,.071,Wt,St,0,U,!1);Xt(Bt,Yt-.087,.29,.015,Wt,1.08,.027,it,!1);const te=-ct*(Dt-.16);si(Bt,[te,.93,.075],[te,1.3,.075],.018,U);for(const St of[.96,1.27])Xt(Bt,.028,.025,.063,te,St,.05,U,!1)}function D(){Q[0].rotation.y=-Math.PI*.49,Q[1].rotation.y=Math.PI*.49}D();const tt=vt/2-Dt;for(const ct of[-1,1])Xt(b,tt-.035,qt,.049,ct*(Dt+tt/2),qt/2,0,Z,!1),Xt(b,.063,O,.094,ct*vt/2,O/2,0,U,!1),Xt(b,.061,qt,.097,ct*(Dt+.04),qt/2,0,U,!1);const q=O-qt;Xt(b,vt,q,.06,0,qt+q/2,0,Z,!1);for(let ct=1;ct<4;ct++)Xt(b,.052,q,.1,-vt/2+vt*ct/4,qt+q/2,.01,U,!1);for(let ct=0;ct<=3;ct++)Xt(b,vt,.055,.1,0,qt+q*ct/3,.01,U,!1);const A=Math.min(.53,q*.29);Xt(b,2*Dt,A,.075,0,qt+A/2+.09,.058,F);{const ct=2*Dt-.045,Bt=A-.03,Wt=Ro(b,{width:ct,height:Bt,x:0,y:qt+A/2+.09,z:.099,color:f}),Yt=Wt.material.map.image,te=Yt.getContext("2d"),St=Yt.width,Ht=St*Bt/ct;te.save(),te.scale(1,Yt.height/Ht),te.fillStyle=f,te.fillRect(0,0,St,Ht),Ia(te,St*.17,Ht*.5,Ht*.68),te.fillStyle="#fff",te.textAlign="left",te.textBaseline="middle",te.font=`800 ${Ht*.62}px Arial`,te.fillText("SENATI",St*.34,Ht*.53,St*.58),te.restore(),Wt.material.map.needsUpdate=!0}const L=dt+.045,k=lt-L,V=L+k*.5,R=Math.min(1.05,k*.085),G=ue-.22,et=G*.6,ot=new ze;ot.name="Muro azul y directorio de escuelas",i.add(ot);const at=yt-Math.min(d(2.3),yt-kt-1),_=yt+.1-at,v=at+_/2;Xt(ot,_,G,V-R/2-L,v,G/2,(L+V-R/2)/2,Pt),Xt(ot,_,G,lt-V-R/2,v,G/2,(lt+V+R/2)/2,Pt),Xt(ot,_,et,R,v,et/2,V,Pt),Xt(ot,.09,G-et,R,at+.55,(et+G)/2,V,C),st.push({x0:at,x1:yt,z0:L,z1:lt}),Xt(ot,.28,G,ft-Nt,yt-.04,G/2,(ft+Nt)/2,M);const z=(V-R/2-L)*.91;Ro(ot,{width:z,height:G*.69,x:at-.014,y:G*.6,z:L+z*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const j=yt-kt,J=new ze;J.name="Vuelos, barandas y paños azules del lateral",t.add(J);const Y=[ue,o*1.72,o*3.52];for(const ct of Y){if(ct>=g-.55||ct===ue)continue;if(ct>o*2.5){const St=j-.9;Xt(J,St,.3,ut,yt+.1-St/2,ct,Ct,wt),Xt(J,St,.055,ut,yt+.1-St/2,ct-.18,Ct,Pt);continue}const Bt=ue-.22,Wt=ct-.2,Yt=kt+.3;Xt(J,yt+.1-Yt,Wt-Bt,ut,(yt+.1+Yt)/2,(Wt+Bt)/2,Ct,M),Xt(J,yt+.1-Yt,.07,ut,(yt+.1+Yt)/2,Bt-.03,Ct,E);const te=Yt+.08;for(const St of[Wt+.32,Wt+.55])si(J,[te,St,Nt+.12],[te,St,lt-.12],.024,U);for(let St=0;St<=16;St++){const Ht=Nt+.12+(ut-.24)*St/16;si(J,[te,Wt,Ht],[te,Wt+.58,Ht],.027,U)}}const H=o*1.72-.2,Mt=Math.min(g-.55,o*3.52-.33);if(Mt>H){const ct=Mt-H,Bt=(Mt+H)/2,Wt=V-R/2-L,Yt=lt-(V+R/2);Xt(J,.3,ct,Wt,yt-.22,Bt,L+Wt/2,Pt),Xt(J,.3,ct,Yt,yt-.22,Bt,lt-Yt/2,Pt),Xt(J,.09,ct,R,yt+.03,Bt,V,C);const te=L-Nt,St=ye(new Qt(h).multiplyScalar(.4),.95);Xt(J,.12,ct,te,yt+.05,Bt,Nt+te/2,St);const Ht=Math.min(1.3,j-.4),ce=4,re=w=>Nt+te*w/ce,de=w=>H+ct*w/ce,Ce=[[Nt,H],[L,H]];for(let w=ce-1;w>=0;w--)Ce.push([re(w+1),de(w+1)],[re(w),de(w+1)]);ji(J,"Escalera de concreto pegada a la pared sobre la puerta",yt+.1-Ht,yt+.1,Ce,ye(new Qt(h).multiplyScalar(.5),.95));const he=ye(new Qt(h).lerp(new Qt("#e4e0d8"),.35),.97);he.map=M.map;for(let w=1;w<=ce;w++){const W=(re(w)+re(w-1))/2,rt=te/ce;Xt(J,Ht+.22,.1,rt+.08,yt+.1-(Ht+.22)/2,de(w)+.05,W,he,!1),Xt(J,.1,.26,rt,yt+.1-Ht-.12,de(w)-.1,W,ye(new Qt(h).multiplyScalar(.62),.95),!1),Xt(J,.05,ct/ce-.3,rt-.04,yt+.1-Ht-.1,de(w)-.28-(ct/ce-.3)/2,W,E,!1)}}Xt(J,.24,g-Mt,ut,yt+.06,(g+Mt)/2,Ct,M);for(const ct of[o*3.98,o*4.62]){if(ct>=g-.65)continue;const Bt=12,Wt=ut/Bt,Yt=o*.3;for(let te=0;te<Bt;te++){const St=Nt+(te+.5)*Wt;Xt(J,.085,Yt,Wt-.05,yt-.25,ct,St,X[te%X.length],!1),Xt(J,.12,Yt,.055,yt-.29,ct,St+Wt/2,E,!1)}for(const te of[-1,1])Xt(J,.14,.08,ut,yt-.3,ct+te*Yt/2,Ct,E,!1)}Ut();function Ut(){const ct=new ze;ct.name="Fachada SENATI · volúmenes de la referencia",i.add(ct);const Bt=ye("#d9dcda",.78),Wt=ye("#b4b8b6",.85),Yt=yt-kt,te=o*1.02,St=g-te/2+.4,Ht=Yt+1.35,ce=yt-Ht/2+.1;Xt(ct,Ht,te,ut*.97,ce,St,Ct,Bt);for(let It=1;It<12;It++)Xt(ct,.025,te-.12,.05,ce-Ht/2-.012,St,Ct+ut*.97*(It/12-.5),Wt,!1);const re=g-o*.82;ji(ct,"Cierre superior del paño derecho",yt+.9,yt+1.25,[[lt,re-.1],[pt(1,re),re-.1],[pt(1,g),g+.2],[lt,g+.2]],M);const de=Math.min(m(3.5),ut*.27),Ce=g+o*.86,he=yt+.8,w=kt-1.45,W=wt.clone();W.color.multiplyScalar(1.08),Xt(ct,he-w,Ce+1.35,de,(he+w)/2,(Ce-1.35)/2,lt+de/2-.12,W),st.push({x0:w,x1:kt,z0:lt-.12,z1:lt+de-.12});for(let It=0;It<6;It++){const Vt=Nt-m(2.6)+It*(ut+m(1.6))/6;si(ct,[kt+.35,g,Vt],[kt+.35,g+1.55,Vt],.03,U),Xt(ct,.22,.24,.3,kt+.28,g+1.6,Vt,E)}const rt=Math.min(m(2.7),ut*.2),$=o*1.18,K=.55,Tt=(It,Vt,Lt,jt,Kt,$t,oe,pe)=>{const Te=Ro(ct,{width:Vt,height:Lt,x:jt,y:Kt,z:$t,rotation:oe,color:pe}),Se=Te.material.map.image,ae=Se.getContext("2d"),Zt=Se.width,xe=Zt*Lt/Vt;ae.save(),ae.scale(1,Se.height/xe),ae.fillStyle=pe,ae.fillRect(0,0,Zt,xe),Ia(ae,Zt*.22,xe*.075,Zt*.17),ae.fillStyle="#fff",ae.textAlign="left",ae.textBaseline="middle",ae.font=`800 ${Zt*.14}px Arial`,ae.fillText("SENATI",Zt*.35,xe*.075,Zt*.55),ae.textAlign="center",ae.font=`800 ${Zt*.13}px Arial`,It.forEach((Oe,Ie)=>ae.fillText(Oe,Zt*.5,xe*(.18+.095*Ie),Zt*.9)),ae.fillStyle="#35b8e8",ae.fillRect(Zt*.08,xe*.43,Zt*.84,xe*.012);for(let Oe=0;Oe<7;Oe++)ae.fillRect(Zt*.12,xe*(.5+.06*Oe),Zt*(.76-.07*(Oe%3)),xe*.009);ae.restore(),Te.material.map.needsUpdate=!0,Te.name="Banderola · "+It.join(" ");const se={x:Math.sin(oe),z:Math.cos(oe)},Re={x:Math.cos(oe),z:-Math.sin(oe)},rn=Xt(ct,Vt+.1,Lt+.1,.12,jt-se.x*.07,Kt,$t-se.z*.07,U);rn.rotation.y=oe;for(const Oe of[-.32,.32])for(const Ie of[-.3,.3]){const we=jt+Re.x*Vt*Ie,Ae=$t+Re.z*Vt*Ie;si(ct,[we-se.x*.12,Kt+Lt*Oe,Ae-se.z*.12],[we-se.x*K,Kt+Lt*Oe,Ae-se.z*K],.035,U)}};Tt(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],rt,$,kt-K,$/2+.62,Nt-rt/2-m(.35),-Math.PI/2,"#0b3f9c"),Tt(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Yt*.8),$*.9,kt+(yt-kt)*.42,$*.45+.62,Nt+K,0,"#0a6f9e")}const zt=1.35,ne=-.012,le=pt(-1,0)-.86,Me=pt(1,0)+.86,Ke=(ct,Bt,Wt,Yt,te,St,Ht=ne)=>{const ce=Xt(i,Wt-Bt,zt+Ht,te-Yt,(Bt+Wt)/2,(Ht-zt)/2,(Yt+te)/2,St);ce.name=ct};Ke("Relleno de la base",yt,y+.3,le+.2,Me-.2,M,-.4),Ke("Base del paño izquierdo",kt+.02,yt,le+.2,Nt,M),Ke("Base del paño derecho",kt+.02,yt,lt,Me-.2,M);for(const[ct,Bt]of[[le-.08,le+.22],[Me-.22,Me+.08]])Ke("Muro azul de la base",kt,y+.55,ct,Bt,T,.1);Ke("Muro azul del extremo",y+.25,y+.55,le+.22,Me-.22,T,.1);for(let ct=0;ct<a;ct++){const Bt=bt(-1,ct)-.2,Wt=bt(1,ct)+.2,Yt=mt(ct);Xt(t,.43,o,Wt-Bt,Yt+.115,ct*o+o/2,(Bt+Wt)/2,M),Xt(t,.9,o*.26,Wt-Bt+.5,Yt+.1,ct*o+o*.87,(Bt+Wt)/2,M)}const ke=(()=>{const ct=new ze;ct.name="Posterior V17 · volúmenes y portal abierto",t.add(ct);const Bt=y,Wt=Ot=>Bt+d(Ot),Yt=m,te=g,St=o,Ht=ye("#eaeae4",.78),ce=ye("#f3f4f0",.66),re=ye("#BFA78F",.91),de=ye("#8A7B6E",.96),Ce=Th();re.map=de.map=Ce,re.bumpMap=de.bumpMap=Ce,re.bumpScale=.045,de.bumpScale=.035;const he=ye("#0047AB",.62),w=ye("#162631",.26,.23),W=ye("#17467A",.21,.2),rt=new ai({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:He}),$=(Ot,Pe,Ne,Qe,tn,en,Sn,yn,Hn=!0)=>{const ni=Xt(ct,Ne-Pe,tn-Qe,Sn-en,(Pe+Ne)/2,(Qe+tn)/2,(en+Sn)/2,yn,Hn);return ni.name=Ot,ni},K=(Ot,Pe,Ne,Qe,tn,en,Sn,yn)=>{const Hn=$(Ot,Pe,Ne,Qe,tn,en,Sn,yn);return tn>1&&st.push({x0:Pe,x1:Ne,z0:en,z1:Sn}),Hn},Tt=Wt(10),It=Tt-4,Vt=It-.24,Lt=Tt-.7,jt=Lt-1.35,Kt=Tt+3.2,$t=Yt(-14.6);for(const Ot of[1,-1]){const Pe=Ot>0?Yt(14.65):$t,Ne=pt(Ot,0),Qe=pt(Ot,te),tn=Ot>0?jt-.18:It;ji(ct,Ot>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",Wt(-4.1),tn,[[Pe,0],[Ne,0],[Qe,te+.12],[Pe,te+.12]],re),st.push({x0:Wt(-4.1),x1:tn,z0:Math.min(Pe,Ne),z1:Math.max(Pe,Ne)})}K("Aleta azul SENATI",Wt(-.2),jt,0,te+2.85,Yt(12.7),Yt(15.05),he);function oe({name:Ot,x0:Pe,x1:Ne,y0:Qe,y1:tn,z0:en,z1:Sn,winY0:yn,winY1:Hn,count:ni,gap:ki,material:Rn,glass:fs=w}){const ci=Ne-.24,ru=(Sn-en)/ni;$(Ot+" · fondo",Pe,ci,Qe,tn,en,Sn,Rn),$(Ot+" · antepecho",ci,Ne,Qe,yn,en,Sn,Rn),$(Ot+" · dintel",ci,Ne,Hn,tn,en,Sn,Rn);for(let Br=0;Br<ni;Br++){const rl=en+Br*ru,ou=rl+ru,au=rl+ki/2,lu=ou-ki/2;$(Ot+" · machón",ci,Ne,yn,Hn,rl,au,Rn),$(Ot+" · ventana "+(Br+1),ci+.025,ci+.065,yn+.035,Hn-.035,au+.035,lu-.035,fs,!1),$(Ot+" · machón",ci,Ne,yn,Hn,lu,ou,Rn)}}const pe=Yt(6.9),Te=Yt(12.2);for(let Ot=0;Ot<2;Ot++)oe({name:"Bloque blanco inferior N"+(Ot+1),x0:Wt(.05),x1:Lt,y0:Ot*St,y1:(Ot+1)*St,z0:pe,z1:Te,winY0:Ot*St+St*.3,winY1:Ot*St+St*.72,count:1,gap:(Te-pe)*.58,material:Ht});st.push({x0:Wt(.05),x1:Lt,z0:pe,z1:Te});const Se=Yt(.65),ae=Yt(12.55),Zt=te-.13,xe=te-St*1.85;oe({name:"Voladizo superior blanco",x0:Wt(-.85),x1:Kt,y0:xe,y1:Zt,z0:Se,z1:ae,winY0:xe+St*.47,winY1:xe+St*.88,count:7,gap:(ae-Se)/7*.48,material:Ht}),$("Sofito del gran voladizo blanco",Tt,Kt-.015,xe-.1,xe-.008,Se,ae,ce),$("Paño oscuro bajo voladizo blanco",Wt(.1),jt-.28,2*St,xe-.11,pe,Te,w);for(const Ot of[2*St+.11,2*St+.61])$("Baranda de bloque blanco",Lt-.1,Lt-.055,Ot,Ot+.045,pe,Te,U,!1);for(let Ot=pe+.12;Ot<Te;Ot+=.9)$("Poste de baranda de bloque blanco",Lt-.12,Lt-.045,2*St,2*St+.66,Ot,Ot+.045,U,!1);for(let Ot=1;Ot<7;Ot++)$("Junta de revestimiento blanco",Kt+.002,Kt+.008,xe+St*.91,Zt-.08,Se+(ae-Se)*Ot/7-.009,Se+(ae-Se)*Ot/7+.009,ce,!1);const se=Yt(-9.65),Re=Yt(-1.1),rn=(se+Re)/2,Oe=Re-se,Ie=Math.min(St*2-.18,te*.45),we=Tt+.55,Ae=we-3.5,Ze=Wt(.65),Be=m(.56),Ye=Yt(-10.65),Ei=Yt(.6);K("Jamba estructural posterior derecha",Wt(-.25),Tt,0,Ie,Ye,se-Be,re),K("Jamba estructural posterior izquierda",Wt(-.25),Tt,0,Ie,Re+Be,Ei,re);for(const[Ot,Pe,Ne]of[["derecha",se-Be,se],["izquierda",Re,Re+Be]])K("Marco blanco lateral "+Ot,Ze,we,0,Ie+.38,Pe,Ne,ce);$("Gran marquesina de concreto",Ae-.65,we+.22,Ie,Ie+.55,se-Be,Re+Be,re),$("Sofito blanco del portal",Ae-.65,we+.2,Ie-.065,Ie-.008,se-Be,Re+Be,ce,!1),$("Cielo raso del portal",Ze,Ae-.65,Ie-.09,Ie,se,Re,Ht),$("Pavimento del vestíbulo",Ze,we+.22,-.09,.035,se-Be,Re+Be,Ht,!1);const vn=[.035,Math.min(2.5,Ie*.32),Ie*.53,Ie*.765,Ie-.025],bi=Oe/4;for(let Ot=0;Ot<4;Ot++)for(let Pe=0;Pe<4;Pe++){const Ne=se+Pe*bi,Qe=Ne+bi,tn=vn[Ot]+.055,en=vn[Ot+1]-.055,Sn=$("Mampara posterior "+(Ot+1)+"×"+(Pe+1),Ae-.035,Ae+.015,tn,en,Ne+.055,Qe-.055,Ot===0?rt:Ot===1&&Pe%2===0?W:Pe===1?w:W,!1);Ot===0&&[1,2].includes(Pe)&&(Sn.name+=" · hoja corrediza")}for(let Ot=0;Ot<=4;Ot++)$("Montante aluminio",Ae+.025,Ae+.13,vn[0],Ie,se+bi*Ot-.045,se+bi*Ot+.045,U,!1);for(const Ot of vn)$("Travesaño aluminio",Ae+.025,Ae+.13,Ot-.035,Ot+.035,se,Re,U,!1);for(const Ot of[rn-.22,rn+.22])$("Tirador de puerta",Ae+.15,Ae+.22,.92,1.52,Ot-.027,Ot+.027,U,!1);$("Carril de puertas corredizas",Ae-.12,Ae+.2,vn[1]-.045,vn[1]+.045,se+bi,Re-bi,U,!1),$("Fondo del vestíbulo posterior",Ze,Ze+.2,0,Ie-.09,se,Re,ye("#364954",.85),!1);const Qf=new pn({color:"#fff4d9"});for(const Ot of[rn-bi,rn,rn+bi])$("Luz de vestíbulo",Ze+.55,Ae-.8,Ie-.15,Ie-.11,Ot-.12,Ot+.12,Qf,!1);const us=Ie+.55,il=Math.max(us+.9,te-St*1.72);$("Cuerpo beige del logotipo SENATI",Wt(-.3),Tt,us,il,Ye,Ei,re),$("Remate vertical del cuerpo central",Wt(-.3),Tt,il,te,Ye,Ei,re);const Ur=Yt(-14.6),Nr=Ye;K("Zócalo del ala posterior derecha",Wt(-.3),It,0,St,Ur,Nr,re);for(let Ot=1;Ot<a;Ot++){const Pe=Ot*St,Ne=(Ot+1)*St,Qe=Vt-Ot*.1;oe({name:"Concreto escalonado alto "+Ot,x0:Wt(-.3),x1:Qe,y0:Pe,y1:Ne,z0:Ur,z1:Nr,winY0:Pe+St*.27,winY1:Pe+St*.66,count:2,gap:(Nr-Ur)*.07,material:re,glass:Ot===a-2?W:w}),$("Fascia de concreto "+Ot,Qe,It,Ne-.21,Ne,Ur,Nr,de)}for(let Ot=us+St;Ot<te-.2;Ot+=St)$("Junta horizontal de concreto",Tt+.003,Tt+.009,Ot,Ot+.023,Ye+.05,Ei-.05,de,!1);function eu(Ot,Pe,Ne,Qe,tn,en,Sn=[]){const yn=new es;Pe.forEach(([ki,Rn],fs)=>fs?yn.lineTo(ki*tn,Rn*en):yn.moveTo(ki*tn,Rn*en)),yn.closePath();for(const ki of Sn){const Rn=new Aa;ki.forEach(([fs,sl],ci)=>ci?Rn.lineTo(fs*tn,sl*en):Rn.moveTo(fs*tn,sl*en)),Rn.closePath(),yn.holes.push(Rn)}const Hn=new zi(yn,{depth:.1,bevelEnabled:!1});Hn.rotateY(Math.PI/2);const ni=new Jt(Hn,ce);ni.position.set(Tt+.035,Qe,Ne),ni.name=Ot,ni.castShadow=!0,ct.add(ni)}const Ys=il-us,td=us+Ys*.7,ed=Math.min(m(2.7),Ys*.56),nd=Ys*.44;eu("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],rn,td,ed,nd);const id={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},sd=Math.min(m(6.8),Oe*.83),nu=sd/7.1,rd=Math.min(St*.45,Ys*.27);[..."SENATI"].forEach((Ot,Pe)=>eu("Letra "+Ot,id[Ot].map(([Ne,Qe])=>[Ne-.5,Qe-.5]),rn+(2.5-Pe)*nu*1.18,us+Ys*.245,nu,rd,Ot==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const js=Yt(-15.1),Zs=Yt(12.25),hs=Math.min(2.65,St*.73),zr=te+.4+hs/2,Fr=Tt+.35,iu=Zs-js;$("Cartel azul posterior completo",Fr-.22,Fr,zr-hs/2,zr+hs/2,js,Zs,he);const Mn=document.createElement("canvas");Mn.width=3072,Mn.height=Math.round(Mn.width*hs/iu);const Ti=Mn.getContext("2d");Ti.fillStyle="#0047AB",Ti.fillRect(0,0,Mn.width,Mn.height),Ti.fillStyle="#fff",Ti.font=`700 ${Math.floor(Mn.height*.38)}px Arial`,Ti.textBaseline="middle",Ti.textAlign="center",Ti.fillText("Excelencia en",Mn.width/2,Mn.height*.28,Mn.width*.93),Ti.fillText("Formación Tecnológica",Mn.width/2,Mn.height*.72,Mn.width*.93);const su=new Un(Mn);su.colorSpace=Ve;const Or=new Jt(new an(iu-.06,hs-.06),new pn({map:su}));Or.name="Texto posterior completo",Or.rotation.y=Math.PI/2,Or.position.set(Fr+.018,zr,(js+Zs)/2),ct.add(Or);for(const Ot of[js+.3,Zs-.3,(js+Zs)/2])si(ct,[Wt(.7),te+.18,Ot],[Fr-.23,zr-hs*.34,Ot],.09,N);return st.push({x0:Wt(-.25),x1:Ae+.03,z0:se,z1:Re}),{baseX:Wt(-.35),frontX:Math.max(we+.22,Lt,Tt),lowFace:Lt,logoFace:Tt,cantFace:Kt,wingFace:It,blueFace:jt,doorX:Ae,doorZ:rn,doorZ0:se,doorZ1:Re,z0:pt(-1,0),z1:pt(1,0),leftBlockZ:Yt(9.5)}})(),hn=yt-.06,li=y+1.35;return Xt(n,li-hn,.45,bt(1,a-1)-bt(-1,a-1)+1,(hn+li)/2,g+.15,(bt(1,a-1)+bt(-1,a-1))/2,I),{entry:{side:"left",x:yt,z:gt,halfWidth:Dt,frontZ:c,approach:{x:kt-d(6.6),z:gt,yaw:-Math.PI/2}},entranceLayout:{westX:kt,blueX:at,recessStart:Nt,recessEnd:lt,blueStart:L,doorX:yt,doorZ:gt,halfWidth:Dt},rightBoundary:y+.7,obstacles:st,rear:ke,setDoorOpen:D}}function wh({shell:i,envelope:t,roof:e,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const o of[i,t])o.traverse(a=>{a.isMesh&&a.userData.originalMaterial&&(a.material=s==="transparente"?a.userData.ghostMaterial:a.userData.originalMaterial)});i.visible=s!=="estructura",t.visible=s!=="estructura",n.visible=s!=="exterior",e.visible=!!r&&s!=="estructura"}function y_(i,t,e){const n=r=>({...r,x0:t(r.x0),x1:t(r.x1),z0:e(r.z0),z1:e(r.z1)}),s=r=>({...r,x:t(r.x),xMin:t(r.xMin),xMax:t(r.xMax),zTop:e(r.zTop),zBottom:e(r.zBottom),...r.accessZ===void 0?{}:{z:e(r.z),accessZ:e(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:t(r.x),z:e(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function N_(i,{width:t=oc,depth:e=ac,levelHeight:n=d1,levels:s=6,mode:r="exterior",roofVisible:o=!1,facadeColor:a="#988e83",signColor:c="#1251cb"}={}){const l=new ze;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:u,z:h}=p1(t,e);l.scale.set(1,1,1);const f=D=>D*u,d=D=>D*h,m=y_(xi,f,d),g=Hf.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),x=_1.map(D=>({...D,x:f(D.x),z:d(D.z)})),p=x1.map(D=>({axis:D.axis,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),S=v1.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),zTop:d(D.zTop),zBottom:d(D.zBottom)})),y=Zc.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),z:d(D.z),zTop:d(D.zTop),zBottom:d(D.zBottom),accessZ:d(D.accessZ)})),M=y[0],I=g1.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),C=new ze;C.name="Fachada",l.add(C);const N=new ze;N.name="Soportes inclinados visibles",l.add(N);const U=new ze;U.name="Muros envolventes",l.add(U);const E=new ze;E.name="Losas esquemáticas (no verificadas)",l.add(E);const T=new ze;T.name="Azotea",l.add(T);const F=new ze;F.name="Acceso y entorno referencial",l.add(F);const X=ye(c,.48),Z=new ai({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:He}),it=n*s,st={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ht=Math.max(e/2-2.2,st.front+.2),Et=Math.min(-e/2+1.16,st.back-.2),nt=S_({shell:C,envelope:U,structure:N,roof:T,width:t,depth:e,levelHeight:n,levels:s,front:ht,back:Et,walkBounds:st,facadeColor:a,signColor:c}),pt=new on({color:16777215,roughness:.82,map:v_()}),bt=ye(5268851,.58,.26),Rt=ye(15001835,.63),mt=ye(15921386,.88),yt=ye(16317179,.43),kt=ye(9727050,.77);ye(4685223,.73);const Nt=ye(5465979,.34,.62),lt=new ze;lt.name="Dos escaleras · comunicación vertical",E.add(lt);const ut=new ze;ut.name="Ascensor didáctico · cabina y puertas",E.add(ut);const Ct=[],gt=Array.from({length:s},()=>[]),Dt=.12,qt=n-.17,ue=[...S.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom})),...y.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom}))];function O(D,tt){const q=m.atrium,A={x0:q.x0,x1:q.x1,z0:q.z0,z1:q.z1},L=tt?[...ue,A,...Math.abs(D-n)<.001?m.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],k=[st.left,st.right,...tt?L.flatMap(R=>[R.x0,R.x1]):[]].sort((R,G)=>R-G),V=[st.back,st.front,...tt?L.flatMap(R=>[R.z0,R.z1]):[]].sort((R,G)=>R-G);for(let R=0;R<k.length-1;R++)for(let G=0;G<V.length-1;G++){const et=k[R],ot=k[R+1],at=V[G],_=V[G+1],v=(et+ot)/2,z=(at+_)/2;tt&&L.some(j=>v>j.x0&&v<j.x1&&z>j.z0&&z<j.z1)||ot-et<.01||_-at<.01||Xt(E,ot-et,.15,_-at,v,D,(at+_)/2,pt,!1)}}const vt=(D,tt,q,A,L,k=qt)=>{A-q>.04&&Xt(D,Dt,k,A-q,tt,L+k/2,(q+A)/2,mt,!1)},ft=(D,tt,q,A,L,k=qt)=>{A-q>.04&&Xt(D,A-q,k,Dt,(q+A)/2,L+k/2,tt,mt,!1)};function dt(D,tt="#24527a"){const q=document.createElement("canvas");q.width=1024,q.height=192;const A=q.getContext("2d");A.fillStyle=tt,A.fillRect(0,0,q.width,q.height),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",A.font="bold 79px Arial",A.fillText(D,512,96,996);const L=new Un(q);return L.colorSpace=Ve,new pn({map:L,side:He})}function xt(D,tt,q,A,L=2.7,k="#24527a",V=.06){const R=new Jt(new an(L,.36),dt(tt,k));R.rotation.x=-Math.PI/2,R.position.set(q,V,A),D.add(R)}function _t(D,tt,q,A){const L=.72*u,k=2*L-.04,V=new ze;V.position.set(tt.x-L+.02,A,tt.z),D.add(V),Xt(V,k,2.4,.052,k/2,1.22,0,tt.kind==="bathroom"?mt:Z,!1),Xt(V,.04,2.4,.07,k-.02,1.22,0,Nt,!1),Ct.push({floor:q,id:tt.id,label:tt.label,x:tt.x,z:tt.z,side:"z",pivot:V,rotation:(tt.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:L}),ft(D,tt.z,tt.x-L,tt.x+L,A+2.44,Math.max(.05,qt-2.44))}function wt(D,tt,q,A,L,k){const V=k("#506573",.58,.26);function R(G,et,ot,at){L(D,G,1.05,et,ot,A+.6,at,V,!1),q.push({x0:ot-G/2,x1:ot+G/2,z0:at-et/2,z1:at+et/2})}for(const G of tt){for(const et of[G.xMin-.07,G.xMax+.07])R(.1,G.zBottom-G.zTop,et,(G.zTop+G.zBottom)/2);R(G.xMax-G.xMin+.2,.1,G.x,G.zBottom+.07)}}function Pt(D,tt,q,A,L,k,V,R,G){const et=R("#f7f8f4",.34),ot=R("#b8d7db",.67),at=R("#e0e7e8",.81),_=R("#7a8994",.45,.35);function v(z,j,J,Y,H,Mt,Ut){V(D,z,j,J,Y,L+H,Mt,Ut,!1),A.push({x0:Y-z/2,x1:Y+z/2,z0:Mt-J/2,z1:Mt+J/2})}for(const z of tt){const j=(z.x0+z.x1)/2,J=(z.z0+z.z1)/2,Y=z.x1-z.x0,H=z.z1-z.z0,Mt=z.side==="upper"?-1:1,Ut=Mt<0?z.z0:z.z1;V(D,Y-.16,.018,H-.16,j,L+.09,J,ot,!1),G(D,z.label,j,J,Math.min(Y-.3,3.2),"#17677b",L+.113);const zt=Ut-Mt*.83;for(const ne of[-Y*.24,Y*.24]){const le=j+ne;v(.48,.39,.66,le,.25,zt,et),v(.48,.44,.22,le,.65,zt+Mt*.25,et),V(D,.44,.045,.46,le,L+.48,zt-Mt*.05,et,!1)}v(.1,2.02,Math.min(2,H*.27),j,1.02,Ut-Mt*Math.min(1,H*.135),at);for(const ne of[J-.55,J+.55]){const le=z.x0+.43;v(.64,.1,.78,le,.82,ne,et),v(.28,.65,.26,le,.41,ne,et),V(D,.045,.19,.045,le-.16,L+.96,ne,_,!1)}V(D,.035,.8,1.65,z.x0+.07,L+1.49,J,_,!1)}for(const z of q){for(const j of[z.xMin-.075,z.xMax+.075])v(.12,k-.17,z.zBottom-z.zTop,j,(k-.17)/2,(z.zTop+z.zBottom)/2,at);G(D,z.name,z.x,z.zBottom+.85,3.25,"#20684b",L+.101),G(D,"ESCALERA / SALIDA",z.x,z.zTop-.85,3.1,"#20684b",L+.101)}}for(let D=0;D<s;D++){const tt=D*n;O(tt,D!==0);const q=new ze;q.name=`Planta ${D+1} · salas, pasillos, dos escaleras y ascensor`,E.add(q);const A=D===0?m.rooms:g,L=D===0?m.bathrooms:I,k=D===0?m.stairs:S,V=D===0?m.elevators:y;for(const R of D===0?m.walls:p)R.axis==="z"?ft(q,R.z0,R.x0,R.x1,tt):vt(q,R.x0,R.z0,R.z1,tt),gt[D].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of V)gt[D].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of D===0?m.doors:x)_t(q,R,D,tt);D!==0&&Pt(q,L,k,gt[D],tt,n,Xt,ye,xt);for(const R of A){const G=(R.x0+R.x1)/2,et=(R.z0+R.z1)/2;if(D!==0&&xt(q,`${D+1} · ${R.label}`,G,et,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",tt+.09),R.pcs){const ot=G+(R.side==="lower"?-1.7*u:0),at=R.z0+.75;Xt(q,Math.min(1.6,R.x1-R.x0-.22),.8,.07,ot,tt+1.69,R.z0+.18,yt,!1),Xt(q,1.05,.08,.56,ot,tt+.78,at,kt);for(const _ of[-.44,.44])Xt(q,.07,.74,.45,ot+_,tt+.39,at,kt,!1);gt[D].push({x0:ot-.525,x1:ot+.525,z0:at-.28,z1:at+.28})}}D!==0&&xt(q,"GALERÍA · PISO "+(D+1),0,d(5.55),4.1,"#246a61",tt+.092),D===1&&wt(q,m.stairs,gt[D],tt,Xt,ye);for(const R of V){xt(q,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",tt+.075);const G=new Jt(new an(1.65,.4),dt(R.id.toUpperCase()+" · "+(D+1),"#125b71"));G.position.set(R.x,tt+2.9,R.zBottom+.08),q.add(G)}}y1({parent:E,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:gt,put:Xt,mat:ye});for(const[D,tt,q]of[...m.stairs.map(A=>[A,0,Math.min(1,s-1)]),...S.map(A=>[A,1,s-1])]){const L=(D.zBottom-D.zTop)/21;for(let k=tt;k<q;k++)for(let V=0;V<21;V++){const R=(V+1)*n/21,G=D.zBottom-(V+.5)*L;if(Xt(lt,D.xMax-D.xMin-.16,.13,L+.02,D.x,k*n+R-.06,G,Rt,!1),V%4===0)for(const et of[D.xMin+.1,D.xMax-.1])si(lt,[et,k*n+R+.06,G],[et,k*n+R+1.03,G],.019,bt)}for(let k=tt;k<q;k++)for(const V of[D.xMin+.1,D.xMax-.1])si(lt,[V,k*n+1.11,D.zBottom],[V,(k+1)*n+1.11,D.zTop],.03,bt)}for(const[D,tt,q]of[...m.elevators.map(A=>[A,0,1]),...y.map(A=>[A,1,s])]){if(q<=tt)continue;const A=(q-tt)*n,L=(tt+q)*n/2;for(const k of[D.xMin,D.xMax])Xt(ut,.11,A,D.zBottom-D.zTop,k,L,(D.zBottom+D.zTop)/2,Nt,!1);Xt(ut,D.xMax-D.xMin,A,.11,D.x,L,D.zTop,Nt,!1);for(let k=tt;k<q;k++){const V=k*n;for(const R of[D.x-.5,D.x+.5])Xt(ut,.96,2.48,.07,R,V+1.28,D.zBottom,Z,!1);Xt(ut,D.xMax-D.xMin,.12,.08,D.x,V+2.57,D.zBottom,Nt,!1),Xt(ut,.14,.38,.1,D.xMax+.12,V+1.35,D.zBottom+.22,X,!1)}}function ie(D,tt,q){const A=Ct.find(L=>L.floor===D&&L.id===tt);return A?(A.open=!!q,A.pivot.rotation.y=A.open?A.rotation:0,!0):!1}const ee=S,P=M,b={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},Q=T1(F,{width:t,depth:e*1.14,signColor:c,entrance:nt.entranceLayout,buildingObstacles:nt.obstacles,rear:nt.rear});for(const D of[C,U])D.traverse(tt=>{if(tt.isMesh&&tt.material){if(tt.position.y>it+.45)return;tt.userData.originalMaterial=tt.material;const q=tt.material.clone();q.transparent=!0,q.opacity=.2,q.depthWrite=!1,tt.userData.ghostMaterial=q}});return wh({shell:C,envelope:U,roof:T,interior:E,mode:r,roofVisible:o}),{root:l,roof:T,shell:C,envelope:U,interior:E,structure:N,environment:F,campus:Q,footprint:{left:st.left,right:nt.rightBoundary,back:Et,front:ht},classroomDoors:Ct,setClassroomDoorOpen:ie,classroomBounds:b,scaleX:u,scaleZ:h,width:t,depth:e,setDoorOpen:nt.setDoorOpen,entry:nt.entry,stairs:ee[1],staircases:ee,elevator:P,elevators:y,rooms:g,bathrooms:I,ground:m,roomsByFloor:D=>D===0?m.rooms:g,stairsByFloor:D=>D===0?m.stairs:D===1?[...m.stairs,...S]:S,elevatorsByFloor:D=>D===0?m.elevators:y,firstFloorWalls:gt[0],floorWallBoxes:gt,firstFloorIsEV52:!0,walkBounds:{left:st.left,right:st.right,back:st.back,front:st.front},setMode(D,tt){wh({shell:C,envelope:U,roof:T,interior:E,mode:D,roofVisible:tt})}}}export{p1 as $,Ua as A,Kn as B,Qt as C,Tp as D,jd as E,Uc as F,ze as G,yp as H,ti as I,Pr as J,ks as K,dc as L,ai as M,es as N,zi as O,Ln as P,Yc as Q,wp as R,df as S,$a as T,Un as U,B as V,f1 as W,pn as X,Nc as Y,qe as Z,wn as _,hc as a,T_ as a0,S1 as a1,En as a2,qc as a3,Mf as a4,Ui as a5,Oc as a6,b_ as a7,I_ as a8,w_ as a9,xf as aa,Gd as ab,mf as ac,xi as ad,Hf as ae,tu as af,P_ as ag,$f as ah,Kf as ai,Jf as aj,Eh as ak,M_ as al,__ as am,m_ as an,C_ as ao,Xc as ap,Pp as aq,od as ar,ad as as,Gs as at,Ap as au,Cr as av,kn as aw,Ve as b,Li as c,He as d,ya as e,d1 as f,ac as g,oc as h,At as i,A_ as j,R_ as k,Nf as l,U_ as m,on as n,Jt as o,Cp as p,D_ as q,L_ as r,Fe as s,un as t,_f as u,zc as v,an as w,Rp as x,N_ as y,qa as z};
